// Signerade token (HMAC-SHA256) för rapportens e-postspärr. Fungerar både i Edge (middleware) och Node (api).
const enc = new TextEncoder();
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const key = (secret) => crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);

export async function sign(payload, secret) {
  const body = b64u(enc.encode(JSON.stringify(payload)));
  const sig = await crypto.subtle.sign('HMAC', await key(secret), enc.encode(body));
  return body + '.' + b64u(sig);
}

// Returnerar innehållet om token är äkta, av rätt sort och inte har gått ut, annars null.
export async function verify(token, secret, kind) {
  try {
    const [body, sig] = String(token || '').split('.');
    if (!body || !sig) return null;
    const ok = await crypto.subtle.verify('HMAC', await key(secret), fromB64u(sig), enc.encode(body));
    if (!ok) return null;
    const p = JSON.parse(new TextDecoder().decode(fromB64u(body)));
    if (p.k !== kind || !(p.exp > Date.now() / 1000)) return null;
    return p;
  } catch {
    return null;
  }
}

export const COOKIE = 'gtm_report';
export const gateActive = (env) => Boolean(env.REPORT_SECRET && env.RESEND_API_KEY);
