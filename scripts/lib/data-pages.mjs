/**
 * Pages generated from data files rather than one route each:
 *   /service-areas/<slug>  src/data/service-areas.json (live waves only)
 *   /glossary/<slug>       src/data/glossary.js
 *
 * Used by generate-route-manifest.mjs (so the Worker 404s slugs that don't exist instead of
 * serving the app shell) and generate-sitemap.mjs (which also drives the prerender).
 */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

/** Router patterns whose paths come from data (exact paths instead of a prefix). */
export const DATA_ROUTE_PATTERNS = ['/service-areas/:slug', '/glossary/:slug'];

export async function dataPages() {
  const areas = JSON.parse(readFileSync(join(ROOT, 'src', 'data', 'service-areas.json'), 'utf8'));
  const cities = areas.cities
    .filter((c) => c.wave <= areas.liveWave)
    .map((c) => ({ path: `/service-areas/${c.slug}`, lastmod: areas.updated, priority: '0.5' }));

  const glossary = await import(pathToFileURL(join(ROOT, 'src', 'data', 'glossary.js')).href);
  const terms = glossary.GLOSSARY.flatMap((g) => g.terms).map((t) => ({
    path: `/glossary/${t.slug}`,
    lastmod: glossary.GLOSSARY_UPDATED,
    priority: '0.5',
  }));

  return [...cities, ...terms];
}
