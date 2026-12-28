import React from 'react';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import GhlCalendarEmbed from '@/components/shared/GhlCalendarEmbed';
import { HERO_VIDEOS } from '@/data/heroVideos';

export default function FreeProposal() {
  return (
    <MarketingPage
      title="Free Marketing Proposal | Disruptors Media"
      description="Schedule a call for a free marketing proposal from Disruptors Media. Pick a time on the live calendar."
      path="/free-proposal"
      eyebrow="Free proposal"
      headline="Schedule a call for your free proposal."
      subhead="Pick a time on the calendar below. We will talk through the business, the market, and what you want marketing to produce, then map a proposal from that conversation."
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Free proposal', path: '/free-proposal' }]}
      heroVideo={HERO_VIDEOS.handshake.src}
      heroPoster={HERO_VIDEOS.handshake.poster}
      faqs={[
        { question: 'Is the proposal free?', answer: 'Yes. Booking a call does not obligate you to hire Disruptors Media.' },
        { question: 'How do I request a proposal?', answer: 'Schedule a call on the calendar on this page. Booking uses the same live calendar as the rest of the site.' },
        { question: 'What should I have ready for the call?', answer: 'Company name, website, industry, service area, current marketing, and the result you want, such as more booked jobs or better local visibility.' },
      ]}
      related={[
        { kind: 'Offer', label: 'Book a strategy session', to: '/book-strategy-session', desc: 'Pick a time on the live calendar.' },
        { kind: 'Offer', label: 'Marketing audit', to: '/marketing-audit', desc: 'A guided questionnaire if you want recommendations first.' },
      ]}
      ctaTitle="Ready to talk through your market?"
      ctaBody="Book a free strategy session on the calendar above, or start with a marketing audit."
    >
      <Section title="Book a proposal call">
        <p>Choose a time that works. You enter your details once, inside the calendar.</p>
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white p-2">
          <GhlCalendarEmbed source="free_proposal" />
        </div>
      </Section>
    </MarketingPage>
  );
}
