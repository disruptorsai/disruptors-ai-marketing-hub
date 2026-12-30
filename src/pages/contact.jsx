import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { usePageMeta, breadcrumb } from '@/hooks/usePageMeta';
import HeroBackground from '@/components/shared/HeroBackground';
import { HERO_VIDEOS } from '@/data/heroVideos';

const PHONE_DISPLAY = '(435) 264-8667';
const PHONE_HREF = 'tel:+14352648667';
const EMAIL = 'support@disruptorsmedia.com';
const ADDRESS = '650 N Main St, North Salt Lake, UT 84054';
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=650+N+Main+St%2C+North+Salt+Lake%2C+UT+84054';
const MAP_EMBED =
  'https://maps.google.com/maps?q=650+N+Main+St,+North+Salt+Lake,+UT+84054&z=15&output=embed';
const ORG_ID = 'https://disruptorsmedia.com/#organization';

export default function Contact() {
  usePageMeta({
    title: 'Contact Disruptors Media | North Salt Lake, UT',
    description:
      'Call (435) 264-8667, email support@disruptorsmedia.com, or visit 650 N Main St in North Salt Lake. Book a free strategy call or run the free AI SEO audit.',
    path: '/contact',
    jsonLd: [
      breadcrumb('Contact', '/contact'),
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        '@id': 'https://disruptorsmedia.com/contact#contactpage',
        url: 'https://disruptorsmedia.com/contact',
        name: 'Contact Disruptors Media',
        about: { '@id': ORG_ID },
        mainEntity: { '@id': ORG_ID },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': ORG_ID,
        name: 'Disruptors Media',
        url: 'https://disruptorsmedia.com',
        telephone: '+1-435-264-8667',
        email: EMAIL,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '650 N Main St',
          addressLocality: 'North Salt Lake',
          addressRegion: 'UT',
          postalCode: '84054',
          addressCountry: 'US',
        },
      },
    ],
  });

  return (
    <div className="overflow-x-hidden bg-[#080a0d] text-[#fafafa]">
      <section className="relative overflow-hidden pt-[clamp(112px,14vw,152px)] pb-[clamp(40px,7vw,72px)]">
        <HeroBackground src={HERO_VIDEOS.handshake.src} poster={HERO_VIDEOS.handshake.poster} />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(8,10,13,.32) 0%, rgba(8,10,13,.72) 58%, #080a0d 100%)' }}
        />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-shine">Contact</p>
          <h1 className="mt-5 max-w-3xl text-[clamp(34px,6vw,64px)] font-bold leading-[1.02] tracking-tight">
            Tell us how we can help your business
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
            Book a free 30-minute strategy call, or reach our team directly by phone or email.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/free-proposal"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] bg-[#BF953F] px-7 py-3.5 font-medium text-[#0b0b0c] transition-colors hover:bg-[#AA771C]"
            >
              Book a free strategy call
            </Link>
            <Link
              to="/marketing-audit"
              className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] border border-[#BF953F] px-7 py-3.5 font-medium text-gold-shine transition-colors hover:bg-[#BF953F]/10"
            >
              Run the free AI SEO audit
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#080a0d] pb-16 sm:pb-24">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#0f0f14] p-6 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight">Reach the team</h2>
            <ul className="mt-6 space-y-5">
              <li>
                <a href={PHONE_HREF} className="flex items-start gap-3 text-white hover:text-[#FCF6BA]">
                  <Phone className="mt-1 h-5 w-5 flex-shrink-0 text-[#BF953F]" aria-hidden="true" />
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#BF953F]">Phone</span>
                    <span className="mt-1 block text-lg">{PHONE_DISPLAY}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="flex items-start gap-3 text-white hover:text-[#FCF6BA]">
                  <Mail className="mt-1 h-5 w-5 flex-shrink-0 text-[#BF953F]" aria-hidden="true" />
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#BF953F]">Email</span>
                    <span className="mt-1 block break-all text-lg">{EMAIL}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 flex-shrink-0 text-[#BF953F]" aria-hidden="true" />
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#BF953F]">Office</span>
                  <span className="mt-1 block text-lg">{ADDRESS}</span>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm text-[#BF953F] underline underline-offset-4 hover:text-[#FCF6BA]"
                  >
                    Open in Google Maps
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </span>
              </li>
            </ul>
            <p className="mt-8 text-sm leading-relaxed text-white/70">
              Office hours are Monday through Friday, 9:00 a.m. to 5:00 p.m. Mountain Time. For a new project, the strategy call calendar is the fastest way to pick a time.
            </p>
            <div className="mt-8 border-t border-white/10 pt-6">
              <h3 className="text-lg font-semibold tracking-tight">Prefer to write to us?</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Email{' '}
                <a href={`mailto:${EMAIL}`} className="text-[#BF953F] underline underline-offset-4 hover:text-[#FCF6BA]">
                  {EMAIL}
                </a>
                {' '}with your business name, website, and what you&apos;d like help with.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f14]">
            <h2 className="sr-only">Map of the Disruptors Media office</h2>
            <iframe
              title="Map of Disruptors Media at 650 N Main St, North Salt Lake, UT 84054"
              src={MAP_EMBED}
              className="h-[320px] w-full border-0 sm:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
