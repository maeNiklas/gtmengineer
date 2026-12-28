// POST {email}: skickar en inloggningslänk till rapporten och ett meddelande till Niklas.
import { sign, gateActive } from '../lib/token.js';

const FROM = process.env.REPORT_FROM || 'Niklas Gustavsson <niklas@gtmengineer.se>';
const NOTIFY = process.env.NOTIFY_EMAIL || 'niklas@gtmengineer.se';
const json = (status, data) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

async function send(to, subject, html, text, replyTo) {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: 'Bearer ' + process.env.RESEND_API_KEY, 'content-type': 'application/json' },
    body: JSON.stringify({ from: FROM, to: [to], subject, html, text, ...(replyTo ? { reply_to: replyTo } : {}) }),
  });
  if (!r.ok) throw new Error('resend ' + r.status + ' ' + (await r.text()).slice(0, 300));
}

function mail(link) {
  const text = `Hej!\n\nHär är din länk till GTM_Report_2026, årsrapporten om utvecklingen av GTM i B2B:\n\n${link}\n\nLänken gäller i 7 dagar. När du har öppnat den kommer du åt rapporten i den här webbläsaren i ett halvår.\n\nVill du gå igenom rapporten tillsammans? Boka 30 minuter: https://cal.com/niklas-gustavsson-oec6fh/30min\n\nNiklas Gustavsson\ngtmengineer.se`;
  const html = `<!doctype html><html lang="sv"><body style="margin:0;background:#1f2bd6;padding:32px 16px;font-family:Inter,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden">
<tr><td style="background:#141414;color:#ffffff;padding:14px 24px;font:500 12px 'Courier New',monospace;letter-spacing:.08em;text-transform:uppercase">Årsrapport 2026 · GTM_Report_2026</td></tr>
<tr><td style="padding:32px 28px 8px;color:#141414">
<h1 style="margin:0 0 14px;font:700 30px/1.1 Arial,sans-serif;letter-spacing:-.02em">Här är din rapport</h1>
<p style="margin:0 0 22px;font-size:16px;line-height:1.6">Tack för att du vill läsa <b>GTM Engineering 2026</b>, årsrapporten om hur go-to-market för B2B utvecklades under året och vad det kan betyda för svensk B2B 2027.</p>
<p style="margin:0 0 26px"><a href="${esc(link)}" style="display:inline-block;background:#1f2bd6;color:#ffffff;text-decoration:none;font-weight:600;font-size:16px;padding:14px 26px;border-radius:999px">Öppna rapporten</a></p>
<p style="margin:0 0 8px;font-size:14px;line-height:1.5;color:#444">Länken gäller i 7 dagar. När du har öppnat den kommer du åt rapporten i den här webbläsaren i ett halvår.</p>
<p style="margin:0 0 24px;font-size:13px;line-height:1.5;color:#666;word-break:break-all">Fungerar inte knappen? Kopiera länken: ${esc(link)}</p>
</td></tr>
<tr><td style="padding:20px 28px 28px;border-top:1px solid #e6e6e6;font-size:14px;line-height:1.5;color:#141414">Vill du gå igenom rapporten tillsammans? <a href="https://cal.com/niklas-gustavsson-oec6fh/30min" style="color:#1f2bd6">Boka 30 minuter med mig</a>.<br><br>Niklas Gustavsson<br><a href="https://gtmengineer.se" style="color:#1f2bd6">gtmengineer.se</a></td></tr>
</table></td></tr></table></body></html>`;
  return { html, text };
}

export async function POST(request) {
  if (!gateActive(process.env)) return json(503, { error: 'not_configured' });
  let data = {};
  try {
    const ct = request.headers.get('content-type') || '';
    data = ct.includes('application/json') ? await request.json() : Object.fromEntries(await request.formData());
  } catch {
    return json(400, { error: 'bad_request' });
  }
  if (data.company) return json(200, { ok: true }); // honungsfälla för robotar
  const email = String(data.email || '').trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(email)) return json(400, { error: 'invalid_email' });

  const token = await sign({ k: 'link', e: email, exp: Math.floor(Date.now() / 1000) + 7 * 86400 }, process.env.REPORT_SECRET);
  const base = (process.env.SITE_URL || new URL(request.url).origin).replace(/\/$/, '');
  const link = `${base}/api/verify?t=${token}`;
  const { html, text } = mail(link);
  try {
    await send(email, 'Din länk till GTM_Report_2026', html, text);
  } catch (e) {
    console.error(e);
    return json(502, { error: 'send_failed' });
  }
  try {
    await send(NOTIFY, `Ny läsare av GTM_Report_2026: ${email}`, `<p><b>${esc(email)}</b> har begärt GTM_Report_2026.</p><p>${new Date().toISOString()}</p>`, `${email} har begärt GTM_Report_2026.`, email);
  } catch (e) {
    console.error('notify', e);
  }
  return json(200, { ok: true });
}

export function GET() {
  return json(405, { error: 'method_not_allowed' });
}
