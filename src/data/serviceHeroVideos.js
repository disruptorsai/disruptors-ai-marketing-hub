/**
 * Owner-approved service-page hero videos (Dec 28, 2026).
 * Hosted as Cloudflare Worker static assets under /site-assets so each route
 * has its own file. Non-service pages keep using HERO_VIDEOS.
 */

const BASE = '/site-assets/videos/dmsite/services/heroes-2026-12-28';

function hero(slug) {
  return {
    src: `${BASE}/${slug}.mp4`,
    poster: `${BASE}/${slug}.webp`,
  };
}

export const SERVICE_HERO_VIDEOS = {
  '/solutions': hero('solutions'),
  '/solutions-seo-geo': hero('solutions-seo-geo'),
  '/services/local-seo': hero('services-local-seo'),
  '/solutions-geo': hero('solutions-geo'),
  '/services/ai-mention-monitoring': hero('services-ai-mention-monitoring'),
  '/solutions-fractional-caio': hero('solutions-fractional-caio'),
  '/solutions-fractional-cmo': hero('solutions-fractional-cmo'),
  '/solutions-ai-automation': hero('solutions-ai-automation'),
  '/solutions-ai-agents': hero('solutions-ai-agents'),
  '/services/conversion-rate-optimization': hero('services-conversion-rate-optimization'),
  '/solutions-lead-generation': hero('solutions-lead-generation'),
  '/solutions-paid-advertising': hero('solutions-paid-advertising'),
  '/solutions-crm-management': hero('solutions-crm-management'),
  '/services/email-automation': hero('services-email-automation'),
  '/services/reputation-management': hero('services-reputation-management'),
  '/services/website-design': hero('services-website-design'),
  '/services/brand-strategy': hero('services-brand-strategy'),
  '/services/video-production': hero('services-video-production'),
  '/solutions-social-media': hero('solutions-social-media'),
  '/podcast': hero('podcast'),
  '/solutions-podcasting': hero('solutions-podcasting'),
  '/solutions-custom-apps': hero('solutions-custom-apps'),
};

export function heroForService(path) {
  return SERVICE_HERO_VIDEOS[path] || null;
}
