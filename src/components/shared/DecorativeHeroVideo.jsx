import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/useImageOptimization';

/**
 * Decorative looping hero background. Muted, plays inline, and uses
 * preload="metadata" so the poster can paint for LCP without pulling the
 * full file up front. Reduced-motion visitors see the poster only.
 */
export default function DecorativeHeroVideo({
  src,
  poster,
  className = '',
  style,
}) {
  const reduceMotion = usePrefersReducedMotion();
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion || !src) return undefined;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('playsinline', 'true');
    video.setAttribute('webkit-playsinline', 'true');

    const tryPlay = () => {
      const playAttempt = video.play();
      if (playAttempt && typeof playAttempt.catch === 'function') {
        playAttempt.catch(() => {});
      }
    };

    tryPlay();
    video.addEventListener('canplay', tryPlay);
    return () => {
      video.removeEventListener('canplay', tryPlay);
    };
  }, [reduceMotion, src]);

  if (!src && !poster) return null;

  if (reduceMotion || !src) {
    return poster ? (
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        className={className}
        style={style}
      />
    ) : null;
  }

  return (
    <video
      ref={videoRef}
      className={className}
      style={style}
      src={src}
      poster={poster}
      muted
      autoPlay
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      disablePictureInPicture
      disableRemotePlayback
    />
  );
}
