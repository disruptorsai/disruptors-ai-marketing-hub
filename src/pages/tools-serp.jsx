import React, { useMemo, useState } from 'react';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import { HERO_VIDEOS } from '@/data/heroVideos';

function pixelWidth(text, font) {
  if (typeof document === 'undefined') return text.length * 8;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  ctx.font = font;
  return Math.round(ctx.measureText(text).width);
}

export default function SerpSnippetPreview() {
  const [title, setTitle] = useState('Roofing Company in Salt Lake City | Example Roofing');
  const [description, setDescription] = useState('Repair, replacement, and inspections for homeowners. Call for a roof inspection and a written estimate.');
  const [url, setUrl] = useState('https://example.com/roofing');
  const [mode, setMode] = useState('desktop');

  const titlePx = useMemo(() => pixelWidth(title, '20px Arial'), [title]);
  const descPx = useMemo(() => pixelWidth(description, '14px Arial'), [description]);
  const titleLimit = mode === 'desktop' ? 580 : 500;
  const descLimit = mode === 'desktop' ? 920 : 680;

  return (
    <MarketingPage
      title="SERP Snippet Preview | Disruptors Media"
      description="Free Google SERP snippet preview for desktop and mobile. Check title and meta description length, pixel width, and how the listing may appear."
      path="/tools/serp-snippet-preview"
      eyebrow="Free tool"
      headline="SERP snippet preview"
      subhead="Type a title, meta description, and URL to preview a Google-style result on desktop and mobile. Pixel widths are estimates based on Arial, which is close to how Google measures snippets."
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Tools', path: '/tools' }, { name: 'SERP snippet preview', path: '/tools/serp-snippet-preview' }]}
      heroVideo={HERO_VIDEOS.seoGeo.src}
      heroPoster={HERO_VIDEOS.seoGeo.poster}
    >
      <Section title="Snippet fields">
        <div className="mb-4 flex gap-2">
          {['desktop', 'mobile'].map((item) => (
            <button key={item} type="button" aria-pressed={mode === item} onClick={() => setMode(item)} className={`rounded-full px-4 py-2 text-sm capitalize ${mode === item ? 'bg-[#BF953F] text-black' : 'border border-white/20'}`}>{item}</button>
          ))}
        </div>
        <div className="grid gap-4">
          <label className="block text-sm">Title
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" />
            <span className="mt-1 block text-xs text-white/45">{title.length} characters · ~{titlePx}px · guidance {mode === 'desktop' ? '50–60 characters / ~580px' : '~500px on mobile'} {titlePx > titleLimit ? '· likely truncated' : ''}</span>
          </label>
          <label className="block text-sm">Meta description
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" />
            <span className="mt-1 block text-xs text-white/45">{description.length} characters · ~{descPx}px · guidance {mode === 'desktop' ? '140–160 characters / ~920px' : '~680px on mobile'} {descPx > descLimit ? '· likely truncated' : ''}</span>
          </label>
          <label className="block text-sm">URL
            <input value={url} onChange={(e) => setUrl(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3" />
          </label>
        </div>
      </Section>
      <Section title={`${mode === 'desktop' ? 'Desktop' : 'Mobile'} preview`}>
        <div className={`rounded-2xl bg-white p-5 text-left text-black ${mode === 'mobile' ? 'max-w-sm' : 'max-w-2xl'}`}>
          <div className="truncate text-sm text-[#202124]">{url}</div>
          <div className="mt-1 text-[20px] leading-snug text-[#1a0dab]">{title || 'Page title'}</div>
          <div className="mt-1 text-sm leading-snug text-[#4d5156]">{description || 'Meta description preview.'}</div>
        </div>
      </Section>
    </MarketingPage>
  );
}
