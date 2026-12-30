import React, { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HomeHeroMedia from '../components/shared/HomeHeroMedia';
import { usePageMeta } from '@/hooks/usePageMeta';
import { faqPageSchema } from '@/data/faqContent';

const HomeBelowFold = lazy(() => import('../components/shared/HomeBelowFold'));

function deferredHomeHtml() {
  if (typeof window === 'undefined') return '';
  return window.__HOME_DEFERRED_HTML__ || '';
}

function DeferredHomeBelowFold() {
  const html = deferredHomeHtml();
  const slotRef = useRef(null);
  const [live, setLive] = useState(() => !html);

  useLayoutEffect(() => {
    if (live || !html || !slotRef.current) return;
    // Keep the prerendered copy out of the live layout. The raw HTML response
    // still contains every heading and link for crawlers. Reinserting ~250 KB
    // of markup forced a second full layout and kept mobile TBT high.
    slotRef.current.style.minHeight = '7200px';
  }, [live, html]);

  useEffect(() => {
    if (live) return undefined;
    const el = slotRef.current;
    if (!el) return undefined;

    const activate = () => {
      // Put the prerendered sections back as soon as the visitor scrolls, so the
      // gap stays filled while the interactive chunk loads.
      if (html && el.innerHTML !== html) el.innerHTML = html;
      setLive(true);
    };
    const maybeActivate = () => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 1) activate();
    };
    const observer = new IntersectionObserver(() => {
      maybeActivate();
    }, { rootMargin: '0px', threshold: 0 });
    observer.observe(el);
    window.addEventListener('scroll', maybeActivate, { passive: true });
    el.addEventListener('pointerdown', activate, { once: true });
    el.addEventListener('focusin', activate, { once: true });
    maybeActivate();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', maybeActivate);
      el.removeEventListener('pointerdown', activate);
      el.removeEventListener('focusin', activate);
    };
  }, [live]);

  if (!live) {
    return <div ref={slotRef} data-home-deferred="" />;
  }

  return (
    <Suspense fallback={<div data-home-deferred="" dangerouslySetInnerHTML={{ __html: html }} />}>
      <div data-home-deferred="">
        <HomeBelowFold />
      </div>
    </Suspense>
  );
}

export default function Home() {
  usePageMeta({
    // Keyword map row 23 (Rico, 2026-11-24): "ai marketing agency" (3.4K, KD 34; above the KD-30
    // ceiling, kept on purpose for the homepage). Secondaries: ai digital marketing agency, ai
    // powered marketing agency. Brand stays in the title; CAIO/CMO positioning stays in both.
    title: 'AI Marketing Agency & Fractional CAIO/CMO | Disruptors Media',
    description:
      'Disruptors Media is an AI marketing agency and fractional CAIO/CMO service. We build AI-powered content, SEO, lead gen and follow-up inside your business.',
    path: '/',
    // The four process steps stay visible in the FAQ ("How does Disruptors Media work?").
    // HowTo structured data was removed: Google retired HowTo rich results in 2023.
    jsonLd: [faqPageSchema()],
  });

  return (
    <div className="text-gray-800">
      {/* Full-Screen Hero with Video Background.
          min-h (not fixed h) so the CTA row can never be clipped by overflow-hidden
          on short desktop viewports after the header-clearance padding from #28. */}
      <section
        className="relative min-h-[100svh] flex items-start justify-center bg-[#0E0E0E] text-white
                   pt-[calc(var(--top-banner-height,40px)+4.25rem)]
                   sm:items-center
                   sm:pt-[calc(var(--top-banner-height,40px)+6rem+1.25rem)]
                   md:pt-[calc(var(--top-banner-height,40px)+7rem+1.25rem)]
                   lg:pt-[calc(var(--top-banner-height,40px)+8rem+1.5rem)]
                   pb-36 sm:pb-14 lg:pb-16
                   [@media(max-height:820px)]:pt-[calc(var(--top-banner-height,40px)+4.25rem)]
                   [@media(max-height:820px)]:pb-36"
      >
        {/* Poster is the mobile LCP image. Desktop keeps the original 1080p reel. */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <HomeHeroMedia />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Logo — PNG artwork sits flush on the canvas edges, so keep a padded,
                overflow-visible frame and leave the section clip to the background video. */}
            <div className="mx-auto mb-3 flex w-full max-w-[min(100%,22rem)] items-center justify-center overflow-visible px-3 py-1 sm:mb-8 sm:max-w-[26rem] sm:py-3 [@media(max-height:820px)]:mb-3 [@media(max-height:820px)]:py-1">
              <motion.img
                src="/images/gold-logo-banner.webp"
                alt="Disruptors Media gold globe logo"
                width="520"
                height="297"
                fetchpriority="high"
                decoding="async"
                className="h-12 sm:h-32 lg:h-40 w-auto max-w-full object-contain object-center min-[360px]:h-16 [@media(max-height:820px)]:sm:h-24 [@media(max-height:820px)]:lg:h-28"
                initial={false}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
              />
            </div>

            <h1 className="font-sans text-[1.45rem] min-[360px]:text-[1.7rem] sm:text-5xl lg:text-6xl font-bold mb-3 tracking-tight sm:mb-6 [@media(max-height:820px)]:mb-3 [@media(max-height:820px)]:lg:text-5xl">
              AI Marketing That Grows Service Businesses
            </h1>

            <p className="font-sans text-sm min-[360px]:text-base sm:text-xl text-[#C7C7C7] max-w-3xl mx-auto">
              We work as your part-time Chief AI Officer and CMO, using search, ads, and automated follow-up to bring residential home service companies more booked jobs and other service businesses more customer calls. You own every system we build.
            </p>

            {/* Crawlable hero CTAs: real anchors, reserved height to avoid CLS */}
            <div className="mt-4 flex min-h-[48px] flex-col items-center justify-center gap-2 sm:mt-8 sm:min-h-[56px] sm:flex-row sm:gap-4 [@media(max-height:820px)]:mt-4">
              <Link
                to="/free-proposal"
                className="inline-flex min-h-[48px] w-full max-w-sm items-center justify-center rounded-[3px] bg-[#BF953F] px-6 py-3 text-center text-base font-semibold text-[#0b0b0c] shadow-[0_0_18px_rgba(191,149,63,0.35)] transition-colors duration-200 hover:bg-[#AA771C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF6BA] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:min-h-[56px] sm:w-auto sm:min-w-[16.5rem] sm:px-8 sm:py-4 sm:text-lg"
              >
                Book a free strategy call
              </Link>
              <Link
                to="/work"
                className="inline-flex min-h-[48px] w-full max-w-sm items-center justify-center rounded-[3px] border border-white/30 bg-transparent px-6 py-3 text-center text-base font-semibold text-white transition-colors duration-200 hover:border-[#BF953F] hover:text-[#BF953F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF953F] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:min-h-[56px] sm:w-auto sm:min-w-[16.5rem] sm:px-8 sm:py-4 sm:text-lg"
              >
                See client results
              </Link>
            </div>
            <p className="mt-3 text-sm text-[#C7C7C7] sm:mt-4 sm:text-base">
              Free 30-minute call. No obligation to hire us.
            </p>
          </motion.div>
        </div>
      </section>

      <DeferredHomeBelowFold />
    </div>
  );
}
