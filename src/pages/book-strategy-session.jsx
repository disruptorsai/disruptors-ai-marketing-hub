import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { usePageMeta, breadcrumb } from '@/hooks/usePageMeta';
import GhlCalendarEmbed from '@/components/shared/GhlCalendarEmbed';

export default function BookStrategySession() {
  usePageMeta({
    title: 'Book a Strategy Session | Disruptors Media',
    description: 'Book a free strategy session with Disruptors Media. We audit your marketing, find the highest-impact opportunities, and map the AI systems to install.',
    path: '/book-strategy-session',
    jsonLd: breadcrumb('Book a Strategy Session', '/book-strategy-session'),
  });

  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12 bg-white/80 backdrop-blur-md rounded-3xl p-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-6">
              Book a Free Strategy Session
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Pick a time below and we&apos;ll dig into your marketing together.
              This 30-minute session will give you actionable insights whether we work together or not.
            </p>
          </div>

          {/* Booking calendar — visitors enter their details once, inside the calendar */}
          <div className="bg-white/90 backdrop-blur-md border border-gray-200/50 rounded-3xl p-4 sm:p-8 shadow-lg">
            <GhlCalendarEmbed source="book_strategy_session" />
          </div>

          {/* Secondary CTA */}
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Looking for something else?</p>
            <Button asChild variant="outline">
              <Link to={createPageUrl('marketing-audit')}>Get a Free Marketing Assessment Instead</Link>
            </Button>
          </div>

          {/* FAQ Section */}
          <div className="mt-16 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-8 text-white">Frequently Asked Questions</h3>
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6">
                <h4 className="font-semibold mb-2">What happens during the strategy session?</h4>
                <p className="text-gray-600 text-sm">We&apos;ll audit your current marketing, identify opportunities, and create a custom roadmap for growth—whether you work with us or not.</p>
              </div>
              <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6">
                <h4 className="font-semibold mb-2">Is this really free?</h4>
                <p className="text-gray-600 text-sm">Yes, completely free. We believe in providing value first. You&apos;ll get actionable insights regardless of whether we work together.</p>
              </div>
              <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6">
                <h4 className="font-semibold mb-2">How long is the session?</h4>
                <p className="text-gray-600 text-sm">30 minutes. We&apos;ll dive deep into your challenges and provide a clear action plan you can implement immediately.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
