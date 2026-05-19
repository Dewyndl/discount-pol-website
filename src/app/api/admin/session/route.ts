import { NextResponse } from 'next/server';

import { hasAdminSession } from '../../../../server/adminAuth';

export async function GET() {
  return NextResponse.json({ authenticated: await hasAdminSession() });
}
