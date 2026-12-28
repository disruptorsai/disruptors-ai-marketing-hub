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
    answer: "We'll audit your current marketing, identify opportunities, and create a custom roadmap for growth—whether you work with us or not.",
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
    <div className="py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12 bg-white border border-[#111111]/10 rounded-3xl p-8 shadow-lg">
            <h1 className="text-4xl sm:text-5xl font-bold text-[#111111] tracking-tight mb-6">
              Book a Free Strategy Session
            </h1>
            <p className="text-lg text-[#3f3f3f] max-w-2xl mx-auto">
              Pick a time below and we&apos;ll dig into your marketing together.
              This 30-minute session will give you actionable insights whether we work together or not.
            </p>
          </div>

          {/* Booking calendar — visitors enter their details once, inside the calendar */}
          <div className="bg-white border border-[#111111]/10 rounded-3xl p-4 sm:p-8 shadow-lg">
            <GhlCalendarEmbed source="book_strategy_session" />
          </div>

          {/* Secondary CTA */}
          <div className="text-center mt-12">
            <p className="text-[#3f3f3f] mb-4">Looking for something else?</p>
            <Button
              asChild
              variant="outline"
              className="border-2 border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white"
            >
              <Link to={createPageUrl('marketing-audit')}>Get a Free Marketing Assessment Instead</Link>
            </Button>
          </div>

          {/* FAQ Section */}
          <section className="mt-16 max-w-2xl mx-auto" aria-labelledby="strategy-faq-heading">
            <h2 id="strategy-faq-heading" className="text-2xl font-bold text-center mb-8 text-[#111111]">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {FAQS.map((faq) => (
                <div key={faq.question} className="bg-white border border-[#111111]/10 rounded-2xl p-6 shadow-sm">
                  <h3 className="font-semibold mb-2 text-[#111111]">{faq.question}</h3>
                  <p className="text-[#3f3f3f] text-sm leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
