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
 *
 * It also runs on a schedule (wrangler.jsonc triggers.crons, every 3 days): it reads the
 * deployed sitemap and sends pages whose lastmod is recent to IndexNow (Bing and partner
 * engines), so new and changed pages are picked up quickly. Google doesn't use IndexNow.
 * scripts/indexnow.mjs does the same by hand (e.g. --all after a big launch).
 */
import ROUTES from './routes.json';
import { handleSeoAuditRequest, jsonResponse } from './seo-audit.js';
import { handleSeoAuditLeadRequest } from './seo-audit-lead.js';

const EXACT = new Set(ROUTES.exact);
const SITE = 'https://disruptorsmedia.com';
const INDEXNOW_KEY = '1a30b59c355ca7eb98adc0a7ce2859d5'; // public by design: served at /<key>.txt
const INDEXNOW_DAYS = 4; // runs every 3 days; a day of overlap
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

async function submitRecentToIndexNow(env) {
  const res = await env.ASSETS.fetch(new Request(`${SITE}/sitemap.xml`));
  const xml = await res.text();
  const since = Date.now() - INDEXNOW_DAYS * 86_400_000;
  const urlList = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)]
    .map(([, block]) => ({
      loc: block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim().replace(/&amp;/g, '&'),
      lastmod: block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim(),
    }))
    .filter((e) => e.loc?.startsWith(`${SITE}/`) && e.lastmod && Date.parse(e.lastmod) >= since)
    .map((e) => e.loc)
    .slice(0, 10_000);
  if (!urlList.length) {
    console.log('[indexnow] nothing changed recently');
    return;
  }
  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: 'disruptorsmedia.com', key: INDEXNOW_KEY, keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`, urlList }),
  });
  console.log(`[indexnow] submitted ${urlList.length} URL(s): HTTP ${r.status}`);
}

export default {
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(submitRecentToIndexNow(env));
  },


  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';

    // API routes must run in the Worker even when a static file would otherwise match.
    // wrangler.jsonc sets assets.run_worker_first to ["/api/*"] so these handlers win.
    if (path === '/api/seo-audit') {
      return handleSeoAuditRequest(request, env);
    }
    if (path === '/api/seo-audit-lead') {
      return handleSeoAuditLeadRequest(request, env);
    }
    if (path.startsWith('/api/')) {
      return jsonResponse({ error: 'Not found' }, 404);
    }

    // Pricing is no longer advertised. Old bookmarks and inbound links go to the
    // proposal-call booking page instead of a dead end.
    if (path.toLowerCase() === '/pricing') {
      const dest = new URL('/free-proposal', url);
      dest.search = url.search;
      return Response.redirect(dest, 301);
    }

    // Former client case studies that were unpublished. Keep old URLs from 404ing.
    const unpublishedWork = new Set([
      '/work-granite-paving',
      '/work-timber-view-financial',
      '/work-auto-trim-utah',
      '/work-muscle-works',
      '/work-neuro-mastery',
      '/work-saas-content-engine',
      '/work-sound-corrections',
      '/work-the-wellness-way',
      '/work-tradeworx-usa',
      '/work-joxel-group',
    ]);
    if (unpublishedWork.has(path.toLowerCase())) {
      const dest = new URL('/work', url);
      dest.search = url.search;
      return Response.redirect(dest, 301);
    }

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
