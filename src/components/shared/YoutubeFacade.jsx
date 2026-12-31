import { useEffect, useRef, useState } from 'react';

function embedUrl(id) {
  return `https://www.youtube-nocookie.com/embed/${id}`;
}

const THUMB_STEPS = ['maxresdefault', 'sddefault', 'hqdefault'];

export function youtubeThumbUrl(id, quality = 'maxresdefault') {
  return `https://i.ytimg.com/vi/${id}/${quality}.jpg`;
}

/**
 * Click-to-load YouTube facade. Poster stays local or high-res until play.
 * Falls back through sddefault and hqdefault when maxres is missing.
 */
export default function YoutubeFacade({
  id,
  title,
  poster,
  className = '',
  playLabel,
}) {
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(poster ? -1 : 0);
  const [canFallback, setCanFallback] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    // Prerender blocks images, so a failed load there is not a missing thumbnail.
    if (typeof navigator !== 'undefined' && /DisruptorsPrerender/.test(navigator.userAgent)) return;
    setCanFallback(true);
  }, []);

  const src = step < 0
    ? poster
    : youtubeThumbUrl(id, step === 0 ? 'sddefault' : THUMB_STEPS[Math.min(step, THUMB_STEPS.length - 1)]);

  const bumpThumb = () => {
    if (!canFallback) return;
    setStep((current) => {
      if (current < 0) return 0;
      return Math.min(current + 1, THUMB_STEPS.length - 1);
    });
  };

  useEffect(() => {
    const img = imgRef.current;
    if (!canFallback || !img || !img.complete) return;
    if (img.naturalWidth === 0 || img.naturalWidth < 200) bumpThumb();
  }, [canFallback, src]);

  if (playing) {
    return (
      <div className={`relative aspect-video overflow-hidden bg-black ${className}`}>
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`${embedUrl(id)}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={playLabel || `Play video: ${title}`}
      className={`group relative block aspect-video w-full overflow-hidden bg-black text-left ${className}`}
    >
      <img
        ref={imgRef}
        src={src}
        srcSet={step === 0 && !poster
          ? `${youtubeThumbUrl(id, 'sddefault')} 640w, ${youtubeThumbUrl(id, 'maxresdefault')} 1280w`
          : undefined}
        sizes={step === 0 && !poster ? '(min-width: 768px) 640px, 100vw' : undefined}
        alt=""
        width="1280"
        height="720"
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        className="h-full w-full object-cover"
        onLoad={(event) => {
          if (event.currentTarget.naturalWidth > 0 && event.currentTarget.naturalWidth < 200) {
            bumpThumb();
          }
        }}
        onError={bumpThumb}
      />
      <span className="absolute inset-0 bg-black/25" aria-hidden="true" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#BF953F] text-black shadow-lg transition-transform duration-300 group-hover:scale-105">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-0.5 h-7 w-7" fill="currentColor">
            <path d="M8 5.14v13.72a1 1 0 0 0 1.54.84l10.3-6.86a1 1 0 0 0 0-1.68L9.54 4.3A1 1 0 0 0 8 5.14Z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
