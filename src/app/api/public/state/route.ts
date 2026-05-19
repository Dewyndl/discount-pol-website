import { NextResponse } from 'next/server';

import { readContentState } from '../../../../server/contentStore';

export async function GET() {
  return NextResponse.json(await readContentState());
}
