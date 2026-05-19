import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { NextResponse, type NextRequest } from 'next/server';

import { requestHasAdminSession } from '../../../../server/adminAuth';
import { uploadsDir } from '../../../../server/contentStore';

const allowedTypes = new Map([
  ['image/jpeg', 'jpg'],
  ['image/png', 'png'],
  ['image/webp', 'webp'],
  ['image/gif', 'gif'],
  ['image/svg+xml', 'svg'],
]);

const maxUploadBytes = 8 * 1024 * 1024;

function unauthorized() {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

export async function POST(request: NextRequest) {
  if (!requestHasAdminSession(request)) return unauthorized();

  const formData = await request.formData();
  const file = formData.get('file');

  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'File is required' }, { status: 400 });
  }

  const extension = allowedTypes.get(file.type);
  if (!extension) {
    return NextResponse.json({ error: 'Unsupported image type' }, { status: 400 });
  }

  if (file.size > maxUploadBytes) {
    return NextResponse.json({ error: 'Image is too large' }, { status: 400 });
  }

  await mkdir(uploadsDir, { recursive: true });
  const filename = `${Date.now()}-${randomUUID()}.${extension}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(uploadsDir, filename), buffer);

  return NextResponse.json({ url: `/api/uploads/${filename}` });
}
