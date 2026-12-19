import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/lib/admin-auth';
import type { AnalyticsSnapshot } from '@/lib/admin-types';
import { pushSnapshotToGitHub } from '@/lib/github-sync';

export const dynamic = 'force-dynamic';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function POST(req: NextRequest) {
  if (!verifyAdminRequest(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      snapshot?: AnalyticsSnapshot;
      note?: string;
    };

    const snapshot = body.snapshot;
    if (
      !snapshot ||
      !snapshot.dateRange ||
      !DATE_RE.test(snapshot.dateRange.startDate) ||
      !DATE_RE.test(snapshot.dateRange.endDate) ||
      (!snapshot.gsc && !snapshot.ga4)
    ) {
      return NextResponse.json(
        { error: 'A valid GSC or GA4 analytics snapshot is required before pushing to GitHub.' },
        { status: 400 }
      );
    }

    const result = await pushSnapshotToGitHub(snapshot, body.note);
    return NextResponse.json({
      ok: true,
      ...result,
    });
  } catch (err: unknown) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : 'Failed to push analytics snapshot to GitHub.',
      },
      { status: 502 }
    );
  }
}
