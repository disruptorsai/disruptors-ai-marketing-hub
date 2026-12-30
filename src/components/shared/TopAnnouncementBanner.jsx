import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, X } from 'lucide-react';

export const TOP_BANNER_STORAGE_KEY = 'disruptors-top-banner-dismissed';
export const TOP_BANNER_HEIGHT_PX = 40;
export const TOP_BANNER_ROTATE_MS = 4500;
export const TOP_BANNER_TRANSITION_MS = 500;

/** Live public routes only. Copy matches what each page actually offers. */
export const TOP_BANNER_SLIDES = [
  {
    id: 'free-resources',
    href: '/free-resources',
    headline: (
      <>
        Download <strong className="font-semibold text-white">free marketing checklists</strong> for local SEO, conversion, and reporting.
      </>
    ),
    mobileHeadline: (
      <>
        <strong className="font-semibold text-white">Free checklists</strong>
      </>
    ),
    cta: 'Get them',
  },
  {
    id: 'assessment',
    href: '/assessment',
    headline: (
      <>
        Take the <strong className="font-semibold text-white">free AI marketing assessment</strong> for a 90-day pilot plan outline.
      </>
    ),
    mobileHeadline: (
      <>
        <strong className="font-semibold text-white">Free AI assessment</strong>
      </>
    ),
    cta: 'Start',
  },
  {
    id: 'marketing-audit',
    href: '/marketing-audit',
    headline: (
      <>
        Get a <strong className="font-semibold text-white">free marketing audit</strong> with tailored recommendations.
      </>
    ),
    mobileHeadline: (
      <>
        <strong className="font-semibold text-white">Free marketing audit</strong>
      </>
    ),
    cta: 'Start audit',
  },
];

function readDismissed() {
  try {
    return sessionStorage.getItem(TOP_BANNER_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function writeDismissed() {
  try {
    sessionStorage.setItem(TOP_BANNER_STORAGE_KEY, '1');
  } catch {
    // Ignore private-mode storage failures; the banner can still hide for this mount.
  }
}

export default function TopAnnouncementBanner({ onVisibilityChange }) {
  const [dismissed, setDismissed] = React.useState(() => (typeof window === 'undefined' ? false : readDismissed()));
  const [index, setIndex] = React.useState(0);
  const [slideVisible, setSlideVisible] = React.useState(true);
  const [paused, setPaused] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  // Ignore hover-pause until the pointer actually moves. A cursor left sitting on the
  // 40px bar after page load used to freeze rotation before the first slide change.
  const hoverArmed = React.useRef(false);

  React.useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  React.useEffect(() => {
    const armHover = () => {
      hoverArmed.current = true;
    };
    window.addEventListener('pointermove', armHover, { once: true, passive: true });
    return () => window.removeEventListener('pointermove', armHover);
  }, []);

  React.useEffect(() => {
    onVisibilityChange?.(!dismissed);
  }, [dismissed, onVisibilityChange]);

  React.useEffect(() => {
    if (dismissed || paused || reducedMotion || !slideVisible) return undefined;
    const timer = window.setTimeout(() => {
      setSlideVisible(false);
    }, TOP_BANNER_ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [dismissed, paused, reducedMotion, index, slideVisible]);

  React.useEffect(() => {
    if (dismissed || slideVisible) return undefined;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % TOP_BANNER_SLIDES.length);
      setSlideVisible(true);
    }, reducedMotion ? 0 : TOP_BANNER_TRANSITION_MS);
    return () => window.clearTimeout(timer);
  }, [dismissed, slideVisible, reducedMotion]);

  const pauseIfArmed = () => {
    if (hoverArmed.current) setPaused(true);
  };

  const dismiss = () => {
    writeDismissed();
    setDismissed(true);
  };

  if (dismissed) return null;

  const slide = TOP_BANNER_SLIDES[index];

  return (
    <div
      className="relative z-[51] w-full overflow-hidden border-b border-[#BF953F]/25 bg-[#121212] text-white"
      style={{
        height: TOP_BANNER_HEIGHT_PX,
        backgroundImage: 'linear-gradient(90deg, #121212 0%, #1a1610 50%, #121212 100%)',
      }}
      onMouseEnter={pauseIfArmed}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      role="region"
      aria-label="Free resources announcement"
      aria-live="polite"
      data-top-banner
      data-slide-id={slide.id}
      data-slide-index={index}
      data-rotate-ms={TOP_BANNER_ROTATE_MS}
    >
      <div className="flex h-full items-center px-2 sm:px-3">
        <div className="relative mx-auto flex h-full min-w-0 max-w-6xl flex-1 items-center justify-center gap-1.5 pr-8 sm:gap-2.5 sm:pr-10">
          <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-[#D4AF37] sm:block" aria-hidden="true" />
          <div className="grid h-full min-w-0 flex-1 overflow-hidden sm:flex-none">
            <p
              className={`col-start-1 row-start-1 flex items-center justify-center truncate text-center text-[11px] leading-none text-white/90 sm:text-sm ${
                reducedMotion ? '' : 'transition-opacity duration-500 ease-out'
              } ${slideVisible ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
            >
              <span className="truncate sm:hidden">{slide.mobileHeadline}</span>
              <span className="hidden whitespace-nowrap sm:inline">{slide.headline}</span>
            </p>
          </div>
          <Link
            to={slide.href}
            className="inline-flex min-h-[24px] min-w-[24px] shrink-0 items-center gap-1 rounded-full border border-[#BF953F]/60 px-2.5 py-1 text-[10px] font-semibold text-[#F5E1A4] transition-colors hover:bg-[#BF953F]/15 sm:px-3 sm:text-xs"
          >
            {slide.cta}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <button
          type="button"
          onClick={dismiss}
          className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white sm:right-2"
          aria-label="Dismiss announcement"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
