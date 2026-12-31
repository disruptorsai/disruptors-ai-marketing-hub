/**
 * Post-build step: prerender every URL in dist/sitemap.xml to static HTML.
 *
 * Why: the site is a client-rendered SPA. Without this step every URL serves the same
 * index.html, so crawlers that read raw HTML (AI search crawlers, link previews, and
 * Google's first pass) see the homepage title, description and canonical on every page,
 * and an empty <div id="root">.
 *
 * How: serve dist/ locally with an SPA fallback, open each sitemap URL in headless
 * Chromium (Playwright), wait until usePageMeta has set that route's canonical, then
 * write a copy of the built index.html with:
 *   - the route's <title>, description, canonical, robots, Open Graph, Twitter and
 *     article tags (the ones usePageMeta manages), and its page JSON-LD
 *   - the rendered #root markup, so the body text is in the raw HTML
 * The app's scripts are untouched: in the browser React mounts with createRoot and
 * replaces the prerendered markup, exactly as before.
 *
 * Output path: /about -> dist/about.html, /blog/x -> dist/blog/x.html, / -> dist/index.html.
 * Cloudflare static assets (html_handling "auto-trailing-slash", the default) serve
 * /about from about.html with no redirect, so URLs keep their current form.
 *
 * Routes come from dist/sitemap.xml (static pages from public/sitemap.xml plus the blog
 * posts appended by generate-sitemap.mjs), so run this after that script. A page only
 * gets prerendered if it is in the sitemap.
 *
 * Non-fatal by default: if Chromium can't be installed or launched (e.g. missing system
 * libraries in the build image), it logs a warning and leaves the plain SPA build in
 * place, so a deploy never breaks because of this step. Pass --strict (npm run
 * build:prerender) or set PRERENDER_STRICT=1 to make any failure exit non-zero.
 */
import { createServer } from 'node:http';
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_URL = 'https://disruptorsmedia.com';
const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const STRICT = process.env.PRERENDER_STRICT === '1' || process.argv.includes('--strict');
const CONCURRENCY = Number(process.env.PRERENDER_CONCURRENCY || 4);
const PAGE_TIMEOUT_MS = 30_000;

const log = (...a) => console.log('[prerender]', ...a);
const warn = (...a) => console.warn('[prerender] WARNING:', ...a);

function bail(message) {
  if (STRICT) {
    console.error(`[prerender] FAILED: ${message}`);
    process.exit(1);
  }
  warn(`${message} — skipping prerender; the plain SPA build will be deployed.`);
  process.exit(0);
}

// ---------------------------------------------------------------------------
// Inputs
// ---------------------------------------------------------------------------
const SHELL_PATH = join(DIST, 'index.html');
const SITEMAP_PATH = join(DIST, 'sitemap.xml');
if (!existsSync(SHELL_PATH) || !existsSync(SITEMAP_PATH)) {
  bail('dist/index.html or dist/sitemap.xml missing (run vite build and generate-sitemap first)');
}

// Keep the untouched SPA shell in memory: it is both the template for every page and
// what the local server falls back to while rendering.
const SHELL = readFileSync(SHELL_PATH, 'utf8');
if (!SHELL.includes('<div id="root"></div>')) {
  bail('dist/index.html has no empty <div id="root"></div> (already prerendered?)');
}

const routes = [...readFileSync(SITEMAP_PATH, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace(/&amp;/g, '&').trim())
  .filter((loc) => loc.startsWith(SITE_URL))
  .map((loc) => decodeURI(loc.slice(SITE_URL.length)) || '/')
  .filter((path, i, all) => all.indexOf(path) === i);

if (routes.length === 0) bail('no URLs found in dist/sitemap.xml');

// ---------------------------------------------------------------------------
// Static server over dist/ with SPA fallback to the original shell
// ---------------------------------------------------------------------------
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml',
  '.webmanifest': 'application/manifest+json',
};

const server = createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const filePath = normalize(join(DIST, urlPath));
  if (filePath.startsWith(DIST) && existsSync(filePath) && statSync(filePath).isFile() && urlPath !== '/index.html') {
    res.writeHead(200, { 'content-type': MIME[extname(filePath).toLowerCase()] || 'application/octet-stream' });
    res.end(readFileSync(filePath));
    return;
  }
  res.writeHead(200, { 'content-type': MIME['.html'] });
  res.end(SHELL);
});
await new Promise((resolve) => server.listen(0, resolve));
// Must be "localhost": src/utils/cacheBuster.js and versionCheck.js treat that hostname as
// dev and skip their reload logic, which would otherwise reload the page mid-render.
const ORIGIN = `http://localhost:${server.address().port}`;

// ---------------------------------------------------------------------------
// Browser
// ---------------------------------------------------------------------------
let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch (err) {
  server.close();
  bail(`playwright is not installed (${err.message})`);
}

// PRERENDER_BROWSER_CHANNEL=chrome|msedge uses an installed browser instead of
// Playwright's own Chromium (handy on a dev machine). Unset in the build image.
async function launch() {
  const channel = process.env.PRERENDER_BROWSER_CHANNEL;
  return chromium.launch({ headless: true, ...(channel ? { channel } : {}) });
}

// Cloudflare Workers Builds runs on a Linux image without Chromium's system libraries
// (libnss3, libatk, libasound2…) and can't apt-install them, so Playwright's own Chromium
// fails host validation there (seen on the 2026-12-03 production build). @sparticuz/chromium
// ships a self-contained Chromium with those libraries; 140.0.0 matches Playwright 1.55's
// Chromium 140. Its default args include --single-process, which breaks the parallel browser
// contexts used here, so that (and its own headless flag) is dropped.
async function launchSelfContained() {
  const { default: sparticuz } = await import('@sparticuz/chromium');
  const args = sparticuz.args.filter((a) => a !== '--single-process' && !a.startsWith('--headless'));
  return chromium.launch({ headless: true, executablePath: await sparticuz.executablePath(), args });
}

let browser;
if (process.platform === 'linux' && !process.env.PRERENDER_BROWSER_CHANNEL) {
  try {
    browser = await launchSelfContained();
    log('using the self-contained Chromium (@sparticuz/chromium).');
  } catch (err) {
    warn(`self-contained Chromium failed (${err.message.split('\n')[0]}); trying Playwright's Chromium.`);
  }
}
if (!browser) try {
  browser = await launch();
} catch (err) {
  // Most likely the browser binary isn't downloaded yet (fresh build image). Try once.
  log('Chromium not available, installing the headless shell…');
  try {
    execSync('npx playwright install --only-shell chromium', { stdio: 'inherit', timeout: 5 * 60_000 });
    browser = await launch();
  } catch (err2) {
    server.close();
    bail(`could not launch Chromium (${err2.message.split('\n')[0]})`);
  }
}

// ---------------------------------------------------------------------------
// Render one route
// ---------------------------------------------------------------------------
const BLOCKED_TYPES = new Set(['image', 'media', 'font']);
const isThirdParty = (url) => !url.startsWith(ORIGIN) && !url.includes('.supabase.co');

async function render(path) {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    serviceWorkers: 'block', // presentation-sw.js must not cache or intercept build requests
    userAgent: 'Mozilla/5.0 (compatible; DisruptorsPrerender/1.0)',
  });
  const page = await context.newPage();
  // Skip what doesn't change the markup: media, fonts, and third-party scripts/widgets.
  await page.route('**/*', (route) => {
    const req = route.request();
    if (BLOCKED_TYPES.has(req.resourceType()) || isThirdParty(req.url())) return route.abort();
    return route.continue();
  });

  try {
    const expected = `${SITE_URL}${path}`;
    await page.goto(`${ORIGIN}${encodeURI(path)}`, { waitUntil: 'domcontentloaded', timeout: PAGE_TIMEOUT_MS });
    // usePageMeta sets the canonical once the route (and, for posts, the post data) has loaded.
    // The homepage shell already ships that canonical, and the toaster mounts before the
    // lazy route, so also wait for a real heading instead of any #root child.
    await page.waitForFunction(
      ({ want, home }) => document.querySelector('link[rel="canonical"]')?.getAttribute('href') === want
        && Boolean(document.querySelector('#root h1, #root main'))
        && (!home || Boolean(document.querySelector('#home-faq-heading'))),
      { want: expected, home: path === '/' },
      { timeout: PAGE_TIMEOUT_MS },
    );
    // Scroll through the page so lazy and in-view sections mount, then settle.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 700) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(500);

    const snap = await page.evaluate(() => {
      const managed = [
        'meta[name="description"]', 'meta[name="robots"]', 'link[rel="canonical"]',
        'meta[property^="og:"]', 'meta[name^="twitter:"]', 'meta[property^="article:"]',
      ];
      const tags = managed.flatMap((sel) => [...document.head.querySelectorAll(sel)].map((el) => el.outerHTML));
      const schema = [...document.head.querySelectorAll('script[data-page-schema]')].map((el) => el.textContent);
      return {
        title: document.title,
        tags,
        schema,
        root: document.getElementById('root').innerHTML,
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
      };
    });
    return snap;
  } finally {
    await context.close();
  }
}

// ---------------------------------------------------------------------------
// Write one page
// ---------------------------------------------------------------------------
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const MANAGED_TAG_RE = new RegExp(
  [
    '<meta\\s+name="(?:description|robots|twitter:[^"]+)"[^>]*>\\s*',
    '<meta\\s+property="(?:og:[^"]+|article:[^"]+)"[^>]*>\\s*',
    '<link\\s+rel="canonical"[^>]*>\\s*',
  ].join('|'),
  'g',
);

function optimizePrerenderedHtml(html) {
  // createRoot() replaces the prerendered tree, so a <video><source> in the snapshot
  // starts a download that React then starts again. Keep the poster, drop the file.
  let out = html.replace(/<video\b([^>]*)>/gi, (_, attrs) => {
    const cleaned = attrs
      .replace(/\spreload="[^"]*"/gi, '')
      .replace(/\sautoplay(="[^"]*")?/gi, '')
      .replace(/\ssrc="[^"]*"/gi, '');
    return `<video${cleaned} preload="none">`;
  });
  // Drop video <source> tags only. Picture <source> tags are the AVIF/WebP srcset.
  out = out.replace(/<video\b[\s\S]*?<\/video>/gi, (block) => block.replace(/<source\b[^>]*>/gi, ''));
  // A booking iframe in the snapshot starts the calendar widget before React mounts.
  // The live page adds the iframe again after load. Keep the fallback booking link.
  out = out.replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, '');
  out = out.replace(/<img\b([^>]*?)>/gi, (full, attrs) => {
    if (/\bloading=/i.test(attrs) || /\bfetchpriority=["']high["']/i.test(attrs)) return full;
    return `<img${attrs} loading="lazy">`;
  });
  return out;
}

function buildHtml(snap, path) {
  const schema = snap.schema
    .map((json) => `<script type="application/ld+json" data-page-schema data-prerendered>${json.replace(/<\//g, '<\\/')}</script>`)
    .join('\n    ');
  const homePreload = path === '/'
    ? '    <link rel="preload" href="/site-videos/dmsite/home/website-demo-reel-poster.webp" as="image" type="image/webp" fetchpriority="high">\n'
    : '';
  const lcpMatch = snap.root.match(/<img\b[^>]*fetchpriority=["']high["'][^>]*>/i)
    || snap.root.match(/<img\b[^>]*fetchPriority=["']high["'][^>]*>/i);
  const lcpSrc = lcpMatch ? (lcpMatch[0].match(/\ssrc=["']([^"']+)["']/i) || [])[1] : '';
  const serviceHero = path.startsWith('/solutions-') || path.startsWith('/services/')
    ? `/site-assets/videos/dmsite/services/heroes-2026-12-28/${path.replace(/^\//, '').replace(/\//g, '-')}.webp`
    : '';
  const preloadHref = (lcpSrc && lcpSrc.startsWith('/') ? lcpSrc : '') || '';
  const lcpPreload = path !== '/' && (preloadHref || serviceHero)
    ? `    <link rel="preload" href="${preloadHref || serviceHero}" as="image" fetchpriority="high">\n`
    : '';
  return optimizePrerenderedHtml(
    SHELL
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(snap.title)}</title>`)
      .replace(MANAGED_TAG_RE, '')
      .replace('</head>', `${homePreload}${lcpPreload}    ${snap.tags.join('\n    ')}\n    ${schema}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${snap.root}</div>`),
  );
}

function outputFile(path) {
  if (path === '/') return join(DIST, 'index.html');
  return join(DIST, `${path.replace(/^\/+|\/+$/g, '')}.html`);
}

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------
log(`rendering ${routes.length} URL(s) from dist/sitemap.xml with ${CONCURRENCY} tab(s)…`);
const started = Date.now();
const failures = [];
let done = 0;
let homeHtml = null;

const queue = [...routes];
async function worker() {
  while (queue.length) {
    const path = queue.shift();
    try {
      const snap = await render(path);
      const html = buildHtml(snap, path);
      if (path === '/') {
        homeHtml = html; // written last: the server falls back to the shell until we finish
      } else {
        const file = outputFile(path);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, html);
      }
      done += 1;
    } catch (err) {
      failures.push({ path, error: err.message.split('\n')[0] });
    }
  }
}
await Promise.all(Array.from({ length: Math.min(CONCURRENCY, routes.length) }, worker));
if (homeHtml) writeFileSync(join(DIST, 'index.html'), homeHtml);

await browser.close();
server.close();

log(`prerendered ${done}/${routes.length} URL(s) in ${((Date.now() - started) / 1000).toFixed(1)}s.`);
if (failures.length) {
  failures.forEach((f) => warn(`${f.path}: ${f.error}`));
  if (STRICT) {
    console.error(`[prerender] FAILED: ${failures.length} URL(s) could not be prerendered.`);
    process.exit(1);
  }
  warn(`${failures.length} URL(s) left as the plain SPA shell.`);
}
