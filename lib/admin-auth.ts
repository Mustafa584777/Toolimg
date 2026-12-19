import crypto from 'node:crypto';
import fs from 'node:fs';
import type { NextRequest } from 'next/server';
import type { AdminConfigStatus } from '@/lib/admin-types';

const CLAIM_FILE_PATH = '/tmp/toolimg-admin-claim.json';
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

interface ClaimRecord {
  salt: string;
  hash: string;
  claimedAt: string;
}

const globalForAdmin = globalThis as unknown as {
  __toolimgAdminSecret?: string;
  __toolimgAdminClaim?: ClaimRecord | null;
};

function getSessionSecret(): string {
  const fromEnv = process.env.ADMIN_SESSION_SECRET?.trim();
  if (fromEnv && fromEnv.length >= 16) {
    return fromEnv;
  }
  if (!globalForAdmin.__toolimgAdminSecret) {
    globalForAdmin.__toolimgAdminSecret = crypto.randomBytes(32).toString('hex');
  }
  return globalForAdmin.__toolimgAdminSecret;
}

function readClaimRecord(): ClaimRecord | null {
  if (globalForAdmin.__toolimgAdminClaim) {
    return globalForAdmin.__toolimgAdminClaim;
  }
  try {
    if (fs.existsSync(CLAIM_FILE_PATH)) {
      const raw = fs.readFileSync(CLAIM_FILE_PATH, 'utf8');
      const parsed = JSON.parse(raw) as Partial<ClaimRecord>;
      if (typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
        const rec: ClaimRecord = {
          salt: parsed.salt,
          hash: parsed.hash,
          claimedAt: parsed.claimedAt || new Date().toISOString(),
        };
        globalForAdmin.__toolimgAdminClaim = rec;
        return rec;
      }
    }
  } catch {
    // Ignore read errors in edge/read-only runtimes
  }
  return null;
}

function writeClaimRecord(record: ClaimRecord): void {
  globalForAdmin.__toolimgAdminClaim = record;
  try {
    fs.writeFileSync(CLAIM_FILE_PATH, JSON.stringify(record), { mode: 0o600 });
  } catch {
    // In-memory record remains active for serverless runtimes
  }
}

function safeEqualHexOrText(a: string, b: string): boolean {
  const digestA = crypto.createHash('sha256').update(a).digest();
  const digestB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

export function getPasscodeSource(): 'env' | 'claimed' | 'unclaimed' {
  const envPass = process.env.ADMIN_PANEL_PASSCODE?.trim();
  if (envPass) return 'env';
  return readClaimRecord() ? 'claimed' : 'unclaimed';
}

export function claimInitialPasscode(passcode: string): { ok: boolean; error?: string } {
  const source = getPasscodeSource();
  if (source !== 'unclaimed') {
    return { ok: false, error: 'Admin passcode is already configured.' };
  }
  const clean = passcode.trim();
  if (clean.length < 8) {
    return { ok: false, error: 'Passcode must be at least 8 characters long.' };
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(clean, salt, 64).toString('hex');
  writeClaimRecord({
    salt,
    hash: derived,
    claimedAt: new Date().toISOString(),
  });
  return { ok: true };
}

export function verifyPasscode(candidate: string): boolean {
  const clean = candidate.trim();
  if (!clean) return false;

  const envPass = process.env.ADMIN_PANEL_PASSCODE?.trim();
  if (envPass) {
    return safeEqualHexOrText(clean, envPass);
  }

  const claimed = readClaimRecord();
  if (!claimed) return false;

  const derived = crypto.scryptSync(clean, claimed.salt, 64);
  const stored = Buffer.from(claimed.hash, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

export function createAdminToken(): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const payload = JSON.stringify({
    exp: expiresAt,
    nonce: crypto.randomBytes(12).toString('hex'),
  });
  const encodedPayload = Buffer.from(payload, 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
  return {
    token: `${encodedPayload}.${sig}`,
    expiresAt,
  };
}

export function verifyAdminToken(token: string | null | undefined): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encodedPayload, sig] = parts;
  if (!encodedPayload || !sig) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as { exp?: number };
    return typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export function extractBearerToken(req: NextRequest): string | null {
  const auth = req.headers.get('authorization');
  if (!auth) return null;
  const match = /^Bearer\s+(.+)$/i.exec(auth.trim());
  return match ? match[1].trim() : null;
}

export function verifyAdminRequest(req: NextRequest): boolean {
  return verifyAdminToken(extractBearerToken(req));
}

export function getAdminConfigStatus(): AdminConfigStatus {
  const hasServiceAccount = Boolean(process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim());
  const hasOAuthRefresh = Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() &&
      process.env.GOOGLE_CLIENT_SECRET?.trim() &&
      process.env.GOOGLE_REFRESH_TOKEN?.trim()
  );

  const googleAuthMode = hasServiceAccount
    ? 'service_account'
    : hasOAuthRefresh
    ? 'oauth_refresh'
    : 'none';

  const ga4Raw = process.env.GA4_PROPERTY_ID?.trim() || '';
  const ga4Clean = ga4Raw.replace(/^properties\//, '');
  const githubRepoRaw = process.env.GITHUB_REPO?.trim() || '';
  const githubRepoValid = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(githubRepoRaw)
    ? githubRepoRaw
    : null;

  return {
    passcodeSource: getPasscodeSource(),
    googleConfigured: googleAuthMode !== 'none',
    googleAuthMode,
    gscSiteUrl: process.env.GSC_SITE_URL?.trim() || 'sc-domain:toolimg.online',
    ga4Configured: Boolean(ga4Clean),
    ga4PropertyLabel: ga4Clean ? `properties/${ga4Clean}` : null,
    githubConfigured: Boolean(process.env.GITHUB_TOKEN?.trim() && githubRepoValid),
    githubRepo: githubRepoValid,
    githubBranch: process.env.GITHUB_BRANCH?.trim() || 'main',
  };
}
