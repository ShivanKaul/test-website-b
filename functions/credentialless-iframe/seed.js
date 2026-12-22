// Normal (credentialed) site B iframe for test-website-a's
// /credentialless-iframe/ test. It stores site B secrets in its partition:
// an HttpOnly cookie, a script cookie, a localStorage item and a
// BroadcastChannel listener. A site B <iframe credentialless> on the same page
// must not see any of them.
//
// It sends CORP and COEP so a cross-origin isolated page may embed it.

export async function onRequestGet({ request }) {
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
  const sameSite = secure ? '; SameSite=None' : '';

  const html = `<!doctype html><title>credentialless seed</title><script>
localStorage.setItem('cl_secret_3p', 'SITE_B_3P_SECRET');
document.cookie = 'cl_3p_js=SITE_B_3P_JS_COOKIE; Path=/${sameSite}${secure}';
const bc = new BroadcastChannel('cl_bc_3p');
bc.onmessage = (e) => { if (e.data === 'PING') bc.postMessage('PONG_FROM_SITE_B_FRAME'); };
parent.postMessage({ type: 'cl-seeded' }, '*');
</script>`;

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Cross-Origin-Resource-Policy': 'cross-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
      'Set-Cookie': `cl_3p_httponly=SITE_B_3P_HTTPONLY_SECRET; Path=/; HttpOnly${sameSite}${secure}`,
    },
  });
}
