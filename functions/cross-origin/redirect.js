// Answers with a 302 to the callback page and puts a random token in the redirect URL.
//   mode=query    -> token and `state` in the query string
//   otherwise     -> token and `state` in the fragment
export async function onRequestGet({ request }) {
  const url = new URL(request.url);
  const state = url.searchParams.get('state') ?? 'x';
  const token = crypto.randomUUID().replace(/-/g, '');
  const callback = url.origin + '/cross-origin/callback';
  const target =
    url.searchParams.get('mode') === 'query'
      ? `${callback}?token=${token}&state=${encodeURIComponent(state)}`
      : `${callback}#token=${token}&state=${encodeURIComponent(state)}`;

  return new Response(null, {
    status: 302,
    headers: { location: target, 'cache-control': 'no-store' },
  });
}
