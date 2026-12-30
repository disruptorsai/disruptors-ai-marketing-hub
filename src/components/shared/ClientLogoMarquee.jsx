import React from 'react';
import { Link } from 'react-router-dom';
import MarqueeModule from 'react-fast-marquee';

// Vite/CJS interop: the package default export can land on `.default`.
const Marquee = MarqueeModule?.default ?? MarqueeModule;

const clientLogos = [
  { src: '/images/clients/carousel/maeser-prep.webp', alt: 'Maeser Prep logo', href: '/work', width: 245, height: 224 },
  { src: '/images/clients/carousel/greene-design-build.webp', alt: 'Greene Design & Build logo', href: '/work', width: 438, height: 120 },
  { src: '/images/clients/carousel/badass-labs.webp', alt: 'BadAss Labs logo', href: '/work', width: 396, height: 108 },
  { src: '/images/clients/carousel/tittle-financial.webp', alt: 'Tittle Financial logo', href: '/work', width: 439, height: 125 },
  { src: '/images/clients/carousel/segpro.webp', alt: 'SegPro Solutions logo', href: '/work-segpro', width: 440, height: 100 },
  { src: '/images/clients/carousel/d-express-lock.webp', alt: 'D Express Lock logo', href: '/work', width: 439, height: 117 },
  { src: '/images/clients/carousel/core-benefits.webp', alt: 'Core Benefits logo', href: '/work', width: 439, height: 92 },
  { src: '/images/clients/carousel/md-diet.webp', alt: 'MD Diet & SlimmerU logo', href: '/work', width: 440, height: 108 },
  { src: '/images/clients/carousel/hyper-equity.webp', alt: 'Hyper Equity logo', href: '/work', width: 440, height: 55 },
  { src: '/images/clients/carousel/alarm-security.webp', alt: 'Alarm Security LLC logo', href: '/work', width: 439, height: 134 },
  { src: '/images/clients/carousel/fernwood.webp', alt: 'Fernwood logo', href: '/work', width: 438, height: 93 },
  { src: '/images/clients/carousel/mass-eng.webp', alt: 'Mass ENG logo', href: '/work', width: 440, height: 84 },
  { src: '/images/clients/carousel/strada-wealth-management.webp', alt: 'Strada Wealth Management logo', href: '/work', width: 438, height: 74 },
  { src: '/images/clients/carousel/foundation-financial.webp', alt: 'Foundation Financial logo', href: '/work', width: 440, height: 147 },
  { src: '/images/clients/carousel/j-rod-electrical.webp', alt: 'J Rod Electrical logo', href: '/work', width: 440, height: 172 },
  { src: '/images/clients/carousel/venado-partners.webp', alt: 'Venado Partners logo', href: '/work', width: 439, height: 162 },
  { src: '/images/clients/carousel/dream-coast-builders.webp', alt: 'Dream Coast Builders logo', href: '/work', width: 399, height: 78 },
  { src: '/images/clients/carousel/west-crow-contracting.webp', alt: 'West Crow Contracting logo', href: '/work', width: 439, height: 152 },
  { src: '/images/clients/carousel/dedicated-care-living.webp', alt: 'Dedicated Care Living logo', href: '/work', width: 440, height: 127 },
  { src: '/images/clients/carousel/mike-schindler.webp', alt: 'Mike Schindler logo', href: '/work', width: 420, height: 84 },
  { src: '/images/clients/carousel/aisound.webp', alt: 'AuClair by AiSound logo', href: '/work', width: 440, height: 132 },
  { src: '/images/clients/carousel/we-eat-clay.webp', alt: 'We Eat Clay logo', href: '/work', width: 438, height: 80 },
  { src: '/images/clients/carousel/bolt-lighting.webp', alt: 'Bolt Lighting logo', href: '/work', width: 439, height: 134 },
  { src: '/images/clients/carousel/hull-knarr.webp', alt: 'Hull & Knarr LLP logo', href: '/work', width: 440, height: 93 },
  { src: '/images/clients/carousel/nanopass.webp', alt: 'NanoPass logo', href: '/work', width: 440, height: 104 },
  { src: '/images/clients/carousel/wyoming-building-supply.webp', alt: 'Wyoming Building Supply logo', href: '/work', width: 439, height: 148 },
  { src: '/images/clients/carousel/gh-electric-services.webp', alt: 'GH Electric Services logo', href: '/work', width: 439, height: 210 },
  { src: '/images/clients/carousel/jimco-electric.webp', alt: 'Jimco Electric logo', href: '/work', width: 393, height: 224 },
  { src: '/images/clients/carousel/e-district.webp', alt: 'E-District logo', href: '/work', width: 440, height: 55 },
];

export default function ClientLogoMarquee({
  logos = clientLogos,
  title = 'Trusted by',
  showHeading = true,
}) {
  return (
    <section
      className={`overflow-hidden bg-[#191919] ${showHeading ? 'pt-6 pb-8 md:pt-7 md:pb-10' : 'py-8 md:py-10'}`}
      aria-label={title}
    >
      {showHeading ? (
        <p className="mb-3 px-4 text-center font-sans text-[13px] font-medium uppercase leading-none tracking-[0.2em] text-[#B3B3B3]">
          {title}
        </p>
      ) : null}

      <Marquee
        speed={42}
        gradient={true}
        gradientColor="rgb(25, 25, 25)"
        gradientWidth={100}
        pauseOnHover={true}
        autoFill={true}
        className="overflow-y-hidden py-2"
        style={{ overflowY: 'hidden' }}
      >
        {logos.map((logo) => {
          const image = (
            <img
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              loading="lazy"
              decoding="async"
              className="h-auto max-h-[88px] w-auto max-w-[168px] object-contain opacity-90 transition-opacity duration-300 hover:opacity-100 md:max-h-[112px] md:max-w-[220px]"
              draggable="false"
            />
          );

          return (
            <div key={logo.src} className="mx-10 inline-block md:mx-16">
              <div className="flex h-28 w-44 items-center justify-center md:h-36 md:w-56">
                {logo.href ? (
                  <Link
                    to={logo.href}
                    aria-label={logo.href === '/work-segpro' ? `View the ${logo.alt.replace(' logo', '')} case study` : `View ${logo.alt.replace(' logo', '')} on Our Work`}
                    className="flex h-full w-full items-center justify-center"
                  >
                    {image}
                  </Link>
                ) : (
                  image
                )}
              </div>
            </div>
          );
        })}
      </Marquee>
    </section>
  );
}
