import crypto from 'crypto';

// The quiz app (antigravityquizapp) and this ERP share a secret per host app.
// JDV mints a short-lived HS256 token; the quiz app verifies it with the same
// secret under source "jdv" and logs the user straight in as a quiz host.
const QUIZ_APP_URL = (process.env.QUIZ_APP_URL || '').replace(/\/+$/, '');
const QUIZ_SSO_SECRET = process.env.QUIZ_SSO_SECRET_JDV || '';
// Stable tenant id for this school's quiz-app account, so the host's quiz
// library stays tied to one identity in the shared quiz service.
const QUIZ_TENANT_ID = process.env.QUIZ_TENANT_ID || 'jdv';

const b64url = (buf: Buffer | string) =>
  Buffer.from(buf).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');

/** True when the server has both the quiz URL and the shared SSO secret set. */
export function quizSsoConfigured(): boolean {
  return Boolean(QUIZ_APP_URL && QUIZ_SSO_SECRET);
}

/**
 * Mint a one-time, short-lived (2 min) HS256 SSO token for the quiz app and
 * return its launch URL. The quiz app's host SPA (served at /display) reads
 * ?sso=&source=jdv, exchanges it at POST /api/auth/sso, and signs the user in
 * as a host — no second login. The quiz side rejects tokens older than ~5 min,
 * missing role=host / tenantId / sub, so those claims are required.
 *
 * Returns null when the integration isn't configured or the user id is missing.
 */
export function mintQuizLaunchUrl(user: { id?: string | null; name?: string | null }): string | null {
  if (!quizSsoConfigured() || !user?.id) return null;

  const now = Math.floor(Date.now() / 1000);
  const header = { alg: 'HS256', typ: 'JWT' };
  const payload = {
    sub: String(user.id),
    tenantId: QUIZ_TENANT_ID,
    role: 'host',
    name: user.name || null,
    iat: now,
    exp: now + 120, // 2 minutes
  };

  const signingInput = `${b64url(JSON.stringify(header))}.${b64url(JSON.stringify(payload))}`;
  const sig = b64url(crypto.createHmac('sha256', QUIZ_SSO_SECRET).update(signingInput).digest());
  const token = `${signingInput}.${sig}`;

  return `${QUIZ_APP_URL}/display/?sso=${encodeURIComponent(token)}&source=jdv`;
}
