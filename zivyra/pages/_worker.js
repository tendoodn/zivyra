// Pages advanced mode. The only dynamic route accepts an empty, same-origin POST.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/gieo-que') return env.ASSETS.fetch(request);
    const headers = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
    if (request.method !== 'POST')
      return new Response(null, { status: 405, headers: { ...headers, Allow: 'POST' } });
    if (request.headers.get('Origin') !== url.origin) return new Response(null, { status: 403, headers });
    if (url.search || Number(request.headers.get('Content-Length')) > 0)
      return new Response(null, { status: 400, headers });
    // An HTTP/2 POST on Pages can expose an empty stream instead of null.
    // Check EOF without buffering or decoding any submitted data.
    if (request.body) {
      const reader = request.body.getReader();
      try {
        if (!(await reader.read()).done) return new Response(null, { status: 400, headers });
      } finally {
        reader.releaseLock();
      }
    }
    const coins = Array.from(crypto.getRandomValues(new Uint8Array(18)), (b) => 2 + (b & 1));
    return Response.json({ coins, at: Date.now() }, { headers });
  },
};
