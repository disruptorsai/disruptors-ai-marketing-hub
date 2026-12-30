#!/usr/bin/env node
/**
 * Crawl prerendered HTML in dist/ and report technical SEO issues.
 *
 * Usage:
 *   node scripts/seo-crawl.mjs
 *   node scripts/seo-crawl.mjs --json /tmp/seo-report.json
 *
 * Checks titles, descriptions, canonicals, H1s, heading order, JSON-LD,
 * Open Graph/Twitter tags, image alt text, FAQ schema vs page copy,
 * sitemap/robots sanity, orphan sitemap URLs, and broken internal links.
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const SITE = 'https://disruptorsmedia.com';
const jsonOut = process.argv.includes('--json')
  ? process.argv[process.argv.indexOf('--json') + 1]
  : null;

const SCOPE_PREFIXES = [
  '/about',
  '/reviews',
  '/research',
  '/free-proposal',
  '/solutions',
  '/services/',
  '/industries',
  '/service-areas',
  '/utah',
  '/ai-tools',
  '/free-resources',
  '/resources-ai-suitcase-terms-decoded',
];

function walkHtml(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walkHtml(full, acc);
    else if (name.endsWith('.html')) acc.push(full);
  }
  return acc;
}

function fileToPath(file) {
  const rel = relative(DIST, file).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404';
  return `/${rel.replace(/\.html$/, '')}`;
}

function inScope(path) {
  if (path === '/') return false;
  return SCOPE_PREFIXES.some((p) => path === p || path.startsWith(p.endsWith('/') ? p : `${p}/`) || path.startsWith(p));
}

function decode(html) {
  return html
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x27;/g, "'");
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`${name}\\s*=\\s*(["'])(.*?)\\1`, 'i'));
  return m ? decode(m[2]) : '';
}

function first(html, re) {
  const m = html.match(re);
  return m ? decode((m[2] ?? m[1]).trim()) : '';
}

function metaContent(html, attrName, attrValue) {
  const re = new RegExp(`<meta[^>]*${attrName}=["']${attrValue}["'][^>]*>`, 'i');
  const tag = html.match(re)?.[0] || html.match(new RegExp(`<meta[^>]*content=(["']).*?\\1[^>]*${attrName}=["']${attrValue}["'][^>]*>`, 'i'))?.[0];
  return tag ? attr(tag, 'content') : '';
}

function all(html, re) {
  return [...html.matchAll(re)].map((m) => m);
}

function textOf(html) {
  return decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim(),
  );
}

function collectJsonLd(html) {
  const blocks = [];
  const errors = [];
  for (const m of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    const raw = m[1].trim();
    try {
      blocks.push(JSON.parse(raw));
    } catch (err) {
      errors.push(err.message);
    }
  }
  return { blocks, errors };
}

function flattenLd(node, out = []) {
  if (!node) return out;
  if (Array.isArray(node)) {
    node.forEach((n) => flattenLd(n, out));
    return out;
  }
  if (typeof node !== 'object') return out;
  out.push(node);
  if (node['@graph']) flattenLd(node['@graph'], out);
  return out;
}

function typesOf(node) {
  const t = node?.['@type'];
  if (!t) return [];
  return Array.isArray(t) ? t : [t];
}

function headings(html) {
  return [...html.matchAll(/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => ({
    level: Number(m[1][1]),
    text: textOf(m[2]),
  }));
}

function headingSkips(list) {
  const skips = [];
  let prev = 0;
  for (const h of list) {
    if (prev && h.level > prev + 1) skips.push(`h${prev} -> h${h.level} (${h.text.slice(0, 60)})`);
    prev = h.level;
  }
  return skips;
}

function internalLinks(html) {
  const hrefs = [];
  for (const m of html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>/gi)) {
    hrefs.push(decode(m[1]));
  }
  return hrefs;
}

function normalizePath(href, fromPath) {
  if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return null;
  if (href.startsWith('#')) return null;
  let url;
  try {
    url = new URL(href, `${SITE}${fromPath === '/' ? '/' : fromPath}`);
  } catch {
    return { raw: href, broken: true, reason: 'unparseable' };
  }
  if (url.hostname && url.hostname !== 'disruptorsmedia.com' && url.hostname !== 'www.disruptorsmedia.com') {
    return null;
  }
  let path = url.pathname.replace(/\/+$/, '') || '/';
  return { path, hash: url.hash, host: url.hostname, raw: href };
}

function distHas(path) {
  if (path === '/') return existsSync(join(DIST, 'index.html'));
  const clean = path.replace(/^\//, '');
  return (
    existsSync(join(DIST, `${clean}.html`)) ||
    existsSync(join(DIST, clean, 'index.html')) ||
    existsSync(join(DIST, clean))
  );
}

function sitemapPaths() {
  const sitemapFile = existsSync(join(DIST, 'sitemap.xml'))
    ? join(DIST, 'sitemap.xml')
    : join(ROOT, 'public', 'sitemap.xml');
  const xml = readFileSync(sitemapFile, 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
    const loc = m[1].replace(/&amp;/g, '&').trim();
    return loc.replace(SITE, '') || '/';
  });
}

function redirectedPaths() {
  const file = join(ROOT, 'public', '_redirects');
  if (!existsSync(file)) return new Set();
  const set = new Set();
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const src = t.split(/\s+/)[0];
    if (src) set.add(src.replace(/\/+$/, '') || '/');
  }
  return set;
}

function knownPublicPaths() {
  const file = join(ROOT, 'worker', 'routes.json');
  if (!existsSync(file)) return new Set();
  const manifest = JSON.parse(readFileSync(file, 'utf8'));
  return new Set([...(manifest.public || []), ...(manifest.exact || [])]);
}

if (!existsSync(DIST)) {
  console.error('dist/ is missing. Run npm run build first.');
  process.exit(1);
}

const htmlFiles = walkHtml(DIST).filter((f) => !f.endsWith('404.html'));
const pages = [];
const titleMap = new Map();
const descMap = new Map();
const inbound = new Map();

for (const file of htmlFiles) {
  const path = fileToPath(file);
  const html = readFileSync(file, 'utf8');
  const title = first(html, /<title>([\s\S]*?)<\/title>/i);
  const description = metaContent(html, 'name', 'description');
  const canonical = first(html, /<link[^>]*rel=["']canonical["'][^>]*href=(["'])(.*?)\1[^>]*>/i)
    || first(html, /<link[^>]*href=(["'])(.*?)\1[^>]*rel=["']canonical["'][^>]*>/i);
  const robots = metaContent(html, 'name', 'robots');
  const ogTitle = metaContent(html, 'property', 'og:title');
  const ogDesc = metaContent(html, 'property', 'og:description');
  const ogUrl = metaContent(html, 'property', 'og:url');
  const ogImage = metaContent(html, 'property', 'og:image');
  const twCard = metaContent(html, 'name', 'twitter:card');
  const twTitle = metaContent(html, 'name', 'twitter:title');
  const twDesc = metaContent(html, 'name', 'twitter:description');
  const h = headings(html);
  const h1s = h.filter((x) => x.level === 1);
  const { blocks, errors } = collectJsonLd(html);
  const nodes = flattenLd(blocks);
  const types = nodes.flatMap(typesOf);
  const expectedCanonical = path === '/' ? `${SITE}/` : `${SITE}${path}`;
  const imgs = all(html, /<img\b([^>]*)>/gi).map((m) => m[1]);
  const missingAlt = imgs.filter((attrs) => !/\balt\s*=/.test(attrs)).length;
  const emptyAlt = imgs.filter((attrs) => /\balt\s*=\s*["']\s*["']/.test(attrs)).length;
  const pageText = textOf(html);
  const faqNodes = nodes.filter((n) => typesOf(n).includes('FAQPage'));
  const faqMismatches = [];
  for (const faq of faqNodes) {
    for (const q of faq.mainEntity || []) {
      const question = q.name || '';
      const answer = q.acceptedAnswer?.text || '';
      if (question && !pageText.includes(question)) faqMismatches.push(`Q missing: ${question.slice(0, 80)}`);
      if (answer && !pageText.includes(answer)) faqMismatches.push(`A missing: ${answer.slice(0, 80)}`);
    }
  }
  const hasFaqUi = /frequently asked|working with us|questions/i.test(html) && /<h3\b/i.test(html);
  const links = internalLinks(html)
    .map((href) => normalizePath(href, path))
    .filter(Boolean);

  const page = {
    path,
    scope: inScope(path) || path === '/',
    title,
    titleLen: title.length,
    description,
    descLen: description.length,
    canonical,
    expectedCanonical,
    robots,
    ogTitle,
    ogDesc,
    ogUrl,
    ogImage,
    twCard,
    twTitle,
    twDesc,
    h1Count: h1s.length,
    h1s: h1s.map((x) => x.text),
    headingSkips: headingSkips(h),
    jsonLdErrors: errors,
    jsonLdTypes: [...new Set(types)],
    hasService: types.includes('Service'),
    hasFaqSchema: types.includes('FAQPage'),
    hasBreadcrumb: types.includes('BreadcrumbList'),
    hasAggregateRating: types.includes('AggregateRating') || JSON.stringify(blocks).includes('AggregateRating'),
    faqMismatches,
    hasFaqUi,
    missingAlt,
    emptyAlt,
    links,
  };
  pages.push(page);
  if (title) titleMap.set(title, [...(titleMap.get(title) || []), path]);
  if (description) descMap.set(description, [...(descMap.get(description) || []), path]);
  for (const link of links) {
    if (!link.path) continue;
    inbound.set(link.path, (inbound.get(link.path) || 0) + 1);
  }
}

const sitemap = sitemapPaths();
const redirects = redirectedPaths();
const knownPublic = knownPublicPaths();
const blogPrerendered = pages.some((p) => p.path.startsWith('/blog/'));
const robotsTxt = existsSync(join(DIST, 'robots.txt'))
  ? readFileSync(join(DIST, 'robots.txt'), 'utf8')
  : readFileSync(join(ROOT, 'public', 'robots.txt'), 'utf8');

const brokenLinks = [];
for (const page of pages) {
  for (const link of page.links) {
    if (link.broken) {
      brokenLinks.push({ from: page.path, href: link.raw, reason: link.reason });
      continue;
    }
    if (!link.path) continue;
    if (redirects.has(link.path)) {
      brokenLinks.push({ from: page.path, href: link.raw, reason: 'points at redirect source' });
      continue;
    }
    if (!distHas(link.path)) {
      // Allow static files copied into dist (txt, xml, images, pdf).
      const asset = join(DIST, link.path.replace(/^\//, ''));
      // Blog posts may be absent from a local prerender when Supabase env is unset.
      // Treat a known public blog route as present so the crawl still flags unknown slugs.
      // Local builds without Supabase env skip blog prerender. If no blog HTML exists,
      // do not treat /blog links as broken; production builds prerender those posts.
      const blogOk = link.path.startsWith('/blog/') && (!blogPrerendered || knownPublic.has(link.path));
      if (!existsSync(asset) && !blogOk) {
        brokenLinks.push({ from: page.path, href: link.raw, reason: 'no prerendered file or asset' });
      }
    }
  }
}

const sitemapIssues = [];
for (const path of sitemap) {
  if (redirects.has(path)) sitemapIssues.push({ path, issue: 'redirect source in sitemap' });
  const page = pages.find((p) => p.path === path);
  if (!page) {
    sitemapIssues.push({ path, issue: 'sitemap URL has no prerendered HTML' });
    continue;
  }
  if (/noindex/i.test(page.robots || '')) sitemapIssues.push({ path, issue: 'noindex page in sitemap' });
  if (page.canonical !== page.expectedCanonical) {
    sitemapIssues.push({ path, issue: `canonical mismatch: ${page.canonical || '(missing)'}` });
  }
}

const robotsIssues = [];
if (!/Sitemap:\s*https:\/\/disruptorsmedia\.com\/sitemap\.xml/i.test(robotsTxt)) {
  robotsIssues.push('robots.txt does not reference https://disruptorsmedia.com/sitemap.xml');
}
if (/Disallow:\s*\/assets/i.test(robotsTxt) || /Disallow:\s*\/\*\.css/i.test(robotsTxt) || /Disallow:\s*\/\*\.js/i.test(robotsTxt)) {
  robotsIssues.push('robots.txt blocks CSS/JS assets');
}

const scoped = pages.filter((p) => p.scope);
const duplicateTitles = [...titleMap.entries()].filter(([, paths]) => paths.length > 1);
const duplicateDescs = [...descMap.entries()].filter(([, paths]) => paths.length > 1);

function scopedFilter(pred) {
  return scoped.filter(pred);
}

const report = {
  generatedAt: new Date().toISOString(),
  pageCount: pages.length,
  scopedCount: scoped.length,
  counts: {
    duplicateTitles: duplicateTitles.length,
    duplicateDescriptions: duplicateDescs.length,
    missingCanonical: pages.filter((p) => !p.canonical).length,
    canonicalMismatch: pages.filter((p) => p.canonical && p.canonical !== p.expectedCanonical).length,
    multipleH1: pages.filter((p) => p.h1Count > 1).length,
    missingH1: pages.filter((p) => p.h1Count === 0).length,
    jsonLdParseErrors: pages.filter((p) => p.jsonLdErrors.length).length,
    titleOver60: scopedFilter((p) => p.titleLen > 60).length,
    descOver155: scopedFilter((p) => p.descLen > 155).length,
    missingOg: scopedFilter((p) => !p.ogTitle || !p.ogDesc || !p.ogUrl || !p.ogImage).length,
    missingTwitter: scopedFilter((p) => !p.twCard || !p.twTitle || !p.twDesc).length,
    headingSkips: scopedFilter((p) => p.headingSkips.length).length,
    missingBreadcrumb: scopedFilter((p) => p.path !== '/' && !p.hasBreadcrumb).length,
    servicePagesMissingServiceSchema: scopedFilter((p) =>
      (p.path === '/solutions' || p.path.startsWith('/solutions-') || p.path.startsWith('/services/')) && !p.hasService,
    ).length,
    faqSchemaWithoutUi: scopedFilter((p) => p.hasFaqSchema && !p.hasFaqUi).length,
    faqMismatches: scopedFilter((p) => p.faqMismatches.length).length,
    missingAlt: scopedFilter((p) => p.missingAlt > 0).length,
    aggregateRating: pages.filter((p) => p.hasAggregateRating).length,
    sitemapIssues: sitemapIssues.length,
    robotsIssues: robotsIssues.length,
    brokenInternalLinks: brokenLinks.length,
    orphanSitemapUrls: sitemap.filter((path) => path !== '/' && !(inbound.get(path) > 0)).length,
  },
  duplicateTitles: duplicateTitles.map(([title, paths]) => ({ title, paths })),
  duplicateDescriptions: duplicateDescs.map(([description, paths]) => ({ description, paths })),
  missingCanonical: pages.filter((p) => !p.canonical).map((p) => p.path),
  canonicalMismatch: pages.filter((p) => p.canonical && p.canonical !== p.expectedCanonical).map((p) => ({
    path: p.path,
    canonical: p.canonical,
    expected: p.expectedCanonical,
  })),
  multipleH1: pages.filter((p) => p.h1Count > 1).map((p) => ({ path: p.path, h1s: p.h1s })),
  missingH1: pages.filter((p) => p.h1Count === 0).map((p) => p.path),
  jsonLdParseErrors: pages.filter((p) => p.jsonLdErrors.length).map((p) => ({ path: p.path, errors: p.jsonLdErrors })),
  titleOver60: scopedFilter((p) => p.titleLen > 60).map((p) => ({ path: p.path, title: p.title, len: p.titleLen })),
  descOver155: scopedFilter((p) => p.descLen > 155).map((p) => ({ path: p.path, len: p.descLen, description: p.description })),
  headingSkips: scopedFilter((p) => p.headingSkips.length).map((p) => ({ path: p.path, skips: p.headingSkips })),
  missingBreadcrumb: scopedFilter((p) => p.path !== '/' && !p.hasBreadcrumb).map((p) => p.path),
  servicePagesMissingServiceSchema: scopedFilter((p) =>
    (p.path === '/solutions' || p.path.startsWith('/solutions-') || p.path.startsWith('/services/')) && !p.hasService,
  ).map((p) => p.path),
  faqMismatches: scopedFilter((p) => p.faqMismatches.length).map((p) => ({ path: p.path, mismatches: p.faqMismatches })),
  missingAlt: scopedFilter((p) => p.missingAlt > 0).map((p) => ({ path: p.path, missingAlt: p.missingAlt })),
  sitemapIssues,
  robotsIssues,
  brokenInternalLinks: brokenLinks,
  orphanSitemapUrls: sitemap.filter((path) => path !== '/' && !(inbound.get(path) > 0)),
};

function printCounts(label, counts) {
  console.log(`\n${label}`);
  for (const [k, v] of Object.entries(counts)) console.log(`  ${k}: ${v}`);
}

printCounts('SEO crawl counts', report.counts);
if (report.titleOver60.length) {
  console.log('\nTitles over 60:');
  report.titleOver60.forEach((x) => console.log(`  ${x.len} ${x.path} ${x.title}`));
}
if (report.descOver155.length) {
  console.log('\nDescriptions over 155 (scoped, first 30):');
  report.descOver155.slice(0, 30).forEach((x) => console.log(`  ${x.len} ${x.path}`));
}
if (report.servicePagesMissingServiceSchema.length) {
  console.log('\nService/solutions pages missing Service JSON-LD:');
  report.servicePagesMissingServiceSchema.forEach((p) => console.log(`  ${p}`));
}
if (report.brokenInternalLinks.length) {
  console.log('\nBroken internal links (first 40):');
  report.brokenInternalLinks.slice(0, 40).forEach((x) => console.log(`  ${x.from} -> ${x.href} (${x.reason})`));
}
if (report.orphanSitemapUrls.length) {
  console.log('\nOrphan sitemap URLs (first 40):');
  report.orphanSitemapUrls.slice(0, 40).forEach((p) => console.log(`  ${p}`));
}
if (report.sitemapIssues.length) {
  console.log('\nSitemap issues (first 40):');
  report.sitemapIssues.slice(0, 40).forEach((x) => console.log(`  ${x.path}: ${x.issue}`));
}

if (jsonOut) writeFileSync(jsonOut, JSON.stringify(report, null, 2));
console.log(`\nCrawled ${pages.length} HTML file(s), ${scoped.length} in requested scope.`);
