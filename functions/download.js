/**
 * Streaming APK proxy.
 * Keeps the download on this domain and supports resume (Range).
 * Streams the body — never buffers the whole file in memory.
 */

const UPSTREAM =
  'https://github.com/elitevishal/EliteInsta/releases/latest/download/EliteInsta.apk';

export async function onRequest(context) {
  const { request } = context;

  const inHeaders = new Headers();
  inHeaders.set('User-Agent', 'EliteInsta-Site/1.0');
  const range = request.headers.get('Range');
  if (range) inHeaders.set('Range', range);

  let upstream;
  try {
    upstream = await fetch(UPSTREAM, { headers: inHeaders, redirect: 'follow' });
  } catch (e) {
    return new Response('Upstream fetch failed', { status: 502 });
  }

  if (!upstream.ok && upstream.status !== 206) {
    return new Response('File not available right now. Try again in a minute.', {
      status: 502,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    });
  }

  const out = new Headers();
  out.set('Content-Type', 'application/vnd.android.package-archive');
  out.set('Content-Disposition', 'attachment; filename="EliteInsta.apk"');
  out.set('Accept-Ranges', 'bytes');
  out.set('Cache-Control', 'public, max-age=3600');
  out.set('X-Content-Type-Options', 'nosniff');

  const len = upstream.headers.get('Content-Length');
  if (len) out.set('Content-Length', len);
  const cr = upstream.headers.get('Content-Range');
  if (cr) out.set('Content-Range', cr);

  return new Response(upstream.body, { status: upstream.status, headers: out });
}
