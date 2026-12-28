/**
 * Build step: write worker/routes.json, the list of URL paths the React app actually serves.
 *
 * worker/index.js uses it to tell a real app route that has no prerendered file (e.g. /tools,
 * /blog/<a post published after the last deploy>) from a URL that doesn't exist, which gets a
 * real 404 status instead of the old "200 + homepage" soft 404.
 *
 * Source of truth: the <Route path="..."> entries in src/pages/index.jsx.
 * - Static paths become exact matches (compared case-insensitively, like React Router).
 * - Paths with a :param or * become prefixes up to that segment (/blog/:slug -> /blog/).
 * - /admin/ is added as a prefix for the admin app (src/admin/routes.jsx).
 * - Data-driven routes (/service-areas/:slug, /glossary/:slug) list every real path instead,
 *   so a slug that doesn't exist still gets a real 404 (scripts/lib/data-pages.mjs).
 *
 * The generated file is committed, so a deploy always has one; the build regenerates it so it
 * never drifts from the router.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DATA_ROUTE_PATTERNS, dataPages } from './lib/data-pages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ROUTER = join(ROOT, 'src', 'pages', 'index.jsx');
const OUT = join(ROOT, 'worker', 'routes.json');

const src = readFileSync(ROUTER, 'utf8')
  // ignore commented-out routes, e.g. {/* <Route path="/contact" ... /> ARCHIVED */}
  .replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, '')
  .replace(/^\s*\/\/.*$/gm, '');

const exact = new Set();
const prefixes = new Set(['/admin/']);

// Redirect-only paths must not be treated as app routes: the Worker 301s them
// before the SPA shell is served. /pricing now goes to /free-proposal.
const REDIRECT_ONLY = new Set([
  '/pricing',
  '/work-granite-paving',
  '/work-timber-view-financial',
  '/work-auto-trim-utah',
  '/work-muscle-works',
  '/work-neuro-mastery',
  '/work-saas-content-engine',
  '/work-sound-corrections',
  '/work-the-wellness-way',
  '/work-tradeworx-usa',
]);

for (const [, path] of src.matchAll(/<Route\s+path="([^"]+)"/g)) {
  if (path === '*' || DATA_ROUTE_PATTERNS.includes(path)) continue;
  const normalized = path.toLowerCase().replace(/\/+$/, '') || '/';
  if (REDIRECT_ONLY.has(normalized)) continue;
  const dyn = path.search(/\/(:|\*)/);
  if (dyn === -1) exact.add(normalized);
  else prefixes.add(`${path.slice(0, dyn).toLowerCase()}/`);
}

for (const p of await dataPages()) exact.add(p.path.toLowerCase());

if (exact.size < 20) {
  console.error(`[routes] only ${exact.size} routes found in src/pages/index.jsx — refusing to write a broken manifest.`);
  process.exit(1);
}

const manifest = { exact: [...exact].sort(), prefixes: [...prefixes].sort() };
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`[routes] wrote worker/routes.json: ${manifest.exact.length} paths, ${manifest.prefixes.length} prefixes.`);
