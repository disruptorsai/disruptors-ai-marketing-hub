import { useEffect, useRef, useState } from 'react';
import { Clapperboard, Megaphone, Mic, Video } from 'lucide-react';
import YoutubeFacade from '@/components/shared/YoutubeFacade';
import { useDecorativeVideoEnabled } from '@/hooks/useDecorativeVideo';
import { CASE_STUDY_VIDEOS } from '@/data/videoTestimonials';

// Titles and ids already published on /videos. Kept local so this page does not
// download the full channel catalog.
const CHANNEL_VIDEOS = [
  { id: 'D94OPHN5l7o', title: 'I Built 11 AI Agents That Run My Entire Content Team' },
  { id: '3kpXsv5ZR1A', title: 'I Built an AI That Books My Leads While I Sleep' },
  { id: 'ZGXtSt006Eg', title: 'Your Website Works 24/7' },
];

const COVER_ITEMS = [
  {
    icon: Clapperboard,
    title: 'Brand video',
    body: 'Explainers and brand cuts the business can put on its site.',
    image: '/site-assets/videos/dmsite/services/heroes-2026-12-28/services-video-production.webp',
  },
  {
    icon: Video,
    title: 'Proof video',
    body: 'Testimonials the client agrees to publish.',
    image: '/images/case-studies-video/paasch-construction.jpg',
  },
  {
    icon: Megaphone,
    title: 'Campaign clips',
    body: 'Short cuts for ads and social channels.',
    image: '/site-assets/videos/dmsite/services/heroes-2026-12-28/solutions-social-media.webp',
  },
  {
    icon: Mic,
    title: 'Studio capture',
    body: 'Camera and audio work from the same production setup used for recorded shows.',
    image: '/images/podcast-studio/gl3a9909.webp',
  },
];

const STILLS = [
  {
    src: '/site-assets/videos/dmsite/services/heroes-2026-12-28/services-video-production.webp',
    alt: 'Brand film camera in a painted studio set',
  },
  {
    src: '/images/podcast-studio/gl3a9917.webp',
    alt: 'Studio recording setup with camera and lighting',
  },
  {
    src: '/images/podcast-studio/gl3a9918.webp',
    alt: 'Studio seating and microphones ready for a shoot',
  },
  {
    src: '/site-assets/videos/dmsite/services/heroes-2026-12-28/podcast.webp',
    alt: 'Painted figures recording around a studio table',
  },
  {
    src: '/site-videos/dmsite/pages/gallery-bg.webp',
    alt: 'Gallery hall used in Disruptors brand footage',
  },
  {
    src: '/site-videos/dmsite/pages/roman-army-bg.webp',
    alt: 'Painted procession used in Disruptors brand footage',
  },
];

function LazyMutedClip({ src, poster, label }) {
  const playVideo = useDecorativeVideoEnabled();

  return (
    <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f14]">
      <div className="relative aspect-video bg-black">
        {playVideo ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            autoPlay
            preload="none"
            aria-label={label}
          />
        ) : (
          <img
            src={poster}
            alt=""
            width="1280"
            height="720"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
      </div>
      <figcaption className="px-4 py-3 text-sm text-white/75">{label}</figcaption>
    </figure>
  );
}

export default function VideoProductionShowcase() {
  const proofVideos = CASE_STUDY_VIDEOS.slice(0, 3);
  const rootRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="space-y-12">
      {!ready ? <div className="min-h-[280px]" aria-hidden="true" /> : null}
      {ready ? (
      <>
      <div className="grid gap-4 sm:grid-cols-2">
        {COVER_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f14]"
            >
              <img
                src={item.image}
                alt=""
                width="800"
                height="450"
                loading="lazy"
                decoding="async"
                className="aspect-video w-full object-cover"
              />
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
            <img
              key={still.src}
              src={still.src}
              alt={still.alt}
              width="800"
              height="450"
              loading="lazy"
              decoding="async"
              className="aspect-video w-full rounded-2xl border border-white/10 object-cover"
            />
          ))}
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <LazyMutedClip
            src="/site-assets/videos/dmsite/services/heroes-2026-12-28/services-video-production.mp4"
            poster="/site-assets/videos/dmsite/services/heroes-2026-12-28/services-video-production.webp"
            label="Video production brand loop"
          />
          <LazyMutedClip
            src="/site-assets/videos/dmsite/services/heroes-2026-12-28/podcast.mp4"
            poster="/site-assets/videos/dmsite/services/heroes-2026-12-28/podcast.webp"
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
          {proofVideos.map((item) => (
            <a
              key={item.key}
              href="/reviews"
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f14] hover:border-[#BF953F]/60"
            >
              <img
                src={item.poster}
                alt={`${item.company}, ${item.person}`}
                width="640"
                height="360"
                loading="lazy"
                decoding="async"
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
              <YoutubeFacade id={video.id} title={video.title} />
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
