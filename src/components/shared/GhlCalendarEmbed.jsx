import React, { useEffect, useMemo, useRef, useState } from 'react';
import { trackBookingView } from '@/lib/analytics';
import { serializeHelp } from '@/data/helpTopics';

/**
 * GoHighLevel calendar embed.
 *
 * Single source of truth for the booking calendar used on /free-proposal and
 * /billboard. To point the site at a different calendar, change CALENDAR_ID below.
 *
 * Visitors book directly here: there is no separate lead form in front of it, so GHL
 * asks for their details exactly once. The site cannot see inside the iframe, so a
 * page-view event is tracked on mount; the booking itself has to be tracked by the
 * Meta Pixel configured inside GHL.
 *
 * Help choice is passed on the widget URL:
 * - help: custom-field query key. GHL stores it only if the calendar form has a
 *   matching field (see PR notes). Harmless if that field is missing.
 * - utm_content: captured on calendar booking as Latest Attribution UTM Content
 *   with no extra GHL setting. If the landing URL already has utm_content, that
 *   value is kept and the help choice stays on `help`.
 *
 * The iframe and form_embed.js stay off the first load until the calendar is near
 * the viewport or the visitor interacts with it. The reserved box and fallback
 * link stay in place so the layout does not jump.
 */
const CALENDAR_ID = 'zPiztAHoDfZ3lh2EuGqe';
const CALENDAR_URL = `https://api.leadconnectorhq.com/widget/booking/${CALENDAR_ID}`;
const EMBED_SCRIPT = 'https://link.msgsndr.com/js/form_embed.js';
const PAGE_TRACKING_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'fbclid',
  'wbraid',
  'gbraid',
];

export function buildCalendarUrl(help) {
  const url = new URL(CALENDAR_URL);
  if (typeof window !== 'undefined') {
    const pageParams = new URLSearchParams(window.location.search);
    PAGE_TRACKING_KEYS.forEach((key) => {
      const value = pageParams.get(key);
      if (value) url.searchParams.set(key, value);
    });
  }
  const helpValue = serializeHelp(help);
  if (helpValue) {
    url.searchParams.set('help', helpValue);
    if (!url.searchParams.get('utm_content')) {
      url.searchParams.set('utm_content', helpValue);
    }
  }
  return url.toString();
}

function shouldLoadImmediately() {
  if (typeof window === 'undefined') return false;
  if (window.location.hash === '#booking-calendar' || window.location.hash === '#book') return true;
  return false;
}

// `frameClass`: the box behind the iframe. BookWithKyle passes a transparent one so its own
// "Loading Kyle's calendar…" state shows through until the calendar paints.
export default function GhlCalendarEmbed({
  source,
  className = '',
  minHeight = 700,
  frameClass = 'bg-white',
  help = '',
}) {
  const calendarUrl = useMemo(() => buildCalendarUrl(help), [help]);
  const rootRef = useRef(null);
  const [active, setActive] = useState(shouldLoadImmediately);

  useEffect(() => {
    if (active) return undefined;
    const el = rootRef.current;
    if (!el) return undefined;

    const activate = () => setActive(true);
    const maybeActivate = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 800 && rect.bottom > -200) activate();
    };

    if (!('IntersectionObserver' in window)) {
      activate();
      return undefined;
    }

    const observer = new IntersectionObserver(() => {
      maybeActivate();
    }, { rootMargin: '800px 0px', threshold: 0 });
    observer.observe(el);
    window.addEventListener('scroll', maybeActivate, { passive: true });
    el.addEventListener('pointerdown', activate, { once: true });
    el.addEventListener('focusin', activate, { once: true });
    maybeActivate();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', maybeActivate);
      el.removeEventListener('pointerdown', activate);
      el.removeEventListener('focusin', activate);
    };
  }, [active]);

  // form_embed.js resizes the iframe to the calendar's height. Loaded once per mount.
  useEffect(() => {
    if (!active) return undefined;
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
  }, [active]);

  useEffect(() => {
    if (!active) return;
    trackBookingView({ source });
  }, [active, source]);

  return (
    <div className={className} ref={rootRef}>
      <div className={`${frameClass} rounded-2xl overflow-hidden`} style={{ minHeight: `${minHeight}px` }}>
        {active ? (
          <iframe
            src={calendarUrl}
            style={{ width: '100%', border: 'none', overflow: 'hidden', minHeight: `${minHeight}px` }}
            scrolling="no"
            id={`ghl-calendar-${source}`}
            title="Free strategy call"
          />
        ) : (
          <div style={{ minHeight: `${minHeight}px` }} aria-hidden="true" />
        )}
      </div>
      <p className="text-xs text-gray-500 mt-4 text-center">
        Can&apos;t see the calendar?{' '}
        <a href={calendarUrl} target="_blank" rel="noopener noreferrer" className="underline">
          Open it in a new window
        </a>
      </p>
    </div>
  );
}
