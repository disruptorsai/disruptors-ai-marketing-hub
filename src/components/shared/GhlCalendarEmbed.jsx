import React, { useEffect } from 'react';
import { trackBookingView } from '@/lib/analytics';

/**
 * GoHighLevel calendar embed.
 *
 * Single source of truth for the booking calendar used on /book-strategy-session and
 * /billboard. To point the site at a different calendar, change CALENDAR_ID below.
 *
 * Visitors book directly here: there is no separate lead form in front of it, so GHL
 * asks for their details exactly once. The site cannot see inside the iframe, so a
 * page-view event is tracked on mount; the booking itself has to be tracked by the
 * Meta Pixel configured inside GHL.
 */
const CALENDAR_ID = 'zPiztAHoDfZ3lh2EuGqe';
const CALENDAR_URL = `https://api.leadconnectorhq.com/widget/booking/${CALENDAR_ID}`;
const EMBED_SCRIPT = 'https://link.msgsndr.com/js/form_embed.js';

// `frameClass`: the box behind the iframe. BookWithKyle passes a transparent one so its own
// "Loading Kyle's calendar…" state shows through until the calendar paints.
export default function GhlCalendarEmbed({ source, className = '', minHeight = 700, frameClass = 'bg-white' }) {
  // form_embed.js resizes the iframe to the calendar's height. Loaded once per mount.
  useEffect(() => {
    const existing = document.querySelector(`script[src="${EMBED_SCRIPT}"]`);
    if (existing) return undefined;
    const script = document.createElement('script');
    script.src = EMBED_SCRIPT;
    script.type = 'text/javascript';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
    };
  }, []);

  useEffect(() => {
    trackBookingView({ source });
  }, [source]);

  return (
    <div className={className}>
      <div className={`${frameClass} rounded-2xl overflow-hidden`} style={{ minHeight: `${minHeight}px` }}>
        <iframe
          src={CALENDAR_URL}
          style={{ width: '100%', border: 'none', overflow: 'hidden', minHeight: `${minHeight}px` }}
          scrolling="no"
          id={`ghl-calendar-${source}`}
          title="Book a strategy session"
        />
      </div>
      <p className="text-xs text-gray-500 mt-4 text-center">
        Can&apos;t see the calendar?{' '}
        <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="underline">
          Open it in a new window
        </a>
      </p>
    </div>
  );
}
