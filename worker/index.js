/**
 * Cloudflare Worker for disruptorsmedia.com: real 404s for the static site.
 *
 * run_worker_first is on so this Worker can 301 trailing slashes and uppercase
 * paths before Cloudflare's default 307 slash redirect, then hand real files
 * back to the static-asset binding.
 *
 *   - trailing slash → 301 to the slashless URL
 *   - uppercase path → 301 to the lowercase canonical when that page exists
 *   - prerendered / static file → serve as-is
 *   - internal/demo/app route with no file → SPA shell, 200, X-Robots-Tag: noindex
 *   - public route with no file (SPA fallback) → shell, 200
 *   - anything else, including unknown /blog/<slug> → 404.html with a real 404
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
const PUBLIC = new Set(ROUTES.public || ROUTES.exact);
const INTERNAL = new Set(ROUTES.internal || []);
const SITE = 'https://disruptorsmedia.com';
const INDEXNOW_KEY = '1a30b59c355ca7eb98adc0a7ce2859d5'; // public by design: served at /<key>.txt
const INDEXNOW_DAYS = 4; // runs every 3 days; a day of overlap
const PREFIXES = ROUTES.prefixes;
const INTERNAL_PREFIXES = ROUTES.internalPrefixes || ['/admin/', '/app/', '/demos/', '/connectqr1/', '/auth/'];

const CANONICAL_REDIRECTS = {
  '/pricing': '/free-proposal',
  '/book-strategy-session': '/free-proposal',
  '/home': '/',
  '/resources': '/ai-tools',
  '/tools-seo-audit': '/marketing-audit',
  '/privacy-policy': '/privacy',
  '/work-granite-paving': '/work',
  '/work-timber-view-financial': '/work',
  '/work-auto-trim-utah': '/work',
  '/work-muscle-works': '/work',
  '/work-neuro-mastery': '/work',
  '/work-saas-content-engine': '/work',
  '/work-sound-corrections': '/work',
  '/work-the-wellness-way': '/work',
  '/work-tradeworx-usa': '/work',
  '/work-joxel-group': '/work',
};

function decodePath(pathname) {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return null;
  }
}

function slashless(pathname) {
  return pathname.replace(/\/+$/, '') || '/';
}

function isInternalRoute(path) {
  return INTERNAL.has(path) || INTERNAL_PREFIXES.some((p) => path === p.slice(0, -1) || path.startsWith(p));
}

function isPublicRoute(path) {
  return PUBLIC.has(path) || PREFIXES.some((p) => `${path}/`.startsWith(p) && !INTERNAL_PREFIXES.includes(p));
}

function isKnownRoute(path) {
  return EXACT.has(path) || isInternalRoute(path) || isPublicRoute(path);
}

const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

// Report-only while we confirm third-party hosts. Applied to HTML responses only.
const CSP_REPORT_ONLY = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self' https://api.leadconnectorhq.com https://*.leadconnectorhq.com",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net https://link.msgsndr.com https://*.msgsndr.com https://www.youtube.com https://www.youtube-nocookie.com https://s.ytimg.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https://ulfnzcniivkjtfaoxfmi.supabase.co https://*.supabase.co https://i.ytimg.com https://img.youtube.com https://*.ytimg.com https://res.cloudinary.com https://images.unsplash.com https://www.facebook.com https://www.google-analytics.com https://www.googletagmanager.com https://*.google.com https://*.g.doubleclick.net https://*.leadconnectorhq.com https://*.msgsndr.com",
  "media-src 'self' blob: https://ulfnzcniivkjtfaoxfmi.supabase.co https://*.supabase.co https://res.cloudinary.com",
  "connect-src 'self' https://ulfnzcniivkjtfaoxfmi.supabase.co wss://ulfnzcniivkjtfaoxfmi.supabase.co https://*.supabase.co https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://*.googletagmanager.com https://connect.facebook.net https://www.facebook.com https://*.facebook.com https://api.leadconnectorhq.com https://*.leadconnectorhq.com https://*.msgsndr.com https://*.google.com",
  "frame-src 'self' https://api.leadconnectorhq.com https://*.leadconnectorhq.com https://*.msgsndr.com https://www.youtube.com https://www.youtube-nocookie.com https://www.googletagmanager.com https://www.facebook.com",
  "worker-src 'self' blob:",
  "child-src 'self' blob: https://api.leadconnectorhq.com https://*.leadconnectorhq.com https://www.youtube.com https://www.youtube-nocookie.com",
].join('; ');

function isHtmlResponse(response) {
  const type = (response.headers.get('content-type') || '').toLowerCase();
  return type.includes('text/html');
}

function withSecurityHeaders(response) {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(name, value);
  }
  if (isHtmlResponse(response)) {
    headers.set('Content-Security-Policy-Report-Only', CSP_REPORT_ONLY);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function redirectTo(url, pathname, status = 301) {
  const dest = new URL(url);
  dest.pathname = pathname;
  return Response.redirect(dest, status);
}

async function assetResponse(env, request, url, pathname) {
  const assetUrl = new URL(url);
  assetUrl.pathname = pathname;
  return env.ASSETS.fetch(new Request(assetUrl, request));
}

async function spaShell(env, request, url, { noindex = false } = {}) {
  const shell = await env.ASSETS.fetch(new Request(new URL('/', url), request));
  const headers = new Headers(shell.headers);
  if (noindex) headers.set('X-Robots-Tag', 'noindex, nofollow');
  return new Response(request.method === 'HEAD' ? null : shell.body, { status: 200, headers });
}

async function notFound(env, request, url) {
  const page = await env.ASSETS.fetch(new Request(new URL('/404', url), { method: 'GET' }));
  const headers = new Headers(page.headers);
  headers.set('X-Robots-Tag', 'noindex');
  headers.set('Cache-Control', 'no-cache');
  return new Response(request.method === 'HEAD' ? null : page.body, { status: 404, headers });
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
    // Cloudflare Always Use HTTPS already 301s public HTTP to HTTPS.
    // If this Worker still sees http on the live host, upgrade it here too.
    // Local Wrangler serves http on localhost, so leave that scheme alone.
    const localHost = url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '[::1]';
    if (url.protocol === 'http:' && !localHost) {
      url.protocol = 'https:';
      return withSecurityHeaders(Response.redirect(url.toString(), 301));
    }
    return withSecurityHeaders(await handleRequest(request, env, url));
  },
};

async function handleRequest(request, env, url) {
  const decoded = decodePath(url.pathname);
  if (decoded == null) return notFound(env, request, url);

  // Protocol-relative paths such as //example.com must 404, not redirect.
  if (url.pathname.startsWith('//') || decoded.startsWith('//')) {
    return notFound(env, request, url);
  }

  // API routes must run in the Worker even when a static file would otherwise match.
  if (decoded === '/api/seo-audit') {
    return handleSeoAuditRequest(request, env);
  }
  if (decoded === '/api/seo-audit-lead') {
    return handleSeoAuditLeadRequest(request, env);
  }
  if (decoded.startsWith('/api/')) {
    return jsonResponse({ error: 'Not found' }, 404);
  }

  const path = slashless(decoded);
  const lower = path.toLowerCase();

  // Canonical 301s run before static files so a leftover prerendered HTML file
  // cannot keep a retired URL indexable. Trailing-slash variants of redirected
  // paths go straight to the destination in one hop.
  if (CANONICAL_REDIRECTS[lower]) {
    return redirectTo(url, CANONICAL_REDIRECTS[lower]);
  }

  // Permanent slashless URLs. Cloudflare's default html_handling issues a 307.
  if (decoded.length > 1 && decoded.endsWith('/')) {
    return redirectTo(url, path);
  }

  // Serve the exact file first. Hashed JS/CSS names are mixed-case and must not
  // be treated as uppercase page URLs.
  const asset = await assetResponse(env, request, url, path);
  if (asset.status !== 404) {
    if (isInternalRoute(lower)) {
      const headers = new Headers(asset.headers);
      headers.set('X-Robots-Tag', 'noindex, nofollow');
      return new Response(request.method === 'HEAD' ? null : asset.body, { status: asset.status, headers });
    }
    return asset;
  }

  // Case variants of a real page go to the lowercase canonical. Unknown mixed-case
  // paths 404 instead of serving the homepage.
  if (path !== lower) {
    if (CANONICAL_REDIRECTS[lower]) {
      return redirectTo(url, CANONICAL_REDIRECTS[lower]);
    }
    const lowerAsset = await assetResponse(env, request, url, lower);
    if (lowerAsset.status !== 404 || isKnownRoute(lower)) {
      return redirectTo(url, lower);
    }
    return notFound(env, request, url);
  }

  if (isInternalRoute(path)) {
    return spaShell(env, request, url, { noindex: true });
  }

  // Public marketing routes that failed prerender still need the SPA shell.
  // Unknown /blog/<slug> values are not public routes, so they 404.
  if (isPublicRoute(path)) {
    return spaShell(env, request, url);
  }

  return notFound(env, request, url);
}
