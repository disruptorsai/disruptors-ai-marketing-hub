import React, { useState } from 'react';
import { Play, Star } from 'lucide-react';
import { CASE_STUDY_VIDEOS } from '@/data/videoTestimonials';
import {
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
} from '@/data/googleReviews';

const FEATURED = CASE_STUDY_VIDEOS[0];

const CALL_POINTS = [
  'We look at your market and current marketing.',
  'We show where leads are leaking.',
  'You leave with a proposal and next steps.',
];

export default function BookingProof() {
  const [playing, setPlaying] = useState(false);

  return (
    <aside className="space-y-5">
      <a
        href={GOOGLE_REVIEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-[#BF953F]/50"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#BF953F]">Google reviews</p>
        <div className="mt-3 flex items-center gap-2">
          <span className="text-3xl font-bold text-[#fafafa]">{GOOGLE_RATING}</span>
          <div className="flex gap-0.5" role="img" aria-label={`${GOOGLE_RATING} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-[#C9A53B] text-[#C9A53B]" aria-hidden="true" />
            ))}
          </div>
        </div>
        <p className="mt-2 text-sm text-white/75">
          {GOOGLE_RATING} from {GOOGLE_REVIEW_COUNT} Google reviews
        </p>
      </a>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
        <div className="relative aspect-video bg-black">
          {playing ? (
            <video
              className="absolute inset-0 h-full w-full"
              src={FEATURED.src}
              poster={FEATURED.poster}
              controls
              autoPlay
              playsInline
              preload="metadata"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0"
              aria-label={`Play testimonial from ${FEATURED.company}`}
            >
              <img
                src={FEATURED.poster}
                alt={`${FEATURED.company}, ${FEATURED.person}`}
                width="640"
                height="360"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 bg-black/35 transition-colors group-hover:bg-black/25" />
              <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#BF953F] text-[#0b0b0c]">
                <Play className="h-5 w-5 fill-current" aria-hidden="true" />
              </span>
            </button>
          )}
        </div>
        <div className="p-4">
          <p className="font-semibold text-[#fafafa]">{FEATURED.company}</p>
          <p className="text-sm text-white/70">
            {FEATURED.person}
            {FEATURED.role ? ` · ${FEATURED.role}` : ''}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#BF953F]">On the call</p>
        <ul className="mt-3 space-y-2.5">
          {CALL_POINTS.map((point) => (
            <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-white/75">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#BF953F]" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
