import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import { GOOGLE_REVIEWS } from '@/data/googleReviews';
import { CASE_STUDY_VIDEOS } from '@/data/videoTestimonials';
import FastVideo from '@/components/shared/FastVideo';

export default function ReviewsPage() {
  const [active, setActive] = useState(null);

  return (
    <MarketingPage
      title="Client Reviews & Testimonials | Disruptors Media"
      description="Watch client video testimonials and read Google reviews from businesses that work with Disruptors Media."
      path="/reviews"
      eyebrow="Reviews"
      headline="Client reviews and video testimonials."
      subhead="These are the same client videos published on our work page and the Google reviews already shown on the homepage. We do not add invented quotes or unnamed results."
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Reviews', path: '/reviews' }]}
      related={[
        { kind: 'Work', label: 'Case studies', to: '/work', desc: 'Project write-ups and the original video section.' },
        { kind: 'Offer', label: 'Book a strategy session', to: '/book-strategy-session', desc: 'Talk through your marketing with the team.' },
      ]}
    >
      <Section title="Video testimonials">
        <p>Click a video to play it. These films are hosted on the same storage used by the work page.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CASE_STUDY_VIDEOS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setActive(item)}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-left hover:border-[#BF953F]/60"
            >
              <img src={item.poster} alt={`${item.company} — ${item.person}`} className="aspect-video w-full object-cover" />
              <div className="p-4">
                <h3 className="font-bold">{item.company}</h3>
                <p className="text-sm text-white/55">{item.person} · {item.role}</p>
              </div>
            </button>
          ))}
        </div>
        {active && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black">
            <FastVideo src={active.src} poster={active.poster} controls autoplay playsInline className="w-full" />
            <div className="flex items-center justify-between p-4">
              <p className="text-sm text-white/70">{active.company} — {active.person}</p>
              <button type="button" className="text-sm text-[#BF953F]" onClick={() => setActive(null)}>Close</button>
            </div>
          </div>
        )}
      </Section>

      <Section title="Google reviews">
        <div className="grid gap-4">
          {GOOGLE_REVIEWS.map((review) => (
            <blockquote key={review.name} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="mb-2 flex items-center gap-1 text-[#BF953F]" aria-label={`${review.rating} stars`}>
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-white/75">{review.quote}</p>
              <footer className="mt-3 text-sm text-white/50">{review.name} · {review.timeAgo}</footer>
            </blockquote>
          ))}
        </div>
        <p>
          More project detail lives on <Link to="/work" className="text-[#BF953F] underline underline-offset-4">Our Work</Link>.
        </p>
      </Section>
    </MarketingPage>
  );
}
