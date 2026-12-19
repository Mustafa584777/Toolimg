import crypto from 'node:crypto';
import type {
  AnalyticsSnapshot,
  Ga4CountryRow,
  Ga4DailyRow,
  Ga4DeviceRow,
  Ga4LandingPageRow,
  Ga4ReportData,
  Ga4SourceRow,
  GscCountryRow,
  GscDailyRow,
  GscDeviceRow,
  GscPageRow,
  GscQueryRow,
  GscReportData,
} from '@/lib/admin-types';
import { computeSiteDiagnostics } from '@/lib/gsc-archive-parser';

interface ServiceAccountCreds {
  client_email: string;
  private_key: string;
  token_uri?: string;
}

const GOOGLE_SCOPES = [
  'https://www.googleapis.com/auth/webmasters.readonly',
  'https://www.googleapis.com/auth/analytics.readonly',
].join(' ');

function formatIsoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function formatGa4Date(yyyymmdd: string): string {
  if (/^\d{8}$/.test(yyyymmdd)) {
    return `${yyyymmdd.slice(0, 4)}-${yyyymmdd.slice(4, 6)}-${yyyymmdd.slice(6, 8)}`;
  }
  return yyyymmdd;
}

function parseServiceAccountJson(raw: string): ServiceAccountCreds {
  const trimmed = raw.trim();
  const jsonText = trimmed.startsWith('{')
    ? trimmed
    : Buffer.from(trimmed, 'base64').toString('utf8');
  const parsed = JSON.parse(jsonText) as Partial<ServiceAccountCreds>;
  if (!parsed.client_email || !parsed.private_key) {
    throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON is missing client_email or private_key.');
  }
  return {
    client_email: parsed.client_email,
    private_key: parsed.private_key.replace(/\\n/g, '\n'),
    token_uri: parsed.token_uri || 'https://oauth2.googleapis.com/token',
  };
}

export async function getGoogleAccessToken(): Promise<{
  accessToken: string;
  authMode: 'service_account' | 'oauth_refresh';
}> {
  const saRaw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim();
  if (saRaw) {
    const creds = parseServiceAccountJson(saRaw);
    const nowSec = Math.floor(Date.now() / 1000);
    const header = Buffer.from(
      JSON.stringify({ alg: 'RS256', typ: 'JWT' }),
      'utf8'
    ).toString('base64url');
    const payload = Buffer.from(
      JSON.stringify({
        iss: creds.client_email,
        scope: GOOGLE_SCOPES,
        aud: creds.token_uri || 'https://oauth2.googleapis.com/token',
        exp: nowSec + 3600,
        iat: nowSec,
      }),
      'utf8'
    ).toString('base64url');

    const unsignedJwt = `${header}.${payload}`;
    const signer = crypto.createSign('RSA-SHA256');
    signer.update(unsignedJwt);
    signer.end();
    const signature = signer.sign(creds.private_key).toString('base64url');
    const assertion = `${unsignedJwt}.${signature}`;

    const tokenRes = await fetch(creds.token_uri || 'https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion,
      }),
    });

    const tokenJson = (await tokenRes.json()) as {
      access_token?: string;
      error?: string;
      error_description?: string;
    };

    if (!tokenRes.ok || !tokenJson.access_token) {
      throw new Error(
        `Google Service Account OAuth failed: ${tokenJson.error_description || tokenJson.error || tokenRes.statusText}`
      );
    }

    return { accessToken: tokenJson.access_token, authMode: 'service_account' };
  }

  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  const refreshToken = process.env.GOOGLE_REFRESH_TOKEN?.trim();

  if (clientId && clientSecret && refreshToken) {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        refresh_token: refreshToken,
        grant_type: 'refresh_token',
      }),
    });

    const tokenJson = (await tokenRes.json()) as {
      access_token?: string;
      error?: string;
      error_description?: string;
    };

    if (!tokenRes.ok || !tokenJson.access_token) {
      throw new Error(
        `Google OAuth2 refresh failed: ${tokenJson.error_description || tokenJson.error || tokenRes.statusText}`
      );
    }

    return { accessToken: tokenJson.access_token, authMode: 'oauth_refresh' };
  }

  throw new Error(
    'Google Cloud credentials are not configured. Set GOOGLE_SERVICE_ACCOUNT_JSON (or GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN) in server secrets.'
  );
}

interface GscApiRow {
  keys?: string[];
  clicks?: number;
  impressions?: number;
  ctr?: number;
  position?: number;
}

async function queryGscDimension(
  accessToken: string,
  siteUrl: string,
  startDate: string,
  endDate: string,
  dimension: 'date' | 'query' | 'page' | 'country' | 'device',
  rowLimit: number
): Promise<GscApiRow[]> {
  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(
    siteUrl
  )}/searchAnalytics/query`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      startDate,
      endDate,
      dimensions: [dimension],
      rowLimit,
      dataState: 'all',
    }),
  });

  const data = (await res.json()) as {
    rows?: GscApiRow[];
    error?: { message?: string };
  };

  if (!res.ok) {
    throw new Error(
      `GSC API (${dimension}) error: ${data.error?.message || res.statusText}`
    );
  }

  return data.rows || [];
}

export async function fetchGscReport(
  accessToken: string,
  siteUrl: string,
  startDate: string,
  endDate: string
): Promise<GscReportData> {
  const [dateRows, queryRows, pageRows, countryRows, deviceRows] = await Promise.all([
    queryGscDimension(accessToken, siteUrl, startDate, endDate, 'date', 500),
    queryGscDimension(accessToken, siteUrl, startDate, endDate, 'query', 250),
    queryGscDimension(accessToken, siteUrl, startDate, endDate, 'page', 250),
    queryGscDimension(accessToken, siteUrl, startDate, endDate, 'country', 100),
    queryGscDimension(accessToken, siteUrl, startDate, endDate, 'device', 10),
  ]);

  const daily: GscDailyRow[] = dateRows
    .map((r) => ({
      date: r.keys?.[0] || '',
      clicks: r.clicks || 0,
      impressions: r.impressions || 0,
      ctr: r.ctr || 0,
      position: r.position || 0,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  const queries: GscQueryRow[] = queryRows.map((r) => ({
    query: r.keys?.[0] || '',
    clicks: r.clicks || 0,
    impressions: r.impressions || 0,
    ctr: r.ctr || 0,
    position: r.position || 0,
  }));

  const pages: GscPageRow[] = pageRows.map((r) => ({
    page: r.keys?.[0] || '',
    clicks: r.clicks || 0,
    impressions: r.impressions || 0,
    ctr: r.ctr || 0,
    position: r.position || 0,
  }));

  const countries: GscCountryRow[] = countryRows.map((r) => ({
    country: r.keys?.[0] || '',
    clicks: r.clicks || 0,
    impressions: r.impressions || 0,
    ctr: r.ctr || 0,
    position: r.position || 0,
  }));

  const devices: GscDeviceRow[] = deviceRows.map((r) => ({
    device: r.keys?.[0] || '',
    clicks: r.clicks || 0,
    impressions: r.impressions || 0,
    ctr: r.ctr || 0,
    position: r.position || 0,
  }));

  const totalClicks = daily.reduce((s, r) => s + r.clicks, 0);
  const totalImpr = daily.reduce((s, r) => s + r.impressions, 0);
  const weightedPos =
    totalImpr > 0
      ? daily.reduce((s, r) => s + r.position * r.impressions, 0) / totalImpr
      : 0;

  return {
    siteUrl,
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
}

interface Ga4RunReportRow {
  dimensionValues?: Array<{ value?: string }>;
  metricValues?: Array<{ value?: string }>;
}

async function runGa4ReportQuery(
  accessToken: string,
  cleanPropertyId: string,
  startDate: string,
  endDate: string,
  dimensions: string[],
  metrics: string[],
  limit: number,
  orderByMetric?: string
): Promise<Ga4RunReportRow[]> {
  const endpoint = `https://analyticsdata.googleapis.com/v1beta/properties/${cleanPropertyId}:runReport`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      dateRanges: [{ startDate, endDate }],
      dimensions: dimensions.map((name) => ({ name })),
      metrics: metrics.map((name) => ({ name })),
      limit,
      ...(orderByMetric
        ? {
            orderBys: [{ metric: { metricName: orderByMetric }, desc: true }],
          }
        : {}),
    }),
  });

  const data = (await res.json()) as {
    rows?: Ga4RunReportRow[];
    error?: { message?: string };
  };

  if (!res.ok) {
    throw new Error(
      `GA4 Data API error: ${data.error?.message || res.statusText}`
    );
  }

  return data.rows || [];
}

export async function fetchGa4Report(
  accessToken: string,
  rawPropertyId: string,
  startDate: string,
  endDate: string
): Promise<Ga4ReportData> {
  const cleanId = rawPropertyId.trim().replace(/^properties\//, '');
  if (!/^\d+$/.test(cleanId)) {
    throw new Error('GA4_PROPERTY_ID must be a numeric Google Analytics 4 property ID.');
  }

  const [dailyRows, landingRows, sourceRows, countryRows, deviceRows] = await Promise.all([
    runGa4ReportQuery(
      accessToken,
      cleanId,
      startDate,
      endDate,
      ['date'],
      [
        'activeUsers',
        'sessions',
        'screenPageViews',
        'engagedSessions',
        'bounceRate',
        'averageSessionDuration',
      ],
      500
    ),
    runGa4ReportQuery(
      accessToken,
      cleanId,
      startDate,
      endDate,
      ['landingPagePlusQueryString'],
      ['sessions', 'activeUsers', 'screenPageViews', 'bounceRate', 'averageSessionDuration'],
      100,
      'sessions'
    ),
    runGa4ReportQuery(
      accessToken,
      cleanId,
      startDate,
      endDate,
      ['sessionSourceMedium'],
      ['sessions', 'activeUsers', 'engagementRate'],
      50,
      'sessions'
    ),
    runGa4ReportQuery(
      accessToken,
      cleanId,
      startDate,
      endDate,
      ['country'],
      ['activeUsers', 'sessions'],
      50,
      'sessions'
    ),
    runGa4ReportQuery(
      accessToken,
      cleanId,
      startDate,
      endDate,
      ['deviceCategory'],
      ['activeUsers', 'sessions', 'bounceRate'],
      10,
      'sessions'
    ),
  ]);

  const daily: Ga4DailyRow[] = dailyRows
    .map((r) => ({
      date: formatGa4Date(r.dimensionValues?.[0]?.value || ''),
      activeUsers: Number(r.metricValues?.[0]?.value) || 0,
      sessions: Number(r.metricValues?.[1]?.value) || 0,
      screenPageViews: Number(r.metricValues?.[2]?.value) || 0,
      engagedSessions: Number(r.metricValues?.[3]?.value) || 0,
      bounceRate: Number(r.metricValues?.[4]?.value) || 0,
      averageSessionDuration: Number(r.metricValues?.[5]?.value) || 0,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  const landingPages: Ga4LandingPageRow[] = landingRows.map((r) => ({
    landingPage: r.dimensionValues?.[0]?.value || '/',
    sessions: Number(r.metricValues?.[0]?.value) || 0,
    activeUsers: Number(r.metricValues?.[1]?.value) || 0,
    screenPageViews: Number(r.metricValues?.[2]?.value) || 0,
    bounceRate: Number(r.metricValues?.[3]?.value) || 0,
    averageSessionDuration: Number(r.metricValues?.[4]?.value) || 0,
  }));

  const sources: Ga4SourceRow[] = sourceRows.map((r) => ({
    sourceMedium: r.dimensionValues?.[0]?.value || '(direct) / (none)',
    sessions: Number(r.metricValues?.[0]?.value) || 0,
    activeUsers: Number(r.metricValues?.[1]?.value) || 0,
    engagementRate: Number(r.metricValues?.[2]?.value) || 0,
  }));

  const countries: Ga4CountryRow[] = countryRows.map((r) => ({
    country: r.dimensionValues?.[0]?.value || 'Unknown',
    activeUsers: Number(r.metricValues?.[0]?.value) || 0,
    sessions: Number(r.metricValues?.[1]?.value) || 0,
  }));

  const devices: Ga4DeviceRow[] = deviceRows.map((r) => ({
    device: r.dimensionValues?.[0]?.value || 'desktop',
    activeUsers: Number(r.metricValues?.[0]?.value) || 0,
    sessions: Number(r.metricValues?.[1]?.value) || 0,
    bounceRate: Number(r.metricValues?.[2]?.value) || 0,
  }));

  const sessions = daily.reduce((s, d) => s + d.sessions, 0);
  const activeUsers = daily.reduce((s, d) => s + d.activeUsers, 0);
  const screenPageViews = daily.reduce((s, d) => s + d.screenPageViews, 0);
  const engagedSessions = daily.reduce((s, d) => s + d.engagedSessions, 0);
  const engagementRate = sessions > 0 ? engagedSessions / sessions : 0;
  const bounceRate = sessions > 0 ? 1 - engagementRate : 0;
  const averageSessionDuration =
    sessions > 0
      ? daily.reduce((s, d) => s + d.averageSessionDuration * d.sessions, 0) / sessions
      : 0;

  return {
    propertyId: `properties/${cleanId}`,
    totals: {
      activeUsers,
      sessions,
      screenPageViews,
      engagedSessions,
      engagementRate,
      bounceRate,
      averageSessionDuration,
    },
    daily,
    landingPages,
    sources,
    countries,
    devices,
  };
}

export async function fetchCombinedGoogleAnalytics(
  days: number
): Promise<AnalyticsSnapshot> {
  const endObj = new Date();
  const startObj = new Date(endObj.getTime() - days * 24 * 60 * 60 * 1000);
  const startDate = formatIsoDate(startObj);
  const endDate = formatIsoDate(endObj);

  const { accessToken } = await getGoogleAccessToken();
  const gscSiteUrl = process.env.GSC_SITE_URL?.trim() || 'sc-domain:toolimg.online';
  const ga4PropertyId = process.env.GA4_PROPERTY_ID?.trim() || '';

  const warnings: string[] = [];
  let gsc: GscReportData | null = null;
  let ga4: Ga4ReportData | null = null;

  const gscTask = fetchGscReport(accessToken, gscSiteUrl, startDate, endDate).catch(
    (err: unknown) => {
      warnings.push(
        err instanceof Error ? err.message : 'Unable to fetch GSC data.'
      );
      return null;
    }
  );

  const ga4Task = ga4PropertyId
    ? fetchGa4Report(accessToken, ga4PropertyId, startDate, endDate).catch(
        (err: unknown) => {
          warnings.push(
            err instanceof Error ? err.message : 'Unable to fetch GA4 data.'
          );
          return null;
        }
      )
    : Promise.resolve().then(() => {
        warnings.push('GA4_PROPERTY_ID is not set — showing Search Console data only.');
        return null;
      });

  [gsc, ga4] = await Promise.all([gscTask, ga4Task]);

  if (!gsc && !ga4) {
    throw new Error(warnings.join(' | ') || 'Both GSC and GA4 API requests failed.');
  }

  return {
    snapshotId: `${startDate}_to_${endDate}`,
    generatedAt: new Date().toISOString(),
    source: 'live_api',
    dateRange: {
      startDate,
      endDate,
      days,
    },
    gsc,
    ga4,
    diagnostics: computeSiteDiagnostics(gsc, ga4),
    ...(warnings.length > 0 ? { warnings } : {}),
  };
}
