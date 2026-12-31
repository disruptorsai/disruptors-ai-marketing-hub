import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useImageParallax } from '@/hooks/useParallax';
import FastVideo from '@/components/shared/FastVideo';
import { optimizeSupabaseImage } from '@/utils/supabase-media-optimizer';

export default function AlternatingLayout({ sections = [] }) {
  return (
    <div className="relative">
      {sections.map((section, index) => {
        const isEven = index % 2 === 0;
        const textOnLeft = isEven; // Text on left for even indices, right for odd

        return (
          <ParallaxSection
            key={index}
            section={section}
            textOnLeft={textOnLeft}
          />
        );
      })}
    </div>
  );
}

function ParallaxSection({ section, textOnLeft }) {
  const imageRef = useImageParallax({ speed: 0.4, scaleFrom: 1.15, scaleTo: 1 });

  return (
    <section className="relative flex items-center min-h-[500px] md:min-h-[600px] lg:min-h-[700px] overflow-hidden">
      {/* Full-width background image/video with parallax */}
      <div className="absolute inset-0 w-full h-full">
        {section.video ? (
          <div ref={imageRef} className="w-full h-full scale-110" style={section.videoStyle}>
            <FastVideo
              src={section.video}
              poster={section.image || undefined}
              preset="fullscreen"
              autoplay={true}
              muted={true}
              loop={true}
              playsInline={true}
              preload="metadata"
              fetchpriority="low"
              lazy={true}
              className="w-full h-full"
              aria-label={section.imageAlt || section.headline || 'Section video'}
            />
          </div>
        ) : section.image ? (
          <img
            ref={imageRef}
            src={optimizeSupabaseImage(section.image, { width: 1400, height: 788, quality: 72 })}
            alt={section.imageAlt || section.headline || 'Section image'}
            className="w-full h-full object-cover scale-110"
            loading="lazy"
            fetchpriority="high"
          />
        ) : (
          <div
            ref={imageRef}
            className="w-full h-full bg-gradient-to-br from-blue-500 to-teal-600 flex items-center justify-center scale-110"
          >
            <div className="text-white text-center">
              <div className="w-24 h-24 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
                </svg>
              </div>
              <p className="text-lg font-medium">Premium Image</p>
            </div>
          </div>
        )}
      </div>

      {/* Mobile: even dark wash so centered copy stays readable on the photo.
          Desktop: directional fade that keeps the existing left/right layout. */}
      <div
        className="absolute inset-0 h-full w-full md:hidden"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0, 0, 0, 0.58) 0%, rgba(0, 0, 0, 0.78) 42%, rgba(0, 0, 0, 0.90) 100%)',
        }}
      />
      <div
        className="absolute inset-0 hidden h-full w-full md:block"
        style={{
          background: textOnLeft
            ? 'linear-gradient(to right, rgba(0, 0, 0, 0.98) 0%, rgba(0, 0, 0, 0.90) 25%, rgba(0, 0, 0, 0.50) 50%)'
            : 'linear-gradient(to left, rgba(0, 0, 0, 0.98) 0%, rgba(0, 0, 0, 0.90) 25%, rgba(0, 0, 0, 0.50) 50%)'
        }}
      />

      {/* Content container */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-4 sm:px-5 md:px-6 lg:px-8 xl:px-12 py-12 md:py-16 lg:py-20">
        <div className={`mx-auto max-w-2xl text-center md:mx-0 md:text-left ${textOnLeft ? '' : 'md:ml-auto'}`}>
          {/* Text Content */}
          <motion.div
            className="space-y-3 sm:space-y-4 md:space-y-6"
            initial={{ opacity: 0, x: textOnLeft ? -60 : 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true, margin: "-10%" }}
          >
            {section.kicker && (
              <motion.p
                className="font-sans text-xs sm:text-sm md:text-base font-bold uppercase tracking-widest mb-2 sm:mb-4 text-indigo-300"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                {section.kicker}
              </motion.p>
            )}

            {section.headline && (
              <motion.h2
                className={`font-sans ${section.headlineSize || 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl'} font-black leading-tight tracking-tight mb-4 sm:mb-6 md:mb-8 text-white drop-shadow-lg max-md:[text-shadow:0_2px_16px_rgba(0,0,0,0.85)]`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                viewport={{ once: true }}
              >
                {section.headline}
              </motion.h2>
            )}

            {section.body && (
              <motion.div
                className="font-sans text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl leading-relaxed font-normal md:font-light mb-6 sm:mb-8 text-white md:text-gray-100 max-md:[text-shadow:0_1px_10px_rgba(0,0,0,0.9)]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                viewport={{ once: true }}
              >
                {section.body}
              </motion.div>
            )}

            {section.cta && (
              <motion.div
                className="flex justify-center md:justify-start"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Button
                  asChild
                  size="lg"
                  className={`inline-flex h-auto w-auto max-w-xs items-center justify-center px-8 py-3 font-sans text-base font-semibold leading-none touch-manipulation transition-all duration-300 sm:py-4 sm:text-lg ${
                    section.cta.variant === 'solid'
                      ? 'bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] text-black hover:shadow-[0_0_25px_rgba(191,149,63,0.5)]'
                      : 'partner-cta border-2 border-[#BF953F] bg-transparent hover:bg-[#BF953F]/10 hover:shadow-[0_0_20px_rgba(191,149,63,0.4)]'
                  }`}
                >
                  <Link to={createPageUrl(section.cta.link)}>
                    {section.cta.variant === 'solid' ? (
                      section.cta.label
                    ) : (
                      <span className="text-gold-shine leading-none">{section.cta.label}</span>
                    )}
                  </Link>
                </Button>
              </motion.div>
            )}

            {section.links?.length > 0 && (
              <motion.div
                className="mt-4 flex flex-col items-center gap-2 md:items-start"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                viewport={{ once: true }}
              >
                {section.links.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-sm font-semibold text-[#BF953F] underline underline-offset-4 hover:text-[#8a6a1f]"
                  >
                    {link.label}
                  </Link>
                ))}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}