import React, { useEffect, useRef } from 'react';
import { useDecorativeVideoEnabled } from '@/hooks/useDecorativeVideo';

const DESKTOP_SRC = '/site-videos/dmsite/home/website-demo-reel-desktop.mp4';
const POSTER = '/site-videos/dmsite/home/website-demo-reel-poster.webp';

/**
 * Homepage hero background.
 * Mobile and Save-Data: poster is the LCP image and the MP4 is not downloaded.
 * Desktop: poster paints first, then the smaller local reel autoplays.
 */
export default function HomeHeroMedia() {
  const playVideo = useDecorativeVideoEnabled();
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !playVideo) return undefined;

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
  }, [playVideo]);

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
      {playVideo ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          poster={POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-label="Disruptors Media hero background video"
        >
          <source src={DESKTOP_SRC} type="video/mp4" />
        </video>
      ) : null}
    </>
  );
}
