import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { proposalHrefForPath } from '@/data/helpTopics';

const HIDDEN_PATHS = new Set(['/free-proposal', '/book-strategy-session']);
const CALL_HREF = 'tel:+14352648667';
const CALL_ARIA = 'Call Disruptors Media at (435) 264-8667';

export default function MobileCtaBar({ hidden = false }) {
  const { pathname } = useLocation();
  const hideOnRoute = HIDDEN_PATHS.has(pathname);
  const visible = !hidden && !hideOnRoute;
  const proposalTo = proposalHrefForPath(pathname);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const sync = () => {
      const pad = visible && media.matches;
      document.body.classList.toggle('has-mobile-cta', pad);
    };
    sync();
    media.addEventListener('change', sync);
    return () => {
      media.removeEventListener('change', sync);
      document.body.classList.remove('has-mobile-cta');
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#BF953F]/30 bg-[#0b0b0c]/95 px-2 pt-2 backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
      role="region"
      aria-label="Call or book a free strategy call"
    >
      <div className="mx-auto flex max-w-lg items-stretch gap-2">
        <a
          href={CALL_HREF}
          aria-label={CALL_ARIA}
          className="inline-flex min-h-[48px] flex-[0.7] items-center justify-center gap-1.5 rounded-[3px] border border-white/20 bg-white/[0.04] px-2 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF953F]"
        >
          <Phone className="h-4 w-4 text-[#BF953F]" aria-hidden="true" />
          Call
        </a>
        <Link
          to={proposalTo}
          aria-label="Book a free call"
          className="inline-flex min-h-[48px] flex-[2.2] items-center justify-center whitespace-nowrap rounded-[3px] bg-[#BF953F] px-2 text-[13px] font-semibold text-[#0b0b0c] shadow-[0_0_18px_rgba(191,149,63,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF6BA] min-[360px]:px-3 min-[360px]:text-sm"
        >
          Book a free strategy call
        </Link>
      </div>
    </div>
  );
}
