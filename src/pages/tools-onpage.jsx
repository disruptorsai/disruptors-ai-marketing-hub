import React, { useMemo, useState } from 'react';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import { HERO_VIDEOS } from '@/data/heroVideos';

function analyze({ title, description, h1, h2s, body, html, url, canonical, hasSchema, cta }) {
  const checks = [];
  const add = (id, label, weight, pass, detail) => checks.push({ id, label, weight, pass, detail });

  const titleLen = title.trim().length;
  add('title', 'Title tag', 15, titleLen >= 30 && titleLen <= 60, titleLen ? `${titleLen} characters. Aim for 30–60.` : 'Add a unique title.');

  const descLen = description.trim().length;
  add('description', 'Meta description', 12, descLen >= 70 && descLen <= 160, descLen ? `${descLen} characters. Aim for 70–160.` : 'Add a meta description.');

  add('h1', 'H1 heading', 12, Boolean(h1.trim()), h1.trim() ? `H1: ${h1.trim()}` : 'Add one clear H1.');
  add('h2', 'H2 structure', 8, h2s.filter(Boolean).length >= 2, `${h2s.filter(Boolean).length} H2s found. Two or more help scanners and readers.`);

  const words = body.trim().split(/\s+/).filter(Boolean).length;
  add('words', 'Word count', 10, words >= 300, `${words} words. Service pages usually need at least 300 useful words.`);

  let imgCount = 0;
  let imgMissingAlt = 0;
  if (html.trim()) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const imgs = [...doc.querySelectorAll('img')];
    imgCount = imgs.length;
    imgMissingAlt = imgs.filter((img) => !img.getAttribute('alt')?.trim()).length;
  }
  add('alt', 'Image alt coverage', 8, Boolean(html.trim()) && (imgCount === 0 || imgMissingAlt === 0), html.trim() ? (imgCount ? `${imgCount - imgMissingAlt}/${imgCount} images have alt text.` : 'No images detected in pasted HTML.') : 'Paste HTML to check image alt text.');

  add('canonical', 'Canonical URL', 8, Boolean(canonical.trim() || url.trim()), canonical.trim() || url.trim() ? 'Canonical or page URL is present.' : 'Add a canonical URL.');
  add('schema', 'Schema markup', 8, hasSchema || /application\/ld\+json/i.test(html), hasSchema || /application\/ld\+json/i.test(html) ? 'JSON-LD detected or marked present.' : 'Add JSON-LD for the business, service, or FAQ.');
  add('cta', 'CTA clarity', 9, Boolean(cta.trim()), cta.trim() ? `CTA: ${cta.trim()}` : 'Name the primary CTA, such as Call now or Request an estimate.');
  add('url', 'Readable URL', 5, Boolean(url.trim()) && /^https?:\/\/[^?\s]+$/i.test(url), url.trim() ? 'URL looks crawlable.' : 'Add the page URL.');
  add('keyword', 'Title and H1 alignment', 5, Boolean(title.trim() && h1.trim()) && title.toLowerCase().includes(h1.split(' ')[0].toLowerCase()), title.trim() && h1.trim() ? 'Title and H1 should describe the same topic.' : 'Add both a title and an H1.');

  const total = checks.reduce((sum, c) => sum + c.weight, 0);
  const earned = checks.reduce((sum, c) => sum + (c.pass ? c.weight : 0), 0);
  return { checks, score: Math.round((earned / total) * 100) };
}

export default function OnPageSeoChecker() {
  const [html, setHtml] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [h1, setH1] = useState('');
  const [h2Text, setH2Text] = useState('');
  const [body, setBody] = useState('');
  const [url, setUrl] = useState('');
  const [canonical, setCanonical] = useState('');
  const [cta, setCta] = useState('');
  const [hasSchema, setHasSchema] = useState(false);

  const parsed = useMemo(() => {
    if (!html.trim()) return null;
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return {
      title: doc.querySelector('title')?.textContent || '',
      description: doc.querySelector('meta[name="description"]')?.getAttribute('content') || '',
      h1: doc.querySelector('h1')?.textContent || '',
      h2s: [...doc.querySelectorAll('h2')].map((el) => el.textContent || ''),
      body: doc.body?.textContent || '',
      canonical: doc.querySelector('link[rel="canonical"]')?.getAttribute('href') || '',
      hasSchema: Boolean(doc.querySelector('script[type="application/ld+json"]')),
    };
  }, [html]);

  const result = useMemo(() => analyze({
    title: title || parsed?.title || '',
    description: description || parsed?.description || '',
    h1: h1 || parsed?.h1 || '',
    h2s: h2Text ? h2Text.split('\n') : (parsed?.h2s || []),
    body: body || parsed?.body || '',
    html,
    url,
    canonical: canonical || parsed?.canonical || '',
    hasSchema: hasSchema || parsed?.hasSchema,
    cta,
  }), [title, description, h1, h2Text, body, html, url, canonical, hasSchema, cta, parsed]);

  return (
    <MarketingPage
      title="On-Page SEO Checker | Disruptors Media"
      description="Free on-page SEO checker. Paste HTML or enter title, meta, headings, and body text to get a weighted score and an actionable checklist."
      path="/tools/on-page-seo-checker"
      eyebrow="Free tool"
      headline="On-page SEO checker"
      subhead="Paste page HTML or fill the fields. The checker scores title, meta description, headings, word count, image alt text, canonical, schema, and CTA clarity in the browser."
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Tools', path: '/tools' }, { name: 'On-page SEO checker', path: '/tools/on-page-seo-checker' }]}
      heroVideo={HERO_VIDEOS.seoGeo.src}
      heroPoster={HERO_VIDEOS.seoGeo.poster}
    >
      <Section title="Page input">
        <label className="block text-sm">Paste HTML (optional)
          <textarea value={html} onChange={(e) => setHtml(e.target.value)} rows={8} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 font-mono text-xs" />
        </label>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">Title<input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
          <label className="block text-sm">Page URL<input value={url} onChange={(e) => setUrl(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
          <label className="block text-sm sm:col-span-2">Meta description<textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
          <label className="block text-sm">H1<input value={h1} onChange={(e) => setH1(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
          <label className="block text-sm">Canonical<input value={canonical} onChange={(e) => setCanonical(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
          <label className="block text-sm sm:col-span-2">H2s, one per line<textarea value={h2Text} onChange={(e) => setH2Text(e.target.value)} rows={3} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
          <label className="block text-sm sm:col-span-2">Body text<textarea value={body} onChange={(e) => setBody(e.target.value)} rows={5} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" /></label>
          <label className="block text-sm">Primary CTA<input value={cta} onChange={(e) => setCta(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" placeholder="Call now" /></label>
          <label className="mt-6 flex items-center gap-2 text-sm"><input type="checkbox" checked={hasSchema} onChange={(e) => setHasSchema(e.target.checked)} /> Page includes schema markup</label>
        </div>
      </Section>
      <Section title={`Score: ${result.score}/100`}>
        <ul className="space-y-3">
          {result.checks.map((check) => (
            <li key={check.id} className="rounded-xl border border-white/10 p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-semibold">{check.label}</span>
                <span className={check.pass ? 'text-emerald-400' : 'text-amber-300'}>{check.pass ? 'Pass' : 'Fix'} · {check.weight}</span>
              </div>
              <p className="mt-1 text-sm text-white/55">{check.detail}</p>
            </li>
          ))}
        </ul>
      </Section>
    </MarketingPage>
  );
}
