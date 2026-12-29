import React from 'react';
import { Link } from 'react-router-dom';
import PageTitle from '../components/shared/PageTitle';
import FAQAccordion from '../components/shared/FAQAccordion';
import { usePageMeta, breadcrumb } from '@/hooks/usePageMeta';
import { faqPageSchema } from '@/data/faqContent';

export default function FAQ() {
  usePageMeta({
    title: 'FAQ — AI Marketing, SEO & Fractional CMO | Disruptors Media',
    description:
      'Answers about Disruptors Media, our fractional CAIO/CMO service, the services we offer, and how we install AI-powered marketing systems.',
    path: '/faq',
    jsonLd: [breadcrumb('FAQ', '/faq'), faqPageSchema()],
  });

  return (
    <div>
      {/* Page Title (renders the single <h1> for this route) */}
      <PageTitle title="FAQ" />

      <section aria-labelledby="faq-heading" className="relative overflow-hidden bg-[#080a0d] py-12 text-[#fafafa] sm:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.28]" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.07) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 id="faq-heading" className="sr-only">Frequently Asked Questions</h2>
          <p className="mb-8 text-lg text-white/75">
            Answers to common questions about Disruptors Media, our fractional CAIO/CMO
            service, and how we install AI-powered marketing systems inside your business.
          </p>

          <FAQAccordion />

          <div className="mt-12 text-center">
            <p className="mb-4 text-white/80">Still have questions?</p>
            <Link
              to="/free-proposal"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] bg-[#BF953F] px-6 py-3 font-semibold text-[#0b0b0c] transition-colors hover:bg-[#AA771C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF6BA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080a0d]"
            >
              Book a free strategy call
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
