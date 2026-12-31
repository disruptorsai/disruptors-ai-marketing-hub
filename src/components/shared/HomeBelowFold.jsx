import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AlternatingLayout from './AlternatingLayout';
import ClientLogoMarquee from './ClientLogoMarquee';
import GoogleReviewsSection from './GoogleReviewsSection';
import ServicesScrollingRows from './ServicesScrollingRows';
import FastVideo from './FastVideo';
import FAQAccordion from './FAQAccordion';
import HomeHowWeWork from './HomeHowWeWork';
import HomeIndustries from './HomeIndustries';
import HomeVideoTestimonials from './HomeVideoTestimonials';
import HomeResourcesStrip from './HomeResourcesStrip';
import HelpNeedEntry from './HelpNeedEntry';
import HomeClosingCta from './HomeClosingCta';

const alternatingData = [
  {
    kicker: "",
    headline: "Senior Marketing and AI Leadership, Without a Full-Time Hire",
    body: "We act as your fractional Chief AI Officer and Chief Marketing Officer. We plan your marketing, build the systems in your own accounts, and help your team run them.",
    video: "https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-videos/web/home/handshake-landscape.mp4",
    imageAlt: "Growth Partnership Visualization",
    backgroundColor: "bg-transparent backdrop-blur-sm",
    textColor: "text-black",
    videoStyle: { transform: "scale(0.8)" },
    cta: {
      label: "Book a free strategy call",
      link: "free-proposal"
    },
    links: [
      { label: "Explore fractional Chief AI Officer services", to: "/solutions-fractional-caio" },
      { label: "Explore fractional CMO services", to: "/solutions-fractional-cmo" }
    ]
  }
];

export default function HomeBelowFold() {
  return (
    <>
      {/* Client Logos Marquee */}
      <div className="relative bg-gray-900 overflow-hidden">
        <ClientLogoMarquee />
      </div>

      <HomeVideoTestimonials />

      {/* Billboard Banner (below video testimonials) */}
      <Link to="/billboard" className="group relative block overflow-hidden bg-black">
        <div className="relative max-w-5xl mx-auto px-4 py-6 sm:py-8 flex items-center justify-between gap-3 sm:gap-4">
          <div className="flex min-w-0 items-center gap-3 sm:gap-6">
            <img
              src="/billboard.webp"
              alt="Disruptors Media billboard"
              width="800"
              height="225"
              loading="lazy"
              decoding="async"
              className="h-12 w-auto max-w-[42%] shrink-0 rounded-lg border border-[#BF953F]/30
                         object-contain sm:h-14 sm:max-w-none md:h-20
                         group-hover:border-[#BF953F]/60 transition-all duration-300"
            />
            <div className="min-w-0">
              <p className="text-gold-shine text-xs font-bold tracking-wider uppercase mb-1">
                Saw Our Billboard?
              </p>
              <p className="text-white text-sm sm:text-base font-semibold
                            group-hover:text-gold-shine transition-colors">
                Find out where your business is losing customers.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[#BF953F] group-hover:text-[#FCF6BA] transition-colors">
            <span className="text-sm font-semibold tracking-wide">See how it works</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </Link>

      {/* PARTNERSHIP Section */}
      <AlternatingLayout sections={alternatingData} />

      {/* Capabilities - What We Bring to the Table */}
      <section className="relative bg-black py-16 overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0">
          <FastVideo
            src="https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-videos/web/home/roman-army-painting.mp4"
            preset="fullscreen"
            autoplay={true}
            loop={true}
            muted={true}
            playsInline={true}
            preload="metadata"
            fetchpriority="low"
            lazy={true}
            disableOnMobile={true}
            className="absolute inset-0 w-full h-full object-cover"
            aria-label="Capabilities background video"
          />
          {/* Black overlay with 90% opacity */}
          <div className="absolute inset-0 bg-black/90" />
        </div>

        {/* White accent line at top */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent z-10" />

        {/* Header */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-block mb-4">
              <div className="flex items-center gap-3 bg-yellow-500/10 px-6 py-2 rounded-full border border-yellow-500/20">
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
                <span className="text-gold-shine text-sm font-bold tracking-wider uppercase">Our Capabilities</span>
              </div>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              What We Bring to the Table
            </h2>
            <p className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gold-shine max-w-3xl mx-auto">
              AI Powered Marketing
            </p>
          </motion.div>
        </div>

        {/* Cards Grid */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Expert Marketing Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative h-full">
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 relative">
                    <div className="absolute inset-0 bg-white/10 rounded-2xl blur-xl group-hover:bg-yellow-500/30 transition-all duration-500" />
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <svg className="w-10 h-10 icon-gold-shine group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <circle cx="12" cy="12" r="3" />
                        <circle cx="12" cy="12" r="9" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <p className="text-gold-shine text-sm font-semibold tracking-wide uppercase">Multi-channel</p>
                  <h3 className="text-white text-2xl font-bold leading-tight group-hover:text-yellow-500 transition-colors duration-300">
                    Expert Marketing Services
                  </h3>
                  <p className="text-gray-300 text-base leading-relaxed">
                    Proven strategies across SEO, social media, paid ads, and content to drive qualified traffic
                  </p>
                </div>
              </div>
            </motion.div>

            {/* AI Automation Expertise */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative h-full">
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 relative">
                    <div className="absolute inset-0 bg-white/10 rounded-2xl blur-xl group-hover:bg-yellow-500/30 transition-all duration-500" />
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <svg className="w-10 h-10 icon-gold-shine group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <p className="text-gold-shine text-sm font-semibold tracking-wide uppercase">10x faster</p>
                  <h3 className="text-white text-2xl font-bold leading-tight group-hover:text-yellow-500 transition-colors duration-300">
                    AI Automation Expertise
                  </h3>
                  <p className="text-gray-300 text-base leading-relaxed">
                    Deploy intelligent systems that work 24/7, processing tasks in milliseconds instead of hours
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Content at Scale */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative h-full">
                <div className="mb-6">
                  <div className="w-16 h-16 relative">
                    <div className="absolute inset-0 bg-white/10 rounded-2xl blur-xl group-hover:bg-yellow-500/30 transition-all duration-500" />
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <svg className="w-10 h-10 icon-gold-shine group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-gold-shine text-sm font-semibold tracking-wide uppercase">100+ pieces/day</p>
                  <h3 className="text-white text-2xl font-bold leading-tight group-hover:text-yellow-500 transition-colors duration-300">
                    Content at Scale
                  </h3>
                  <p className="text-gray-300 text-base leading-relaxed">
                    AI generates high-quality marketing content that converts, from ads to blog posts
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Lead Generation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative h-full">
                <div className="mb-6">
                  <div className="w-16 h-16 relative">
                    <div className="absolute inset-0 bg-yellow-500/20 rounded-2xl blur-xl group-hover:bg-yellow-500/30 transition-all duration-500" />
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <svg className="w-10 h-10 icon-gold-shine group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-gold-shine text-sm font-semibold tracking-wide uppercase">Qualified leads</p>
                  <h3 className="text-white text-2xl font-bold leading-tight group-hover:text-yellow-500 transition-colors duration-300">
                    Lead Generation
                  </h3>
                  <p className="text-gray-300 text-base leading-relaxed">
                    We help residential home service companies get more booked jobs and other service businesses get more customer calls through search, ads, and follow-up.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Live Performance Tracking */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative h-full">
                <div className="mb-6">
                  <div className="w-16 h-16 relative">
                    <div className="absolute inset-0 bg-white/10 rounded-2xl blur-xl group-hover:bg-yellow-500/30 transition-all duration-500" />
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <svg className="w-10 h-10 icon-gold-shine group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-gold-shine text-sm font-semibold tracking-wide uppercase">Live data</p>
                  <h3 className="text-white text-2xl font-bold leading-tight group-hover:text-yellow-500 transition-colors duration-300">
                    Live Performance Tracking
                  </h3>
                  <p className="text-gray-300 text-base leading-relaxed">
                    Real-time dashboards showing exactly what's working and what needs adjustment
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom yellow accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent" />
      </section>

      {/* Services / Solutions */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <FastVideo
            src="https://ulfnzcniivkjtfaoxfmi.supabase.co/storage/v1/object/public/site-videos/web/home/gallery-bg.mp4"
            preset="fullscreen"
            autoplay={true}
            loop={true}
            muted={true}
            playsInline={true}
            preload="metadata"
            fetchpriority="low"
            lazy={true}
            disableOnMobile={true}
            className="w-full h-full object-cover"
            aria-label="Services section background"
          />
        </div>
        <div className="absolute inset-0 z-[1] bg-black/60"></div>
        <div className="relative z-10">
          <ServicesScrollingRows />
        </div>
      </section>

      <HomeHowWeWork />

      <HelpNeedEntry />

      {/* Google Reviews Section */}
      <GoogleReviewsSection />

      <HomeIndustries />

      <HomeResourcesStrip />

      {/* Frequently Asked Questions (GEO: crawlable details/summary + FAQPage JSON-LD) */}
      <section aria-labelledby="home-faq-heading" className="relative overflow-hidden bg-[#080a0d] py-16 text-[#fafafa] sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.28]" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.07) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-8 h-72 w-72 rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(191,149,63,.16) 0%, transparent 70%)' }} />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="mb-3 text-center font-mono text-xs uppercase tracking-[0.2em] text-[#BF953F]">Questions</p>
          <h2 id="home-faq-heading" className="mb-8 text-center text-3xl font-bold tracking-tight text-[#fafafa] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <FAQAccordion />
          <div className="mt-10 text-center">
            <Link
              to="/faq"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] bg-[#BF953F] px-6 py-3 font-semibold text-[#0b0b0c] transition-colors hover:bg-[#AA771C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FCF6BA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080a0d]"
            >
              See all Disruptors Media FAQs
            </Link>
          </div>
        </div>
      </section>

      <HomeClosingCta />
    </>
  );
}
