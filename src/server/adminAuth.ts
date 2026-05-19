import { createHmac, timingSafeEqual } from 'node:crypto';

import { cookies } from 'next/headers';
import type { NextRequest } from 'next/server';

export const adminCookieName = 'discount-pol-admin-session';

const sessionMaxAge = 60 * 60 * 8;

function getSecret() {
  if (process.env.DISCOUNT_POL_SESSION_SECRET) return process.env.DISCOUNT_POL_SESSION_SECRET;
  if (process.env.NODE_ENV !== 'production') return 'local-development-session-secret';
  throw new Error('DISCOUNT_POL_SESSION_SECRET is required in production');
}

function getAdminPassword() {
  if (process.env.DISCOUNT_POL_ADMIN_PASSWORD) return process.env.DISCOUNT_POL_ADMIN_PASSWORD;
  if (process.env.NODE_ENV !== 'production') return 'admin';
  throw new Error('DISCOUNT_POL_ADMIN_PASSWORD is required in production');
}

function sign(value: string) {
  return createHmac('sha256', getSecret()).update(value).digest('hex');
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function verifyAdminPassword(password: string) {
  return safeEqual(password.trim(), getAdminPassword());
}

export function createSessionToken() {
  const payload = JSON.stringify({ role: 'admin', exp: Math.floor(Date.now() / 1000) + sessionMaxAge });
  const encodedPayload = Buffer.from(payload).toString('base64url');
  return `${encodedPayload}.${sign(encodedPayload)}`;
}

export function isValidSessionToken(token?: string) {
  if (!token) return false;
  const [payload, signature] = token.split('.');
  if (!payload || !signature || !safeEqual(signature, sign(payload))) return false;

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { role?: string; exp?: number };
    return parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export async function hasAdminSession() {
  const cookieStore = await cookies();
  return isValidSessionToken(cookieStore.get(adminCookieName)?.value);
}

export function requestHasAdminSession(request: NextRequest) {
  return isValidSessionToken(request.cookies.get(adminCookieName)?.value);
}

export function adminCookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: sessionMaxAge,
  };
}
