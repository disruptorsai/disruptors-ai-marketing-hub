import React from 'react';
import { Link } from 'react-router-dom';
import MarqueeModule from 'react-fast-marquee';
import { optimizeSupabaseImage } from '@/utils/supabase-media-optimizer';

// Vite/CJS interop: the package default export can land on `.default`.
const Marquee = MarqueeModule?.default ?? MarqueeModule;

const clientLogos = [
  { src: '/images/clients/carousel/maeser-prep.png', alt: 'Maeser Prep', href: '/work' },
  { src: '/images/clients/carousel/greene-design-build.png', alt: 'Greene Design & Build', href: '/work' },
  { src: '/images/clients/carousel/badass-labs.png', alt: 'BadAss Labs', href: '/work' },
  { src: '/images/clients/carousel/paragon-electric.png', alt: 'Paragon Electric', href: '/work' },
  { src: '/images/clients/carousel/tittle-financial.png', alt: 'Tittle Financial', href: '/work' },
  { src: '/images/clients/carousel/segpro.png', alt: 'SegPro Solutions', href: '/work-segpro' },
  { src: '/images/clients/carousel/d-express-lock.png', alt: 'D Express Lock', href: '/work' },
  { src: '/images/clients/carousel/joxel-group.png', alt: 'Joxel Group', href: '/work' },
  { src: '/images/clients/carousel/core-benefits.png', alt: 'Core Benefits', href: '/work' },
  { src: '/images/clients/carousel/wise-abatement.png', alt: 'Wise Abatement', href: '/work' },
  { src: '/images/clients/carousel/slice-utah.png', alt: 'Slice Utah', href: '/work' },
  { src: '/images/clients/carousel/md-diet.png', alt: 'MD Diet & SlimmerU', href: '/work' },
  { src: '/images/clients/carousel/hyper-equity.png', alt: 'Hyper Equity', href: '/work' },
  { src: '/images/clients/carousel/alarm-security.png', alt: 'Alarm Security LLC', href: '/work' },
  { src: '/images/clients/carousel/fernwood.png', alt: 'Fernwood', href: '/work' },
  { src: '/images/clients/carousel/mass-eng.png', alt: 'Mass ENG', href: '/work' },
  { src: '/images/clients/carousel/strada-wealth-management.png', alt: 'Strada Wealth Management', href: '/work' },
  { src: '/images/clients/carousel/foundation-financial.png', alt: 'Foundation Financial', href: '/work' },
  { src: '/images/clients/carousel/j-rod-electrical.png', alt: 'J Rod Electrical', href: '/work' },
  { src: '/images/clients/carousel/venado-partners.png', alt: 'Venado Partners', href: '/work' },
  { src: '/images/clients/carousel/acumen.png', alt: 'Acumen FL', href: '/work' },
  { src: '/images/clients/carousel/dream-coast-builders.png', alt: 'Dream Coast Builders', href: '/work' },
  { src: '/images/clients/carousel/hrti.png', alt: 'HRTI', href: '/work' },
  { src: '/images/clients/carousel/west-crow-contracting.png', alt: 'West Crow Contracting', href: '/work' },
  { src: '/images/clients/carousel/dedicated-care-living.png', alt: 'Dedicated Care Living', href: '/work' },
  { src: '/images/clients/carousel/pmbill.png', alt: 'Pmbill', href: '/work' },
  { src: '/images/clients/carousel/mike-schindler.png', alt: 'Mike Schindler', href: '/work' },
  { src: '/images/clients/carousel/aisound.png', alt: 'AuClair by AiSound', href: '/work' },
  { src: '/images/clients/carousel/we-eat-clay.png', alt: 'We Eat Clay', href: '/work' },
  { src: '/images/clients/carousel/bolt-lighting.png', alt: 'Bolt Lighting', href: '/work' },
  { src: '/images/clients/carousel/hull-knarr.png', alt: 'Hull & Knarr LLP', href: '/work' },
  { src: '/images/clients/carousel/nanopass.png', alt: 'NanoPass', href: '/work' },
  { src: '/images/clients/carousel/wyoming-building-supply.png', alt: 'Wyoming Building Supply', href: '/work' },
  { src: '/images/clients/carousel/gh-electric-services.png', alt: 'GH Electric Services', href: '/work' },
  { src: '/images/clients/carousel/jimco-electric.png', alt: 'Jimco Electric', href: '/work' },
  { src: '/images/clients/carousel/e-district.png', alt: 'E-District', href: '/work' },
];

export default function ClientLogoMarquee({
  logos = clientLogos,
  title = 'Businesses We Are Trusted By',
  showHeading = true,
}) {
  return (
    <section className="overflow-hidden bg-[#191919] py-8 md:py-10" aria-label={title}>
      {showHeading ? (
        <h2 className="mb-5 px-4 text-center font-sans text-2xl font-bold tracking-tight text-white sm:mb-6 sm:text-3xl md:text-4xl">
          {title}
        </h2>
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
              src={optimizeSupabaseImage(logo.src, { width: 280, quality: 80, resize: 'contain' })}
              alt={logo.alt}
              loading="eager"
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
                    aria-label={logo.href === '/work-segpro' ? `View the ${logo.alt} case study` : `View ${logo.alt} on Our Work`}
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
