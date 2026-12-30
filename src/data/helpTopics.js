/**
 * Booking help topics for the "What do you need help with?" picker.
 * Slugs are the values used in /free-proposal?help=<slug> and on the GHL calendar URL.
 */

export const HELP_TOPICS = [
  { slug: 'seo-local', label: 'More leads from Google (SEO / local SEO)' },
  { slug: 'geo', label: 'Show up in AI search (GEO)' },
  { slug: 'paid-ads', label: 'Paid ads' },
  { slug: 'website', label: 'A new website' },
  { slug: 'ai-automation', label: 'AI automation and CRM follow-up' },
  { slug: 'fractional', label: 'Fractional CMO or Chief AI Officer' },
  { slug: 'content', label: 'Video, social and content' },
  { slug: 'not-sure', label: 'Not sure yet' },
];

export const HELP_SLUGS = new Set(HELP_TOPICS.map((topic) => topic.slug));

const PATH_TO_HELP = {
  '/solutions-seo-geo': 'seo-local',
  '/services/local-seo': 'seo-local',
  '/solutions-lead-generation': 'seo-local',
  '/services/reputation-management': 'seo-local',
  '/solutions-geo': 'geo',
  '/services/ai-mention-monitoring': 'geo',
  '/website-not-appearing-in-ai-search': 'geo',
  '/solutions-paid-advertising': 'paid-ads',
  '/services/website-design': 'website',
  '/services/conversion-rate-optimization': 'website',
  '/solutions-ai-automation': 'ai-automation',
  '/solutions-ai-agents': 'ai-automation',
  '/solutions-crm-management': 'ai-automation',
  '/solutions-custom-apps': 'ai-automation',
  '/services/email-automation': 'ai-automation',
  '/solutions-fractional-cmo': 'fractional',
  '/solutions-fractional-caio': 'fractional',
  '/solutions-social-media': 'content',
  '/solutions-podcasting': 'content',
  '/podcast': 'content',
  '/services/video-production': 'content',
  '/services/brand-strategy': 'content',
};

export function parseHelpParam(value) {
  if (!value) return [];
  const seen = new Set();
  const slugs = [];
  String(value)
    .split(',')
    .map((part) => part.trim().toLowerCase())
    .forEach((slug) => {
      if (!HELP_SLUGS.has(slug) || seen.has(slug)) return;
      seen.add(slug);
      slugs.push(slug);
    });
  return slugs;
}

export function serializeHelp(slugs) {
  return parseHelpParam(Array.isArray(slugs) ? slugs.join(',') : slugs).join(',');
}

export function helpSlugForPath(pathname = '') {
  const path = String(pathname).split('?')[0].replace(/\/+$/, '') || '/';
  if (PATH_TO_HELP[path]) return PATH_TO_HELP[path];
  if (path.startsWith('/industries/') && path !== '/industries') return 'seo-local';
  return '';
}

export function proposalHref(help) {
  const value = serializeHelp(help);
  return value ? `/free-proposal?help=${encodeURIComponent(value)}` : '/free-proposal';
}

export function proposalHrefForPath(pathname) {
  return proposalHref(helpSlugForPath(pathname));
}

export function proposalHrefForLink(to, pathname) {
  if (to === '/free-proposal' || to === 'free-proposal') return proposalHrefForPath(pathname);
  return to;
}
