import React from 'react';
import { Link } from 'react-router-dom';
import { HELP_TOPICS, proposalHref } from '@/data/helpTopics';

export default function HelpNeedEntry() {
  return (
    <section
      aria-labelledby="home-help-heading"
      className="border-y border-white/10 bg-[#0b0b0c] px-4 py-6 sm:px-6 sm:py-8"
    >
      <div className="mx-auto max-w-5xl">
        <h2
          id="home-help-heading"
          className="text-center text-lg font-semibold tracking-tight text-white sm:text-xl"
        >
          What would you like to talk about on your call?
        </h2>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {HELP_TOPICS.map((topic) => (
            <Link
              key={topic.slug}
              to={proposalHref(topic.slug)}
              className="inline-flex min-h-[48px] items-center rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#BF953F] hover:text-[#FCF6BA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF6BA]"
            >
              {topic.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
