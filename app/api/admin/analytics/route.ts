import { NextRequest, NextResponse } from 'next/server';
import { getAdminConfigStatus, verifyAdminRequest } from '@/lib/admin-auth';
import { fetchCombinedGoogleAnalytics } from '@/lib/google-analytics-client';
import {
  loadLocalBaselineSnapshot,
  readLocalHistoryMarkdown,
  saveLocalSnapshotMirror,
} from '@/lib/gsc-archive-parser';

export const dynamic = 'force-dynamic';

const ALLOWED_DAYS = new Set([7, 28, 90, 180]);

export async function GET(req: NextRequest) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const snapshot = loadLocalBaselineSnapshot();
  const historyMarkdown = readLocalHistoryMarkdown();

  return NextResponse.json({
    snapshot,
    historyMarkdown,
    config: getAdminConfigStatus(),
  });
}

export async function POST(req: NextRequest) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as { days?: number };
    const requestedDays = Number(body.days ?? 28);
    if (!ALLOWED_DAYS.has(requestedDays)) {
      return NextResponse.json(
        { error: 'Invalid date window. Choose 7, 28, 90, or 180 days.' },
        { status: 400 }
      );
    }

    const snapshot = await fetchCombinedGoogleAnalytics(requestedDays);
    saveLocalSnapshotMirror(snapshot);

    return NextResponse.json({
      ok: true,
      snapshot,
      config: getAdminConfigStatus(),
    });
  } catch (err: unknown) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : 'Unable to fetch GSC & GA4 analytics.',
      },
      { status: 502 }
    );
  }
}
