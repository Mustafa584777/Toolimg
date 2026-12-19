import fs from 'node:fs';
import path from 'node:path';
import type {
  AnalyticsSnapshot,
  DiagnosticInsight,
  Ga4ReportData,
  GscCountryRow,
  GscDailyRow,
  GscDeviceRow,
  GscPageRow,
  GscQueryRow,
  GscReportData,
} from '@/lib/admin-types';

const ANALYTICS_ROOT = path.resolve(process.cwd(), 'analytics');
const LATEST_SNAPSHOT_PATH = path.resolve(ANALYTICS_ROOT, 'snapshots', 'latest.json');
const HISTORY_MD_PATH = path.resolve(ANALYTICS_ROOT, 'gsc', 'GSC_PERFORMANCE_HISTORY.md');
const BASELINE_DIR = path.resolve(ANALYTICS_ROOT, 'gsc', '2026-06-22_to_2026-12-17');

function parseCsvRow(line: string): string[] {
  const cols: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      cols.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  cols.push(cur);
  return cols;
}

function parsePercent(val: string | undefined): number {
  if (!val) return 0;
  const num = Number.parseFloat(val.replace('%', '').trim());
  return Number.isFinite(num) ? num / 100 : 0;
}

function csvCell(v: string | number): string {
  const s = String(v);
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function computeSiteDiagnostics(
  gsc: GscReportData | null,
  ga4: Ga4ReportData | null
): {
  performing: DiagnosticInsight[];
  notPerforming: DiagnosticInsight[];
} {
  const performing: DiagnosticInsight[] = [];
  const notPerforming: DiagnosticInsight[] = [];

  if (gsc) {
    const topWinningPages = gsc.pages
      .filter((p) => p.clicks > 0 && !p.page.endsWith('.html'))
      .sort((a, b) => b.clicks - a.clicks || b.ctr - a.ctr)
      .slice(0, 3);

    for (const page of topWinningPages) {
      const shortPath = page.page.replace(/^https?:\/\/[^/]+/, '') || '/';
      performing.push({
        id: `win-page-${shortPath}`,
        source: 'GSC',
        title: `Converting Page: ${shortPath}`,
        metric: `${page.clicks} clicks · ${(page.ctr * 100).toFixed(1)}% CTR · Pos ${page.position.toFixed(1)}`,
        detail: `${page.impressions} impressions with active click conversion.`,
      });
    }

    const pageOneOpportunities = gsc.pages
      .filter(
        (p) =>
          p.position > 0 &&
          p.position <= 15 &&
          !p.page.endsWith('.html') &&
          !p.page.includes('://www.')
      )
      .sort((a, b) => a.position - b.position)
      .slice(0, 3);

    for (const opp of pageOneOpportunities) {
      const shortPath = opp.page.replace(/^https?:\/\/[^/]+/, '') || '/';
      performing.push({
        id: `pos-opp-${shortPath}`,
        source: 'GSC',
        title: `Page 1–2 Ranking: ${shortPath}`,
        metric: `Avg Pos ${opp.position.toFixed(1)} · ${opp.impressions} impr`,
        detail: `Close to top positions; optimize title/meta description to lift CTR.`,
      });
    }

    const legacyHtmlPages = gsc.pages.filter((p) => p.page.endsWith('.html'));
    const legacyImpr = legacyHtmlPages.reduce((s, p) => s + p.impressions, 0);
    if (legacyImpr > 0) {
      notPerforming.push({
        id: 'leak-legacy-html',
        source: 'GSC',
        title: `Legacy .html URLs Consuming Crawl Share (${legacyHtmlPages.length} URLs)`,
        metric: `${legacyImpr} impressions wasted`,
        detail: `Old static .html routes still appear in SERPs; verify 301 consolidation in GSC Inspection.`,
      });
    }

    const wwwPages = gsc.pages.filter((p) => p.page.includes('://www.'));
    const wwwImpr = wwwPages.reduce((s, p) => s + p.impressions, 0);
    if (wwwImpr > 0) {
      notPerforming.push({
        id: 'leak-www-host',
        source: 'GSC',
        title: `www Hostname Splitting Indexing Signals (${wwwPages.length} URLs)`,
        metric: `${wwwImpr} impressions on www`,
        detail: `Enforce Cloudflare 301 redirect from www.toolimg.online to https://toolimg.online.`,
      });
    }

    const legacyToolsPaths = gsc.pages.filter((p) => p.page.includes('/tools/hindi-handwriting') || p.page.includes('/tools/handwriting'));
    if (legacyToolsPaths.length > 0) {
      const impr = legacyToolsPaths.reduce((s, p) => s + p.impressions, 0);
      notPerforming.push({
        id: 'leak-tools-cannibal',
        source: 'GSC',
        title: `Legacy /tools/* OCR Paths Competing with /ocr/* (${legacyToolsPaths.length} URLs)`,
        metric: `${impr} split impressions`,
        detail: `Redirected old /tools/* OCR URLs are still clearing from Google index.`,
      });
    }

    const zeroClickHighImpr = gsc.pages
      .filter((p) => p.impressions >= 20 && p.clicks === 0 && !p.page.endsWith('.html'))
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 3);

    for (const z of zeroClickHighImpr) {
      const shortPath = z.page.replace(/^https?:\/\/[^/]+/, '') || '/';
      notPerforming.push({
        id: `zero-click-${shortPath}`,
        source: 'GSC',
        title: `Zero Clicks Despite Impressions: ${shortPath}`,
        metric: `0 clicks · ${z.impressions} impr · Pos ${z.position.toFixed(1)}`,
        detail: `Low ranking position or uncompelling snippet keeps users from clicking.`,
      });
    }

    const noiseQueries = gsc.queries.filter((q) => /tooligram|тулиграм/i.test(q.query));
    if (noiseQueries.length > 0) {
      const noiseImpr = noiseQueries.reduce((s, q) => s + q.impressions, 0);
      notPerforming.push({
        id: 'noise-tooligram',
        source: 'GSC',
        title: `Brand-Spelling Noise ("tooligram")`,
        metric: `${noiseImpr} irrelevant impressions · 0 clicks`,
        detail: `Russian/CIS searches matching "toolimg" loosely depress overall desktop CTR.`,
      });
    }
  }

  if (ga4) {
    const engagedLanding = ga4.landingPages
      .filter((p) => p.sessions >= 3 && p.bounceRate < 0.5)
      .sort((a, b) => b.sessions - a.sessions)
      .slice(0, 3);

    for (const lp of engagedLanding) {
      performing.push({
        id: `ga4-engaged-${lp.landingPage}`,
        source: 'GA4',
        title: `High Engagement Landing Page: ${lp.landingPage}`,
        metric: `${lp.sessions} sessions · ${(100 - lp.bounceRate * 100).toFixed(0)}% engaged`,
        detail: `Avg session ${Math.round(lp.averageSessionDuration)}s with ${lp.screenPageViews} views.`,
      });
    }

    const highBounce = ga4.landingPages
      .filter((p) => p.sessions >= 5 && p.bounceRate >= 0.7)
      .sort((a, b) => b.sessions - a.sessions)
      .slice(0, 3);

    for (const hb of highBounce) {
      notPerforming.push({
        id: `ga4-bounce-${hb.landingPage}`,
        source: 'GA4',
        title: `High Bounce Landing Page: ${hb.landingPage}`,
        metric: `${(hb.bounceRate * 100).toFixed(1)}% bounce · ${hb.sessions} sessions`,
        detail: `Users leave quickly; improve above-the-fold tool speed, CTA clarity, or mobile UX.`,
      });
    }
  }

  return { performing, notPerforming };
}

export function loadLocalBaselineSnapshot(): AnalyticsSnapshot | null {
  try {
    if (fs.existsSync(LATEST_SNAPSHOT_PATH)) {
      const raw = fs.readFileSync(LATEST_SNAPSHOT_PATH, 'utf8');
      return JSON.parse(raw) as AnalyticsSnapshot;
    }
  } catch {
    // Fall back to baseline CSV parsing
  }

  try {
    if (!fs.existsSync(path.join(BASELINE_DIR, 'Chart.csv'))) {
      return null;
    }

    const readRows = (fileName: string): string[][] => {
      const fullPath = path.resolve(BASELINE_DIR, fileName);
      if (!fullPath.startsWith(BASELINE_DIR + path.sep) || !fs.existsSync(fullPath)) {
        return [];
      }
      return fs
        .readFileSync(fullPath, 'utf8')
        .trim()
        .split(/\r?\n/)
        .slice(1)
        .filter(Boolean)
        .map(parseCsvRow);
    };

    const daily: GscDailyRow[] = readRows('Chart.csv').map((cols) => ({
      date: cols[0] || '',
      clicks: Number(cols[1]) || 0,
      impressions: Number(cols[2]) || 0,
      ctr: parsePercent(cols[3]),
      position: Number(cols[4]) || 0,
    }));

    const queries: GscQueryRow[] = readRows('Queries.csv').map((cols) => ({
      query: cols[0] || '',
      clicks: Number(cols[1]) || 0,
      impressions: Number(cols[2]) || 0,
      ctr: parsePercent(cols[3]),
      position: Number(cols[4]) || 0,
    }));

    const pages: GscPageRow[] = readRows('Pages.csv').map((cols) => ({
      page: cols[0] || '',
      clicks: Number(cols[1]) || 0,
      impressions: Number(cols[2]) || 0,
      ctr: parsePercent(cols[3]),
      position: Number(cols[4]) || 0,
    }));

    const countries: GscCountryRow[] = readRows('Countries.csv').map((cols) => ({
      country: cols[0] || '',
      clicks: Number(cols[1]) || 0,
      impressions: Number(cols[2]) || 0,
      ctr: parsePercent(cols[3]),
      position: Number(cols[4]) || 0,
    }));

    const devices: GscDeviceRow[] = readRows('Devices.csv').map((cols) => ({
      device: cols[0] || '',
      clicks: Number(cols[1]) || 0,
      impressions: Number(cols[2]) || 0,
      ctr: parsePercent(cols[3]),
      position: Number(cols[4]) || 0,
    }));

    const totalClicks = daily.reduce((s, d) => s + d.clicks, 0);
    const totalImpr = daily.reduce((s, d) => s + d.impressions, 0);
    const weightedPos =
      totalImpr > 0
        ? daily.reduce((s, d) => s + d.position * d.impressions, 0) / totalImpr
        : 0;

    const startDate = daily[0]?.date || '2026-06-22';
    const endDate = daily[daily.length - 1]?.date || '2026-12-17';

    const gsc: GscReportData = {
      siteUrl: 'sc-domain:toolimg.online',
      totals: {
        clicks: totalClicks,
        impressions: totalImpr,
        ctr: totalImpr > 0 ? totalClicks / totalImpr : 0,
        position: weightedPos,
      },
      daily,
      queries,
      pages,
      countries,
      devices,
    };

    return {
      snapshotId: `${startDate}_to_${endDate}`,
      generatedAt: '2026-12-17T17:15:00.000Z',
      source: 'repo_baseline',
      dateRange: {
        startDate,
        endDate,
        days: daily.length || 179,
      },
      gsc,
      ga4: null,
      diagnostics: computeSiteDiagnostics(gsc, null),
    };
  } catch {
    return null;
  }
}

export function saveLocalSnapshotMirror(snapshot: AnalyticsSnapshot): void {
  try {
    const snapshotsDir = path.dirname(LATEST_SNAPSHOT_PATH);
    fs.mkdirSync(snapshotsDir, { recursive: true });
    fs.writeFileSync(LATEST_SNAPSHOT_PATH, JSON.stringify(snapshot, null, 2), 'utf8');
  } catch {
    // Ignore on read-only edge runtimes (Cloudflare Workers)
  }
}

export function saveLocalHistoryMirror(markdown: string): void {
  try {
    fs.mkdirSync(path.dirname(HISTORY_MD_PATH), { recursive: true });
    fs.writeFileSync(HISTORY_MD_PATH, markdown, 'utf8');
  } catch {
    // Ignore on read-only edge runtimes
  }
}

export function readLocalHistoryMarkdown(): string | null {
  try {
    if (fs.existsSync(HISTORY_MD_PATH)) {
      return fs.readFileSync(HISTORY_MD_PATH, 'utf8');
    }
  } catch {
    // Ignore
  }
  return null;
}

export function buildSnapshotCsvFiles(snapshot: AnalyticsSnapshot): Record<string, string> {
  const folder = `analytics/gsc/${snapshot.dateRange.startDate}_to_${snapshot.dateRange.endDate}`;
  const files: Record<string, string> = {};

  if (snapshot.gsc) {
    files[`${folder}/Chart.csv`] = [
      'Date,Clicks,Impressions,CTR,Position',
      ...snapshot.gsc.daily.map((r) =>
        [
          csvCell(r.date),
          r.clicks,
          r.impressions,
          `${(r.ctr * 100).toFixed(2)}%`,
          r.position.toFixed(2),
        ].join(',')
      ),
    ].join('\n');

    files[`${folder}/Queries.csv`] = [
      'Top queries,Clicks,Impressions,CTR,Position',
      ...snapshot.gsc.queries.map((r) =>
        [
          csvCell(r.query),
          r.clicks,
          r.impressions,
          `${(r.ctr * 100).toFixed(2)}%`,
          r.position.toFixed(2),
        ].join(',')
      ),
    ].join('\n');

    files[`${folder}/Pages.csv`] = [
      'Top pages,Clicks,Impressions,CTR,Position',
      ...snapshot.gsc.pages.map((r) =>
        [
          csvCell(r.page),
          r.clicks,
          r.impressions,
          `${(r.ctr * 100).toFixed(2)}%`,
          r.position.toFixed(2),
        ].join(',')
      ),
    ].join('\n');

    files[`${folder}/Countries.csv`] = [
      'Country,Clicks,Impressions,CTR,Position',
      ...snapshot.gsc.countries.map((r) =>
        [
          csvCell(r.country),
          r.clicks,
          r.impressions,
          `${(r.ctr * 100).toFixed(2)}%`,
          r.position.toFixed(2),
        ].join(',')
      ),
    ].join('\n');

    files[`${folder}/Devices.csv`] = [
      'Device,Clicks,Impressions,CTR,Position',
      ...snapshot.gsc.devices.map((r) =>
        [
          csvCell(r.device),
          r.clicks,
          r.impressions,
          `${(r.ctr * 100).toFixed(2)}%`,
          r.position.toFixed(2),
        ].join(',')
      ),
    ].join('\n');
  }

  if (snapshot.ga4) {
    files[`${folder}/GA4_Daily.csv`] = [
      'Date,Active Users,Sessions,Page Views,Engaged Sessions,Bounce Rate,Avg Session Duration (s)',
      ...snapshot.ga4.daily.map((r) =>
        [
          csvCell(r.date),
          r.activeUsers,
          r.sessions,
          r.screenPageViews,
          r.engagedSessions,
          `${(r.bounceRate * 100).toFixed(2)}%`,
          r.averageSessionDuration.toFixed(1),
        ].join(',')
      ),
    ].join('\n');

    files[`${folder}/GA4_LandingPages.csv`] = [
      'Landing Page,Sessions,Active Users,Page Views,Bounce Rate,Avg Session Duration (s)',
      ...snapshot.ga4.landingPages.map((r) =>
        [
          csvCell(r.landingPage),
          r.sessions,
          r.activeUsers,
          r.screenPageViews,
          `${(r.bounceRate * 100).toFixed(2)}%`,
          r.averageSessionDuration.toFixed(1),
        ].join(',')
      ),
    ].join('\n');
  }

  return files;
}

export function buildUpdatedHistoryMarkdown(
  snapshot: AnalyticsSnapshot,
  existingMarkdown: string | null
): string {
  const { startDate, endDate, days } = snapshot.dateRange;
  const sectionMarker = `## Snapshot (${startDate} to ${endDate})`;

  const lines: string[] = [
    sectionMarker,
    '',
    `- **Captured:** ${snapshot.generatedAt}`,
    `- **Window:** ${startDate} to ${endDate} (${days} days)`,
    `- **Archive Folder:** \`analytics/gsc/${startDate}_to_${endDate}/\``,
  ];

  if (snapshot.gsc) {
    const t = snapshot.gsc.totals;
    lines.push(
      `- **GSC Totals (${snapshot.gsc.siteUrl}):** \`${t.clicks}\` Clicks · \`${t.impressions}\` Impressions · \`${(t.ctr * 100).toFixed(2)}%\` CTR · Avg Pos \`${t.position.toFixed(2)}\``
    );
  }

  if (snapshot.ga4) {
    const g = snapshot.ga4.totals;
    lines.push(
      `- **GA4 Totals (${snapshot.ga4.propertyId}):** \`${g.activeUsers}\` Active Users · \`${g.sessions}\` Sessions · \`${g.screenPageViews}\` Views · \`${(g.engagementRate * 100).toFixed(1)}%\` Engagement · \`${(g.bounceRate * 100).toFixed(1)}%\` Bounce`
    );
  }

  if (snapshot.gsc && snapshot.gsc.pages.length > 0) {
    lines.push('', '### Top Pages (GSC)', '| Page | Clicks | Impressions | CTR | Avg Pos |', '| --- | ---: | ---: | ---: | ---: |');
    for (const p of snapshot.gsc.pages.slice(0, 12)) {
      lines.push(
        `| ${p.page} | ${p.clicks} | ${p.impressions} | ${(p.ctr * 100).toFixed(2)}% | ${p.position.toFixed(2)} |`
      );
    }
  }

  if (snapshot.ga4 && snapshot.ga4.landingPages.length > 0) {
    lines.push('', '### Top Landing Pages (GA4)', '| Landing Page | Sessions | Users | Views | Bounce |', '| --- | ---: | ---: | ---: | ---: |');
    for (const lp of snapshot.ga4.landingPages.slice(0, 12)) {
      lines.push(
        `| ${lp.landingPage} | ${lp.sessions} | ${lp.activeUsers} | ${lp.screenPageViews} | ${(lp.bounceRate * 100).toFixed(1)}% |`
      );
    }
  }

  if (snapshot.diagnostics.performing.length > 0) {
    lines.push('', '### What Is Performing');
    for (const item of snapshot.diagnostics.performing.slice(0, 5)) {
      lines.push(`- **${item.title}** (${item.metric}) — ${item.detail}`);
    }
  }

  if (snapshot.diagnostics.notPerforming.length > 0) {
    lines.push('', '### What Needs Attention');
    for (const item of snapshot.diagnostics.notPerforming.slice(0, 5)) {
      lines.push(`- **${item.title}** (${item.metric}) — ${item.detail}`);
    }
  }

  lines.push('', '---', '');
  const newBlock = lines.join('\n');

  if (!existingMarkdown) {
    return `# Google Search Console & GA4 Performance Log — \`toolimg.online\`\n\n---\n\n${newBlock}`;
  }

  // Strip previous entry for the exact same date range if re-pushed
  const escapedMarker = sectionMarker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const deduped = existingMarkdown.replace(
    new RegExp(`${escapedMarker}[\\s\\S]*?\\n---\\n\\n?`, 'm'),
    ''
  );

  const dividerIndex = deduped.indexOf('\n---\n');
  if (dividerIndex !== -1) {
    const head = deduped.slice(0, dividerIndex + 5);
    const tail = deduped.slice(dividerIndex + 5).replace(/^\n+/, '');
    return `${head}\n${newBlock}${tail}`;
  }

  return `${newBlock}\n${deduped}`;
}
