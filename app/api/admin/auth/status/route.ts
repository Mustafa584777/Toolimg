import { NextRequest, NextResponse } from 'next/server';
import { getAdminConfigStatus, verifyAdminRequest } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  return NextResponse.json({
    authenticated: verifyAdminRequest(req),
    config: getAdminConfigStatus(),
  });
}
