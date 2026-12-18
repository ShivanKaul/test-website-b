// Answers a cross-origin script request with a report of what this server received.
export async function onRequestGet({ request }) {
  const url = new URL(request.url);
  const cookies = (request.headers.get('cookie') || '')
    .split(/;\s*/)
    .filter(Boolean)
    .map((part) => part.split('=')[0]);
  const params = [...url.searchParams.keys()].filter((key) => key !== 'n');
  const site = request.headers.get('sec-fetch-site') || '';

  return new Response(`window.__ping = ${JSON.stringify({ params, cookies, site })};`, {
    headers: { 'content-type': 'application/javascript', 'cache-control': 'no-store' },
  });
}
