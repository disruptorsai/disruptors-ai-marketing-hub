import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { Play, X } from 'lucide-react';
import { CASE_STUDY_VIDEOS } from '@/data/videoTestimonials';

const FEATURED = CASE_STUDY_VIDEOS.slice(0, 3);

function VideoModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [item, onClose]);

  if (!item) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.company} testimonial`}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f14]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-black/80"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="relative aspect-video bg-black">
          <video
            key={item.src}
            className="absolute inset-0 h-full w-full"
            src={item.src}
            poster={item.poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
          />
        </div>
        <div className="p-5">
          <h3 className="text-lg font-bold tracking-tight text-white">{item.company}</h3>
          <p className="text-sm text-white/75">{item.role ? `${item.person} · ${item.role}` : item.person}</p>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default function HomeVideoTestimonials() {
  const [active, setActive] = useState(null);

  return (
    <section
      aria-labelledby="home-video-testimonials-heading"
      className="relative overflow-hidden bg-[#080a0d] py-16 text-[#fafafa] sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.07) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-10 h-72 w-72 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(191,149,63,.16) 0%, transparent 70%)' }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 text-center font-mono text-xs uppercase tracking-[0.2em] text-[#BF953F]">Client stories</p>
        <h2 id="home-video-testimonials-heading" className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          See why clients work with Disruptors Media
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base text-white/70">
          Hear from business owners about working with our team.
        </p>
        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
          {FEATURED.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setActive(item)}
              className="w-[82%] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-left transition-colors hover:border-[#BF953F]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF953F] sm:w-auto sm:shrink"
              aria-label={`Play ${item.company} testimonial with ${item.person}`}
            >
              <span className="relative block">
                <img
                  src={item.poster}
                  alt={`${item.company}, ${item.person}`}
                  width="640"
                  height="360"
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#BF953F] text-[#0b0b0c]">
                    <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                  </span>
                </span>
              </span>
              <span className="block p-4">
                <span className="block font-bold text-white">{item.company}</span>
                <span className="mt-1 block text-sm text-white/75">
                  {item.person} · {item.role}
                </span>
              </span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-center text-sm text-white/60 sm:hidden">
          Swipe to see more client stories
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/reviews"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] bg-[#BF953F] px-6 py-3 font-semibold text-[#0b0b0c] transition-colors hover:bg-[#AA771C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF6BA]"
          >
            See all reviews
          </Link>
          <Link
            to="/work"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] border border-[#BF953F] px-6 py-3 font-semibold text-[#BF953F] transition-colors hover:bg-[#BF953F] hover:text-[#0b0b0c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF6BA]"
          >
            See our work
          </Link>
        </div>
      </div>
      <VideoModal item={active} onClose={() => setActive(null)} />
    </section>
  );
}
