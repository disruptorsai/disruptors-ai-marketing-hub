import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { Star, X } from 'lucide-react';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import { GOOGLE_REVIEWS, GOOGLE_REVIEW_COUNT, GOOGLE_RATING, GOOGLE_REVIEWS_URL } from '@/data/googleReviews';
import { CASE_STUDY_VIDEOS } from '@/data/videoTestimonials';
import { HERO_VIDEOS } from '@/data/heroVideos';
import { useFocusTrap } from '@/hooks/useFocusTrap';

function VideoTestimonialModal({ item, onClose }) {
  const dialogRef = useRef(null);
  useFocusTrap(Boolean(item), dialogRef, { onEscape: onClose });
  useEffect(() => {
    if (!item) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [item]);

  if (!item) return null;

  return createPortal(
    <div
      ref={dialogRef}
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
          aria-label="Close"
          className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-black/80"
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

export default function ReviewsPage() {
  const [active, setActive] = useState(null);

  return (
    <MarketingPage
      title="Client Reviews & Testimonials | Disruptors Media"
      description="Watch client video testimonials and read Google reviews from businesses that work with Disruptors Media."
      path="/reviews"
      eyebrow="Reviews"
      headline="Client reviews and video testimonials."
      subhead="Watch client video testimonials and read our Google reviews."
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Reviews', path: '/reviews' }]}
      heroVideo={HERO_VIDEOS.handshake.src}
      heroPoster={HERO_VIDEOS.handshake.poster}
      related={[
        { kind: 'Work', label: 'Case studies', to: '/work', desc: 'Project write-ups and the original video section.' },
        { kind: 'Offer', label: 'Book a free strategy call', to: '/free-proposal', desc: 'Talk through your marketing with the team.' },
      ]}
    >
      <Section title="Video testimonials">
        <p>Click a video to play it.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CASE_STUDY_VIDEOS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setActive(item)}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-left hover:border-[#BF953F]/60"
            >
              <img src={item.poster} alt={`${item.company}, ${item.person}`} className="aspect-video w-full object-cover" />
              <div className="p-4">
                <h3 className="font-bold">{item.company}</h3>
                <p className="text-sm text-white/75">{item.person} · {item.role}</p>
              </div>
            </button>
          ))}
        </div>
      </Section>

      <Section title="Google reviews">
        <p>
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="text-[#BF953F] underline underline-offset-4">
            {GOOGLE_RATING} based on {GOOGLE_REVIEW_COUNT} Google reviews
          </a>
        </p>
        <div className="grid gap-4">
          {GOOGLE_REVIEWS.map((review) => (
            <blockquote key={review.name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="mb-2 flex items-center gap-1 text-[#BF953F]" role="img" aria-label={`${review.rating} stars`}>
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-white/75">{review.quote}</p>
              <footer className="mt-3 text-sm text-white/75">{review.name} · {review.timeAgo}</footer>
            </blockquote>
          ))}
        </div>
        <p>
          More project detail lives on <Link to="/work" className="text-[#BF953F] underline underline-offset-4">Our Work</Link>.
        </p>
      </Section>

      <VideoTestimonialModal item={active} onClose={() => setActive(null)} />
    </MarketingPage>
  );
}
