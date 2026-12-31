import FastVideo from '@/components/shared/FastVideo';
import { usePrefersReducedMotion } from '@/hooks/useImageOptimization';
import { optimizeSupabaseImage } from '@/utils/supabase-media-optimizer';

function posterUrl(poster) {
  if (!poster) return undefined;
  if (poster.startsWith('http')) {
    return optimizeSupabaseImage(poster, { width: 1200, height: 1200, quality: 70 });
  }
  return poster;
}

/**
 * Looping Disruptors hero background used on About, Work, and service pages.
 * Reuses FastVideo (autoplay, muted, loop, playsInline) plus the dark scrim
 * that keeps headings readable. Reduced-motion visitors see the poster instead.
 */
export default function HeroBackground({ src, poster, className = '' }) {
  const reduceMotion = usePrefersReducedMotion();
  const resolvedPoster = posterUrl(poster);

  if (!src && !resolvedPoster) return null;

  return (
    <div aria-hidden="true" className={`absolute inset-0 z-0 ${className}`}>
      {reduceMotion || !src ? (
        resolvedPoster ? (
          <img
            src={resolvedPoster}
            alt=""
            width="1200"
            height="1200"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover opacity-[0.75] grayscale-[.3] contrast-105"
          />
        ) : (
          <div className="h-full w-full bg-[#080a0d]" />
        )
      ) : (
        <FastVideo
          src={src}
          poster={resolvedPoster}
          preset="fullscreen"
          autoplay
          loop
          muted
          playsInline
          preload="none"
          lazy={false}
          disableOnMobile
          className="h-full w-full object-cover opacity-[0.75] grayscale-[.3] contrast-105"
        />
      )}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(8,10,13,.32) 0%, rgba(8,10,13,.68) 58%, #080a0d 100%)' }}
      />
    </div>
  );
}
