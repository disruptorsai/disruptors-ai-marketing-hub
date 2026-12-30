import React from 'react';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import GhlCalendarEmbed from '@/components/shared/GhlCalendarEmbed';
import BookingProof from '@/components/shared/BookingProof';
import HomeNumbersStrip from '@/components/shared/HomeNumbersStrip';
import WhatYouGetList from '@/components/shared/WhatYouGetList';
import { HERO_VIDEOS } from '@/data/heroVideos';

const WHAT_YOU_GET = [
  'A proposal mapped to your goals, market, and current marketing.',
  'A clear read on where leads are leaking today.',
  'The first systems we would install, in order.',
  'Next steps you can take whether we work together or not.',
];

export default function FreeProposal() {
  return (
    <MarketingPage
      title="Free Marketing Proposal and Strategy Call | Disruptors Media"
      description="Book a free strategy call for a marketing proposal from Disruptors Media. Pick a time on the live calendar."
      path="/free-proposal"
      eyebrow="Free proposal"
      headline="Book a free strategy call."
      subhead="Pick a time on the calendar below. We will talk through the business, the market, and what you want marketing to produce, then map a proposal from that conversation."
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Free proposal', path: '/free-proposal' }]}
      heroVideo={HERO_VIDEOS.handshake.src}
      heroPoster={HERO_VIDEOS.handshake.poster}
      hideHeroCtas
      faqs={[
        { question: 'Is the proposal free?', answer: 'Yes. Booking a call does not obligate you to hire Disruptors Media.' },
        { question: 'How do I request a proposal?', answer: 'Book a free strategy call on the calendar on this page. You enter your details once, inside the calendar.' },
        { question: 'What should I have ready for the call?', answer: 'Company name, website, industry, service area, current marketing, and the result you want, such as more booked jobs or better local visibility.' },
      ]}
      related={[
        { kind: 'Offer', label: 'Marketing audit', to: '/marketing-audit', desc: 'Paste a URL for a live SEO and AI-search audit.' },
        { kind: 'Work', label: 'Client reviews', to: '/reviews', desc: 'Video testimonials and Google reviews.' },
      ]}
      ctaTitle="Ready to talk through your market?"
      ctaBody="Book a free strategy call on the calendar above, or start with a marketing audit."
    >
      <HomeNumbersStrip />

      <Section title="What you get">
        <WhatYouGetList items={WHAT_YOU_GET} />
      </Section>

      <Section title="Free strategy call">
        <p>Choose a time that works. You enter your details once, inside the calendar.</p>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BookingProof />
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white p-2 lg:col-span-7">
            <GhlCalendarEmbed source="free_proposal" />
          </div>
        </div>
      </Section>
    </MarketingPage>
  );
}
