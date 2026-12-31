/**
 * Live-site SEO & AI-search audit for POST /api/seo-audit.
 *
 * Fetches the target homepage plus robots.txt, sitemap.xml, and llms.txt, then
 * scores Technical SEO, On-Page, AI Search / GEO, and Conversion from the
 * extracted signals. Scores are deterministic: the same HTML produces the same
 * numbers. An optional LLM key may rewrite the executive overview; the scraper
 * and scores never depend on one.
 */

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const HOME_TIMEOUT_MS = 12000;
const SIDE_TIMEOUT_MS = 6000;
const MAX_HTML_BYTES = 2_500_000;
const MAX_SIDE_BYTES = 250_000;
const MAX_REDIRECTS = 8;
const SELF_HOSTS = new Set(['disruptorsmedia.com', 'www.disruptorsmedia.com']);
const TRANSIENT_STATUSES = new Set([520, 521, 522, 523, 524]);

const AI_CRAWLERS = ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'OAI-SearchBot'];
const SEARCH_CRAWLERS = ['Googlebot', 'Bingbot'];

const BLOCKED_HOSTS = new Set([
  'localhost',
  'localhost.localdomain',
  'metadata.google.internal',
  'metadata.google.com',
  'kubernetes.default',
  'kubernetes.default.svc',
]);

export function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function handleSeoAuditRequest(request, env = {}) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: { Allow: 'POST, OPTIONS' } });
  }
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Use POST with a JSON body: { "url": "https://example.com" }' }, 405);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: 'Request body must be JSON with a url field.' }, 400);
  }

  const rawUrl = typeof payload?.url === 'string' ? payload.url : '';
  let target;
  try {
    target = await normalizeAndValidateUrl(rawUrl);
  } catch (err) {
    return jsonResponse({ error: err.message || 'Enter a valid public website URL.' }, 400);
  }

  try {
    const report = await runSeoAudit(target, env);
    return jsonResponse(report);
  } catch (err) {
    const message = err?.name === 'AbortError'
      ? 'The website took too long to respond. Try again in a moment.'
      : err?.message || 'Could not audit that website.';
    return jsonResponse({ error: message }, 502);
  }
}

export async function runSeoAudit(targetUrl, env = {}) {
  const started = Date.now();
  const origin = new URL(targetUrl).origin;

  const homepagePromise = fetchPublic(targetUrl, {
    timeoutMs: HOME_TIMEOUT_MS,
    maxBytes: MAX_HTML_BYTES,
    accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
    env,
  });
  const robotsPromise = fetchPublic(`${origin}/robots.txt`, {
    timeoutMs: SIDE_TIMEOUT_MS,
    maxBytes: MAX_SIDE_BYTES,
    accept: 'text/plain,*/*;q=0.8',
    allowHttpError: true,
    env,
  });
  const sitemapPromise = fetchPublic(`${origin}/sitemap.xml`, {
    timeoutMs: SIDE_TIMEOUT_MS,
    maxBytes: MAX_SIDE_BYTES,
    accept: 'application/xml,text/xml,*/*;q=0.8',
    allowHttpError: true,
    env,
  });
  const llmsPromise = fetchPublic(`${origin}/llms.txt`, {
    timeoutMs: SIDE_TIMEOUT_MS,
    maxBytes: MAX_SIDE_BYTES,
    accept: 'text/plain,*/*;q=0.8',
    allowHttpError: true,
    env,
  });

  const [homepage, robots, sitemap, llms] = await Promise.all([
    homepagePromise,
    robotsPromise,
    sitemapPromise,
    llmsPromise,
  ]);

  if (!homepage.ok && homepage.status === 0) {
    throw new Error(homepage.error || 'Could not fetch that website.');
  }
  if (isUnusableHomepage(homepage)) {
    throw new Error('Could not read the homepage HTML. The site returned an error page instead of its content.');
  }

  const html = homepage.body || '';
  const signals = extractSignals({
    requestedUrl: targetUrl,
    finalUrl: homepage.finalUrl || targetUrl,
    status: homepage.status,
    headers: homepage.headers,
    html,
    bytes: homepage.bytes,
    elapsedMs: homepage.elapsedMs,
    robots,
    sitemap,
    llms,
  });

  const categories = scoreCategories(signals);
  const overallScore = Math.round(
    categories.technical.score * 0.3 +
      categories.onPage.score * 0.3 +
      categories.geo.score * 0.2 +
      categories.conversion.score * 0.2,
  );

  const findings = collectFindings(categories);
  const overview = buildOverview(signals, categories, overallScore, findings);
  const enriched = await maybeEnrichOverview(overview, signals, findings, env);

  return {
    ok: true,
    url: targetUrl,
    finalUrl: signals.finalUrl,
    domain: signals.domain,
    fetchedAt: new Date().toISOString(),
    durationMs: Date.now() - started,
    overallScore,
    categories: {
      technical: categories.technical.score,
      onPage: categories.onPage.score,
      geo: categories.geo.score,
      conversion: categories.conversion.score,
    },
    categoryLabels: {
      technical: 'Technical SEO',
      onPage: 'On-Page & Content',
      geo: 'AI Search / GEO',
      conversion: 'Conversion & Trust',
    },
    overview: enriched,
    topFindings: findings.filter((f) => f.status !== 'pass').slice(0, 3),
    findings,
    checks: {
      technical: categories.technical.checks,
      onPage: categories.onPage.checks,
      geo: categories.geo.checks,
      conversion: categories.conversion.checks,
    },
    extracted: signals.extracted,
    actionPlan: findings
      .filter((f) => f.status !== 'pass')
      .map((f, i) => ({
        priority: i + 1,
        title: f.title,
        detail: f.detail,
        category: f.category,
        status: f.status,
      })),
  };
}

export function auditHtmlDocument({
  html,
  url = 'https://example.com/',
  robotsTxt = 'User-agent: *\nAllow: /\n',
  sitemapXml = '<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>',
  llmsTxt = '',
  status = 200,
  bytes,
  elapsedMs = 180,
} = {}) {
  const body = String(html || '');
  const signals = extractSignals({
    requestedUrl: url,
    finalUrl: url,
    status,
    headers: {},
    html: body,
    bytes: bytes ?? new TextEncoder().encode(body).length,
    elapsedMs,
    robots: { ok: Boolean(robotsTxt), status: robotsTxt ? 200 : 404, body: robotsTxt, headers: { 'content-type': 'text/plain' } },
    sitemap: { ok: Boolean(sitemapXml), status: sitemapXml ? 200 : 404, body: sitemapXml, headers: { 'content-type': 'application/xml' } },
    llms: { ok: Boolean(llmsTxt), status: llmsTxt ? 200 : 404, body: llmsTxt, headers: { 'content-type': 'text/plain' } },
  });
  const categories = scoreCategories(signals);
  const overallScore = Math.round(
    categories.technical.score * 0.3 +
      categories.onPage.score * 0.3 +
      categories.geo.score * 0.2 +
      categories.conversion.score * 0.2,
  );
  const findings = collectFindings(categories);
  return {
    ok: true,
    url,
    finalUrl: url,
    domain: signals.domain,
    overallScore,
    categories: {
      technical: categories.technical.score,
      onPage: categories.onPage.score,
      geo: categories.geo.score,
      conversion: categories.conversion.score,
    },
    overview: buildOverview(signals, categories, overallScore, findings),
    topFindings: findings.filter((f) => f.status !== 'pass').slice(0, 3),
    findings,
    checks: {
      technical: categories.technical.checks,
      onPage: categories.onPage.checks,
      geo: categories.geo.checks,
      conversion: categories.conversion.checks,
    },
    extracted: signals.extracted,
    signals,
  };
}

export async function normalizeAndValidateUrl(input) {
  const trimmed = String(input || '').trim();
  if (!trimmed) throw new Error('Enter a website URL.');
  if (trimmed.length > 2048) throw new Error('That URL is too long.');

  let candidate = trimmed;
  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(candidate)) {
    candidate = `https://${candidate}`;
  }

  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error('Enter a valid website URL, such as https://yourwebsite.com');
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Only http and https URLs can be audited.');
  }
  if (parsed.username || parsed.password) {
    throw new Error('URLs with credentials are not allowed.');
  }

  parsed.hash = '';
  await assertPublicUrl(parsed);
  return parsed.href;
}

async function assertPublicUrl(parsed) {
  const hostname = parsed.hostname.replace(/\.$/, '').toLowerCase();
  if (!hostname) throw new Error('Enter a valid website URL.');
  if (BLOCKED_HOSTS.has(hostname) || hostname.endsWith('.localhost') || hostname.endsWith('.local') || hostname.endsWith('.internal')) {
    throw new Error('That host cannot be audited.');
  }
  if (hostname === '0.0.0.0' || hostname === '::' || hostname === '[::]') {
    throw new Error('That host cannot be audited.');
  }

  const literalIp = parseIpLiteral(hostname);
  if (literalIp) {
    if (isPrivateIp(literalIp)) throw new Error('Private or local addresses cannot be audited.');
    return;
  }

  const addresses = await resolveHost(hostname);
  if (!addresses.length) {
    throw new Error('Could not resolve that domain.');
  }
  if (addresses.some(isPrivateIp)) {
    throw new Error('That domain resolves to a private or local address and cannot be audited.');
  }
}

function parseIpLiteral(hostname) {
  const bare = hostname.startsWith('[') && hostname.endsWith(']') ? hostname.slice(1, -1) : hostname;
  if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(bare)) return bare;
  if (bare.includes(':')) return bare;
  return null;
}

function ipv4ToInt(ip) {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null;
  return ((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3];
}

function isPrivateIp(ip) {
  const mapped = ip.toLowerCase().startsWith('::ffff:') ? ip.slice(7) : ip;
  if (mapped.includes('.')) {
    const n = ipv4ToInt(mapped);
    if (n == null) return true;
    const ranges = [
      [0x00000000, 0x00ffffff], // 0.0.0.0/8
      [0x0a000000, 0x0affffff], // 10.0.0.0/8
      [0x64400000, 0x647fffff], // 100.64.0.0/10
      [0x7f000000, 0x7fffffff], // 127.0.0.0/8
      [0xa9fe0000, 0xa9feffff], // 169.254.0.0/16
      [0xac100000, 0xac1fffff], // 172.16.0.0/12
      [0xc0a80000, 0xc0a8ffff], // 192.168.0.0/16
      [0xc0000000, 0xc00000ff], // 192.0.0.0/24
      [0xc0000200, 0xc00002ff], // 192.0.2.0/24
      [0xc6336400, 0xc63364ff], // 198.51.100.0/24
      [0xcb007100, 0xcb0071ff], // 203.0.113.0/24
      [0xe0000000, 0xffffffff], // multicast + reserved
    ];
    return ranges.some(([start, end]) => n >= start && n <= end);
  }

  const v = ip.toLowerCase();
  if (v === '::1' || v === '::') return true;
  if (v.startsWith('fc') || v.startsWith('fd')) return true; // unique local
  if (v.startsWith('fe8') || v.startsWith('fe9') || v.startsWith('fea') || v.startsWith('feb')) return true; // link-local
  if (v.startsWith('ff')) return true;
  return false;
}

async function resolveHost(hostname) {
  const lookup = async (type) => {
    const endpoint = `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(hostname)}&type=${type}`;
    const res = await fetch(endpoint, {
      headers: { Accept: 'application/dns-json' },
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.Answer || [])
      .filter((row) => row.type === 1 || row.type === 28)
      .map((row) => String(row.data || '').replace(/\.$/, ''));
  };

  try {
    const [a, aaaa] = await Promise.all([lookup('A'), lookup('AAAA')]);
    return [...a, ...aaaa];
  } catch {
    return [];
  }
}

async function fetchPublic(url, { timeoutMs, maxBytes, accept, allowHttpError = false, env = {} }) {
  const started = Date.now();
  let current = url;
  let retriedTransient = false;
  try {
    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      const parsed = new URL(current);
      await assertPublicUrl(parsed);

      const res = await fetchTarget(parsed.href, { timeoutMs, accept, env });

      if ([301, 302, 303, 307, 308].includes(res.status)) {
        const location = res.headers.get('location');
        if (!location) {
          return failFetch(started, res.status, 'Redirect missing a Location header.');
        }
        current = new URL(location, parsed.href).href;
        continue;
      }

      if (!retriedTransient && TRANSIENT_STATUSES.has(res.status)) {
        retriedTransient = true;
        hop -= 1;
        continue;
      }

      const buf = await readLimited(res, maxBytes);
      const body = decodeBody(buf, res.headers.get('content-type'));
      const ok = res.status >= 200 && res.status < 400;
      if (!ok && !allowHttpError) {
        return {
          ok: false,
          status: res.status,
          finalUrl: parsed.href,
          headers: headerMap(res.headers),
          body,
          bytes: buf.byteLength,
          elapsedMs: Date.now() - started,
          error: `The website returned HTTP ${res.status}.`,
        };
      }
      return {
        ok,
        status: res.status,
        finalUrl: parsed.href,
        headers: headerMap(res.headers),
        body,
        bytes: buf.byteLength,
        elapsedMs: Date.now() - started,
      };
    }
    return failFetch(started, 0, 'Too many redirects.');
  } catch (err) {
    return failFetch(started, 0, err?.name === 'AbortError' ? 'Request timed out.' : err?.message || 'Fetch failed.');
  }
}

async function fetchTarget(href, { timeoutMs, accept, env }) {
  const headers = {
    'User-Agent': USER_AGENT,
    Accept: accept,
    'Accept-Language': 'en-US,en;q=0.8',
  };

  if (env?.ASSETS && isOwnSiteUrl(href)) {
    return env.ASSETS.fetch(new Request(canonicalOwnSiteUrl(href), {
      method: 'GET',
      redirect: 'manual',
      headers,
    }));
  }

  return fetch(href, {
    method: 'GET',
    redirect: 'manual',
    headers,
    signal: AbortSignal.timeout(timeoutMs),
  });
}

function isOwnSiteUrl(href) {
  try {
    return SELF_HOSTS.has(new URL(href).hostname.replace(/\.$/, '').toLowerCase());
  } catch {
    return false;
  }
}

function canonicalOwnSiteUrl(href) {
  const parsed = new URL(href);
  parsed.protocol = 'https:';
  parsed.hostname = 'disruptorsmedia.com';
  parsed.hash = '';
  return parsed.href;
}

function isUnusableHomepage(fetchResult) {
  if (!fetchResult) return true;
  const body = String(fetchResult.body || '').trim();
  if (TRANSIENT_STATUSES.has(fetchResult.status) || fetchResult.status >= 500) return true;
  if (/^error code:\s*\d+/i.test(body) && body.length < 64) return true;
  if (fetchResult.bytes > 0 && fetchResult.bytes < 64 && !/<html|<title|<body/i.test(body)) return true;
  return false;
}

function failFetch(started, status, error) {
  return {
    ok: false,
    status,
    finalUrl: '',
    headers: {},
    body: '',
    bytes: 0,
    elapsedMs: Date.now() - started,
    error,
  };
}

async function readLimited(res, maxBytes) {
  if (!res.body) return new Uint8Array();
  const reader = res.body.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      const keep = value.byteLength - (total - maxBytes);
      if (keep > 0) chunks.push(value.subarray(0, keep));
      try {
        await reader.cancel();
      } catch {
        /* ignore */
      }
      break;
    }
    chunks.push(value);
  }
  const out = new Uint8Array(Math.min(total, maxBytes));
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}

function decodeBody(buf, contentType) {
  const charsetMatch = /charset=([^;]+)/i.exec(contentType || '');
  const charset = charsetMatch ? charsetMatch[1].trim().replace(/['"]/g, '') : 'utf-8';
  try {
    return new TextDecoder(charset, { fatal: false }).decode(buf);
  } catch {
    return new TextDecoder('utf-8', { fatal: false }).decode(buf);
  }
}

function headerMap(headers) {
  const out = {};
  headers.forEach((value, key) => {
    out[key.toLowerCase()] = value;
  });
  return out;
}

function extractSignals(input) {
  const html = input.html || '';
  const finalUrl = input.finalUrl || input.requestedUrl;
  const domain = safeDomain(finalUrl);
  const title = decodeEntities(stripTags(firstMatch(html, /<title[^>]*>([\s\S]*?)<\/title>/i) || '')).trim();
  const metaDescription = getMeta(html, 'description');
  const viewport = getMeta(html, 'viewport');
  const canonical = getLinkHref(html, 'canonical');
  const robotsMeta = getMeta(html, 'robots');
  const h1s = extractTags(html, 'h1').map((t) => decodeEntities(stripTags(t)).trim()).filter(Boolean);
  const h2s = extractTags(html, 'h2').map((t) => decodeEntities(stripTags(t)).trim()).filter(Boolean);
  const images = extractImages(html);
  const missingAlt = images.filter((img) => !img.alt).length;
  const links = extractLinks(html, finalUrl);
  const og = {
    title: getMetaProperty(html, 'og:title'),
    description: getMetaProperty(html, 'og:description'),
    image: getMetaProperty(html, 'og:image'),
  };
  const jsonLd = extractJsonLd(html);
  const text = visibleText(html);
  const wordCount = text ? text.split(/\s+/).filter(Boolean).length : 0;
  const robotsTxt = looksLikeRobots(input.robots);
  const sitemapOk = looksLikeSitemap(input.sitemap);
  const llmsOk = looksLikeLlms(input.llms);
  const crawlerStatus = {};
  for (const bot of [...SEARCH_CRAWLERS, ...AI_CRAWLERS]) {
    crawlerStatus[bot] = robotsTxt.present ? crawlerAccess(robotsTxt.body, bot) : 'unknown';
  }

  const telLinks = detectTelLinks(html, links);
  const phonesInText = detectPhones(text, jsonLd, telLinks);
  const cta = detectCta(html, links);
  const form = detectForm(html, links);
  const trust = detectTrust(html, text, jsonLd);
  const social = detectSocial(links, html, jsonLd);
  const address = detectAddress(html, text, jsonLd);
  const https = finalUrl.startsWith('https://');

  return {
    requestedUrl: input.requestedUrl,
    finalUrl,
    domain,
    status: input.status,
    elapsedMs: input.elapsedMs,
    bytes: input.bytes,
    https,
    title,
    metaDescription,
    viewport,
    canonical,
    robotsMeta,
    h1s,
    h2s,
    images,
    missingAlt,
    links,
    internalLinks: links.filter((l) => l.internal),
    og,
    jsonLd,
    wordCount,
    robotsTxt,
    sitemapOk,
    llmsOk,
    crawlerStatus,
    telLinks,
    phonesInText: [...new Set(phonesInText)].slice(0, 5),
    cta,
    form,
    trust,
    social,
    address,
    extracted: {
      title: title || null,
      titleLength: title.length,
      metaDescription: metaDescription || null,
      metaDescriptionLength: metaDescription.length,
      h1: h1s[0] || null,
      h1Count: h1s.length,
      h2Count: h2s.length,
      wordCount,
      imageCount: images.length,
      imagesMissingAlt: missingAlt,
      internalLinkCount: links.filter((l) => l.internal).length,
      canonical: canonical || null,
      viewport: viewport || null,
      ogTitle: og.title || null,
      ogDescription: og.description || null,
      ogImage: og.image || null,
      schemaTypes: jsonLd.types,
      robotsTxt: robotsTxt.present,
      sitemapXml: sitemapOk,
      llmsTxt: llmsOk,
      crawlerStatus,
      https,
      httpStatus: input.status,
      responseTimeMs: input.elapsedMs,
      htmlBytes: input.bytes,
      telLink: telLinks[0]?.href || null,
      phone: phonesInText[0] || jsonLd.telephone || null,
      cta: cta.label || null,
      hasForm: form.present,
      trustSignals: trust.signals,
      socialLinks: social,
      address: address || null,
    },
  };
}

function scoreCategories(s) {
  const technical = scoreTechnical(s);
  const onPage = scoreOnPage(s);
  const geo = scoreGeo(s);
  const conversion = scoreConversion(s);
  return { technical, onPage, geo, conversion };
}

function scoreTechnical(s) {
  const checks = [];
  checks.push(check('https', 'HTTPS', s.https ? 'pass' : 'fail', 15, s.https ? `The final URL uses HTTPS: ${s.finalUrl}.` : `The final URL is not HTTPS: ${s.finalUrl}.`));
  const statusOk = s.status >= 200 && s.status < 400;
  checks.push(check('status', 'HTTP status', statusOk ? 'pass' : 'fail', 15, s.status ? `The homepage returned HTTP ${s.status}.` : 'The homepage could not be fetched.'));
  let timeStatus = 'fail';
  if (s.elapsedMs > 0 && s.elapsedMs <= 2000) timeStatus = 'pass';
  else if (s.elapsedMs <= 4000) timeStatus = 'warning';
  checks.push(check('speed', 'Response time', timeStatus, 10, `The homepage responded in ${s.elapsedMs} ms.`));
  let sizeStatus = 'pass';
  if (s.bytes > 1_000_000) sizeStatus = 'fail';
  else if (s.bytes > 500_000) sizeStatus = 'warning';
  checks.push(check('html-size', 'HTML payload size', s.bytes ? sizeStatus : 'fail', 5, s.bytes ? `The HTML payload is ${formatBytes(s.bytes)}.` : 'No HTML payload was received.'));
  checks.push(check('canonical', 'Canonical tag', s.canonical ? 'pass' : 'fail', 10, s.canonical ? `A canonical tag points to ${s.canonical}.` : 'No canonical link tag was found.'));
  checks.push(check('viewport', 'Mobile viewport', s.viewport ? 'pass' : 'fail', 15, s.viewport ? `A mobile viewport tag is present: ${s.viewport}.` : 'No mobile viewport meta tag was found.'));
  checks.push(check('robots', 'robots.txt', s.robotsTxt.present ? 'pass' : 'fail', 10, s.robotsTxt.present ? 'robots.txt is reachable.' : 'No robots.txt file was found at /robots.txt.'));
  const google = s.crawlerStatus.Googlebot;
  let googleStatus = 'warning';
  if (google === 'allowed') googleStatus = 'pass';
  if (google === 'blocked') googleStatus = 'fail';
  checks.push(check('googlebot', 'Search crawler access', googleStatus, 10, google === 'blocked' ? 'robots.txt blocks Googlebot from crawling the homepage.' : google === 'allowed' ? 'robots.txt allows Googlebot to crawl the homepage.' : 'Googlebot access could not be confirmed from robots.txt.'));
  checks.push(check('sitemap', 'sitemap.xml', s.sitemapOk ? 'pass' : 'fail', 10, s.sitemapOk ? 'sitemap.xml is reachable and looks like a sitemap.' : 'No valid sitemap.xml file was found.'));
  return finishCategory('technical', 'Technical SEO', checks);
}

function scoreOnPage(s) {
  const checks = [];
  if (!s.title) checks.push(check('title', 'Title tag', 'fail', 12, 'No title tag was found on the homepage.'));
  else if (s.title.length >= 30 && s.title.length <= 60) checks.push(check('title', 'Title tag', 'pass', 12, `The title is ${s.title.length} characters: "${s.title}".`));
  else checks.push(check('title', 'Title tag', 'warning', 12, `The title is ${s.title.length} characters. A length of 30 to 60 characters is recommended. Current title: "${s.title}".`));

  if (!s.metaDescription) checks.push(check('description', 'Meta description', 'fail', 12, 'No meta description was found.'));
  else if (s.metaDescription.length >= 120 && s.metaDescription.length <= 160) checks.push(check('description', 'Meta description', 'pass', 12, `The meta description is ${s.metaDescription.length} characters.`));
  else checks.push(check('description', 'Meta description', 'warning', 12, `The meta description is ${s.metaDescription.length} characters. A length of 120 to 160 characters is recommended.`));

  if (s.h1s.length === 1) checks.push(check('h1', 'H1 heading', 'pass', 12, `The homepage has one H1: "${s.h1s[0]}".`));
  else if (s.h1s.length === 0) checks.push(check('h1', 'H1 heading', 'fail', 12, 'No H1 heading was found.'));
  else checks.push(check('h1', 'H1 heading', 'warning', 12, `${s.h1s.length} H1 headings were found. One H1 is ideal. The first H1 is "${s.h1s[0]}".`));

  checks.push(check('h2', 'H2 headings', s.h2s.length >= 1 ? 'pass' : 'warning', 6, s.h2s.length === 1 ? '1 H2 heading was found.' : `${s.h2s.length} H2 headings were found.`));

  let wordStatus = 'fail';
  if (s.wordCount >= 300) wordStatus = 'pass';
  else if (s.wordCount >= 150) wordStatus = 'warning';
  checks.push(check('words', 'Body word count', wordStatus, 12, `The homepage has about ${s.wordCount} visible words.`));

  let altStatus = 'pass';
  if (s.images.length === 0) altStatus = 'warning';
  else if (s.missingAlt === s.images.length) altStatus = 'fail';
  else if (s.missingAlt > 0) altStatus = 'warning';
  const altDetail = s.images.length
    ? `${s.missingAlt} of ${s.images.length} images are missing alt text.`
    : 'No image tags were found on the homepage.';
  checks.push(check('alt', 'Image alt text', altStatus, 12, altDetail));

  const internalCount = s.internalLinks.length;
  checks.push(check('internal-links', 'Internal links', internalCount >= 3 ? 'pass' : internalCount > 0 ? 'warning' : 'fail', 8, internalCount === 1 ? '1 internal link was found.' : `${internalCount} internal links were found.`));

  const ogCount = [s.og.title, s.og.description, s.og.image].filter(Boolean).length;
  let ogStatus = 'fail';
  if (ogCount === 3) ogStatus = 'pass';
  else if (ogCount > 0) ogStatus = 'warning';
  const ogMissing = ['og:title', 'og:description', 'og:image'].filter((key, i) => ![s.og.title, s.og.description, s.og.image][i]);
  checks.push(check('open-graph', 'Open Graph tags', ogStatus, 10, ogCount === 3 ? 'Open Graph title, description, and image tags are present.' : `These Open Graph tags are missing: ${ogMissing.join(', ')}.`));

  if (s.robotsMeta && /noindex/i.test(s.robotsMeta)) {
    checks.push(check('noindex', 'Indexability', 'fail', 16, `The robots meta tag is set to "${s.robotsMeta}".`));
  } else {
    checks.push(check('noindex', 'Indexability', 'pass', 16, s.robotsMeta ? `The robots meta tag is "${s.robotsMeta}".` : 'No noindex robots meta tag was found.'));
  }

  return finishCategory('onPage', 'On-Page & Content', checks);
}

function scoreGeo(s) {
  const checks = [];
  checks.push(check('jsonld', 'JSON-LD structured data', s.jsonLd.types.length ? 'pass' : 'fail', 20, s.jsonLd.types.length ? `JSON-LD schema was detected for: ${s.jsonLd.types.join(', ')}.` : 'No JSON-LD schema was detected.'));

  const useful = s.jsonLd.types.filter((t) =>
    /^(Organization|LocalBusiness|ProfessionalService|HomeAndConstructionBusiness|HVACBusiness|Plumber|Electrician|FAQPage|Service|WebSite|Corporation|Store)$/i.test(t),
  );
  checks.push(check('schema-types', 'Business schema types', useful.length ? 'pass' : s.jsonLd.types.length ? 'warning' : 'fail', 15, useful.length ? `Business schema types are present: ${useful.join(', ')}.` : 'No Organization, LocalBusiness, FAQPage, or Service schema was detected.'));

  const blockedAi = AI_CRAWLERS.filter((bot) => s.crawlerStatus[bot] === 'blocked');
  const unknownAi = AI_CRAWLERS.filter((bot) => s.crawlerStatus[bot] === 'unknown');
  let aiStatus = 'pass';
  if (blockedAi.length) aiStatus = 'fail';
  else if (unknownAi.length === AI_CRAWLERS.length) aiStatus = 'warning';
  const aiDetail = blockedAi.length
    ? `robots.txt blocks ${blockedAi.join(', ')}.`
    : `AI crawler access is ${AI_CRAWLERS.map((bot) => `${bot}: ${s.crawlerStatus[bot]}`).join(', ')}.`;
  checks.push(check('ai-crawlers', 'AI crawler access', aiStatus, 25, aiDetail));

  checks.push(check('llms', '/llms.txt', s.llmsOk ? 'pass' : 'fail', 15, s.llmsOk ? 'An /llms.txt file is present.' : 'No /llms.txt file was found.'));

  const entityBits = [];
  if (s.telLinks.length || s.phonesInText.length || s.jsonLd.telephone) entityBits.push('a phone number');
  if (s.address) entityBits.push('an address');
  if (s.social.length) entityBits.push('social profile links');
  let entityStatus = 'fail';
  if (entityBits.length >= 2) entityStatus = 'pass';
  else if (entityBits.length === 1) entityStatus = 'warning';
  checks.push(check('entity', 'Entity and local signals', entityStatus, 25, entityBits.length ? `The homepage includes ${joinList(entityBits)}.` : 'No phone, address, or social profile signals were found.'));

  return finishCategory('geo', 'AI Search / GEO', checks);
}

function scoreConversion(s) {
  const checks = [];
  checks.push(check('tel', 'Clickable phone link', s.telLinks.length ? 'pass' : s.phonesInText.length ? 'warning' : 'fail', 25, s.telLinks.length ? `A clickable phone link was found: ${s.telLinks[0].href}.` : s.phonesInText.length ? `A phone number appears as text (${s.phonesInText[0]}), but there is no tel: link.` : 'No clickable phone link was found.'));
  checks.push(check('cta', 'Primary CTA', s.cta.present ? 'pass' : 'fail', 25, s.cta.present ? `A primary call to action was found: ${s.cta.label}.` : 'No clear primary call to action or booking link was found.'));
  checks.push(check('form', 'Form or contact path', s.form.present ? 'pass' : 'fail', 25, s.form.present ? s.form.detail : 'No form or contact path was found on the homepage.'));
  checks.push(check('trust', 'Trust and review indicators', s.trust.present ? 'pass' : 'warning', 25, s.trust.present ? `Trust signals were found: ${s.trust.signals.join(', ')}.` : 'No review, rating, or trust indicators were detected.'));
  return finishCategory('conversion', 'Conversion & Trust', checks);
}

function check(id, label, status, weight, detail) {
  return { id, label, status, weight, detail };
}

function finishCategory(id, label, checks) {
  const total = checks.reduce((sum, c) => sum + c.weight, 0) || 1;
  const earned = checks.reduce((sum, c) => {
    if (c.status === 'pass') return sum + c.weight;
    if (c.status === 'warning') return sum + c.weight * 0.5;
    return sum;
  }, 0);
  return {
    id,
    label,
    checks,
    score: Math.max(0, Math.min(100, Math.round((earned / total) * 100))),
  };
}

function collectFindings(categories) {
  const rank = { fail: 0, warning: 1, pass: 2 };
  const all = [];
  for (const cat of Object.values(categories)) {
    for (const c of cat.checks) {
      all.push({
        id: c.id,
        category: cat.label,
        title: findingTitle(c),
        detail: ensureSentence(c.detail),
        status: c.status,
        weight: c.weight,
      });
    }
  }
  all.sort((a, b) => rank[a.status] - rank[b.status] || b.weight - a.weight);
  return all;
}

function findingTitle(checkItem) {
  const titles = {
    fail: {
      https: 'The site is not using HTTPS',
      status: 'The homepage did not load successfully',
      speed: 'The homepage is slow to respond',
      'html-size': 'The HTML payload is too large',
      canonical: 'The canonical tag is missing',
      viewport: 'The mobile viewport tag is missing',
      robots: 'robots.txt is missing',
      googlebot: 'Googlebot is blocked',
      sitemap: 'sitemap.xml is missing',
      title: 'The title tag needs work',
      description: 'The meta description is missing',
      h1: 'The H1 heading is missing',
      h2: 'H2 headings are missing',
      words: 'The homepage has too little visible text',
      alt: 'Images are missing alt text',
      'internal-links': 'Internal links are missing',
      'open-graph': 'Open Graph tags are missing',
      noindex: 'The homepage is blocked from indexing',
      jsonld: 'JSON-LD structured data is missing',
      'schema-types': 'Business schema is missing',
      'ai-crawlers': 'AI crawlers are blocked',
      llms: 'The llms.txt file is missing',
      entity: 'Phone, address, or social signals are missing',
      tel: 'The phone number is not clickable',
      cta: 'A primary call to action is missing',
      form: 'A contact path is missing',
      trust: 'Trust signals are missing',
    },
    warning: {
      speed: 'The homepage response time is only fair',
      'html-size': 'The HTML payload is large',
      googlebot: 'Googlebot access could not be confirmed',
      title: 'The title length is outside the recommended range',
      description: 'The meta description length is outside the recommended range',
      h1: 'The homepage has more than one H1',
      h2: 'H2 headings are missing',
      words: 'The homepage has limited visible text',
      alt: 'Some images are missing alt text',
      'internal-links': 'The homepage has few internal links',
      'open-graph': 'Some Open Graph tags are missing',
      'schema-types': 'Business schema is incomplete',
      'ai-crawlers': 'AI crawler access could not be confirmed',
      entity: 'Local business signals are incomplete',
      tel: 'The phone number is not a clickable link',
      trust: 'Trust signals are limited',
    },
  };
  if (checkItem.status === 'pass') return checkItem.label;
  return titles[checkItem.status]?.[checkItem.id] || checkItem.label;
}

function buildOverview(signals, categories, overallScore, findings) {
  const issues = findings.filter((f) => f.status !== 'pass').slice(0, 3);
  const weakest = Object.values(categories).sort((a, b) => a.score - b.score)[0];
  const lines = [];
  lines.push(
    `${signals.domain} scored ${overallScore}/100 on this live homepage scan.`,
  );
  lines.push(`The weakest area is ${weakest.label} at ${weakest.score}/100.`);
  if (issues.length) {
    lines.push('The top issues are listed below.');
  } else {
    lines.push('The homepage cleared the core technical, on-page, AI-search, and conversion checks in this scan.');
  }
  return lines.join(' ');
}

function ensureSentence(value) {
  const text = String(value || '').replace(/[\u2014\u2013]/g, '-').trim();
  if (!text) return '';
  return /[.!?]$/.test(text) ? text : `${text}.`;
}

function joinList(items) {
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

async function maybeEnrichOverview(overview, signals, findings, env) {
  const key = env.OPENAI_API_KEY || env.ANTHROPIC_API_KEY || env.XAI_API_KEY;
  if (!key) return overview;

  const issueText = findings
    .filter((f) => f.status !== 'pass')
    .slice(0, 8)
    .map((f) => `- ${f.detail}`)
    .join('\n');
  const prompt = `Write a concise 90-120 word executive overview for a business owner. Use only these real findings from ${signals.domain}. Do not invent metrics, rankings, or traffic. Use plain English, complete sentences, and standard punctuation. Do not use em dashes. Findings:\n${issueText || 'No major issues.'}\nExisting overview:\n${overview}`;

  try {
    if (env.OPENAI_API_KEY) {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          temperature: 0.2,
          messages: [{ role: 'user', content: prompt }],
        }),
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.choices?.[0]?.message?.content?.trim();
        if (text) return sanitizeCopy(text);
      }
    } else if (env.XAI_API_KEY) {
      const res = await fetch('https://api.x.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.XAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'grok-2-latest',
          temperature: 0.2,
          messages: [{ role: 'user', content: prompt }],
        }),
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.choices?.[0]?.message?.content?.trim();
        if (text) return sanitizeCopy(text);
      }
    } else if (env.ANTHROPIC_API_KEY) {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'x-api-key': env.ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-3-5-haiku-latest',
          max_tokens: 220,
          messages: [{ role: 'user', content: prompt }],
        }),
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.content?.[0]?.text?.trim();
        if (text) return sanitizeCopy(text);
      }
    }
  } catch {
    /* keep deterministic overview */
  }
  return overview;
}

function sanitizeCopy(value) {
  return String(value || '').replace(/[\u2014\u2013]/g, '-').trim();
}

function looksLikeRobots(fetchResult) {
  if (!fetchResult?.ok || fetchResult.status !== 200) return { present: false, body: '' };
  const body = fetchResult.body || '';
  if (/<html/i.test(body) && !/user-agent:/i.test(body)) return { present: false, body: '' };
  if (!/user-agent:/i.test(body) && !/sitemap:/i.test(body) && body.trim().length === 0) {
    return { present: false, body: '' };
  }
  // Empty robots.txt still counts as present if the server returned 200 text.
  if (/text\/html/i.test(fetchResult.headers?.['content-type'] || '') && /<html/i.test(body)) {
    return { present: false, body: '' };
  }
  return { present: true, body };
}

function looksLikeSitemap(fetchResult) {
  if (!fetchResult?.ok || fetchResult.status !== 200) return false;
  const body = fetchResult.body || '';
  return /<urlset[\s>]|<sitemapindex[\s>]/i.test(body);
}

function looksLikeLlms(fetchResult) {
  if (!fetchResult?.ok || fetchResult.status !== 200) return false;
  const body = (fetchResult.body || '').trim();
  if (!body) return false;
  if (/<html/i.test(body) || /<!doctype html/i.test(body)) return false;
  return true;
}

function crawlerAccess(robotsBody, bot) {
  const groups = parseRobots(robotsBody);
  const botLower = bot.toLowerCase();
  const specific = groups.filter((g) => g.agents.some((a) => a === botLower));
  const star = groups.filter((g) => g.agents.includes('*'));
  const relevant = specific.length ? specific : star;
  if (!relevant.length) return 'allowed';
  const rules = relevant.flatMap((g) => g.rules);
  return pathAllowed(rules, '/') ? 'allowed' : 'blocked';
}

function parseRobots(body) {
  const groups = [];
  let current = { agents: [], rules: [] };
  const lines = String(body || '').split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.replace(/#.*$/, '').trim();
    if (!line) {
      if (current.agents.length || current.rules.length) groups.push(current);
      current = { agents: [], rules: [] };
      continue;
    }
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim().toLowerCase();
    const value = line.slice(idx + 1).trim();
    if (key === 'user-agent') {
      if (current.rules.length) {
        groups.push(current);
        current = { agents: [], rules: [] };
      }
      current.agents.push(value.toLowerCase());
    } else if (key === 'allow' || key === 'disallow') {
      current.rules.push({ type: key, path: value });
    }
  }
  if (current.agents.length || current.rules.length) groups.push(current);
  return groups;
}

function pathAllowed(rules, path) {
  let winner = { type: 'allow', length: -1 };
  for (const rule of rules) {
    if (!rule.path && rule.type === 'disallow') continue; // empty Disallow = allow all
    const pattern = rule.path || '/';
    if (pathMatches(path, pattern) && pattern.length >= winner.length) {
      winner = { type: rule.type, length: pattern.length };
    }
  }
  return winner.type !== 'disallow';
}

function pathMatches(path, pattern) {
  if (pattern === '/') return true;
  const escaped = pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
  try {
    return new RegExp(`^${escaped}`).test(path);
  } catch {
    return path.startsWith(pattern);
  }
}

function getAttr(tag, name) {
  const re = new RegExp(`\\b${escapeReg(name)}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
  const m = String(tag || '').match(re);
  if (!m) return '';
  return decodeEntities(m[1] ?? m[2] ?? m[3] ?? '').trim();
}

function getMeta(html, name) {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const key = (getAttr(tag, 'name') || getAttr(tag, 'property')).toLowerCase();
    if (key === name.toLowerCase()) return getAttr(tag, 'content');
  }
  return '';
}

function getMetaProperty(html, property) {
  return getMeta(html, property);
}

function getLinkHref(html, rel) {
  const tags = html.match(/<link\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const rels = getAttr(tag, 'rel').toLowerCase().split(/\s+/);
    if (!rels.includes(rel.toLowerCase())) continue;
    const href = getAttr(tag, 'href');
    if (href) return href;
  }
  return '';
}

function extractTags(html, tag) {
  const re = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'gi');
  return [...html.matchAll(re)].map((m) => m[1]);
}

function extractImages(html) {
  const tags = html.match(/<img\b[^>]*>/gi) || [];
  return tags.map((tag) => {
    const hasAltAttr = /\balt\s*=/i.test(tag);
    const alt = hasAltAttr ? getAttr(tag, 'alt') : '';
    return { alt, missing: !alt };
  });
}

function extractLinks(html, baseUrl) {
  const origin = (() => {
    try {
      return new URL(baseUrl).origin;
    } catch {
      return '';
    }
  })();
  const links = [];
  const re = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  for (const match of html.matchAll(re)) {
    const tag = `<a${match[1]}>`;
    const raw = getAttr(tag, 'href');
    if (!raw || raw.startsWith('javascript:') || raw === '#') continue;
    let href = raw;
    let internal = raw.startsWith('/') || raw.startsWith('#') || raw.startsWith('?');
    try {
      const abs = new URL(raw, baseUrl);
      href = abs.href;
      internal = abs.origin === origin;
    } catch {
      /* keep raw */
    }
    const text = decodeEntities(stripTags(match[2])).replace(/\s+/g, ' ').trim();
    const aria = getAttr(tag, 'aria-label');
    links.push({ href, raw, internal, text: text || aria, aria, tag });
  }
  return links;
}

function extractJsonLd(html) {
  const blocks = [...html.matchAll(/<script\b[^>]*type\s*=\s*(?:"application\/ld\+json"|'application\/ld\+json'|application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/gi)];
  const types = new Set();
  const sameAs = [];
  let telephone = '';
  let address = '';
  const areaServed = [];
  for (const block of blocks) {
    const raw = block[1].trim();
    if (!raw) continue;
    try {
      collectJsonLd(JSON.parse(raw), { types, sameAs, areaServed, telephone: (value) => { if (!telephone && value) telephone = value; }, address: (value) => { if (!address && value) address = value; } });
    } catch {
      const loose = raw.match(/"@type"\s*:\s*"([^"]+)"/g) || [];
      for (const item of loose) {
        const t = item.split(':')[1].replace(/"/g, '').trim();
        if (t) types.add(t);
      }
      const phone = raw.match(/"telephone"\s*:\s*"([^"]+)"/i);
      if (!telephone && phone) telephone = phone[1];
      const street = raw.match(/"streetAddress"\s*:\s*"([^"]+)"/i);
      if (!address && street) address = street[1];
      const same = [...raw.matchAll(/"sameAs"\s*:\s*(\[[^\]]*\]|"[^"]+")/gi)];
      for (const item of same) {
        const urls = item[1].match(/https?:\/\/[^"'\s]+/g) || [];
        sameAs.push(...urls);
      }
    }
  }
  return {
    count: blocks.length,
    types: [...types],
    telephone,
    address,
    sameAs: [...new Set(sameAs)],
    areaServed: [...new Set(areaServed)],
  };
}

function collectJsonLd(node, bag) {
  if (!node) return;
  if (Array.isArray(node)) {
    node.forEach((item) => collectJsonLd(item, bag));
    return;
  }
  if (typeof node !== 'object') return;
  const t = node['@type'];
  if (typeof t === 'string') bag.types.add(t);
  if (Array.isArray(t)) t.forEach((item) => typeof item === 'string' && bag.types.add(item));
  if (typeof node.telephone === 'string') bag.telephone(node.telephone);
  if (node.address) {
    if (typeof node.address === 'string') bag.address(node.address);
    else if (typeof node.address === 'object') {
      const street = node.address.streetAddress;
      const locality = node.address.addressLocality;
      const region = node.address.addressRegion;
      const postal = node.address.postalCode;
      if (street || locality) {
        bag.address([street, locality, region, postal].filter(Boolean).join(', '));
      }
    }
  }
  const area = node.areaServed;
  if (!bag.areaServed) bag.areaServed = [];
  if (typeof area === 'string') bag.areaServed.push(area);
  if (Array.isArray(area)) area.forEach((item) => typeof item === 'string' && bag.areaServed.push(item));
  if (area && typeof area === 'object' && typeof area.name === 'string') bag.areaServed.push(area.name);
  const sameAs = node.sameAs;
  if (typeof sameAs === 'string') bag.sameAs.push(sameAs);
  if (Array.isArray(sameAs)) sameAs.forEach((item) => typeof item === 'string' && bag.sameAs.push(item));
  if (node['@graph']) collectJsonLd(node['@graph'], bag);
  for (const value of Object.values(node)) {
    if (value && typeof value === 'object') collectJsonLd(value, bag);
  }
}

function detectTelLinks(html, links) {
  const found = links.filter((l) => String(l.href || l.raw || '').toLowerCase().startsWith('tel:'));
  if (found.length) return found;
  const raw = [...html.matchAll(/href\s*=\s*(?:"(tel:[^"]+)"|'(tel:[^']+)'|(tel:[^\s>]+))/gi)];
  return raw.map((match) => ({ href: match[1] || match[2] || match[3], raw: match[1] || match[2] || match[3], text: '' }));
}

function detectPhones(text, jsonLd, telLinks) {
  const phones = [];
  const pattern = /(?:\+?1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}/g;
  for (const match of String(text || '').match(pattern) || []) phones.push(match.trim());
  if (jsonLd.telephone) phones.push(jsonLd.telephone);
  for (const link of telLinks) {
    const digits = String(link.href || '').replace(/^tel:/i, '');
    if (digits) phones.push(digits);
  }
  return [...new Set(phones)].slice(0, 5);
}

function detectCta(html, links) {
  const ctaRe = /\b(book|schedule|contact|get a quote|get quote|free estimate|request|proposal|call now|call us|get started|talk to|let'?s talk|hire|get help)\b/i;
  for (const link of links) {
    const hay = `${link.text} ${link.aria || ''} ${link.raw} ${link.href}`;
    if (ctaRe.test(hay) || /\/(book|contact|schedule|quote|proposal|free-proposal)/i.test(link.href)) {
      return { present: true, label: link.text || link.aria || link.href };
    }
  }
  const button = html.match(/<(?:button|a)\b[^>]*>[\s\S]{0,180}?(book|schedule|contact|quote|call|let'?s talk|get a quote)[\s\S]{0,80}?<\/(?:button|a)>/i);
  if (button) {
    return { present: true, label: decodeEntities(stripTags(button[0])).replace(/\s+/g, ' ').trim() || 'Homepage call to action' };
  }
  return { present: false, label: '' };
}

function detectForm(html, links) {
  if (/<form\b/i.test(html)) return { present: true, detail: 'A form element is present on the homepage.' };
  if (/<input\b[^>]*type\s*=\s*(?:"email"|'email'|email)/i.test(html)) return { present: true, detail: 'An email input is present on the homepage.' };
  const contact = links.find((l) => /contact|quote|estimate/i.test(`${l.text} ${l.href}`));
  if (contact) return { present: true, detail: `A contact path was found: ${contact.text || contact.href}.` };
  return { present: false, detail: '' };
}

function detectTrust(html, text, jsonLd) {
  const signals = [];
  if (/\b(reviews?|testimonials?|rated|stars?|google reviews?)\b/i.test(text)) signals.push('review language');
  if (jsonLd.types.some((t) => /Review|AggregateRating/i.test(t))) signals.push('review schema');
  if (/\b(licensed|insured|bonded|bbb|accredited)\b/i.test(text)) signals.push('credential language');
  if (/google\.com\/maps|g\.page|maps\.app\.goo/i.test(html)) signals.push('Google Maps embed or link');
  return { present: signals.length > 0, signals };
}

function detectSocial(links, html, jsonLd) {
  const hosts = ['facebook.com', 'instagram.com', 'linkedin.com', 'twitter.com', 'x.com', 'youtube.com', 'tiktok.com', 'yelp.com'];
  const found = [];
  const candidates = [
    ...links.map((link) => link.href),
    ...(jsonLd.sameAs || []),
    ...[...String(html || '').matchAll(/https?:\/\/(?:www\.)?(?:facebook|instagram|linkedin|twitter|x|youtube|tiktok|yelp)\.com\/[^"'\\\s<]*/gi)].map((m) => m[0]),
  ];
  for (const href of candidates) {
    try {
      const host = new URL(href, 'https://example.com').hostname.replace(/^www\./, '');
      if (host === 'connect.facebook.net') continue;
      if (hosts.some((h) => host === h || host.endsWith(`.${h}`))) found.push(host);
    } catch {
      /* skip */
    }
  }
  return [...new Set(found)];
}

function detectAddress(html, text, jsonLd) {
  if (jsonLd.address && jsonLd.address.length > 2) return jsonLd.address;
  if (jsonLd.types.some((t) => /PostalAddress|LocalBusiness|ProfessionalService|HVACBusiness|Plumber/i.test(t))) {
    const street = html.match(/"streetAddress"\s*:\s*"([^"]+)"/i);
    if (street) return street[1];
  }
  const street = text.match(/\d{1,5}\s+[A-Za-z0-9.'#-]+(?:\s+[A-Za-z0-9.'#-]+){0,5}\s+(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Drive|Dr|Lane|Ln|Way|Highway|Hwy|US-?\d+)\b\.?(?:,?\s+[A-Za-z .'-]+)?(?:,?\s+[A-Z]{2})?(?:\s+\d{5}(?:-\d{4})?)?/i);
  if (street) return street[0].replace(/\s+/g, ' ').trim();
  const cityState = text.match(/\b\d{1,5}\s+[A-Za-z0-9.'# -]{3,40},\s*[A-Za-z .'-]+,\s*[A-Z]{2}(?:\s+\d{5}(?:-\d{4})?)?\b/);
  if (cityState) return cityState[0].replace(/\s+/g, ' ').trim();
  const servedList = (jsonLd.areaServed || []).filter((item) => /,\s*[A-Z]{2}\b/.test(item));
  const served = servedList.find((item) => text.toLowerCase().includes(item.split(',')[0].toLowerCase())) || servedList[0];
  if (served) return served;
  const locality = text.match(/\b(?!IN\b|AT\b|OF\b|FOR\b|THE\b)[A-Z][A-Za-z.'-]+(?:\s+[A-Z][A-Za-z.'-]+){0,3},\s*[A-Z]{2}(?:\s+\d{5}(?:-\d{4})?)?\b/);
  return locality ? locality[0].replace(/\s+/g, ' ').trim() : '';
}

function visibleText(html) {
  return decodeEntities(
    stripTags(
      html
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' '),
    ),
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTags(value) {
  return String(value || '').replace(/<[^>]+>/g, ' ');
}

function decodeEntities(value) {
  return String(value || '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)));
}

function firstMatch(html, re) {
  const m = html.match(re);
  return m ? m[1] : '';
}

function escapeReg(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function safeDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function formatBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}
