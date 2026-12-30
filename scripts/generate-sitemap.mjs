/**
 * Post-build step: add published blog posts to dist/sitemap.xml.
 *
 * public/sitemap.xml holds the static routes and Vite copies it into dist/. This appends a
 * <url> for every published post that isn't already listed, then adds any remaining public
 * Worker routes so the sitemap matches worker/routes.json. Redirected URLs stay out.
 * Runs as part of `npm run build`.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchPublishedPosts } from './lib/published-posts.mjs';
import { dataPages } from './lib/data-pages.mjs';
import { redirectedPaths } from './lib/redirects.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE_URL = 'https://disruptorsmedia.com';
const SITEMAP = join(ROOT, 'dist', 'sitemap.xml');
const ROUTES = join(ROOT, 'worker', 'routes.json');

const escapeXml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

if (!existsSync(SITEMAP)) {
  console.error('[sitemap] dist/sitemap.xml not found. Run `vite build` first.');
  process.exit(1);
}

const posts = await fetchPublishedPosts();
let xml = readFileSync(SITEMAP, 'utf8');

// Posts that are 301'd elsewhere (merged into another page) stay published in Supabase but
// must not be listed in the sitemap, or prerendered by scripts/prerender.mjs, which reads it.
const redirected = new Set([
  ...redirectedPaths(join(ROOT, 'dist', '_redirects')),
  ...redirectedPaths(join(ROOT, 'public', '_redirects')),
]);

const listedPaths = () =>
  new Set(
    [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => {
      const path = loc.replace(SITE_URL, '') || '/';
      return path.toLowerCase();
    }),
  );

const urlEntry = (loc, { lastmod, changefreq = 'monthly', priority = '0.6' } = {}) =>
  [
    '  <url>',
    `    <loc>${loc}</loc>`,
    ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
  ].join('\n');

const skipped = [];
const entries = posts
  .filter((p) => {
    const path = `/blog/${p.slug}`.toLowerCase();
    const isRedirected = redirected.has(path);
    if (isRedirected) skipped.push(p.slug);
    return !isRedirected;
  })
  .map((p) => ({ ...p, loc: escapeXml(`${SITE_URL}/blog/${encodeURI(p.slug)}`) }))
  .filter((p) => !xml.includes(`<loc>${p.loc}</loc>`))
  .map((p) => {
    const lastmod = (p.updated_at || p.published_at || p.created_at || '').slice(0, 10);
    return urlEntry(p.loc, { lastmod, priority: '0.6' });
  });

if (entries.length) {
  xml = xml.replace('</urlset>', `\n  <!-- Blog posts (generated at build time) -->\n${entries.join('\n')}\n</urlset>`);
  writeFileSync(SITEMAP, xml, 'utf8');
}

// Service-area and glossary-term pages (from data files; see scripts/lib/data-pages.mjs).
const dataEntries = (await dataPages())
  .map((p) => ({ ...p, loc: escapeXml(`${SITE_URL}${p.path}`) }))
  .filter((p) => !xml.includes(`<loc>${p.loc}</loc>`))
  .map((p) => urlEntry(p.loc, { lastmod: p.lastmod, priority: p.priority }));
if (dataEntries.length) {
  xml = xml.replace('</urlset>', `\n  <!-- Service areas and glossary terms (generated at build time) -->\n${dataEntries.join('\n')}\n</urlset>`);
  writeFileSync(SITEMAP, xml, 'utf8');
}

// Catch any public Worker route that the static sitemap, blog list, or data pages missed.
let publicAdded = 0;
if (existsSync(ROUTES)) {
  const manifest = JSON.parse(readFileSync(ROUTES, 'utf8'));
  const present = listedPaths();
  const missing = (manifest.public || [])
    .map((path) => path.toLowerCase())
    .filter((path) => path && !redirected.has(path) && !present.has(path));
  if (missing.length) {
    const extra = missing.map((path) => {
      const loc = escapeXml(`${SITE_URL}${path === '/' ? '/' : encodeURI(path)}`);
      return urlEntry(loc, { priority: path.startsWith('/blog/') ? '0.6' : '0.5' });
    });
    xml = xml.replace('</urlset>', `\n  <!-- Public routes added from worker/routes.json -->\n${extra.join('\n')}\n</urlset>`);
    publicAdded = missing.length;
  }
}

writeFileSync(SITEMAP, xml, 'utf8');

// Listing data for the prerendered /blog index. Titles and links only; post bodies stay in Supabase.
const blogIndex = posts
  .filter((p) => p.slug && !redirected.has(`/blog/${p.slug}`.toLowerCase()))
  .map((p) => ({
    slug: p.slug,
    title: p.title || p.slug,
    excerpt: p.excerpt || '',
    category: p.category || '',
    image: p.featured_image || '',
    tags: Array.isArray(p.tags) ? p.tags : [],
    publishDate: p.published_at || p.created_at || '',
  }));
writeFileSync(join(ROOT, 'dist', 'blog-index.json'), JSON.stringify(blogIndex), 'utf8');
console.log(`[sitemap] wrote ${blogIndex.length} blog listing row(s) to dist/blog-index.json.`);

console.log(`[sitemap] added ${entries.length} blog URL(s) to dist/sitemap.xml.`);
console.log(`[sitemap] added ${dataEntries.length} service-area / glossary URL(s).`);
if (publicAdded) console.log(`[sitemap] added ${publicAdded} public route(s) missing from the sitemap.`);
if (skipped.length) console.log(`[sitemap] left out ${skipped.length} redirected post(s): ${skipped.join(', ')}`);
