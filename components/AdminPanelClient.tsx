'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Database,
  Download,
  ExternalLink,
  GitBranch,
  GitCommitHorizontal,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  UploadCloud,
} from 'lucide-react';
import type {
  AdminConfigStatus,
  AnalyticsSnapshot,
  GitHubCommitSummary,
} from '@/lib/admin-types';

type DateWindow = 7 | 28 | 90 | 180;
type ActiveTab = 'pages' | 'queries' | 'ga4' | 'geo_device' | 'github';

const DATE_WINDOWS: Array<{ value: DateWindow; label: string }> = [
  { value: 7, label: '7d' },
  { value: 28, label: '28d' },
  { value: 90, label: '90d' },
  { value: 180, label: '180d' },
];

function formatNum(n: number): string {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

function formatPct(ratio: number): string {
  return `${(ratio * 100).toFixed(2)}%`;
}

function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return m > 0 ? `${m}m ${rem}s` : `${rem}s`;
}

function shortenUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?toolimg\.online/, '') || '/';
}

export function AdminPanelClient() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [config, setConfig] = useState<AdminConfigStatus | null>(null);

  // Login / initial bootstrap state
  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Dashboard data state
  const [snapshot, setSnapshot] = useState<AnalyticsSnapshot | null>(null);
  const [historyMarkdown, setHistoryMarkdown] = useState<string | null>(null);
  const [commits, setCommits] = useState<GitHubCommitSummary[]>([]);
  const [dateWindow, setDateWindow] = useState<DateWindow>(28);
  const [activeTab, setActiveTab] = useState<ActiveTab>('pages');
  const [tableFilter, setTableFilter] = useState('');
  const [commitNote, setCommitNote] = useState('');
  const [showSetupGuide, setShowSetupGuide] = useState(false);
  const [hoveredDateIdx, setHoveredDateIdx] = useState<number | null>(null);

  // Action states
  const [loadingBaseline, setLoadingBaseline] = useState(false);
  const [fetchingGoogle, setFetchingGoogle] = useState(false);
  const [pushingGithub, setPushingGithub] = useState(false);
  const [pullingGithub, setPullingGithub] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [bannerMessage, setBannerMessage] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
    linkUrl?: string;
    linkLabel?: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    async function initStatus() {
      try {
        const res = await fetch('/api/admin/auth/status', { cache: 'no-store' });
        const data = (await res.json()) as {
          authenticated?: boolean;
          config?: AdminConfigStatus;
        };
        if (active && data.config) {
          setConfig(data.config);
        }
      } catch {
        if (active) {
          setAuthError('Unable to check admin server configuration.');
        }
      } finally {
        if (active) {
          setCheckingAuth(false);
        }
      }
    }
    void initStatus();
    return () => {
      active = false;
    };
  }, []);

  const loadBaseline = useCallback(async (authToken: string) => {
    setLoadingBaseline(true);
    try {
      const res = await fetch('/api/admin/analytics', {
        method: 'GET',
        headers: { Authorization: `Bearer ${authToken}` },
        cache: 'no-store',
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = (await res.json()) as {
        snapshot?: AnalyticsSnapshot | null;
        historyMarkdown?: string | null;
        config?: AdminConfigStatus;
      };
      if (data.config) setConfig(data.config);
      if (data.snapshot) setSnapshot(data.snapshot);
      if (data.historyMarkdown) setHistoryMarkdown(data.historyMarkdown);
    } catch {
      // Keep UI interactive
    } finally {
      setLoadingBaseline(false);
    }
  }, []);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const isSetup = config?.passcodeSource === 'unclaimed';

    if (!passcodeInput.trim()) {
      setAuthError('Please enter an admin passcode.');
      return;
    }
    if (isSetup && passcodeInput.trim().length < 8) {
      setAuthError('Initial passcode must be at least 8 characters.');
      return;
    }
    if (isSetup && passcodeInput !== confirmPasscodeInput) {
      setAuthError('Passcodes do not match.');
      return;
    }

    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passcode: passcodeInput,
          setupMode: isSetup,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        token?: string;
        config?: AdminConfigStatus;
        error?: string;
      };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setPasscodeInput('');
      setConfirmPasscodeInput('');
      if (data.config) setConfig(data.config);
      setToken(data.token);
      void loadBaseline(data.token);
    } catch {
      setAuthError('Network error while authenticating.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleFetchGoogleData = async () => {
    if (!token) return;
    setFetchingGoogle(true);
    setBannerMessage(null);
    try {
      const res = await fetch('/api/admin/analytics', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ days: dateWindow }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = (await res.json()) as {
        ok?: boolean;
        snapshot?: AnalyticsSnapshot;
        config?: AdminConfigStatus;
        error?: string;
      };
      if (!res.ok || !data.snapshot) {
        setBannerMessage({
          type: 'error',
          text: data.error || 'Failed to fetch data from Google Cloud Console APIs.',
        });
        return;
      }
      setSnapshot(data.snapshot);
      if (data.config) setConfig(data.config);
      setBannerMessage({
        type: data.snapshot.warnings?.length ? 'info' : 'success',
        text: data.snapshot.warnings?.length
          ? `Fetched live data (${data.snapshot.dateRange.startDate} to ${data.snapshot.dateRange.endDate}). Note: ${data.snapshot.warnings.join(' ')}`
          : `Fetched fresh GSC + GA4 data for ${data.snapshot.dateRange.startDate} to ${data.snapshot.dateRange.endDate}. Ready to push to GitHub.`,
      });
    } catch {
      setBannerMessage({
        type: 'error',
        text: 'Network error while querying Google Analytics / Search Console APIs.',
      });
    } finally {
      setFetchingGoogle(false);
    }
  };

  const handlePushToGitHub = async () => {
    if (!token || !snapshot) return;
    setPushingGithub(true);
    setBannerMessage(null);
    try {
      const res = await fetch('/api/admin/github/push', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          snapshot,
          note: commitNote.trim() || undefined,
        }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = (await res.json()) as {
        ok?: boolean;
        commitSha?: string;
        commitUrl?: string;
        filesCommitted?: string[];
        error?: string;
      };
      if (!res.ok || !data.commitSha) {
        setBannerMessage({
          type: 'error',
          text: data.error || 'GitHub push failed.',
        });
        return;
      }
      setCommitNote('');
      setBannerMessage({
        type: 'success',
        text: `Pushed ${data.filesCommitted?.length || 0} files to GitHub (${data.commitSha.slice(0, 7)}). Pull in AI Studio or review directly on GitHub.`,
        linkUrl: data.commitUrl,
        linkLabel: 'View Commit',
      });
    } catch {
      setBannerMessage({
        type: 'error',
        text: 'Network error while pushing snapshot to GitHub.',
      });
    } finally {
      setPushingGithub(false);
    }
  };

  const handlePullFromGitHub = async () => {
    if (!token) return;
    setPullingGithub(true);
    setBannerMessage(null);
    try {
      const res = await fetch('/api/admin/github/pull', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = (await res.json()) as {
        ok?: boolean;
        snapshot?: AnalyticsSnapshot | null;
        historyMarkdown?: string | null;
        commits?: GitHubCommitSummary[];
        error?: string;
      };
      if (!res.ok) {
        setBannerMessage({
          type: 'error',
          text: data.error || 'GitHub pull failed.',
        });
        return;
      }
      if (data.snapshot) setSnapshot(data.snapshot);
      if (data.historyMarkdown) setHistoryMarkdown(data.historyMarkdown);
      if (data.commits) setCommits(data.commits);
      setBannerMessage({
        type: 'success',
        text: data.snapshot
          ? `Pulled latest GitHub analytics snapshot (${data.snapshot.dateRange.startDate} to ${data.snapshot.dateRange.endDate}) and ${data.commits?.length || 0} recent commits.`
          : `Synced history log and ${data.commits?.length || 0} commits from GitHub.`,
      });
    } catch {
      setBannerMessage({
        type: 'error',
        text: 'Network error while pulling analytics from GitHub.',
      });
    } finally {
      setPullingGithub(false);
    }
  };

  const handleCopyForAiStudio = async () => {
    if (!snapshot) return;
    const lines: string[] = [
      `# toolimg.online Fresh Analytics Report (${snapshot.dateRange.startDate} to ${snapshot.dateRange.endDate})`,
      `Source: ${snapshot.source} | Generated: ${snapshot.generatedAt}`,
      '',
    ];
    if (snapshot.gsc) {
      lines.push(
        `## GSC Totals (${snapshot.gsc.siteUrl})`,
        `Clicks: ${snapshot.gsc.totals.clicks} | Impressions: ${snapshot.gsc.totals.impressions} | CTR: ${formatPct(snapshot.gsc.totals.ctr)} | Avg Pos: ${snapshot.gsc.totals.position.toFixed(2)}`,
        '',
        'Top Pages (GSC):',
        ...snapshot.gsc.pages
          .slice(0, 15)
          .map(
            (p) =>
              `- ${shortenUrl(p.page)} | clicks=${p.clicks}, impr=${p.impressions}, ctr=${formatPct(p.ctr)}, pos=${p.position.toFixed(1)}`
          ),
        '',
        'Top Queries (GSC):',
        ...snapshot.gsc.queries
          .slice(0, 20)
          .map(
            (q) =>
              `- "${q.query}" | clicks=${q.clicks}, impr=${q.impressions}, ctr=${formatPct(q.ctr)}, pos=${q.position.toFixed(1)}`
          ),
        ''
      );
    }
    if (snapshot.ga4) {
      lines.push(
        `## GA4 Totals (${snapshot.ga4.propertyId})`,
        `Users: ${snapshot.ga4.totals.activeUsers} | Sessions: ${snapshot.ga4.totals.sessions} | Views: ${snapshot.ga4.totals.screenPageViews} | Engagement: ${formatPct(snapshot.ga4.totals.engagementRate)} | Bounce: ${formatPct(snapshot.ga4.totals.bounceRate)}`,
        '',
        'Top Landing Pages (GA4):',
        ...snapshot.ga4.landingPages
          .slice(0, 15)
          .map(
            (lp) =>
              `- ${lp.landingPage} | sessions=${lp.sessions}, users=${lp.activeUsers}, views=${lp.screenPageViews}, bounce=${formatPct(lp.bounceRate)}, avgTime=${formatDuration(lp.averageSessionDuration)}`
          ),
        ''
      );
    }
    lines.push(
      '## Performing Well:',
      ...snapshot.diagnostics.performing.map((d) => `- ${d.title} (${d.metric}): ${d.detail}`),
      '',
      '## Needs Attention:',
      ...snapshot.diagnostics.notPerforming.map((d) => `- ${d.title} (${d.metric}): ${d.detail}`)
    );

    await navigator.clipboard.writeText(lines.join('\n'));
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const handleDownloadJson = () => {
    if (!snapshot) return;
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `toolimg-analytics-${snapshot.dateRange.startDate}_to_${snapshot.dateRange.endDate}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredPages = useMemo(() => {
    const rows = snapshot?.gsc?.pages ?? [];
    const q = tableFilter.trim().toLowerCase();
    return q ? rows.filter((r) => r.page.toLowerCase().includes(q)) : rows;
  }, [snapshot, tableFilter]);

  const filteredQueries = useMemo(() => {
    const rows = snapshot?.gsc?.queries ?? [];
    const q = tableFilter.trim().toLowerCase();
    return q ? rows.filter((r) => r.query.toLowerCase().includes(q)) : rows;
  }, [snapshot, tableFilter]);

  const filteredGa4Pages = useMemo(() => {
    const rows = snapshot?.ga4?.landingPages ?? [];
    const q = tableFilter.trim().toLowerCase();
    return q
      ? rows.filter((r) => r.landingPage.toLowerCase().includes(q))
      : rows;
  }, [snapshot, tableFilter]);

  const chartSeries = useMemo(() => {
    const daily = snapshot?.gsc?.daily ?? [];
    if (daily.length <= 45) return daily;
    // Sample evenly or show last 45 days for crisp dense chart readability
    return daily.slice(-45);
  }, [snapshot]);

  const maxImpr = useMemo(() => {
    return Math.max(1, ...chartSeries.map((d) => d.impressions));
  }, [chartSeries]);

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4">
        <div className="flex items-center gap-3 text-sm font-medium text-[#475569]">
          <Loader2 className="h-4 w-4 animate-spin text-[#EA580C]" />
          <span>Initializing Admin Analytics Console...</span>
        </div>
      </div>
    );
  }

  if (!token) {
    const isSetup = config?.passcodeSource === 'unclaimed';

    return (
      <div className="flex min-h-screen flex-col justify-between bg-[#F8FAFC] px-4 py-8">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
          <Link
            href="/"
            className="font-[family-name:var(--font-space-mono)] text-sm font-bold tracking-tight text-[#0F172A]"
          >
            TOOL<span className="text-[#EA580C]">IMG</span>
            <span className="ml-2 font-[family-name:var(--font-display)] text-xs font-medium text-[#64748B]">
              / Admin Console
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] hover:text-[#0F172A]"
          >
            <span>Return to Site</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mx-auto w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-7">
          <div className="flex items-center gap-2.5 text-xs font-semibold text-[#EA580C]">
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span>
              {isSetup ? 'Initial Admin Setup' : 'Protected Analytics Workspace'}
            </span>
          </div>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#0F172A]">
            {isSetup
              ? 'Claim Admin Panel Passcode'
              : 'Sign In to Admin Analytics'}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
            {isSetup
              ? 'Set an initial admin passcode to protect GSC, GA4, and GitHub sync routes. Configuring ADMIN_PANEL_PASSCODE in server secrets overrides this automatically.'
              : 'Enter your server-verified admin passcode to fetch live Search Console & GA4 metrics and sync snapshots with GitHub.'}
          </p>

          <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-passcode"
                className="block text-xs font-semibold text-[#0F172A]"
              >
                {isSetup ? 'Create Admin Passcode (min 8 chars)' : 'Admin Passcode'}
              </label>
              <input
                id="admin-passcode"
                type="password"
                autoComplete={isSetup ? 'new-password' : 'current-password'}
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="••••••••••••"
                className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] focus:border-[#EA580C] focus:bg-white focus:outline-none"
              />
            </div>

            {isSetup && (
              <div>
                <label
                  htmlFor="admin-passcode-confirm"
                  className="block text-xs font-semibold text-[#0F172A]"
                >
                  Confirm Passcode
                </label>
                <input
                  id="admin-passcode-confirm"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPasscodeInput}
                  onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                  placeholder="••••••••••••"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                />
              </div>
            )}

            {authError && (
              <p className="text-xs font-medium text-[#DC2626]" role="alert">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authSubmitting}
              className="btn-orange-gradient flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold disabled:opacity-60"
            >
              {authSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <KeyRound className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {authSubmitting
                  ? 'Verifying...'
                  : isSetup
                  ? 'Set Passcode & Open Console'
                  : 'Unlock Admin Panel'}
              </span>
            </button>
          </form>

          <div className="mt-5 border-t border-[#F1F5F9] pt-4 text-xs text-[#64748B]">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>Google API: {config?.googleConfigured ? 'Ready' : 'Pending Secret'}</span>
              <span aria-hidden="true">·</span>
              <span>GA4: {config?.ga4Configured ? 'Ready' : 'Pending ID'}</span>
              <span aria-hidden="true">·</span>
              <span>GitHub: {config?.githubConfigured ? 'Ready' : 'Pending Token'}</span>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-[#94A3B8]">
          Private operational route · Noindex enforced · Credentials stay strictly in server environment variables
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Bar Contract: Breadcrumb + Date Controls + Primary Actions */}
      <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2 text-sm whitespace-nowrap shrink-0">
            <Link
              href="/"
              className="font-[family-name:var(--font-space-mono)] font-bold text-[#0F172A] hover:text-[#EA580C]"
            >
              TOOL<span className="text-[#EA580C]">IMG</span>
            </Link>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              /
            </span>
            <span className="font-[family-name:var(--font-display)] font-semibold text-[#334155]">
              Admin Analytics Console
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Segmented Date Range Selector */}
            <div
              className="flex items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5"
              role="group"
              aria-label="Date window"
            >
              {DATE_WINDOWS.map((w) => (
                <button
                  key={w.value}
                  type="button"
                  onClick={() => setDateWindow(w.value)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    dateWindow === w.value
                      ? 'bg-white text-[#0F172A] shadow-2xs'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  {w.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleFetchGoogleData}
              disabled={fetchingGoogle}
              className="btn-orange-gradient inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 text-xs font-semibold disabled:opacity-60"
            >
              {fetchingGoogle ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{fetchingGoogle ? 'Fetching...' : 'Fetch GSC + GA4'}</span>
            </button>

            <button
              type="button"
              onClick={handlePullFromGitHub}
              disabled={pullingGithub}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC] disabled:opacity-60"
            >
              {pullingGithub ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>Pull GitHub</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setToken(null);
                setBannerMessage(null);
              }}
              aria-label="Sign out of Admin Console"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs font-medium text-[#64748B] hover:text-[#0F172A]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Lock</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] space-y-6 px-4 py-6 sm:px-6">
        {/* Clean Unboxed Integration Readiness Bar + Collapsible Setup Guide */}
        <section className="rounded-xl border border-[#E2E8F0] bg-white px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
                <ShieldCheck className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                <span>Server Secret Status</span>
              </span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  config?.googleConfigured
                    ? 'font-medium text-[#16A34A]'
                    : 'font-medium text-[#D97706]'
                }
              >
                Google Cloud API:{' '}
                {config?.googleConfigured
                  ? config.googleAuthMode === 'service_account'
                    ? 'Service Account Ready'
                    : 'OAuth Refresh Ready'
                  : 'Missing GOOGLE_SERVICE_ACCOUNT_JSON'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#334155]">
                GSC: {config?.gscSiteUrl || 'sc-domain:toolimg.online'}
              </span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  config?.ga4Configured
                    ? 'font-medium text-[#16A34A]'
                    : 'font-medium text-[#D97706]'
                }
              >
                GA4: {config?.ga4PropertyLabel || 'Missing GA4_PROPERTY_ID'}
              </span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  config?.githubConfigured
                    ? 'font-medium text-[#16A34A]'
                    : 'font-medium text-[#D97706]'
                }
              >
                GitHub:{' '}
                {config?.githubConfigured
                  ? `${config.githubRepo} (${config.githubBranch})`
                  : 'Missing GITHUB_TOKEN / GITHUB_REPO'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowSetupGuide((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#EA580C] hover:underline"
            >
              <span>Cloudflare &amp; Google Setup Checklist</span>
              {showSetupGuide ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {showSetupGuide && (
            <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#F1F5F9] pt-4 text-xs leading-relaxed text-[#475569] md:grid-cols-3">
              <div>
                <p className="font-semibold text-[#0F172A]">
                  1. Google Cloud Console (Free APIs)
                </p>
                <p className="mt-1">
                  Enable <strong>Google Search Console API</strong> and{' '}
                  <strong>Google Analytics Data API</strong> in your Google Cloud project. Create a
                  Service Account + JSON key, then add that Service Account email as{' '}
                  <strong>Restricted/Full User</strong> in Search Console and{' '}
                  <strong>Viewer</strong> in GA4 Property Access Management.
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#0F172A]">
                  2. Server Environment Variables
                </p>
                <p className="mt-1">
                  Add <code className="font-mono">ADMIN_PANEL_PASSCODE</code>,{' '}
                  <code className="font-mono">GOOGLE_SERVICE_ACCOUNT_JSON</code>,{' '}
                  <code className="font-mono">GSC_SITE_URL</code>,{' '}
                  <code className="font-mono">GA4_PROPERTY_ID</code>,{' '}
                  <code className="font-mono">GITHUB_TOKEN</code>, and{' '}
                  <code className="font-mono">GITHUB_REPO</code> in Cloudflare Worker Secrets /
                  AI Studio Secrets (never exposed to browser).
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#0F172A]">
                  3. Daily GitHub Sync Loop
                </p>
                <p className="mt-1">
                  Click <strong>Fetch GSC + GA4</strong>, then click{' '}
                  <strong>Push to GitHub</strong> to commit raw CSVs,{' '}
                  <code className="font-mono">analytics/snapshots/latest.json</code>, and an updated{' '}
                  <code className="font-mono">analytics/gsc/GSC_PERFORMANCE_HISTORY.md</code>. Click{' '}
                  <strong>Pull GitHub</strong> anytime to load the latest remote commit back here.
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Action & Status Banner */}
        {bannerMessage && (
          <div
            role="status"
            className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium ${
              bannerMessage.type === 'success'
                ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#166534]'
                : bannerMessage.type === 'error'
                ? 'border-[#FECACA] bg-[#FEF2F2] text-[#991B1B]'
                : 'border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]'
            }`}
          >
            <div className="flex items-center gap-2">
              {bannerMessage.type === 'success' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A34A]" />
              ) : (
                <AlertTriangle className="h-4 w-4 shrink-0" />
              )}
              <span>{bannerMessage.text}</span>
            </div>
            {bannerMessage.linkUrl && (
              <a
                href={bannerMessage.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold underline"
              >
                <span>{bannerMessage.linkLabel || 'Open'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}

        {/* GitHub Push & AI Studio Sync Toolbar */}
        <section className="flex flex-col gap-3 rounded-xl border border-[#E2E8F0] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
              <GitBranch className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
              <span>GitHub Data Sync</span>
            </div>
            <input
              type="text"
              value={commitNote}
              onChange={(e) => setCommitNote(e.target.value)}
              placeholder="Optional commit note (e.g. Post-Hindi OCR CTA update)"
              className="h-9 min-w-[240px] flex-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs text-[#0F172A] focus:border-[#EA580C] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePushToGitHub}
              disabled={pushingGithub || !snapshot}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0F172A] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B] disabled:opacity-50"
            >
              {pushingGithub ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <UploadCloud className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{pushingGithub ? 'Pushing...' : 'Push to GitHub'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyForAiStudio}
              disabled={!snapshot}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs font-semibold text-[#334155] hover:bg-[#F8FAFC] disabled:opacity-50"
            >
              {copiedPrompt ? (
                <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedPrompt ? 'Copied Summary' : 'Copy AI Studio Brief'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadJson}
              disabled={!snapshot}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs font-semibold text-[#334155] hover:bg-[#F8FAFC] disabled:opacity-50"
            >
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export JSON</span>
            </button>
          </div>
        </section>

        {/* Active Dataset Context */}
        {snapshot && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#0F172A]">
                Active Window: {snapshot.dateRange.startDate} to {snapshot.dateRange.endDate}
              </span>
              <span aria-hidden="true">·</span>
              <span>{snapshot.dateRange.days} days</span>
              <span aria-hidden="true">·</span>
              <span>
                Source:{' '}
                {snapshot.source === 'live_api'
                  ? 'Live Google APIs'
                  : snapshot.source === 'github_pull'
                  ? 'GitHub Pulled Snapshot'
                  : 'Repo Baseline Archive'}
              </span>
            </div>
            <span className="font-mono text-[11px]">
              Updated {new Date(snapshot.generatedAt).toLocaleString()}
            </span>
          </div>
        )}

        {/* 4-Column KPI Grid */}
        {loadingBaseline && !snapshot ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                className="h-28 animate-pulse rounded-xl border border-[#E2E8F0] bg-white"
              />
            ))}
          </div>
        ) : (
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
              <p className="text-xs font-medium text-[#64748B]">GSC Total Clicks</p>
              <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#0F172A]">
                {snapshot?.gsc ? formatNum(snapshot.gsc.totals.clicks) : '—'}
              </p>
              <p className="mt-1.5 font-mono text-xs tabular-nums text-[#64748B]">
                CTR {snapshot?.gsc ? formatPct(snapshot.gsc.totals.ctr) : '—'}
              </p>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
              <p className="text-xs font-medium text-[#64748B]">GSC Impressions</p>
              <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#0F172A]">
                {snapshot?.gsc ? formatNum(snapshot.gsc.totals.impressions) : '—'}
              </p>
              <p className="mt-1.5 font-mono text-xs tabular-nums text-[#64748B]">
                Avg Pos {snapshot?.gsc ? snapshot.gsc.totals.position.toFixed(1) : '—'}
              </p>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
              <p className="text-xs font-medium text-[#64748B]">GA4 Active Users</p>
              <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#0F172A]">
                {snapshot?.ga4 ? formatNum(snapshot.ga4.totals.activeUsers) : '—'}
              </p>
              <p className="mt-1.5 font-mono text-xs tabular-nums text-[#64748B]">
                {snapshot?.ga4
                  ? `${formatNum(snapshot.ga4.totals.screenPageViews)} views · ${formatNum(snapshot.ga4.totals.sessions)} sessions`
                  : 'Set GA4_PROPERTY_ID & click Fetch'}
              </p>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
              <p className="text-xs font-medium text-[#64748B]">GA4 Engagement / Bounce</p>
              <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#0F172A]">
                {snapshot?.ga4 ? formatPct(snapshot.ga4.totals.engagementRate) : '—'}
              </p>
              <p className="mt-1.5 font-mono text-xs tabular-nums text-[#64748B]">
                {snapshot?.ga4
                  ? `Bounce ${formatPct(snapshot.ga4.totals.bounceRate)} · ${formatDuration(snapshot.ga4.totals.averageSessionDuration)} avg`
                  : 'Awaiting live GA4 fetch'}
              </p>
            </div>
          </section>
        )}

        {/* Daily Impressions & Clicks Trend Chart */}
        {chartSeries.length > 0 && (
          <section className="rounded-xl border border-[#E2E8F0] bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
                <h2 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#0F172A]">
                  Daily Search Impressions &amp; Clicks (Last {chartSeries.length} Days)
                </h2>
              </div>
              <div className="font-mono text-xs tabular-nums text-[#64748B]">
                {hoveredDateIdx !== null && chartSeries[hoveredDateIdx] ? (
                  <span className="font-semibold text-[#0F172A]">
                    {chartSeries[hoveredDateIdx].date} ·{' '}
                    {chartSeries[hoveredDateIdx].impressions} impr ·{' '}
                    {chartSeries[hoveredDateIdx].clicks} clicks · Pos{' '}
                    {chartSeries[hoveredDateIdx].position.toFixed(1)}
                  </span>
                ) : (
                  <span>Hover bars for exact daily metrics</span>
                )}
              </div>
            </div>

            <div className="mt-5 flex h-40 items-end gap-1 border-b border-[#E2E8F0] pb-1">
              {chartSeries.map((day, idx) => {
                const heightPct = Math.max(4, Math.round((day.impressions / maxImpr) * 100));
                const hasClick = day.clicks > 0;
                return (
                  <div
                    key={day.date}
                    onMouseEnter={() => setHoveredDateIdx(idx)}
                    onMouseLeave={() => setHoveredDateIdx(null)}
                    className="group relative flex h-full flex-1 flex-col items-center justify-end"
                  >
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full min-w-[3px] rounded-t-xs transition-colors ${
                        hasClick
                          ? 'bg-[#EA580C]'
                          : 'bg-[#CBD5E1] group-hover:bg-[#94A3B8]'
                      }`}
                    />
                  </div>
                );
              })}
            </div>
            <div className="mt-2 flex items-center justify-between font-mono text-[11px] tabular-nums text-[#64748B]">
              <span>{chartSeries[0]?.date}</span>
              <span>Orange bars indicate days with organic clicks</span>
              <span>{chartSeries[chartSeries.length - 1]?.date}</span>
            </div>
          </section>
        )}

        {/* Automated Diagnostics: What Is Performing vs What Needs Attention */}
        {snapshot && (
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
              <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                  <h2 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#0F172A]">
                    What Is Performing Well
                  </h2>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#16A34A]">
                  {snapshot.diagnostics.performing.length} signals
                </span>
              </div>
              {snapshot.diagnostics.performing.length === 0 ? (
                <p className="py-6 text-xs text-[#64748B]">
                  No positive conversion signals found in this window yet.
                </p>
              ) : (
                <ul className="divide-y divide-[#F1F5F9]">
                  {snapshot.diagnostics.performing.map((item) => (
                    <li key={item.id} className="py-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-xs font-semibold text-[#0F172A]">{item.title}</p>
                        <span className="font-mono text-[11px] font-semibold tabular-nums text-[#16A34A]">
                          {item.source} · {item.metric}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#64748B]">{item.detail}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
              <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                  <h2 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#0F172A]">
                    What Is Not Performing / Leaks
                  </h2>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#DC2626]">
                  {snapshot.diagnostics.notPerforming.length} alerts
                </span>
              </div>
              {snapshot.diagnostics.notPerforming.length === 0 ? (
                <p className="py-6 text-xs text-[#64748B]">
                  No critical SEO or bounce leaks detected in this snapshot.
                </p>
              ) : (
                <ul className="divide-y divide-[#F1F5F9]">
                  {snapshot.diagnostics.notPerforming.map((item) => (
                    <li key={item.id} className="py-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-xs font-semibold text-[#0F172A]">{item.title}</p>
                        <span className="font-mono text-[11px] font-semibold tabular-nums text-[#DC2626]">
                          {item.source} · {item.metric}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#64748B]">{item.detail}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        )}

        {/* Dense Tabbed Data Explorer */}
        <section className="rounded-xl border border-[#E2E8F0] bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] px-5 py-3.5">
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F1F5F9] p-1">
              {(
                [
                  { id: 'pages', label: 'GSC Pages' },
                  { id: 'queries', label: 'GSC Queries' },
                  { id: 'ga4', label: 'GA4 Pages & Sources' },
                  { id: 'geo_device', label: 'Countries & Devices' },
                  { id: 'github', label: 'GitHub History' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeTab === tab.id
                      ? 'bg-white text-[#0F172A] shadow-2xs'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab !== 'github' && (
              <div className="relative min-w-[220px]">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={tableFilter}
                  onChange={(e) => setTableFilter(e.target.value)}
                  placeholder="Filter URLs or queries..."
                  className="h-9 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] pr-3 pl-8 text-xs text-[#0F172A] focus:border-[#EA580C] focus:bg-white focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Tab: GSC Pages */}
          {activeTab === 'pages' && (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-semibold text-[#64748B]">
                    <th className="px-5 py-3">Page URL</th>
                    <th className="px-4 py-3 text-right">Clicks</th>
                    <th className="px-4 py-3 text-right">Impressions</th>
                    <th className="px-4 py-3 text-right">CTR</th>
                    <th className="px-5 py-3 text-right">Avg Position</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {filteredPages.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-5 py-10 text-center text-[#64748B]">
                        No matching pages found.
                      </td>
                    </tr>
                  ) : (
                    filteredPages.slice(0, 80).map((row) => (
                      <tr key={row.page} className="hover:bg-[#F8FAFC]">
                        <td className="max-w-md truncate px-5 py-2.5 font-mono text-[#0F172A]">
                          {row.page}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono font-semibold tabular-nums text-[#0F172A]">
                          {row.clicks}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono tabular-nums text-[#475569]">
                          {row.impressions}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono tabular-nums text-[#475569]">
                          {formatPct(row.ctr)}
                        </td>
                        <td className="px-5 py-2.5 text-right font-mono tabular-nums text-[#475569]">
                          {row.position.toFixed(1)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Tab: GSC Queries */}
          {activeTab === 'queries' && (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-semibold text-[#64748B]">
                    <th className="px-5 py-3">Search Query</th>
                    <th className="px-4 py-3 text-right">Clicks</th>
                    <th className="px-4 py-3 text-right">Impressions</th>
                    <th className="px-4 py-3 text-right">CTR</th>
                    <th className="px-5 py-3 text-right">Avg Position</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {filteredQueries.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-5 py-10 text-center text-[#64748B]">
                        No matching queries found.
                      </td>
                    </tr>
                  ) : (
                    filteredQueries.slice(0, 100).map((row) => (
                      <tr key={row.query} className="hover:bg-[#F8FAFC]">
                        <td className="px-5 py-2.5 font-medium text-[#0F172A]">
                          {row.query}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono font-semibold tabular-nums text-[#0F172A]">
                          {row.clicks}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono tabular-nums text-[#475569]">
                          {row.impressions}
                        </td>
                        <td className="px-4 py-2.5 text-right font-mono tabular-nums text-[#475569]">
                          {formatPct(row.ctr)}
                        </td>
                        <td className="px-5 py-2.5 text-right font-mono tabular-nums text-[#475569]">
                          {row.position.toFixed(1)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Tab: GA4 Landing Pages & Sources */}
          {activeTab === 'ga4' && (
            <div className="p-5">
              {!snapshot?.ga4 ? (
                <div className="py-10 text-center">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    No GA4 Data Loaded Yet
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Configure <code className="font-mono">GA4_PROPERTY_ID</code> and Google
                    Service Account secrets, then click <strong>Fetch GSC + GA4</strong>.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="overflow-x-auto lg:col-span-8">
                    <h3 className="mb-2 text-xs font-bold text-[#0F172A]">
                      Landing Pages Performance
                    </h3>
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-semibold text-[#64748B]">
                          <th className="px-3 py-2.5">Landing Page</th>
                          <th className="px-3 py-2.5 text-right">Sessions</th>
                          <th className="px-3 py-2.5 text-right">Users</th>
                          <th className="px-3 py-2.5 text-right">Bounce</th>
                          <th className="px-3 py-2.5 text-right">Avg Time</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F1F5F9]">
                        {filteredGa4Pages.slice(0, 50).map((lp) => (
                          <tr key={lp.landingPage} className="hover:bg-[#F8FAFC]">
                            <td className="max-w-xs truncate px-3 py-2 font-mono text-[#0F172A]">
                              {lp.landingPage}
                            </td>
                            <td className="px-3 py-2 text-right font-mono font-semibold tabular-nums">
                              {lp.sessions}
                            </td>
                            <td className="px-3 py-2 text-right font-mono tabular-nums text-[#475569]">
                              {lp.activeUsers}
                            </td>
                            <td className="px-3 py-2 text-right font-mono tabular-nums text-[#475569]">
                              {formatPct(lp.bounceRate)}
                            </td>
                            <td className="px-3 py-2 text-right font-mono tabular-nums text-[#475569]">
                              {formatDuration(lp.averageSessionDuration)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="overflow-x-auto lg:col-span-4">
                    <h3 className="mb-2 text-xs font-bold text-[#0F172A]">
                      Traffic Sources / Mediums
                    </h3>
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-semibold text-[#64748B]">
                          <th className="px-3 py-2.5">Source / Medium</th>
                          <th className="px-3 py-2.5 text-right">Sessions</th>
                          <th className="px-3 py-2.5 text-right">Engaged</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F1F5F9]">
                        {snapshot.ga4.sources.slice(0, 20).map((src) => (
                          <tr key={src.sourceMedium} className="hover:bg-[#F8FAFC]">
                            <td className="max-w-[180px] truncate px-3 py-2 text-[#0F172A]">
                              {src.sourceMedium}
                            </td>
                            <td className="px-3 py-2 text-right font-mono font-semibold tabular-nums">
                              {src.sessions}
                            </td>
                            <td className="px-3 py-2 text-right font-mono tabular-nums text-[#475569]">
                              {formatPct(src.engagementRate)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab: Countries & Devices */}
          {activeTab === 'geo_device' && (
            <div className="grid grid-cols-1 gap-6 p-5 lg:grid-cols-2">
              <div className="overflow-x-auto">
                <h3 className="mb-2 text-xs font-bold text-[#0F172A]">
                  Top Countries (GSC)
                </h3>
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-semibold text-[#64748B]">
                      <th className="px-3 py-2.5">Country</th>
                      <th className="px-3 py-2.5 text-right">Clicks</th>
                      <th className="px-3 py-2.5 text-right">Impressions</th>
                      <th className="px-3 py-2.5 text-right">Pos</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9]">
                    {(snapshot?.gsc?.countries ?? []).slice(0, 25).map((c) => (
                      <tr key={c.country} className="hover:bg-[#F8FAFC]">
                        <td className="px-3 py-2 font-medium text-[#0F172A]">{c.country}</td>
                        <td className="px-3 py-2 text-right font-mono font-semibold tabular-nums">
                          {c.clicks}
                        </td>
                        <td className="px-3 py-2 text-right font-mono tabular-nums text-[#475569]">
                          {c.impressions}
                        </td>
                        <td className="px-3 py-2 text-right font-mono tabular-nums text-[#475569]">
                          {c.position.toFixed(1)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="overflow-x-auto">
                <h3 className="mb-2 text-xs font-bold text-[#0F172A]">
                  Devices Breakdown (GSC)
                </h3>
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-semibold text-[#64748B]">
                      <th className="px-3 py-2.5">Device</th>
                      <th className="px-3 py-2.5 text-right">Clicks</th>
                      <th className="px-3 py-2.5 text-right">Impressions</th>
                      <th className="px-3 py-2.5 text-right">CTR</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9]">
                    {(snapshot?.gsc?.devices ?? []).map((d) => (
                      <tr key={d.device} className="hover:bg-[#F8FAFC]">
                        <td className="px-3 py-2 font-medium capitalize text-[#0F172A]">
                          {d.device}
                        </td>
                        <td className="px-3 py-2 text-right font-mono font-semibold tabular-nums">
                          {d.clicks}
                        </td>
                        <td className="px-3 py-2 text-right font-mono tabular-nums text-[#475569]">
                          {d.impressions}
                        </td>
                        <td className="px-3 py-2 text-right font-mono tabular-nums text-[#475569]">
                          {formatPct(d.ctr)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab: GitHub History & Commits */}
          {activeTab === 'github' && (
            <div className="grid grid-cols-1 gap-6 p-5 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-[#0F172A]">
                    Recent GitHub Analytics Commits
                  </h3>
                  <button
                    type="button"
                    onClick={handlePullFromGitHub}
                    className="text-xs font-semibold text-[#EA580C] hover:underline"
                  >
                    Refresh
                  </button>
                </div>
                {commits.length === 0 ? (
                  <p className="text-xs text-[#64748B]">
                    Click <strong>Pull GitHub</strong> to inspect remote analytics commits.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#F1F5F9] rounded-lg border border-[#E2E8F0]">
                    {commits.map((c) => (
                      <li key={c.sha} className="px-3.5 py-2.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#0F172A]">
                            <GitCommitHorizontal className="h-3.5 w-3.5 text-[#EA580C]" />
                            <span>{c.shortSha}</span>
                          </span>
                          <a
                            href={c.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#EA580C] hover:underline"
                          >
                            <span>GitHub</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                        <p className="mt-1 font-medium text-[#334155]">{c.message}</p>
                        <p className="mt-0.5 text-[11px] text-[#64748B]">
                          {c.author} · {c.date ? new Date(c.date).toLocaleString() : ''}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="space-y-2 lg:col-span-7">
                <h3 className="text-xs font-bold text-[#0F172A]">
                  analytics/gsc/GSC_PERFORMANCE_HISTORY.md
                </h3>
                <pre className="max-h-[420px] overflow-auto rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 font-mono text-[11px] leading-relaxed whitespace-pre-wrap text-[#334155]">
                  {historyMarkdown || 'No historical markdown log loaded yet.'}
                </pre>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
