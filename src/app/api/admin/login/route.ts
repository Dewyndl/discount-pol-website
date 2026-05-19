import { NextResponse } from 'next/server';

import { adminCookieName, adminCookieOptions, createSessionToken, verifyAdminPassword } from '../../../../server/adminAuth';

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { password?: string } | null;

  if (!body?.password || !verifyAdminPassword(body.password)) {
    return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(adminCookieName, createSessionToken(), adminCookieOptions());
  return response;
}
