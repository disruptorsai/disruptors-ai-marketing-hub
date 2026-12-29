import React, { useEffect, useRef, useState } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

const DESKTOP_SRC =
  'https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-videos/web/home/website-demo-reel.mp4';
const MOBILE_SRC = '/site-videos/dmsite/home/website-demo-reel-mobile.mp4';
const POSTER = '/site-videos/dmsite/home/website-demo-reel-poster.webp';

/**
 * Homepage hero background.
 * Mobile: poster is the LCP image. The small MP4 loads after first paint.
 * Desktop: keep the original 1080p reel.
 */
export default function HomeHeroMedia() {
  const isMobile = useIsMobile();
  const videoRef = useRef(null);
  const [loadVideo, setLoadVideo] = useState(!isMobile);

  useEffect(() => {
    if (!isMobile) {
      setLoadVideo(true);
      return undefined;
    }

    let cancelled = false;
    const start = () => {
      if (!cancelled) setLoadVideo(true);
    };

    if (typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(start, { timeout: 2200 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }

    const timer = window.setTimeout(start, 1600);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [isMobile]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !loadVideo) return undefined;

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
    window.addEventListener('touchstart', tryPlay, { once: true, passive: true });

    return () => {
      video.removeEventListener('canplay', tryPlay);
      window.removeEventListener('touchstart', tryPlay);
    };
  }, [loadVideo, isMobile]);

  return (
    <>
      <img
        src={POSTER}
        alt=""
        aria-hidden="true"
        width="1600"
        height="900"
        fetchpriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {loadVideo ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          poster={POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload={isMobile ? 'none' : 'metadata'}
          aria-label="Disruptors Media hero background video"
        >
          <source src={isMobile ? MOBILE_SRC : DESKTOP_SRC} type="video/mp4" />
        </video>
      ) : null}
    </>
  );
}
