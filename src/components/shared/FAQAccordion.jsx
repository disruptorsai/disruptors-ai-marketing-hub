import React from 'react';
import { ChevronDown } from 'lucide-react';
import FAQ_ITEMS from '@/data/faqContent';

/**
 * Semantic, accessible FAQ accordion.
 *
 * Renders native <details>/<summary> (works without JS — important for prerender/GEO)
 * with each question as an <h3> and each answer as a <p>. Answers stay in the HTML
 * even when collapsed, so crawlers can read the full Q&A. Visible copy must stay in
 * parity with FAQPage JSON-LD from faqPageSchema() (Google rich-result requirement).
 *
 * @param {Array<{question: string, answer: string}>} items - defaults to FAQ_ITEMS
 * @param {string} className
 * @param {'dark' | 'light'} tone
 */
export default function FAQAccordion({ items = FAQ_ITEMS, className = '', tone = 'dark' }) {
  const isDark = tone !== 'light';

  return (
    <div className={`${isDark ? 'divide-y divide-white/10 border-y border-white/10' : 'divide-y divide-gray-200'} ${className}`}>
      {items.map((item, i) => (
        <details key={item.question || i} className="group py-5">
          <summary className="flex min-h-[44px] cursor-pointer list-none items-start justify-between gap-4 rounded-md [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF953F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080a0d]">
            <h3 className={`text-lg font-semibold sm:text-xl ${isDark ? 'text-[#fafafa] group-hover:text-[#BF953F]' : 'text-gray-900'}`}>
              {item.question}
            </h3>
            <ChevronDown
              aria-hidden="true"
              className={`mt-1 h-5 w-5 flex-shrink-0 transition-transform duration-200 group-open:rotate-180 ${isDark ? 'text-[#BF953F]' : 'text-gray-500'}`}
            />
          </summary>
          <p className={`mt-3 text-base leading-relaxed sm:text-lg ${isDark ? 'text-white/75' : 'text-gray-700'}`}>
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
