import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import GhlCalendarEmbed from '@/components/shared/GhlCalendarEmbed';
import BookingProof from '@/components/shared/BookingProof';
import WhatYouGetList from '@/components/shared/WhatYouGetList';
import HelpNeedPicker from '@/components/shared/HelpNeedPicker';
import { HERO_VIDEOS } from '@/data/heroVideos';
import { parseHelpParam, serializeHelp } from '@/data/helpTopics';
import { trackHelpNeedSelect } from '@/lib/analytics';

const WHAT_YOU_GET = [
  'A proposal mapped to your goals, market, and current marketing.',
  'A clear read on where leads are leaking today.',
  'The first systems we would install, in order.',
  'Next steps you can take whether we work together or not.',
];

export default function FreeProposal() {
  const [searchParams, setSearchParams] = useSearchParams();
  const calendarRef = useRef(null);
  const [selected, setSelected] = useState(() => parseHelpParam(searchParams.get('help')));
  const [skipped, setSkipped] = useState(false);
  const helpValue = serializeHelp(selected);
  const calendarReady = selected.length > 0 || skipped;

  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    if (helpValue) next.set('help', helpValue);
    else next.delete('help');
    if (next.toString() !== searchParams.toString()) {
      setSearchParams(next, { replace: true });
    }
  }, [helpValue, searchParams, setSearchParams]);

  const highlightCalendar = () => {
    calendarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleToggle = (slug) => {
    setSkipped(false);
    setSelected((current) => {
      if (slug === 'not-sure') {
        return current.includes('not-sure') ? [] : ['not-sure'];
      }
      const withoutUnsure = current.filter((item) => item !== 'not-sure');
      return withoutUnsure.includes(slug)
        ? withoutUnsure.filter((item) => item !== slug)
        : [...withoutUnsure, slug];
    });
    window.setTimeout(highlightCalendar, 50);
  };

  useEffect(() => {
    if (!selected.length && !skipped) return;
    trackHelpNeedSelect(skipped && !selected.length ? 'skipped' : serializeHelp(selected));
  }, [selected, skipped]);

  const handleSkip = () => {
    setSelected([]);
    setSkipped(true);
    highlightCalendar();
  };

  return (
    <MarketingPage
      title="Free Marketing Proposal and Strategy Call | Disruptors Media"
      description="Book a free strategy call for a marketing proposal from Disruptors Media. Pick a time on the live calendar."
      path="/free-proposal"
      eyebrow="Free proposal"
      headline="Book a free strategy call."
      subhead="Choose a time for your free 30-minute call with Kyle Painter. We'll find out where you're losing customers and tell you what we'd fix first. There's no obligation."
      heroExtra={(
        <a
          href="#booking-calendar"
          className="mt-5 inline-flex min-h-[44px] items-center text-sm font-semibold text-[#BF953F] underline underline-offset-4 hover:text-[#FCF6BA]"
        >
          Skip to available times
        </a>
      )}
      ctaPrimaryHref="#booking-calendar"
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
      <Section title="What you get">
        <WhatYouGetList items={WHAT_YOU_GET} />
      </Section>

      <Section title="Free strategy call">
        <HelpNeedPicker selected={selected} onToggle={handleToggle} onSkip={handleSkip} />

        <div className="mt-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#BF953F]">Step 2</p>
          <h2 className="mt-2 text-[clamp(22px,3vw,30px)] font-bold tracking-tight text-[#fafafa]">
            Pick a time
          </h2>
          <p className="mt-2">Choose a time that works. You enter your details once, inside the calendar.</p>
        </div>

        <div
          ref={calendarRef}
          id="booking-calendar"
          className={`mt-6 grid scroll-mt-28 items-start gap-6 rounded-2xl lg:grid-cols-12 ${
            calendarReady ? 'ring-2 ring-[#BF953F] ring-offset-4 ring-offset-[#080a0d]' : ''
          }`}
        >
          <div className="order-2 lg:order-1 lg:col-span-5">
            <BookingProof />
          </div>
          <div className="order-1 overflow-hidden rounded-2xl border border-white/10 bg-white p-2 lg:order-2 lg:col-span-7">
            <GhlCalendarEmbed source="free_proposal" help={helpValue} />
          </div>
        </div>
      </Section>
    </MarketingPage>
  );
}
