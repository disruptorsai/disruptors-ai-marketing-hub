/** Public blog helpers: card images, canonical hrefs, and in-post link rewrites. */

export const SITE_URL = 'https://disruptorsmedia.com';
export const BLOG_CARD_FALLBACK_IMAGE = '/blog-images/generated/ai-marketing-roi-2025.png';

/** Blog index cards must not ship em dashes; post bodies are left as stored. */
export function withoutEmDash(value) {
  return String(value || '')
    .replace(/\u2014/g, ', ')
    .replace(/&mdash;/gi, ', ')
    .replace(/&#8212;/g, ', ')
    .replace(/&#x2014;/gi, ', ');
}

export function absoluteSiteUrl(pathOrUrl) {
  if (!pathOrUrl) return pathOrUrl;
  const value = String(pathOrUrl);
  if (/^https?:\/\//i.test(value)) return value;
  return `${SITE_URL}${value.startsWith('/') ? '' : '/'}${value}`;
}

const BROKEN_UNSPLASH_PHOTO = 'photo-1677756119517-756a188d2d94';

const GENERATED = '/blog-images/generated';

/** Known published slugs mapped to a unique local cover. */
export const BLOG_SLUG_IMAGES = {
  'ai-social-media-content-calendar': `${GENERATED}/ai-social-media-content-calendar.png`,
  'the-practice-growth-playbook-turning-clicks-into-booked-chairs-for-dental-and-me':
    `${GENERATED}/the-practice-growth-playbook-turning-clicks-into-booked-chairs-for-dental-and-me.png`,
  'autonomous-ai-agents-separating-the-770-growth-hype-from-what-actually-ships-tod':
    `${GENERATED}/autonomous-ai-agents-separating-the-770-growth-hype-from-what-actually-ships-tod.png`,
  'stop-buying-shared-solar-leads-a-smarter-way-to-fill-your-installer-pipeline':
    `${GENERATED}/stop-buying-shared-solar-leads-a-smarter-way-to-fill-your-installer-pipeline.png`,
  'hipaa-safe-patient-acquisition-how-behavioral-health-practices-fill-caseloads-wi':
    `${GENERATED}/hipaa-safe-patient-acquisition-how-behavioral-health-practices-fill-caseloads-wi.png`,
  'local-seo-checklist-for-service-businesses-10-fixes-that':
    `${GENERATED}/ai-local-seo-service-business.png`,
  'the-email-automation-sequences-that-actually-nurture-leads-not-annoy-them':
    `${GENERATED}/the-email-automation-sequences-that-actually-nurture-leads-not-annoy-them.png`,
  'business-process-automation-audit-how-to-audit-your-business':
    `${GENERATED}/ai-growth-audits-guide.png`,
  'how-to-automate-your-small-business-without-hiring-a-single-developer':
    `${GENERATED}/how-to-automate-your-small-business-without-hiring-a-single-developer.png`,
  'ai-agents-vs-automation-which-one-your-business-actually-needs-and-when-you-need':
    `${GENERATED}/ai-maturity-gap-explained.png`,
  'pay-per-lead-vs-retainer-vs-pay-on-results-which-lead-gen-deal-won-t-torch-your-':
    `${GENERATED}/pay-per-lead-vs-retainer-vs-pay-on-results-which-lead-gen-deal-won-t-torch-your-.png`,
  'how-to-vet-a-marketing-agency-the-questions-the-pitch-deck-hopes-you-never-ask':
    `${GENERATED}/how-to-vet-a-marketing-agency-the-questions-the-pitch-deck-hopes-you-never-ask.png`,
  'meet-the-fractional-chief-ai-officer-the-role-every-smb-will-wish-it-hired-first':
    `${GENERATED}/meet-the-fractional-chief-ai-officer-the-role-every-smb-will-wish-it-hired-first.png`,
  'how-to-vet-an-ai-automation-agency-before-you-hand-over-50k':
    `${GENERATED}/how-to-vet-an-ai-automation-agency-before-you-hand-over-50k.png`,
  'ai-search-optimization-for-service-businesses-show-up-when-buyers-ask-ai-who-to-':
    `${GENERATED}/ai-search-optimization-for-service-businesses-show-up-when-buyers-ask-ai-who-to-.png`,
  'the-home-services-lead-machine-how-contractors-book-more-jobs-without-buying-sha':
    `${GENERATED}/the-home-services-lead-machine-how-contractors-book-more-jobs-without-buying-sha.png`,
  'off-the-shelf-won-t-cut-it-how-to-build-custom-ai-automations-around-your-actual':
    `${GENERATED}/off-the-shelf-won-t-cut-it-how-to-build-custom-ai-automations-around-your-actual.png`,
  'what-a-fractional-cmo-really-costs-in-2026-and-how-to-tell-if-you-re-overpaying':
    `${GENERATED}/what-a-fractional-cmo-really-costs-in-2026-and-how-to-tell-if-you-re-overpaying.png`,
  'every-missed-call-is-a-missed-invoice-how-missed-call-text-back-wins-back-lost-j':
    `${GENERATED}/every-missed-call-is-a-missed-invoice-how-missed-call-text-back-wins-back-lost-j.png`,
  'kill-the-phone-tag-how-automated-booking-fills-your-calendar-while-you-work':
    `${GENERATED}/kill-the-phone-tag-how-automated-booking-fills-your-calendar-while-you-work.png`,
  'how-ai-automation-can-transform-your-business-operations':
    `${GENERATED}/business-brain-revolution.png`,
  'how-to-automate-80-of-your-social-media-without-sounding-like-a-robot':
    `${GENERATED}/brand-voice-personalization.png`,
  'your-crm-is-a-gold-mine-how-to-reactivate-dead-leads-for-almost-nothing':
    `${GENERATED}/your-crm-is-a-gold-mine-how-to-reactivate-dead-leads-for-almost-nothing.png`,
  'mastering-digital-marketing-essential-strategies-for-small-business-success':
    `${GENERATED}/mastering-digital-marketing-essential-strategies-for-small-business-success.png`,
  'fractional-cmo-vs-full-time-vs-agency-which-one-your-business-actually-needs':
    `${GENERATED}/fractional-cmo-vs-full-time-vs-agency-which-one-your-business-actually-needs.png`,
  'automate-the-boring-80-a-no-bs-business-automation-playbook-for-service-owners':
    `${GENERATED}/automate-the-boring-80-a-no-bs-business-automation-playbook-for-service-owners.png`,
  'set-it-and-forget-it-building-a-follow-up-machine-that-books-jobs-while-you-slee':
    `${GENERATED}/set-it-and-forget-it-building-a-follow-up-machine-that-books-jobs-while-you-slee.png`,
  'answer-engine-optimization-the-skill-that-decides-whether-ai-names-you-or-your-c':
    `${GENERATED}/answer-engine-optimization-the-skill-that-decides-whether-ai-names-you-or-your-c.png`,
  'the-marketing-tasks-you-should-never-do-manually-again':
    `${GENERATED}/the-marketing-tasks-you-should-never-do-manually-again.png`,
  'why-post-more-content-won-t-fix-your-lead-problem-here-s-what-actually-does':
    `${GENERATED}/why-post-more-content-won-t-fix-your-lead-problem-here-s-what-actually-does.png`,
  'the-5-minute-rule-why-slow-lead-response-is-quietly-killing-your-close-rate':
    `${GENERATED}/the-5-minute-rule-why-slow-lead-response-is-quietly-killing-your-close-rate.png`,
  'what-is-the-difference-between-seo-aeo-and-geo':
    `${GENERATED}/what-is-the-difference-between-seo-aeo-and-geo.png`,
  'your-best-salesperson-answers-every-call-at-2-am-what-an-ai-receptionist-actuall':
    `${GENERATED}/your-best-salesperson-answers-every-call-at-2-am-what-an-ai-receptionist-actuall.png`,
  'ai-agents-are-quietly-doing-your-marketing-team-s-busywork-here-s-what-that-actu':
    `${GENERATED}/ai-agents-are-quietly-doing-your-marketing-team-s-busywork-here-s-what-that-actu.png`,
  'geo-vs-seo-why-ranking-1-on-google-won-t-save-you-in-the-ai-search-era':
    `${GENERATED}/geo-vs-seo-why-ranking-1-on-google-won-t-save-you-in-the-ai-search-era.png`,
  'the-role-of-a-chief-ai-officer-what-every-business-owner-needs-to-know':
    `${GENERATED}/the-role-of-a-chief-ai-officer-what-every-business-owner-needs-to-know.png`,
  'what-ai-automation-really-is-and-the-busywork-it-kills-in-your-first-30-days':
    `${GENERATED}/ai-marketing-system-30-days.png`,
  'ai-marketing-automation-isn-t-hype-it-s-the-new-baseline-for-lean-teams':
    `${GENERATED}/ai-usage-explosion-2025.png`,
  'generative-engine-optimization-how-to-get-your-business-cited-by-chatgpt-not-jus':
    `${GENERATED}/generative-engine-optimization-how-to-get-your-business-cited-by-chatgpt-not-jus.png`,
  'ai-agents-aren-t-chatbots-what-they-actually-do-and-why-your-competitors-are-alr':
    `${GENERATED}/ai-agents-aren-t-chatbots-what-they-actually-do-and-why-your-competitors-are-alr.png`,
  'the-marketing-automation-tools-worth-paying-for-in-2026-and-the-ones-that-ll-was':
    `${GENERATED}/the-marketing-automation-tools-worth-paying-for-in-2026-and-the-ones-that-ll-was.png`,
  'how-to-rank-in-chatgpt-the-playbook-for-getting-recommended-by-ai-search':
    `${GENERATED}/how-to-rank-in-chatgpt-the-playbook-for-getting-recommended-by-ai-search.png`,
  'what-a-fractional-cmo-actually-does-and-why-founders-are-skipping-the-full-time-':
    `${GENERATED}/what-a-fractional-cmo-actually-does-and-why-founders-are-skipping-the-full-time-.png`,
  'the-6-ai-agents-every-service-business-should-deploy-before-the-end-of-the-quart':
    `${GENERATED}/the-6-ai-agents-every-service-business-should-deploy-before-the-end-of-the-quart.png`,
  'lead-generation-is-broken-for-service-businesses-here-s-the-system-that-actually':
    `${GENERATED}/lead-generation-is-broken-for-service-businesses-here-s-the-system-that-actually.png`,
  'agentic-ai-is-eating-software-what-agentic-actually-means-in-plain-english':
    `${GENERATED}/agentic-ai-is-eating-software-what-agentic-actually-means-in-plain-english.png`,
  'why-ai-automation-is-transforming-small-businesses-in-2026':
    `${GENERATED}/why-ai-automation-is-transforming-small-businesses-in-2026.png`,
  'ai-marketing-opportunity-workflows': `${GENERATED}/ai-marketing-opportunity-workflows.png`,
  'claude-vs-chatgpt-marketing-2025': `${GENERATED}/claude-vs-chatgpt-marketing-2025.png`,
  'ai-marketing-roi-2025': `${GENERATED}/ai-marketing-roi-2025.png`,
};

/** Diverse local pool used when a future post has no usable image. */
export const BLOG_IMAGE_POOL = [
  ...new Set([
    ...Object.values(BLOG_SLUG_IMAGES),
    `${GENERATED}/multi-tier-ai-systems.png`,
  ]),
];

function hashSlug(value) {
  const text = String(value || 'blog');
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function isBrokenImage(src) {
  if (!src) return true;
  const value = String(src);
  return value.includes(BROKEN_UNSPLASH_PHOTO);
}

function poolImageFor(slug) {
  return BLOG_IMAGE_POOL[hashSlug(slug) % BLOG_IMAGE_POOL.length];
}

/**
 * Resolve a blog card/hero image.
 * Known slugs always get their unique local cover so the /blog grid never
 * repeats a thumbnail. Unknown posts keep a usable remote/local src, and
 * otherwise pick deterministically from the diverse pool by slug hash.
 */
export function resolveBlogImage(src, slug) {
  if (slug && BLOG_SLUG_IMAGES[slug]) {
    return BLOG_SLUG_IMAGES[slug];
  }
  if (!isBrokenImage(src)) {
    return src;
  }
  return poolImageFor(slug || src);
}

export function resolveBlogImageAbsolute(src, slug) {
  return absoluteSiteUrl(resolveBlogImage(src, slug));
}

/** Intrinsic pixel size for local covers. Used to reserve the hero box before load. */
const BLOG_IMAGE_SIZES = {
  '/blog-images/generated/ai-growth-audits-guide.png': { width: 1536, height: 1024 },
  '/blog-images/generated/ai-local-seo-service-business.png': { width: 1536, height: 1024 },
  '/blog-images/generated/ai-marketing-opportunity-workflows.png': { width: 1536, height: 1024 },
  '/blog-images/generated/ai-marketing-roi-2025.png': { width: 1536, height: 1024 },
  '/blog-images/generated/ai-marketing-system-30-days.png': { width: 1536, height: 1024 },
  '/blog-images/generated/ai-maturity-gap-explained.png': { width: 1536, height: 1024 },
  '/blog-images/generated/ai-powered-marketing-automation-2025-beyond-hype-real-roi.png': { width: 1536, height: 1024 },
  '/blog-images/generated/ai-social-media-content-calendar.png': { width: 1536, height: 1024 },
  '/blog-images/generated/ai-usage-explosion-2025.png': { width: 1536, height: 1024 },
  '/blog-images/generated/brand-voice-personalization.png': { width: 1536, height: 1024 },
  '/blog-images/generated/business-brain-revolution.png': { width: 1536, height: 1024 },
  '/blog-images/generated/claude-vs-chatgpt-marketing-2025.png': { width: 1536, height: 1024 },
  '/blog-images/generated/multi-tier-ai-systems.png': { width: 1536, height: 1024 },
};

export function resolveBlogImageSize(src, slug) {
  const resolved = resolveBlogImage(src, slug);
  return BLOG_IMAGE_SIZES[resolved] || { width: 1600, height: 900 };
}

/**
 * Keep the page H1 as the post title. Remap body headings so the first level is h2
 * and later levels stay sequential. Does not change stored Supabase content.
 */
export function normalizeBlogHeadings(content) {
  const text = String(content || '');
  const mdLevels = [...text.matchAll(/^ {0,3}(#{1,6})\s+/gm)].map((match) => match[1].length);
  const htmlLevels = [...text.matchAll(/<h([1-6])\b/gi)].map((match) => Number(match[1]));
  const levels = [...mdLevels, ...htmlLevels];
  if (!levels.length) return text;

  const minLevel = Math.min(...levels);
  const shift = minLevel > 2 ? minLevel - 2 : 0;
  const mapLevel = (level) => {
    let next = level === 1 ? 2 : level;
    if (shift) next = Math.max(2, next - shift);
    return Math.min(6, next);
  };

  return text
    .replace(/^ {0,3}(#{1,6})(\s+)/gm, (_, hashes, space) => `${'#'.repeat(mapLevel(hashes.length))}${space}`)
    .replace(/<h([1-6])(\b[^>]*)>/gi, (_, level, rest) => `<h${mapLevel(Number(level))}${rest}>`)
    .replace(/<\/h([1-6])>/gi, (_, level) => `</h${mapLevel(Number(level))}>`);
}

const RELATED_BLOG_SLUGS = Object.keys(BLOG_SLUG_IMAGES);

export function relatedBlogPosts(slug, count = 3) {
  const pool = RELATED_BLOG_SLUGS.filter((item) => item !== slug && !BLOG_CANONICAL_PATHS[item]);
  if (!pool.length) return [];
  const start = Math.abs([...String(slug || '')].reduce((hash, ch) => hash + ch.charCodeAt(0), 0)) % pool.length;
  const picked = [];
  for (let i = 0; i < pool.length && picked.length < count; i += 1) {
    picked.push(pool[(start + i) % pool.length]);
  }
  return picked.map((item) => ({
    slug: item,
    href: blogPostHref(item),
    label: item.replace(/-/g, ' ').replace(/\b\w/g, (ch) => ch.toUpperCase()),
  }));
}

export const CITY_BLOG_LINKS = [
  {
    href: '/blog/local-seo-checklist-for-service-businesses-10-fixes-that',
    label: 'Local SEO checklist for service businesses',
  },
  {
    href: '/blog/how-to-rank-in-chatgpt-the-playbook-for-getting-recommended-by-ai-search',
    label: 'How to rank in ChatGPT',
  },
  {
    href: '/blog/every-missed-call-is-a-missed-invoice-how-missed-call-text-back-wins-back-lost-j',
    label: 'Missed-call text back for service businesses',
  },
];

// Posts that stay published in Supabase but 301 to a merged page (public/_redirects).
export const BLOG_CANONICAL_PATHS = {
  'the-role-of-a-chief-ai-officer-what-every-business-owner-needs-to-know':
    '/blog/meet-the-fractional-chief-ai-officer-the-role-every-smb-will-wish-it-hired-first',
  'what-a-fractional-cmo-actually-does-and-why-founders-are-skipping-the-full-time-':
    '/solutions-fractional-cmo',
};

export function blogPostHref(slug) {
  return BLOG_CANONICAL_PATHS[slug] || `/blog/${slug}`;
}

// Owner-approved title and meta description overrides (2026-12-28). Post body, H1 and
// slug still come from Supabase `posts`; these values replace the rendered <title>,
// meta description, and matching Open Graph / Twitter tags for the listed slugs.
export const BLOG_SEO_OVERRIDES = {
  'business-process-automation-audit-how-to-audit-your-business': {
    title: 'Automation Audit: Review Your Processes Before Automating',
    description:
      'Review repetitive tasks and rank them by impact so you know which business processes to automate before you choose any tools. Book a free strategy call.',
  },
};

const CONTENT_LINK_REWRITES = [
  [
    /https?:\/\/(?:www\.)?disruptorsmedia\.com\/digital-marketing-automation-strategies\/?/gi,
    '/solutions-ai-automation',
  ],
  [/\/digital-marketing-automation-strategies\/?/gi, '/solutions-ai-automation'],
  [/https?:\/\/blog\.hubspot\.com\/marketing\/ai-marketing-statistics\/?/gi, 'https://www.hubspot.com/marketing-statistics'],
  [/https?:\/\/(?:www\.)?searchenginejournal\.com\/ai-content-seo\/?/gi, 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content'],
  [/https?:\/\/(?:www\.)?salesforce\.com\/resources\/articles\/marketing-intelligence\/?/gi, 'https://www.salesforce.com/marketing/intelligence/'],
  [/https?:\/\/(?:www\.)?salesforce\.com\/resources\/research-reports\/marketing-automation\/?/gi, 'https://www.salesforce.com/marketing/automation/'],
];

export function rewriteBlogContentLinks(content) {
  let out = String(content || '');
  for (const [pattern, dest] of CONTENT_LINK_REWRITES) {
    out = out.replace(pattern, dest);
  }
  return out;
}
