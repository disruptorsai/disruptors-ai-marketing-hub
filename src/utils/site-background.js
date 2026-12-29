/** Shared plaster background. Local AVIF/WebP files replace the 247 KB Supabase JPEG. */

export const SITE_PAPER_COLOR = '#efece5';

export const SITE_PAPER_BG = {
  backgroundColor: SITE_PAPER_COLOR,
  backgroundImage: 'var(--site-paper-image, none)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
};

export const SITE_PAPER_BG_FIXED = {
  ...SITE_PAPER_BG,
  backgroundAttachment: 'fixed',
};

export function enableSiteBackground() {
  if (typeof document === 'undefined') return;
  // Prerender snapshots should not bake the texture URL into HTML. Real browsers
  // add the class after first paint so the background stays off the LCP path.
  if (/DisruptorsPrerender/i.test(navigator.userAgent || '')) return;
  document.documentElement.classList.add('site-bg-ready');
}
