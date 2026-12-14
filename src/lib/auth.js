import crypto from 'node:crypto';
import { cookies } from 'next/headers';
const COOKIE = 'alifruits_admin';
const ttl = 60 * 60 * 12;
function signature(value) { const secret = process.env.ADMIN_SESSION_SECRET; if (!secret || secret.length < 32) throw new Error('ADMIN_SESSION_SECRET must contain at least 32 characters'); return crypto.createHmac('sha256', secret).update(value).digest('hex'); }
export function makeSession() { const exp = String(Math.floor(Date.now()/1000)+ttl); return `${exp}.${signature(exp)}`; }
export function checkSession(token) { try { const [exp,sig,...rest] = (token||'').split('.'); if (!exp || !sig || rest.length || Number(exp)<Math.floor(Date.now()/1000)) return false; return crypto.timingSafeEqual(Buffer.from(sig),Buffer.from(signature(exp))); } catch { return false; } }
export async function isAdmin() { const c = await cookies(); return checkSession(c.get(COOKIE)?.value); }
export async function requireAdmin() { if (!(await isAdmin())) { const e = new Error('Unauthorized'); e.status=401; throw e; } }
export const cookieName = COOKIE;
export const cookieAge = ttl;
