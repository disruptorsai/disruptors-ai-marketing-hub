/**
 * Build step: write worker/routes.json, the list of URL paths the React app actually serves.
 *
 * worker/index.js uses it to tell a real app route that has no prerendered file (e.g. /tools)
 * from a URL that doesn't exist, which gets a real 404 status instead of the old
 * "200 + homepage" soft 404. Unknown /blog/<slug> values 404 unless that post was
 * prerendered (or listed as a public path after the sitemap step).
 *
 * Source of truth: the <Route path="..."> entries in src/pages/index.jsx.
 * - Static paths become exact matches (compared case-insensitively, like React Router).
 * - Paths with a :param or * become prefixes only for internal apps (/admin/, /demos/growth-audit/).
 *   /blog/:slug is NOT a catch-all prefix: unknown slugs must 404.
 * - Data-driven routes (/service-areas/:slug, /glossary/:slug) list every real path instead,
 *   so a slug that doesn't exist still gets a real 404 (scripts/lib/data-pages.mjs).
 * - Published blog slugs are added from Supabase when env vars are present.
 *
 * The generated file is committed, so a deploy always has one; the build regenerates it so it
 * never drifts from the router.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DATA_ROUTE_PATTERNS, dataPages } from './lib/data-pages.mjs';
import { fetchPublishedPosts } from './lib/published-posts.mjs';
import { redirectedPaths } from './lib/redirects.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ROUTER = join(ROOT, 'src', 'pages', 'index.jsx');
const SITEMAP = join(ROOT, 'public', 'sitemap.xml');
const REDIRECTS = join(ROOT, 'public', '_redirects');
const OUT = join(ROOT, 'worker', 'routes.json');
const REDIRECTED = redirectedPaths(REDIRECTS);

const src = readFileSync(ROUTER, 'utf8')
  // ignore commented-out routes, e.g. {/* <Route path="/contact" ... /> ARCHIVED */}
  .replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, '')
  .replace(/^\s*\/\/.*$/gm, '');

const exact = new Set();
const prefixes = new Set(['/admin/']);
const internalPrefixes = ['/admin/', '/app/', '/demos/', '/connectqr1/', '/auth/'];

// Redirect-only paths must not be treated as app routes: the Worker 301s them
// before the SPA shell is served. /pricing now goes to /free-proposal.
const REDIRECT_ONLY = new Set([
  '/pricing',
  '/book-strategy-session',
  '/home',
  '/resources',
  '/privacy-policy',
  '/work-granite-paving',
  '/work-timber-view-financial',
  '/work-auto-trim-utah',
  '/work-muscle-works',
  '/work-neuro-mastery',
  '/work-saas-content-engine',
  '/work-sound-corrections',
  '/work-the-wellness-way',
  '/work-tradeworx-usa',
  '/tools-seo-audit',
]);

for (const [, path] of src.matchAll(/<Route\s+path="([^"]+)"/g)) {
  if (path === '*' || DATA_ROUTE_PATTERNS.includes(path)) continue;
  const normalized = path.toLowerCase().replace(/\/+$/, '') || '/';
  if (REDIRECT_ONLY.has(normalized)) continue;
  const dyn = path.search(/\/(:|\*)/);
  if (dyn === -1) exact.add(normalized);
  else {
    const prefix = `${path.slice(0, dyn).toLowerCase()}/`;
    // /blog/:slug used to be a prefix, which made every unknown slug a soft 404.
    if (prefix === '/blog/') continue;
    prefixes.add(prefix);
  }
}

for (const p of await dataPages()) exact.add(p.path.toLowerCase());

const publicPaths = new Set(['/']);
try {
  const sitemap = readFileSync(SITEMAP, 'utf8');
  for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const path = (loc.replace('https://disruptorsmedia.com', '') || '/').toLowerCase();
    if (!REDIRECTED.has(path)) publicPaths.add(path);
  }
} catch {
  // public/sitemap.xml is optional at generate time; data pages still fill the set.
}
for (const p of await dataPages()) publicPaths.add(p.path.toLowerCase());
for (const post of await fetchPublishedPosts()) {
  if (post.slug) {
    const path = `/blog/${post.slug}`.toLowerCase();
    // 301'd posts stay published in Supabase but are not public sitemap URLs.
    if (REDIRECTED.has(path)) continue;
    exact.add(path);
    publicPaths.add(path);
  }
}

if (exact.size < 20) {
  console.error(`[routes] only ${exact.size} routes found in src/pages/index.jsx — refusing to write a broken manifest.`);
  process.exit(1);
}

const isInternal = (path) =>
  internalPrefixes.some((prefix) => path === prefix.slice(0, -1) || path.startsWith(prefix))
  || [
    '/ai-content-writer',
    '/animations-demo',
    '/blog-detail',
    '/blog-new',
    '/carousel-generator',
    '/business-brain-manager',
    '/keyword-research',
    '/graveyard-archive',
    '/resources-ai-suitcase-terms-decoded',
    '/screenshot-manager',
    '/text-glitch-demo',
    '/video-scrub-demo',
    '/404',
  ].includes(path);

const publicList = [...exact].filter((path) => publicPaths.has(path) && !isInternal(path)).sort();
const internalList = [...exact].filter((path) => isInternal(path) || !publicPaths.has(path)).sort();

const manifest = {
  exact: [...exact].sort(),
  public: publicList,
  internal: internalList,
  prefixes: [...prefixes].sort(),
  internalPrefixes,
};
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`[routes] wrote worker/routes.json: ${manifest.exact.length} paths, ${manifest.public.length} public, ${manifest.internal.length} internal, ${manifest.prefixes.length} prefixes.`);
