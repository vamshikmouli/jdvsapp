// Which face "/" shows, decided by the address it was opened on:
//   site     — www.<app domain> (and any WEBSITE_HOSTS): the public school website. Sign-in
//              links go to the app domain, where the login session cookie lives.
//   app      — the app domain itself (NEXTAUTH_URL, e.g. jnanadeepika.app): just the
//              staff/parent login screen. `/?site=1` (the in-app globe links) → the website.
//   combined — anything else (localhost, the server IP): website + login popup together.

export type HomeMode = 'site' | 'app' | 'combined';

export function homeModeFor(rawHost: string | null | undefined): { mode: HomeMode; appUrl: string; siteUrl: string } {
  const host = (rawHost || '').toLowerCase().split(':')[0];
  const appUrl = (process.env.NEXTAUTH_URL || '').replace(/\/+$/, '');
  let appHost = '';
  try { appHost = appUrl ? new URL(appUrl).hostname.toLowerCase() : ''; } catch { appHost = ''; }
  const isLocal = !appHost || appHost === 'localhost' || appHost === '127.0.0.1';
  const extraSiteHosts = (process.env.WEBSITE_HOSTS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);

  if (!isLocal && (host === `www.${appHost}` || extraSiteHosts.includes(host))) {
    return { mode: 'site', appUrl, siteUrl: '' };
  }
  if (!isLocal && host === appHost) {
    return { mode: 'app', appUrl: '', siteUrl: `https://www.${appHost}` };
  }
  return { mode: 'combined', appUrl: '', siteUrl: '/?site=1' };
}
