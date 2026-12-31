/**
 * Existing Disruptors hero background videos already used on live pages.
 * Reuse these URLs only — do not invent new video files.
 */

const HOME = 'https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-videos/web/home';
const SERVICE_POSTER = 'https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-assets/videos/v1/dmsite/services';

export const HERO_VIDEOS = {
  demoReel: {
    src: `${HOME}/website-demo-reel.mp4`,
    poster: '/site-videos/dmsite/home/website-demo-reel-poster.webp',
  },
  handshake: {
    src: '/site-videos/dmsite/pages/handshake-bg.mp4',
    poster: '/site-videos/dmsite/pages/handshake-bg.webp',
  },
  romanArmy: {
    src: '/site-videos/dmsite/pages/roman-army-bg.mp4',
    poster: '/site-videos/dmsite/pages/roman-army-bg.webp',
  },
  gallery: {
    src: '/site-videos/dmsite/pages/gallery-bg.mp4',
    poster: '/site-videos/dmsite/pages/gallery-bg.webp',
  },
  seoGeo: {
    src: '/site-assets/videos/dmsite/services/seo-geo.mp4',
    poster: `${SERVICE_POSTER}/seo-geo.jpg`,
  },
  geo: {
    src: '/site-assets/videos/dmsite/services/geo.mp4',
    poster: '/site-assets/images/dmsite/services/geo.jpg',
  },
  leadGeneration: {
    src: '/site-assets/videos/dmsite/services/lead-generation.mp4',
    poster: `${SERVICE_POSTER}/lead-generation.jpg`,
  },
  paidAdvertising: {
    src: '/site-assets/videos/dmsite/services/paid-advertising.mp4',
    poster: `${SERVICE_POSTER}/paid-advertising.jpg`,
  },
  crm: {
    src: '/site-assets/videos/dmsite/services/crm-management.mp4',
    poster: `${SERVICE_POSTER}/crm-management.jpg`,
  },
  customApps: {
    src: '/site-assets/videos/dmsite/services/custom-apps.mp4',
    poster: `${SERVICE_POSTER}/custom-apps.jpg`,
  },
  fractionalCaio: {
    src: '/site-assets/videos/dmsite/services/fractional-caio.mp4',
    poster: '/site-assets/images/dmsite/services/fractional-caio.jpg',
  },
  podcasting: {
    src: '/site-assets/videos/dmsite/services/podcasting.mp4',
    poster: `${SERVICE_POSTER}/podcasting.jpg`,
  },
};

const INDUSTRY_HERO = {
  'home-services': HERO_VIDEOS.leadGeneration,
  construction: HERO_VIDEOS.customApps,
  roofing: HERO_VIDEOS.seoGeo,
  hvac: HERO_VIDEOS.crm,
  plumbing: HERO_VIDEOS.leadGeneration,
  electrical: HERO_VIDEOS.paidAdvertising,
  'general-contractors': HERO_VIDEOS.customApps,
  landscaping: HERO_VIDEOS.seoGeo,
  'windows-and-doors': HERO_VIDEOS.geo,
  solar: HERO_VIDEOS.fractionalCaio,
  'deck-builders': HERO_VIDEOS.crm,
  handyman: HERO_VIDEOS.leadGeneration,
  flooring: HERO_VIDEOS.paidAdvertising,
  'pool-builders': HERO_VIDEOS.seoGeo,
  'pest-control': HERO_VIDEOS.leadGeneration,
  painting: HERO_VIDEOS.seoGeo,
  'concrete-masonry': HERO_VIDEOS.customApps,
  'garage-doors': HERO_VIDEOS.crm,
  'healthcare-and-wellness': HERO_VIDEOS.gallery,
  'financial-and-insurance': HERO_VIDEOS.fractionalCaio,
  'legal-and-professional-services': HERO_VIDEOS.crm,
  'real-estate-and-property-management': HERO_VIDEOS.handshake,
  'commercial-services': HERO_VIDEOS.paidAdvertising,
  'automotive-and-local-services': HERO_VIDEOS.leadGeneration,
  'education-and-schools': HERO_VIDEOS.romanArmy,
  'b2b-and-technology': HERO_VIDEOS.geo,
  'senior-care': HERO_VIDEOS.gallery,
  'veterinary-clinics': HERO_VIDEOS.handshake,
  'cleaning-janitorial': HERO_VIDEOS.paidAdvertising,
  'security-alarm': HERO_VIDEOS.fractionalCaio,
};

const PROBLEM_HERO = {
  '/website-not-appearing-in-ai-search': HERO_VIDEOS.geo,
  '/website-traffic-dropping': HERO_VIDEOS.seoGeo,
  '/website-traffic-not-converting': HERO_VIDEOS.leadGeneration,
  '/marketing-agency-not-delivering': HERO_VIDEOS.paidAdvertising,
};

export function heroForIndustry(slug) {
  return INDUSTRY_HERO[slug] || HERO_VIDEOS.handshake;
}

export function heroForProblem(path) {
  return PROBLEM_HERO[path] || HERO_VIDEOS.gallery;
}
