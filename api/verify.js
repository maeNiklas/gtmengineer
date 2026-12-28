// GET ?t=…: länken från mejlet. Ger en cookie som öppnar rapporten och skickar vidare till den.
import { sign, verify, COOKIE } from '../lib/token.js';

const DAYS = 180;

export async function GET(request) {
  const url = new URL(request.url);
  const secret = process.env.REPORT_SECRET;
  const p = secret ? await verify(url.searchParams.get('t'), secret, 'link') : null;
  if (!p) return new Response(null, { status: 302, headers: { location: '/GTM_Report_2026/?lank=ogiltig', 'cache-control': 'no-store' } });
  const access = await sign({ k: 'access', e: p.e, exp: Math.floor(Date.now() / 1000) + DAYS * 86400 }, secret);
  return new Response(null, {
    status: 302,
    headers: {
      location: '/GTM_Report_2026/',
      'cache-control': 'no-store',
      'set-cookie': `${COOKIE}=${encodeURIComponent(access)}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`,
    },
  });
}
