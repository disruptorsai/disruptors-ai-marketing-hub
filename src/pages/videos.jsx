import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta, breadcrumb } from '@/hooks/usePageMeta';
import {
  YOUTUBE_CHANNEL,
  descriptionExcerpt,
  embedUrl,
  formatDuration,
  hasVideoObjectFields,
  isoDuration,
  longFormVideos,
  schemaDescription,
  shortFormVideos,
  shortsWatchUrl,
  watchUrl,
} from '@/data/youtubeVideos';

const SITE_URL = 'https://disruptorsmedia.com';
const ORG_ID = `${SITE_URL}/#organization`;
const SHORTS_PAGE_SIZE = 24;

function formatPublishDate(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function videoObject(video, contentUrl) {
  if (!hasVideoObjectFields(video)) return null;
  const item = {
    '@type': 'VideoObject',
    name: video.title,
    description: schemaDescription(video),
    thumbnailUrl: video.thumbnailUrl,
    uploadDate: video.uploadDate,
    embedUrl: embedUrl(video.id),
    contentUrl,
    publisher: { '@id': ORG_ID },
  };
  if (video.durationSeconds) item.duration = isoDuration(video.durationSeconds);
  return item;
}

function videosSchema(longs, shorts) {
  // First paint shows every long-form video and the first Shorts batch.
  // Schema follows that visible set so the prerendered HTML stays small.
  const items = [
    ...longs.map((video) => videoObject(video, watchUrl(video.id))),
    ...shorts.slice(0, SHORTS_PAGE_SIZE).map((video) => videoObject(video, shortsWatchUrl(video.id))),
  ].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'AI Marketing Videos',
    itemListOrder: 'https://schema.org/ItemListOrderDescending',
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item,
    })),
  };
}

function PlayBadge({ compact = false }) {
  const size = compact ? 'h-11 w-11' : 'h-14 w-14 sm:h-16 sm:w-16';
  const icon = compact ? 'h-5 w-5' : 'h-7 w-7';
  return (
    <span className="absolute inset-0 flex items-center justify-center">
      <span className={`flex ${size} items-center justify-center rounded-full border border-[#BF953F]/70 bg-black/60 backdrop-blur-[2px] transition-transform duration-300 group-hover:scale-110`}>
        <svg aria-hidden="true" viewBox="0 0 24 24" className={`ml-0.5 ${icon}`} fill="#BF953F">
          <path d="M8 5.14v13.72a1 1 0 0 0 1.54.84l10.3-6.86a1 1 0 0 0 0-1.68L9.54 4.3A1 1 0 0 0 8 5.14Z" />
        </svg>
      </span>
    </span>
  );
}

function VideoFacade({ video, playing, onPlay }) {
  if (playing) {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`${embedUrl(video.id)}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={video.title}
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
      onClick={onPlay}
      aria-label={`Play video: ${video.title}`}
      className="group relative block aspect-video w-full overflow-hidden bg-black text-left"
    >
      <img
        src={video.thumbnailUrl}
        alt={`${video.title} thumbnail`}
        width={video.thumbnailWidth}
        height={video.thumbnailHeight}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" aria-hidden="true" />
      <PlayBadge />
      <span className="absolute bottom-3 right-3 rounded bg-black/75 px-2 py-0.5 text-xs font-semibold text-white">
        {formatDuration(video.durationSeconds)}
      </span>
    </button>
  );
}

function ShortFacade({ video, playing, onPlay }) {
  if (playing) {
    return (
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-black">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`${embedUrl(video.id)}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={video.title}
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
      onClick={onPlay}
      aria-label={`Play Short: ${video.title}`}
      className="group relative block aspect-[9/16] w-full overflow-hidden bg-black text-left"
    >
      <img
        src={video.thumbnailUrl}
        alt={`${video.title} thumbnail`}
        width={video.thumbnailWidth}
        height={video.thumbnailHeight}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" aria-hidden="true" />
      <PlayBadge compact />
    </button>
  );
}

export default function VideosPage() {
  const videos = useMemo(() => longFormVideos(), []);
  const shorts = useMemo(() => shortFormVideos(), []);
  const [playingId, setPlayingId] = useState(null);
  const [visibleShorts, setVisibleShorts] = useState(SHORTS_PAGE_SIZE);

  usePageMeta({
    title: 'AI Marketing Videos | Disruptors Media',
    description:
      'Watch Kyle Painter break down AI marketing, lead follow-up, websites, and content systems in full length videos and Shorts from Disruptors Media.',
    path: '/videos',
    ogImage: videos[0]?.thumbnailFallbackUrl || videos[0]?.thumbnailUrl,
    jsonLd: [breadcrumb('Videos', '/videos'), videosSchema(videos, shorts)],
  });

  useEffect(() => {
    if (!playingId) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setPlayingId(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [playingId]);

  return (
    <div className="overflow-x-hidden bg-[#0b0b0c] text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-[#080a0d] py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.28]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.07) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#BF953F]">Videos</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            AI marketing videos from the Disruptors Media team.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Kyle Painter films the systems we install for clients: lead follow-up, websites, content, and the AI tools that keep a service business moving. Watch the full videos and Shorts here, then subscribe on YouTube for the next one.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={YOUTUBE_CHANNEL.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] bg-[#BF953F] px-5 py-3 font-semibold text-[#0b0b0c] transition-colors hover:bg-[#AA771C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF6BA]"
            >
              Subscribe on YouTube
            </a>
            <Link
              to="/free-proposal"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] border border-[#BF953F]/70 px-5 py-3 font-semibold text-[#FCF6BA] transition-colors hover:border-[#FCF6BA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF953F]"
            >
              Get a free proposal
            </Link>
            <a
              href="#shorts"
              className="inline-flex min-h-[44px] items-center justify-center px-2 py-3 font-semibold text-white/80 underline-offset-4 hover:text-[#BF953F] hover:underline"
            >
              Jump to Shorts
            </a>
            <Link
              to="/podcast"
              className="inline-flex min-h-[44px] items-center justify-center px-2 py-3 font-semibold text-white/80 underline-offset-4 hover:text-[#BF953F] hover:underline"
            >
              Listen to the podcast
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="videos-grid-heading" className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="videos-grid-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
              Latest long-form videos
            </h2>
            <p className="text-sm text-white/60">{videos.length} videos, newest first</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {videos.map((video) => (
              <article
                key={video.id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
              >
                <VideoFacade
                  video={video}
                  playing={playingId === video.id}
                  onPlay={() => setPlayingId(video.id)}
                />
                <div className="p-5">
                  <h3 className="text-lg font-bold leading-snug text-white">{video.title}</h3>
                  <p className="mt-2 text-sm text-white/60">
                    <time dateTime={video.uploadDate}>{formatPublishDate(video.uploadDate)}</time>
                    <span aria-hidden="true"> · </span>
                    <span>{formatDuration(video.durationSeconds)}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    {descriptionExcerpt(video.description)}
                  </p>
                  <a
                    href={watchUrl(video.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex text-sm font-semibold text-[#BF953F] hover:text-[#FCF6BA]"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="shorts" aria-labelledby="shorts-heading" className="border-t border-white/10 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="shorts-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
                Shorts
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
                Short clips from the same channel. Practical AI notes you can watch in under a minute.
              </p>
            </div>
            <p className="text-sm text-white/60">{shorts.length} Shorts, newest first</p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {shorts.slice(0, visibleShorts).map((video) => (
              <article
                key={video.id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
              >
                <ShortFacade
                  video={video}
                  playing={playingId === video.id}
                  onPlay={() => setPlayingId(video.id)}
                />
                <div className="p-3 sm:p-4">
                  <h3 className="text-sm font-bold leading-snug text-white sm:text-base">{video.title}</h3>
                  {video.uploadDate ? (
                    <p className="mt-1 text-xs text-white/60">
                      <time dateTime={video.uploadDate}>{formatPublishDate(video.uploadDate)}</time>
                    </p>
                  ) : null}
                  <a
                    href={shortsWatchUrl(video.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex text-xs font-semibold text-[#BF953F] hover:text-[#FCF6BA] sm:text-sm"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </article>
            ))}
          </div>

          {visibleShorts < shorts.length ? (
            <ul className="sr-only">
              {shorts.slice(visibleShorts).map((video) => (
                <li key={video.id}>
                  <a href={shortsWatchUrl(video.id)}>{video.title}</a>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            {visibleShorts < shorts.length ? (
              <button
                type="button"
                onClick={() => setVisibleShorts((count) => Math.min(count + SHORTS_PAGE_SIZE, shorts.length))}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] bg-[#BF953F] px-5 py-3 font-semibold text-[#0b0b0c] hover:bg-[#AA771C]"
              >
                Load more Shorts
              </button>
            ) : null}
            <a
              href={YOUTUBE_CHANNEL.shortsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] border border-white/20 px-5 py-3 font-semibold text-white hover:border-[#BF953F]"
            >
              See all Shorts on YouTube
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#080a0d] py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Want this installed in your business?</h2>
          <p className="mt-4 text-white/75">
            Tell us about the market, the offer, and the result you want. We will map a proposal from that conversation.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/free-proposal"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] bg-[#BF953F] px-6 py-3 font-semibold text-[#0b0b0c] hover:bg-[#AA771C]"
            >
              Get a free proposal
            </Link>
            <a
              href={YOUTUBE_CHANNEL.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] border border-white/20 px-6 py-3 font-semibold text-white hover:border-[#BF953F]"
            >
              Subscribe on YouTube
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
