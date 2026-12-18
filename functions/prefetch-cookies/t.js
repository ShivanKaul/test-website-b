// Tracker for the /prefetch-cookies/ test.
//
// A document request gets one cookie, pct=<id>.<trail>. The trail lists the
// sites whose prefetches have touched the cookie, oldest first. The first
// entry is the request that created the cookie. Each later entry is a
// request that arrived with the cookie already set, which is the leak.
//
// Image requests are the control and never write pct. If one arrives with
// the cookie, it sets pct_img=1 so the result page can show whether a normal
// third-party request carried the cookie too.

const ATTRS = '; Path=/; Max-Age=3600; Secure; SameSite=None';
const MAX_TRAIL = 12;
const PNG_1X1 = Uint8Array.from(
  (
    '89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c489' +
    '0000000d49444154789c63000100000500010d0a2db40000000049454e44ae426082'
  )
    .match(/../g)
    .map((h) => parseInt(h, 16)),
);

function cookieValue(request, name) {
  const match = new RegExp('(?:^|;\\s*)' + name + '=([A-Za-z0-9_.-]*)').exec(
    request.headers.get('cookie') || '',
  );
  return match ? match[1] : null;
}

export async function onRequestGet({ request }) {
  const params = new URL(request.url).searchParams;
  const from = (params.get('from') || 'unknown')
    .replace(/[^A-Za-z0-9_-]/g, '')
    .slice(0, 16);
  const headers = { 'Cache-Control': 'no-store' };

  if (params.get('kind') === 'img') {
    if (cookieValue(request, 'pct') !== null) {
      headers['Set-Cookie'] = 'pct_img=1' + ATTRS;
    }
    return new Response(PNG_1X1, {
      headers: { ...headers, 'Content-Type': 'image/png' },
    });
  }

  const pct = cookieValue(request, 'pct');
  const parts =
    pct && /^[a-f0-9]{8}(\.[A-Za-z0-9_-]+)?$/.test(pct) ? pct.split('.') : null;
  const id = parts ? parts[0] : crypto.randomUUID().replace(/-/g, '').slice(0, 8);
  const trail = parts ? parts[1].split('-') : [];
  trail.push(from || 'unknown');

  headers['Set-Cookie'] = `pct=${id}.${trail.slice(-MAX_TRAIL).join('-')}` + ATTRS;
  return new Response('<!doctype html><title>prefetch</title>', {
    headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' },
  });
}
