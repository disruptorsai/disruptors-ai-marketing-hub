/**
 * Cloudflare Worker for disruptorsmedia.com: real 404s for the static site.
 *
 * Static assets are served first by Cloudflare (wrangler.jsonc `assets`): prerendered pages
 * (/about -> about.html), JS/CSS/images, robots.txt, sitemap.xml and the _redirects rules all
 * resolve without running this code. This Worker only runs for requests that match no file:
 *
 *   - a real app route that has no prerendered file (e.g. /tools, /app/..., a blog post
 *     published after the last deploy): serve the app shell with 200, as before;
 *   - anything else: serve 404.html with a 404 status, so search engines stop indexing
 *     made-up URLs as copies of the homepage ("soft 404s").
 *
 * The list of real routes is generated from the React router at build time
 * (scripts/generate-route-manifest.mjs -> worker/routes.json).
 */
import ROUTES from './routes.json';

const EXACT = new Set(ROUTES.exact);
const PREFIXES = ROUTES.prefixes;

function isAppRoute(pathname) {
  let path;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    return false;
  }
  path = path.toLowerCase().replace(/\/+$/, '') || '/';
  return EXACT.has(path) || PREFIXES.some((p) => `${path}/`.startsWith(p));
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (isAppRoute(url.pathname)) {
      // The SPA shell is the root document; the router renders the right page in the browser.
      const shell = await env.ASSETS.fetch(new Request(new URL('/', url), request));
      return new Response(shell.body, { status: 200, headers: shell.headers });
    }

    const page = await env.ASSETS.fetch(new Request(new URL('/404', url), { method: 'GET' }));
    const headers = new Headers(page.headers);
    headers.set('X-Robots-Tag', 'noindex');
    headers.set('Cache-Control', 'no-cache');
    return new Response(request.method === 'HEAD' ? null : page.body, { status: 404, headers });
  },
};
