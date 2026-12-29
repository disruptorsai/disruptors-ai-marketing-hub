import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { usePageMeta, breadcrumb } from '@/hooks/usePageMeta';
import { faqPageSchema } from '@/data/faqContent';
import GhlCalendarEmbed from '@/components/shared/GhlCalendarEmbed';

const FAQS = [
  {
    question: 'What happens during the strategy session?',
    answer: "We'll audit your current marketing, identify opportunities, and create a custom roadmap for growth. You keep the roadmap whether you work with us or not.",
  },
  {
    question: 'Is this really free?',
    answer: "Yes, completely free. We believe in providing value first. You'll get actionable insights regardless of whether we work together.",
  },
  {
    question: 'How long is the session?',
    answer: "30 minutes. We'll dive deep into your challenges and provide a clear action plan you can implement immediately.",
  },
];

export default function BookStrategySession() {
  usePageMeta({
    title: 'Book a Strategy Session | Disruptors Media',
    description: 'Book a free strategy session with Disruptors Media. We audit your marketing, find the highest-impact opportunities, and map the AI systems to install.',
    path: '/book-strategy-session',
    jsonLd: [
      breadcrumb('Book a Strategy Session', '/book-strategy-session'),
      faqPageSchema(FAQS),
    ],
  });

  return (
    <div className="bg-[#080a0d] py-16 text-[#fafafa] sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-12 rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-[#fafafa] sm:text-5xl">
              Book a Free Strategy Session
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-white/75">
              Pick a time below and we&apos;ll dig into your marketing together.
              This 30-minute session will give you actionable insights whether we work together or not.
            </p>
          </div>

          {/* Booking calendar — visitors enter their details once, inside the calendar */}
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white p-2 sm:p-4">
            <GhlCalendarEmbed source="book_strategy_session" />
          </div>

          {/* Secondary CTA */}
          <div className="mt-12 text-center">
            <p className="mb-4 text-white/75">Looking for something else?</p>
            <Button
              asChild
              variant="outline"
              className="border-2 border-[#BF953F] bg-transparent text-[#BF953F] hover:bg-[#BF953F] hover:text-[#0b0b0c]"
            >
              <Link to={createPageUrl('marketing-audit')}>Get a free marketing assessment instead</Link>
            </Button>
          </div>

          {/* FAQ Section — answers stay visible in HTML for crawlers */}
          <section className="mx-auto mt-16 max-w-2xl" aria-labelledby="strategy-faq-heading">
            <h2 id="strategy-faq-heading" className="mb-8 text-center text-2xl font-bold text-[#fafafa]">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {FAQS.map((faq) => (
                <div key={faq.question} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <h3 className="mb-2 font-semibold text-[#fafafa]">{faq.question}</h3>
                  <p className="text-sm leading-relaxed text-white/75">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
