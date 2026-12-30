import React from 'react';
import { HELP_TOPICS } from '@/data/helpTopics';

export default function HelpNeedPicker({ selected = [], onToggle, onSkip }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0f0f14] p-4 sm:p-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#BF953F]">Step 1</p>
      <h2 className="mt-2 text-[clamp(22px,3vw,30px)] font-bold tracking-tight text-[#fafafa]">
        What do you need help with?
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
        Pick one or more. You can skip this and still book a time.
      </p>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="What do you need help with?">
        {HELP_TOPICS.map((topic) => {
          const isOn = selected.includes(topic.slug);
          return (
            <button
              key={topic.slug}
              type="button"
              aria-pressed={isOn}
              onClick={() => onToggle(topic.slug)}
              className={`inline-flex min-h-[48px] items-center rounded-full border px-4 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF6BA] ${
                isOn
                  ? 'border-[#BF953F] bg-[#BF953F] text-[#0b0b0c]'
                  : 'border-white/15 bg-white/[0.03] text-white hover:border-[#BF953F] hover:text-[#FCF6BA]'
              }`}
            >
              {topic.label}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={onSkip}
        className="mt-4 inline-flex min-h-[44px] items-center text-sm text-white/70 underline decoration-white/30 underline-offset-4 hover:text-[#FCF6BA]"
      >
        Skip and pick a time
      </button>
    </div>
  );
}
