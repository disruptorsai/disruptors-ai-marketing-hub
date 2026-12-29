/**
 * FastVideo Component
 * Optimized video component with instant playback using smart loading strategies
 *
 * Features:
 * - Priority loading with fetchpriority API
 * - Range request optimization for instant start
 * - Preload strategies (metadata, auto, none)
 * - Connection-aware quality
 * - Poster optimization
 * - Intersection Observer for lazy loading
 */

import React, { useRef, useEffect, useState } from 'react';
import { useAdaptiveVideo } from '@/hooks/useConnectionQuality';
import { useLazyLoad } from '@/hooks/useImageOptimization';
import { getViewportOptimizedDimensions } from '@/utils/cloudinary-optimizer';
import { useIsMobile } from '@/hooks/use-mobile';
import { useDecorativeVideoEnabled } from '@/hooks/useDecorativeVideo';

function PosterOnly({ poster, className, containerRef, priority = false }) {
  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {poster && (
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          width="1280"
          height="720"
          className="w-full h-full object-cover"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchpriority={priority ? 'high' : 'low'}
        />
      )}
    </div>
  );
}

/**
 * FastVideo Component
 * Drop-in replacement for <video> with automatic optimization
 */
export default function FastVideo({
  src,
  poster,
  preset = 'video',
  autoplay = false,
  muted = true,
  loop = false,
  controls = false,
  playsInline = true,
  preload = 'metadata',
  fetchpriority = 'auto',
  lazy = true,
  disableOnMobile = false,
  className = '',
  onLoad,
  onPlay,
  ...props
}) {
  const isMobile = useIsMobile();
  const decorativeVideoEnabled = useDecorativeVideoEnabled();
  const videoRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);

  const videoDimensions = getViewportOptimizedDimensions(preset);
  const { url: optimizedVideoUrl, shouldLoad: shouldLoadVideo } = useAdaptiveVideo(
    src,
    { width: videoDimensions.width }
  );

  const { ref: containerRef, isVisible } = useLazyLoad({
    triggerOnce: true,
    threshold: 0.01
  });

  const shouldRender = !lazy || isVisible;
  const decorativeAutoplay = autoplay && !controls;
  const skipDecorativeVideo = decorativeAutoplay && (!decorativeVideoEnabled || disableOnMobile);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldRender || !shouldLoadVideo || skipDecorativeVideo) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('playsinline', 'true');
    video.setAttribute('webkit-playsinline', 'true');

    const tryPlay = () => {
      if (!autoplay) return;
      const playAttempt = video.play();
      if (playAttempt && typeof playAttempt.catch === 'function') {
        playAttempt.catch(() => {});
      }
    };

    tryPlay();
    video.addEventListener('canplay', tryPlay);
    const onFirstTouch = () => tryPlay();
    window.addEventListener('touchstart', onFirstTouch, { once: true, passive: true });

    video.setAttribute('crossorigin', 'anonymous');

    const handleCanPlay = () => {
      setIsLoaded(true);
      onLoad?.();
    };

    const handlePlay = () => {
      onPlay?.();
    };

    const handleError = () => {
      setError(true);
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('play', handlePlay);
    video.addEventListener('error', handleError);

    if (fetchpriority === 'high') {
      video.preload = preload || 'none';
    } else if (isVisible) {
      video.preload = controls ? 'none' : 'metadata';
    } else {
      video.preload = 'none';
    }

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('canplay', tryPlay);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('error', handleError);
      window.removeEventListener('touchstart', onFirstTouch);
    };
  }, [shouldRender, shouldLoadVideo, optimizedVideoUrl, videoDimensions, fetchpriority, isVisible, onLoad, onPlay, autoplay, preload, skipDecorativeVideo, controls]);

  if (skipDecorativeVideo || (disableOnMobile && isMobile) || !shouldLoadVideo) {
    return (
      <PosterOnly
        poster={poster}
        className={className}
        containerRef={containerRef}
        priority={!lazy}
      />
    );
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {shouldRender ? (
        <>
          {poster && (
            <img
              src={poster}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
              decoding="async"
            />
          )}
          <video
            ref={videoRef}
            className="relative w-full h-full object-cover"
            poster={poster}
            autoPlay={autoplay}
            muted={muted}
            loop={loop}
            controls={controls}
            playsInline={playsInline}
            webkit-playsinline="true"
            preload={controls ? 'none' : (preload || 'none')}
            fetchpriority={fetchpriority}
            {...props}
          >
            <source src={optimizedVideoUrl} type="video/mp4" />
            {poster && (
              <img src={poster} alt="Video fallback" />
            )}
          </video>

          {error && poster && (
            <img
              src={poster}
              alt="Video unavailable"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
        </>
      ) : (
        poster ? (
          <img
            src={poster}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="w-full h-full bg-gray-800/20" />
        )
      )}
    </div>
  );
}
