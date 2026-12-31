import { useEffect, useRef, useState } from 'react';
import { Clapperboard, Megaphone, Mic, Video } from 'lucide-react';
import GalleryPicture from '@/components/shared/GalleryPicture';
import YoutubeFacade from '@/components/shared/YoutubeFacade';
import { useDecorativeVideoEnabled } from '@/hooks/useDecorativeVideo';

const CHANNEL_VIDEOS = [
  { id: 'D94OPHN5l7o', title: 'I Built 11 AI Agents That Run My Entire Content Team', thumb: 'yt-D94OPHN5l7o' },
  { id: '3kpXsv5ZR1A', title: 'I Built an AI That Books My Leads While I Sleep', thumb: 'yt-3kpXsv5ZR1A' },
  { id: 'ZGXtSt006Eg', title: 'Your Website Works 24/7', thumb: 'yt-ZGXtSt006Eg' },
];

const COVER_ITEMS = [
  {
    icon: Clapperboard,
    title: 'Brand video',
    body: 'Explainers and brand cuts the business can put on its site.',
    image: 'brand-camera',
  },
  {
    icon: Video,
    title: 'Proof video',
    body: 'Testimonials the client agrees to publish.',
    image: 'proof-still',
  },
  {
    icon: Megaphone,
    title: 'Campaign clips',
    body: 'Short cuts for ads and social channels.',
    image: 'campaign',
  },
  {
    icon: Mic,
    title: 'Studio capture',
    body: 'Camera and audio work from the same production setup used for recorded shows.',
    image: 'studio-wide',
  },
];

const STILLS = [
  { name: 'brand-camera', alt: 'Brand film camera in a painted studio set' },
  { name: 'studio-camera', alt: 'Studio recording setup with camera and lighting' },
  { name: 'studio-seating', alt: 'Studio seating and microphones ready for a shoot' },
  { name: 'studio-painted', alt: 'Painted figures recording around a studio table' },
  { name: 'gallery-hall', alt: 'Gallery hall used in Disruptors brand footage' },
  { name: 'roman-procession', alt: 'Painted procession used in Disruptors brand footage' },
];

const PROOF_VIDEOS = [
  { key: 'muscle-works', company: 'Muscle Works Chiropractic', person: 'Dr. Jason Painter', image: 'review-muscle' },
  { key: 'sunflower', company: 'Sunflower Movement', person: 'Ashley Buckner', image: 'review-sunflower' },
  { key: 'bosshardt', company: 'We Eat Clay', person: 'Neal Bosshardt', image: 'review-clay' },
];

function useAfterFirstPaint() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let idleId = 0;
    let timeoutId = 0;
    const enable = () => {
      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(() => setReady(true), { timeout: 1200 });
      } else {
        timeoutId = window.setTimeout(() => setReady(true), 1);
      }
    };
    const afterPaint = () => {
      window.requestAnimationFrame(() => window.requestAnimationFrame(enable));
    };
    if (typeof navigator !== 'undefined' && /DisruptorsPrerender/.test(navigator.userAgent)) return undefined;
    if (document.readyState === 'complete') afterPaint();
    else window.addEventListener('load', afterPaint, { once: true });
    return () => {
      window.removeEventListener('load', afterPaint);
      if (idleId && typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  return ready;
}

function PosterClip({ src, posterName, label }) {
  const playVideo = useDecorativeVideoEnabled();
  const rootRef = useRef(null);
  const videoRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!playVideo) return undefined;
    const node = rootRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(true);
      },
      { threshold: 0.45 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [playVideo]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !active || !playVideo) return undefined;
    video.muted = true;
    const playAttempt = video.play();
    if (playAttempt && typeof playAttempt.catch === 'function') playAttempt.catch(() => {});
    return undefined;
  }, [active, playVideo]);

  return (
    <figure ref={rootRef} className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f14]">
      <button
        type="button"
        className="relative block aspect-video w-full bg-black text-left"
        onClick={() => setActive(true)}
        aria-label={`Play ${label}`}
      >
        {active && playVideo ? (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={src}
            poster={`/images/video-production/${posterName}-800.webp`}
            muted
            loop
            playsInline
            preload="none"
            aria-label={label}
          />
        ) : (
          <GalleryPicture
            name={posterName}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
      </button>
      <figcaption className="px-4 py-3 text-sm text-white/75">{label}</figcaption>
    </figure>
  );
}

export default function VideoProductionShowcase() {
  const allowMedia = useAfterFirstPaint();
  const rootRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!allowMedia) return undefined;
    const node = rootRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '160px 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [allowMedia]);

  const showMedia = allowMedia && inView
    && !(typeof navigator !== 'undefined' && /DisruptorsPrerender/.test(navigator.userAgent));

  return (
    <div ref={rootRef} className="space-y-12">
      {!showMedia ? <div className="min-h-[280px]" aria-hidden="true" /> : null}
      {showMedia ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            {COVER_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f14]"
                >
                  <GalleryPicture name={item.image} alt="" className="aspect-video w-full object-cover" />
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-[#BF953F]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                      <h3 className="text-lg font-bold tracking-tight text-white">{item.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{item.body}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div>
            <h3 className="text-xl font-bold tracking-tight text-white">Studio and brand footage</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
              Stills and short loops from Disruptors studio work and the painted brand films already used on this site.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {STILLS.map((still) => (
                <GalleryPicture
                  key={still.name}
                  name={still.name}
                  alt={still.alt}
                  className="aspect-video w-full rounded-2xl border border-white/10 object-cover"
                />
              ))}
            </div>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              <PosterClip
                src="/site-assets/videos/dmsite/services/heroes-2026-12-28/services-video-production.mp4"
                posterName="brand-camera"
                label="Video production brand loop"
              />
              <PosterClip
                src="/site-assets/videos/dmsite/services/heroes-2026-12-28/podcast.mp4"
                posterName="studio-painted"
                label="Studio brand loop"
              />
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold tracking-tight text-white">Published client video</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
              These clips are already published on the Reviews page. Click through there to watch them.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PROOF_VIDEOS.map((item) => (
                <a
                  key={item.key}
                  href="/reviews"
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f14] hover:border-[#BF953F]/60"
                >
                  <GalleryPicture
                    name={item.image}
                    alt={`${item.company}, ${item.person}`}
                    className="aspect-video w-full object-cover"
                  />
                  <div className="p-4">
                    <p className="font-bold text-white">{item.company}</p>
                    <p className="text-sm text-white/70">{item.person}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold tracking-tight text-white">From the Disruptors channel</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
              Click a thumbnail to load the YouTube player. Nothing plays until you choose it.
            </p>
            <div className="mt-5 grid gap-4 lg:grid-cols-3">
              {CHANNEL_VIDEOS.map((video) => (
                <figure key={video.id} className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f14]">
                  <YoutubeFacade
                    id={video.id}
                    title={video.title}
                    poster={`/images/video-production/${video.thumb}-800.webp`}
                  />
                  <figcaption className="px-4 py-3 text-sm text-white/80">{video.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
