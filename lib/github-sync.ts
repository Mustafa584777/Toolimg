import type { AnalyticsSnapshot, GitHubCommitSummary } from '@/lib/admin-types';
import {
  buildSnapshotCsvFiles,
  buildUpdatedHistoryMarkdown,
  readLocalHistoryMarkdown,
  saveLocalHistoryMirror,
  saveLocalSnapshotMirror,
} from '@/lib/gsc-archive-parser';

function getGitHubEnv() {
  const token = process.env.GITHUB_TOKEN?.trim();
  const repo = process.env.GITHUB_REPO?.trim();
  const branch = process.env.GITHUB_BRANCH?.trim() || 'main';

  if (!token) {
    throw new Error('GITHUB_TOKEN is not configured in server environment secrets.');
  }
  if (!repo || !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)) {
    throw new Error('GITHUB_REPO must be set in owner/repo format in server secrets.');
  }
  if (!/^[A-Za-z0-9_./-]+$/.test(branch)) {
    throw new Error('GITHUB_BRANCH contains invalid characters.');
  }

  return { token, repo, branch };
}

async function githubFetch<T>(
  repo: string,
  token: string,
  apiPath: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(`https://api.github.com/repos/${repo}${apiPath}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'toolimg-online-admin-sync',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(init?.headers || {}),
    },
  });

  if (!res.ok) {
    const errText = await res.text();
    let msg = res.statusText;
    try {
      const parsed = JSON.parse(errText) as { message?: string };
      if (parsed.message) msg = parsed.message;
    } catch {
      // Keep status text
    }
    throw new Error(`GitHub API (${res.status}): ${msg}`);
  }

  return (await res.json()) as T;
}

async function fetchGitHubFileUtf8(
  repo: string,
  token: string,
  branch: string,
  filePath: string
): Promise<string | null> {
  const res = await fetch(
    `https://api.github.com/repos/${repo}/contents/${filePath}?ref=${encodeURIComponent(
      branch
    )}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github.raw+json',
        'User-Agent': 'toolimg-online-admin-sync',
        'X-GitHub-Api-Version': '2022-11-28',
      },
    }
  );

  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`GitHub read failed for ${filePath} (${res.status})`);
  }
  return await res.text();
}

export async function pushSnapshotToGitHub(
  snapshot: AnalyticsSnapshot,
  customNote?: string
): Promise<{
  commitSha: string;
  commitUrl: string;
  filesCommitted: string[];
}> {
  const { token, repo, branch } = getGitHubEnv();

  const existingRemoteMd = await fetchGitHubFileUtf8(
    repo,
    token,
    branch,
    'analytics/gsc/GSC_PERFORMANCE_HISTORY.md'
  );
  const baseMd = existingRemoteMd ?? readLocalHistoryMarkdown();
  const updatedHistoryMd = buildUpdatedHistoryMarkdown(snapshot, baseMd);

  const csvFiles = buildSnapshotCsvFiles(snapshot);
  const allFiles: Record<string, string> = {
    ...csvFiles,
    'analytics/snapshots/latest.json': JSON.stringify(snapshot, null, 2),
    'analytics/gsc/GSC_PERFORMANCE_HISTORY.md': updatedHistoryMd,
  };

  // Mirror locally if filesystem is writable
  saveLocalSnapshotMirror(snapshot);
  saveLocalHistoryMirror(updatedHistoryMd);

  // Atomic commit via GitHub Git Data API
  const refData = await githubFetch<{ object: { sha: string } }>(
    repo,
    token,
    `/git/ref/heads/${encodeURIComponent(branch)}`
  );
  const headCommitSha = refData.object.sha;

  const commitData = await githubFetch<{ tree: { sha: string } }>(
    repo,
    token,
    `/git/commits/${headCommitSha}`
  );
  const baseTreeSha = commitData.tree.sha;

  const fileEntries = Object.entries(allFiles);
  const blobs = await Promise.all(
    fileEntries.map(async ([filePath, content]) => {
      const blob = await githubFetch<{ sha: string }>(repo, token, '/git/blobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content,
          encoding: 'utf-8',
        }),
      });
      return {
        path: filePath,
        mode: '100644' as const,
        type: 'blob' as const,
        sha: blob.sha,
      };
    })
  );

  const newTree = await githubFetch<{ sha: string }>(repo, token, '/git/trees', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      base_tree: baseTreeSha,
      tree: blobs,
    }),
  });

  const cleanNote = customNote?.trim().slice(0, 120);
  const message = cleanNote
    ? `chore(analytics): sync GSC & GA4 (${snapshot.dateRange.startDate} to ${snapshot.dateRange.endDate}) — ${cleanNote}`
    : `chore(analytics): sync GSC & GA4 (${snapshot.dateRange.startDate} to ${snapshot.dateRange.endDate})`;

  const createdCommit = await githubFetch<{ sha: string; html_url: string }>(
    repo,
    token,
    '/git/commits',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        tree: newTree.sha,
        parents: [headCommitSha],
      }),
    }
  );

  await githubFetch(
    repo,
    token,
    `/git/refs/heads/${encodeURIComponent(branch)}`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sha: createdCommit.sha,
        force: false,
      }),
    }
  );

  return {
    commitSha: createdCommit.sha,
    commitUrl: createdCommit.html_url,
    filesCommitted: fileEntries.map(([p]) => p),
  };
}

export async function pullAnalyticsFromGitHub(): Promise<{
  snapshot: AnalyticsSnapshot | null;
  historyMarkdown: string | null;
  commits: GitHubCommitSummary[];
}> {
  const { token, repo, branch } = getGitHubEnv();

  const [latestJsonRaw, historyMd, rawCommits] = await Promise.all([
    fetchGitHubFileUtf8(repo, token, branch, 'analytics/snapshots/latest.json'),
    fetchGitHubFileUtf8(repo, token, branch, 'analytics/gsc/GSC_PERFORMANCE_HISTORY.md'),
    githubFetch<
      Array<{
        sha: string;
        html_url: string;
        commit: {
          message: string;
          author?: { name?: string; date?: string };
        };
      }>
    >(
      repo,
      token,
      `/commits?sha=${encodeURIComponent(branch)}&path=analytics&per_page=10`
    ).catch(() => []),
  ]);

  let snapshot: AnalyticsSnapshot | null = null;
  if (latestJsonRaw) {
    snapshot = JSON.parse(latestJsonRaw) as AnalyticsSnapshot;
    snapshot.source = 'github_pull';
    saveLocalSnapshotMirror(snapshot);
  }

  if (historyMd) {
    saveLocalHistoryMirror(historyMd);
  }

  const commits: GitHubCommitSummary[] = rawCommits.map((c) => ({
    sha: c.sha,
    shortSha: c.sha.slice(0, 7),
    message: c.commit.message.split('\n')[0],
    date: c.commit.author?.date || '',
    author: c.commit.author?.name || 'GitHub',
    url: c.html_url,
  }));

  return {
    snapshot,
    historyMarkdown: historyMd,
    commits,
  };
}
