// Cross-site redirector for test-website-a/query-filter-redirect-taint.
//   ?to=<url>          302 to that URL
//   &filtered=1        also append &fbclid=1, which Brave's query filter strips
// Sends Access-Control-Allow-Origin: * so a CORS fetch may follow the redirect.
export async function onRequestGet({ request }) {
  const url = new URL(request.url);
  const to = url.searchParams.get('to') || '';
  if (!/^https?:\/\//.test(to)) {
    return new Response('bad "to"', { status: 400 });
  }
  const location = url.searchParams.get('filtered') === '1' ? `${to}&fbclid=1` : to;
  return new Response(null, {
    status: 302,
    headers: {
      location,
      'access-control-allow-origin': '*',
      'cache-control': 'no-store',
    },
  });
}
