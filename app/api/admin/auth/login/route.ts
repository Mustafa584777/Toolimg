import { NextRequest, NextResponse } from 'next/server';
import {
  claimInitialPasscode,
  createAdminToken,
  getAdminConfigStatus,
  getPasscodeSource,
  verifyPasscode,
} from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

interface LoginBody {
  passcode?: string;
  setupMode?: boolean;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as LoginBody;
    const passcode = typeof body.passcode === 'string' ? body.passcode : '';
    const source = getPasscodeSource();

    if (body.setupMode) {
      if (source !== 'unclaimed') {
        return NextResponse.json(
          { error: 'Admin passcode is already configured. Please sign in.' },
          { status: 409 }
        );
      }
      const claimed = claimInitialPasscode(passcode);
      if (!claimed.ok) {
        return NextResponse.json(
          { error: claimed.error || 'Invalid passcode.' },
          { status: 400 }
        );
      }
      const session = createAdminToken();
      return NextResponse.json({
        ok: true,
        ...session,
        config: getAdminConfigStatus(),
      });
    }

    if (source === 'unclaimed') {
      return NextResponse.json(
        { error: 'No admin passcode configured yet. Set an initial passcode first.' },
        { status: 400 }
      );
    }

    if (!verifyPasscode(passcode)) {
      return NextResponse.json(
        { error: 'Invalid admin passcode.' },
        { status: 401 }
      );
    }

    const session = createAdminToken();
    return NextResponse.json({
      ok: true,
      ...session,
      config: getAdminConfigStatus(),
    });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
