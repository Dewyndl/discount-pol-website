import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { NextResponse, type NextRequest } from 'next/server';

import { uploadsDir } from '../../../../server/contentStore';

const contentTypes: Record<string, string> = {
  '.gif': 'image/gif',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

export async function GET(_request: NextRequest, { params }: { params: Promise<{ filename: string }> }) {
  const { filename } = await params;

  if (!/^[a-zA-Z0-9._-]+$/.test(filename)) {
    return NextResponse.json({ error: 'Invalid filename' }, { status: 400 });
  }

  try {
    const extension = path.extname(filename).toLowerCase();
    const file = await readFile(path.join(uploadsDir, filename));

    return new NextResponse(file, {
      headers: {
        'Cache-Control': 'public, max-age=31536000, immutable',
        'Content-Type': contentTypes[extension] ?? 'application/octet-stream',
      },
    });
  } catch (error) {
    const code = typeof error === 'object' && error && 'code' in error ? error.code : undefined;
    if (code === 'ENOENT') return NextResponse.json({ error: 'Not found' }, { status: 404 });
    console.error('Failed to read uploaded image', error);
    return NextResponse.json({ error: 'Failed to read image' }, { status: 500 });
  }
}
