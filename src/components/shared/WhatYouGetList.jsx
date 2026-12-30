import React from 'react';

export default function WhatYouGetList({ items }) {
  return (
    <ul className="mt-2 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-white/75">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#BF953F]" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
