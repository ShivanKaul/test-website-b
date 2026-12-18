// Sets four test cookies on this origin, one per SameSite setting.
export async function onRequestGet() {
  const headers = new Headers({ 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
  headers.append('Set-Cookie', 'tp_none=1; Path=/; Secure; SameSite=None');
  headers.append('Set-Cookie', 'tp_lax=1; Path=/; Secure; SameSite=Lax');
  headers.append('Set-Cookie', 'tp_strict=1; Path=/; Secure; SameSite=Strict');
  headers.append('Set-Cookie', 'tp_unspecified=1; Path=/; Secure');

  return new Response(
    `<!doctype html>
<html lang="en"><head><title>Cookies set</title></head>
<body style="font: 18px system-ui; margin: 6vw">
<h1>Cookies set</h1>
<p>This origin now holds four test cookies: <code>tp_none</code> (SameSite=None),
<code>tp_lax</code>, <code>tp_strict</code> and <code>tp_unspecified</code>.</p>
</body></html>`,
    { headers },
  );
}
