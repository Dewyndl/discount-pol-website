import { NextResponse, type NextRequest } from 'next/server';

import { requestHasAdminSession } from '../../../../server/adminAuth';
import { readContentState, resetContentState, writeContentState } from '../../../../server/contentStore';
import type { AdminState } from '../../../../state/adminStore';

function unauthorized() {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

export async function GET(request: NextRequest) {
  if (!requestHasAdminSession(request)) return unauthorized();
  return NextResponse.json(await readContentState());
}

export async function PUT(request: NextRequest) {
  if (!requestHasAdminSession(request)) return unauthorized();
  const state = (await request.json()) as AdminState;
  return NextResponse.json(await writeContentState(state));
}

export async function DELETE(request: NextRequest) {
  if (!requestHasAdminSession(request)) return unauthorized();
  return NextResponse.json(await resetContentState());
}
