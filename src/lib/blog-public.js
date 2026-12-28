/** Public blog helpers: card images, canonical hrefs, and in-post link rewrites. */

export const BLOG_CARD_FALLBACK_IMAGE = '/blog-images/generated/ai-marketing-roi-2025.png';

const BROKEN_UNSPLASH_PHOTO = 'photo-1677756119517-756a188d2d94';

export function resolveBlogImage(src) {
  if (!src || String(src).includes(BROKEN_UNSPLASH_PHOTO)) {
    return BLOG_CARD_FALLBACK_IMAGE;
  }
  return src;
}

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

const CONTENT_LINK_REWRITES = [
  [
    /https?:\/\/(?:www\.)?disruptorsmedia\.com\/digital-marketing-automation-strategies\/?/gi,
    '/solutions-ai-automation',
  ],
  [/\/digital-marketing-automation-strategies\/?/gi, '/solutions-ai-automation'],
];

export function rewriteBlogContentLinks(content) {
  let out = String(content || '');
  for (const [pattern, dest] of CONTENT_LINK_REWRITES) {
    out = out.replace(pattern, dest);
  }
  return out;
}
