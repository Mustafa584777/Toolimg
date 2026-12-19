export interface GscDailyRow {
  date: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface GscQueryRow {
  query: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface GscPageRow {
  page: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface GscCountryRow {
  country: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface GscDeviceRow {
  device: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface GscReportData {
  siteUrl: string;
  totals: {
    clicks: number;
    impressions: number;
    ctr: number;
    position: number;
  };
  daily: GscDailyRow[];
  queries: GscQueryRow[];
  pages: GscPageRow[];
  countries: GscCountryRow[];
  devices: GscDeviceRow[];
}

export interface Ga4DailyRow {
  date: string;
  activeUsers: number;
  sessions: number;
  screenPageViews: number;
  engagedSessions: number;
  bounceRate: number;
  averageSessionDuration: number;
}

export interface Ga4LandingPageRow {
  landingPage: string;
  sessions: number;
  activeUsers: number;
  screenPageViews: number;
  bounceRate: number;
  averageSessionDuration: number;
}

export interface Ga4SourceRow {
  sourceMedium: string;
  sessions: number;
  activeUsers: number;
  engagementRate: number;
}

export interface Ga4CountryRow {
  country: string;
  activeUsers: number;
  sessions: number;
}

export interface Ga4DeviceRow {
  device: string;
  activeUsers: number;
  sessions: number;
  bounceRate: number;
}

export interface Ga4ReportData {
  propertyId: string;
  totals: {
    activeUsers: number;
    sessions: number;
    screenPageViews: number;
    engagedSessions: number;
    engagementRate: number;
    bounceRate: number;
    averageSessionDuration: number;
  };
  daily: Ga4DailyRow[];
  landingPages: Ga4LandingPageRow[];
  sources: Ga4SourceRow[];
  countries: Ga4CountryRow[];
  devices: Ga4DeviceRow[];
}

export interface DiagnosticInsight {
  id: string;
  title: string;
  metric: string;
  detail: string;
  source: 'GSC' | 'GA4' | 'Combined';
}

export interface AnalyticsSnapshot {
  snapshotId: string;
  generatedAt: string;
  source: 'live_api' | 'github_pull' | 'repo_baseline';
  dateRange: {
    startDate: string;
    endDate: string;
    days: number;
  };
  gsc: GscReportData | null;
  ga4: Ga4ReportData | null;
  diagnostics: {
    performing: DiagnosticInsight[];
    notPerforming: DiagnosticInsight[];
  };
  warnings?: string[];
}

export interface AdminConfigStatus {
  passcodeSource: 'env' | 'claimed' | 'unclaimed';
  googleConfigured: boolean;
  googleAuthMode: 'service_account' | 'oauth_refresh' | 'none';
  gscSiteUrl: string;
  ga4Configured: boolean;
  ga4PropertyLabel: string | null;
  githubConfigured: boolean;
  githubRepo: string | null;
  githubBranch: string;
}

export interface GitHubCommitSummary {
  sha: string;
  shortSha: string;
  message: string;
  date: string;
  author: string;
  url: string;
}
