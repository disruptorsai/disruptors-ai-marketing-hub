import React, { useMemo, useState } from 'react';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import { HERO_VIDEOS } from '@/data/heroVideos';

const TYPES = ['LocalBusiness', 'HomeAndConstructionBusiness', 'Service', 'FAQPage'];

export default function SchemaMarkupGenerator() {
  const [type, setType] = useState('LocalBusiness');
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [region, setRegion] = useState('');
  const [postal, setPostal] = useState('');
  const [serviceName, setServiceName] = useState('');
  const [serviceDesc, setServiceDesc] = useState('');
  const [faqs, setFaqs] = useState('What areas do you serve? | We serve the cities listed on our contact page.\nHow do I book? | Call or use the form on the website.');
  const [copied, setCopied] = useState(false);

  const json = useMemo(() => {
    if (type === 'FAQPage') {
      const mainEntity = faqs.split('\n').map((line) => line.trim()).filter(Boolean).map((line) => {
        const [q, a] = line.split('|').map((part) => part.trim());
        return { '@type': 'Question', name: q || '', acceptedAnswer: { '@type': 'Answer', text: a || '' } };
      });
      return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity };
    }
    if (type === 'Service') {
      return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: serviceName || name,
        description: serviceDesc,
        provider: { '@type': 'LocalBusiness', name, url, telephone: phone },
        url,
      };
    }
    return {
      '@context': 'https://schema.org',
      '@type': type,
      name,
      url,
      telephone: phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: street,
        addressLocality: city,
        addressRegion: region,
        postalCode: postal,
        addressCountry: 'US',
      },
    };
  }, [type, name, url, phone, street, city, region, postal, serviceName, serviceDesc, faqs]);

  const text = JSON.stringify(json, null, 2);
  const validation = useMemo(() => {
    try {
      JSON.parse(text);
    } catch (err) {
      return `Invalid JSON: ${err.message}`;
    }
    if (!json['@context'] || !json['@type']) return 'Missing @context or @type.';
    if (type === 'FAQPage' && (!json.mainEntity?.length || json.mainEntity.some((q) => !q.name || !q.acceptedAnswer?.text))) {
      return 'Each FAQ line needs a question and an answer separated by |.';
    }
    if (type !== 'FAQPage' && !name) return 'Add a business or service name.';
    return 'Valid JSON-LD structure for this template.';
  }, [text, json, type, name]);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <MarketingPage
      title="Schema Markup Generator | Disruptors Media"
      description="Free JSON-LD schema generator for LocalBusiness, HomeAndConstructionBusiness, Service, and FAQPage. Copy and validate in the browser."
      path="/tools/schema-markup-generator"
      eyebrow="Free tool"
      headline="Schema markup generator"
      subhead="Generate JSON-LD for common local and service-business types. Paste the script into your page head after you review it. Nothing is sent to a server."
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Tools', path: '/tools' }, { name: 'Schema markup generator', path: '/tools/schema-markup-generator' }]}
      heroVideo={HERO_VIDEOS.seoGeo.src}
      heroPoster={HERO_VIDEOS.seoGeo.poster}
    >
      <Section title="Markup type">
        <div className="flex flex-wrap gap-2">
          {TYPES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setType(item)}
              className={`rounded-full px-4 py-2 text-sm ${type === item ? 'bg-[#BF953F] text-black' : 'border border-white/20'}`}
            >
              {item}
            </button>
          ))}
        </div>
        {type !== 'FAQPage' && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">Name<input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
          <label className="block text-sm">URL<input value={url} onChange={(e) => setUrl(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
          <label className="block text-sm">Phone<input value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
          <label className="block text-sm">Street<input value={street} onChange={(e) => setStreet(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
          <label className="block text-sm">City<input value={city} onChange={(e) => setCity(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
          <label className="block text-sm">State<input value={region} onChange={(e) => setRegion(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
          <label className="block text-sm">ZIP<input value={postal} onChange={(e) => setPostal(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
        </div>
        )}
        {type === 'Service' && (
          <div className="mt-4 grid gap-4">
            <label className="block text-sm">Service name<input value={serviceName} onChange={(e) => setServiceName(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
            <label className="block text-sm">Service description<textarea value={serviceDesc} onChange={(e) => setServiceDesc(e.target.value)} rows={3} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
          </div>
        )}
        {type === 'FAQPage' && (
          <label className="mt-4 block text-sm">FAQs, one per line as Question | Answer
            <textarea value={faqs} onChange={(e) => setFaqs(e.target.value)} rows={6} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" />
          </label>
        )}
      </Section>
      <Section title="JSON-LD">
        <p className={validation.startsWith('Valid') ? 'text-emerald-400' : 'text-amber-300'}>{validation}</p>
        <pre className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-black/50 p-4 text-sm whitespace-pre-wrap">{`<script type="application/ld+json">\n${text}\n</script>`}</pre>
        <button type="button" onClick={copy} className="mt-4 rounded-full bg-[#BF953F] px-5 py-2.5 text-sm font-semibold text-black">{copied ? 'Copied' : 'Copy markup'}</button>
      </Section>
    </MarketingPage>
  );
}
