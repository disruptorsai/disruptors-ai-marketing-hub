import { useEffect, useRef } from 'react';
import { useDecorativeVideoEnabled } from '@/hooks/useDecorativeVideo';
import ResponsivePicture from '@/components/shared/ResponsivePicture';

/**
 * Decorative looping hero background. Poster paints first. The MP4 loads only
 * on desktop with motion allowed. Phones keep the poster and skip the download.
 */
export default function DecorativeHeroVideo({
  src,
  poster,
  className = '',
  style,
}) {
  const playVideo = useDecorativeVideoEnabled();
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !playVideo || !src) return undefined;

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
  }, [playVideo, src]);

  if (!src && !poster) return null;

  const mediaClass = `${className} absolute inset-0`.trim();

  if (!playVideo || !src) {
    return poster ? (
      <ResponsivePicture
        src={poster}
        alt=""
        aria-hidden="true"
        width="1600"
        height="900"
        fetchPriority="high"
        loading="eager"
        decoding="async"
        sizes="100vw"
        className={mediaClass}
        style={style}
      />
    ) : null;
  }

  return (
    <>
      {poster ? (
        <ResponsivePicture
          src={poster}
          alt=""
          aria-hidden="true"
          width="1600"
          height="900"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          sizes="100vw"
          className={mediaClass}
          style={style}
        />
      ) : null}
      <video
        ref={videoRef}
        className={mediaClass}
        style={style}
        src={src}
        poster={poster}
        muted
        autoPlay
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        disablePictureInPicture
        disableRemotePlayback
      />
    </>
  );
}
