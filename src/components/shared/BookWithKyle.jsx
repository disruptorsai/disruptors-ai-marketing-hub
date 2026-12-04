import React, { useEffect, useRef, useState } from 'react';
import GhlCalendarEmbed from '@/components/shared/GhlCalendarEmbed';

/**
 * "Schedule with Kyle" block for the bottom of the service-area and glossary-term pages
 * (Tyler, 3 Dec 2026: "at the bottom give them the ability to schedule with Kyle").
 *
 * Uses the same GoHighLevel strategy-session calendar as /book-strategy-session (confirmed as
 * Kyle's by Camilo, 3 Dec 2026). The iframe is mounted only when the block scrolls near the
 * viewport, so hundreds of SEO pages don't each load the booking widget on arrival.
 */
export default function BookWithKyle({ source, heading = 'Talk it through with Kyle.', intro }) {
    const ref = useRef(null);
    const [show, setShow] = useState(false);

    // Load the calendar when the block comes within ~1.5 screens of view, or 2.5 s after the page
    // opens, whichever is first, so it's ready by the time anyone scrolls (or jumps) to it.
    useEffect(() => {
        const el = ref.current;
        if (!el || show) return undefined;
        const timer = setTimeout(() => setShow(true), 2500);
        if (!('IntersectionObserver' in window)) {
            setShow(true);
            return () => clearTimeout(timer);
        }
        const io = new IntersectionObserver(
            (entries) => {
                if (entries.some((e) => e.isIntersecting)) {
                    setShow(true);
                    io.disconnect();
                }
            },
            { rootMargin: '1500px 0px' },
        );
        io.observe(el);
        return () => {
            clearTimeout(timer);
            io.disconnect();
        };
    }, [show]);

    return (
        <section id="book" ref={ref} className="scroll-mt-16 py-[clamp(56px,9vw,110px)] text-[#fafafa]" style={{ backgroundColor: '#080a0d' }}>
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-[clamp(18px,5vw,24px)] lg:grid-cols-12">
                <div className="lg:col-span-5">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#BF953F]">Book a call</span>
                    <h2 className="mt-3.5 text-[clamp(28px,4.4vw,48px)] font-bold leading-[1.05] tracking-tight">{heading}</h2>
                    <p className="mt-5 max-w-[30rem] text-[16px] leading-relaxed text-white/70">
                        {intro ||
                            'Pick a time for a free 30-minute strategy session. We look at your marketing, find the biggest opportunities, and map out what to build, whether we work together or not.'}
                    </p>
                    <div className="mt-8 flex items-center gap-4">
                        <img
                            src="/images/team/kyle.jpg"
                            alt="Kyle Painter"
                            width="64"
                            height="64"
                            loading="lazy"
                            className="h-16 w-16 rounded-full border border-white/15 object-cover"
                        />
                        <div>
                            <div className="font-bold">Kyle Painter</div>
                            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">Co-founder, Disruptors Media</div>
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-7">
                    <div className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-3 sm:p-5">
                        {/* Loading state sits underneath; the calendar iframe covers it once it paints. */}
                        <div className="absolute inset-3 flex flex-col items-center justify-center gap-4 rounded-2xl bg-white text-center sm:inset-5" aria-hidden={show}>
                            <span className="h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-[#BF953F]" />
                            <span className="text-sm text-gray-600">Loading Kyle&rsquo;s calendar&hellip;</span>
                            <a href="/book-strategy-session" className="text-sm font-semibold text-gray-900 underline">Open the booking page instead</a>
                        </div>
                        <div className="relative">
                            {show ? <GhlCalendarEmbed source={source} minHeight={640} frameClass="bg-transparent" /> : <div className="min-h-[640px]" />}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
