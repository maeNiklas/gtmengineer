// Spärrar /GTM_Report_2026 tills besökaren har klickat på länken i mejlet (signerad cookie).
import { verify, COOKIE, gateActive } from './lib/token.js';

export const config = { matcher: ['/GTM_Report_2026', '/GTM_Report_2026/:path*'] };

const next = () => new Response(null, { headers: { 'x-middleware-next': '1' } });

export default async function middleware(request) {
  if (!gateActive(process.env)) return next(); // spärren slås på när RESEND_API_KEY och REPORT_SECRET finns
  const m = (request.headers.get('cookie') || '').match(new RegExp('(?:^|;\\s*)' + COOKIE + '=([^;]+)'));
  if (m && (await verify(decodeURIComponent(m[1]), process.env.REPORT_SECRET, 'access'))) return next();
  const gate = new URL('/gate/GTM_Report_2026.html', request.url);
  return new Response(null, { headers: { 'x-middleware-rewrite': gate.toString(), 'cache-control': 'private, no-store' } });
}
