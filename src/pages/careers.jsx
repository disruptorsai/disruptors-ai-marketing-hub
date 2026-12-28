import React from 'react';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import { HERO_VIDEOS } from '@/data/heroVideos';

const EMAIL = 'support@disruptorsmedia.com';
const PHONE_DISPLAY = '(435) 264-8667';
const PHONE_HREF = 'tel:+14352648667';

export default function CareersPage() {
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent('Careers inquiry')}&body=${encodeURIComponent('Name:\nRole or skills:\nPortfolio or LinkedIn:\n\nA short note about the work you want to do:')}`;

  return (
    <MarketingPage
      title="Careers | Disruptors Media"
      description="Careers at Disruptors Media. No open requisitions are posted here. Email the team if you want to be considered for future marketing, AI, or operations work."
      path="/careers"
      eyebrow="Careers"
      headline="Work with Disruptors Media."
      subhead="We are a marketing and AI team based in North Salt Lake, Utah. This page does not list fake job openings. If you want to be considered for future work, send a note through the same contact path we already publish."
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Careers', path: '/careers' }]}
      heroVideo={HERO_VIDEOS.romanArmy.src}
      heroPoster={HERO_VIDEOS.romanArmy.poster}
      faqs={[
        { question: 'Are there open roles listed?', answer: 'Not on this page. We do not post placeholder requisitions. Email us if you want to introduce yourself for future openings.' },
        { question: 'Where is the company located?', answer: 'Disruptors Media LLC, 650 N Main St, North Salt Lake, UT 84054.' },
        { question: 'How do I apply?', answer: 'Email support@disruptorsmedia.com with your name, the kind of work you do, and a portfolio or LinkedIn link.' },
      ]}
      related={[
        { kind: 'Company', label: 'About', to: '/about', desc: 'Team and company background.' },
        { kind: 'Company', label: 'Process', to: '/process', desc: 'How client work is run.' },
      ]}
    >
      <Section title="How to reach us">
        <p>
          Send a short introduction to <a className="text-[#BF953F] underline underline-offset-4" href={mailto}>{EMAIL}</a> or call <a className="text-[#BF953F] underline underline-offset-4" href={PHONE_HREF}>{PHONE_DISPLAY}</a>.
          Include the work you do best, links to examples, and whether you are looking for employment, contract, or internship conversations.
        </p>
        <a href={mailto} className="inline-flex rounded-full bg-[#BF953F] px-6 py-3 text-sm font-semibold text-black">Email a careers note</a>
      </Section>
      <Section title="What we look for">
        <p>
          Client work here mixes marketing, search, websites, automation, and follow-up systems. People who write clearly, ship carefully, and care about measurable business results tend to fit. We will reply if there is a current need.
        </p>
      </Section>
    </MarketingPage>
  );
}
