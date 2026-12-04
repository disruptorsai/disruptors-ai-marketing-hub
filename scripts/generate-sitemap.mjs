/**
 * Post-build step: add published blog posts to dist/sitemap.xml.
 *
 * public/sitemap.xml holds the static routes and Vite copies it into dist/. This appends a
 * <url> for every published post that isn't already listed. Runs as part of `npm run build`.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchPublishedPosts } from './lib/published-posts.mjs';
import { dataPages } from './lib/data-pages.mjs';

const SITE_URL = 'https://disruptorsmedia.com';
const SITEMAP = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist', 'sitemap.xml');

const escapeXml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

if (!existsSync(SITEMAP)) {
  console.error('[sitemap] dist/sitemap.xml not found — run `vite build` first.');
  process.exit(1);
}

const posts = await fetchPublishedPosts();
let xml = readFileSync(SITEMAP, 'utf8');

// Posts that are 301'd elsewhere (merged into another page) stay published in Supabase but
// must not be listed in the sitemap, or prerendered by scripts/prerender.mjs, which reads it.
const REDIRECTS = join(dirname(SITEMAP), '_redirects');
const redirected = new Set(
  existsSync(REDIRECTS)
    ? readFileSync(REDIRECTS, 'utf8')
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line && !line.startsWith('#'))
        .map((line) => line.split(/\s+/)[0])
    : [],
);

const skipped = [];
const entries = posts
  .filter((p) => {
    const isRedirected = redirected.has(`/blog/${p.slug}`);
    if (isRedirected) skipped.push(p.slug);
    return !isRedirected;
  })
  .map((p) => ({ ...p, loc: escapeXml(`${SITE_URL}/blog/${encodeURI(p.slug)}`) }))
  .filter((p) => !xml.includes(`<loc>${p.loc}</loc>`))
  .map((p) => {
    const lastmod = (p.updated_at || p.published_at || p.created_at || '').slice(0, 10);
    return [
      '  <url>',
      `    <loc>${p.loc}</loc>`,
      ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
      '    <changefreq>monthly</changefreq>',
      '    <priority>0.6</priority>',
      '  </url>',
    ].join('\n');
  });

if (entries.length) {
  xml = xml.replace('</urlset>', `\n  <!-- Blog posts (generated at build time) -->\n${entries.join('\n')}\n</urlset>`);
  writeFileSync(SITEMAP, xml, 'utf8');
}

// Service-area and glossary-term pages (from data files; see scripts/lib/data-pages.mjs).
const dataEntries = (await dataPages())
  .map((p) => ({ ...p, loc: escapeXml(`${SITE_URL}${p.path}`) }))
  .filter((p) => !xml.includes(`<loc>${p.loc}</loc>`))
  .map((p) =>
    [
      '  <url>',
      `    <loc>${p.loc}</loc>`,
      ...(p.lastmod ? [`    <lastmod>${p.lastmod}</lastmod>`] : []),
      '    <changefreq>monthly</changefreq>',
      `    <priority>${p.priority}</priority>`,
      '  </url>',
    ].join('\n'),
  );
if (dataEntries.length) {
  xml = xml.replace('</urlset>', `\n  <!-- Service areas and glossary terms (generated at build time) -->\n${dataEntries.join('\n')}\n</urlset>`);
  writeFileSync(SITEMAP, xml, 'utf8');
}

console.log(`[sitemap] added ${entries.length} blog URL(s) to dist/sitemap.xml.`);
console.log(`[sitemap] added ${dataEntries.length} service-area / glossary URL(s).`);
if (skipped.length) console.log(`[sitemap] left out ${skipped.length} redirected post(s): ${skipped.join(', ')}`);
