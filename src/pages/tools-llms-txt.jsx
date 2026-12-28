import React, { useMemo, useState } from 'react';
import MarketingPage, { Section } from '@/components/marketing/MarketingPage';
import { HERO_VIDEOS } from '@/data/heroVideos';

function download(filename, text) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function LlmsTxtGenerator() {
  const [name, setName] = useState('');
  const [summary, setSummary] = useState('');
  const [site, setSite] = useState('');
  const [services, setServices] = useState('');
  const [urls, setUrls] = useState('');
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    const serviceLines = services.split('\n').map((s) => s.trim()).filter(Boolean);
    const urlLines = urls.split('\n').map((s) => s.trim()).filter(Boolean);
    const lines = [
      `# ${name || 'Business name'}`,
      '',
      `> ${summary || 'Short description of the business, who it serves, and where it works.'}`,
      '',
      ...(site ? [`Website: ${site}`, ''] : []),
      '## Services',
      ...(serviceLines.length ? serviceLines.map((s) => `- ${s}`) : ['- Add one service per line']),
      '',
      '## Key pages',
      ...(urlLines.length ? urlLines.map((s) => `- ${s}`) : ['- https://example.com/']),
      '',
    ];
    return lines.join('\n');
  }, [name, summary, site, services, urls]);

  const copy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <MarketingPage
      title="llms.txt Generator | Disruptors Media"
      description="Free llms.txt generator. Enter business details, services, and key URLs, then copy or download a clean llms.txt file. No signup."
      path="/tools/llms-txt-generator"
      eyebrow="Free tool"
      headline="llms.txt generator"
      subhead="llms.txt is a plain-text file that tells AI crawlers who you are, what you offer, and which pages matter. This tool builds a clean draft in the browser. No account required."
      crumbs={[{ name: 'Home', path: '/' }, { name: 'Tools', path: '/tools' }, { name: 'llms.txt generator', path: '/tools/llms-txt-generator' }]}
      heroVideo={HERO_VIDEOS.geo.src}
      heroPoster={HERO_VIDEOS.geo.poster}
    >
      <Section title="Business details">
        <div className="grid gap-4">
          <label className="block text-sm">Business name
            <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-white" />
          </label>
          <label className="block text-sm">One-sentence summary
            <textarea value={summary} onChange={(e) => setSummary(e.target.value)} rows={3} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-white" />
          </label>
          <label className="block text-sm">Website URL
            <input value={site} onChange={(e) => setSite(e.target.value)} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-white" placeholder="https://" />
          </label>
          <label className="block text-sm">Services, one per line
            <textarea value={services} onChange={(e) => setServices(e.target.value)} rows={5} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-white" />
          </label>
          <label className="block text-sm">Key URLs, one per line
            <textarea value={urls} onChange={(e) => setUrls(e.target.value)} rows={5} className="mt-1 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-white" />
          </label>
        </div>
      </Section>
      <Section title="Generated llms.txt">
        <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-black/50 p-4 text-sm text-white/80 whitespace-pre-wrap">{output}</pre>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" onClick={copy} className="rounded-full bg-[#BF953F] px-5 py-2.5 text-sm font-semibold text-black">{copied ? 'Copied' : 'Copy'}</button>
          <button type="button" onClick={() => download('llms.txt', output)} className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold">Download llms.txt</button>
        </div>
        <p className="text-sm text-white/75">Publish the file at https://yourdomain.com/llms.txt after you review it. This generator does not upload anything.</p>
      </Section>
    </MarketingPage>
  );
}
