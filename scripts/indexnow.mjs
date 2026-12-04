/**
 * Notify IndexNow search engines (Bing, Yandex, Seznam, Naver …) about new or changed pages.
 *
 *   node scripts/indexnow.mjs              URLs in the live sitemap with lastmod in the last 4 days
 *   node scripts/indexnow.mjs --days 30    … in the last 30 days
 *   node scripts/indexnow.mjs --all        every URL in the live sitemap (after a big launch)
 *   node scripts/indexnow.mjs --dry-run    list what would be sent, send nothing
 *
 * The site Worker runs the same submission every 3 days on a cron trigger (worker/index.js,
 * Tyler, 3 Dec 2026: "every 3 day indexing"); this script is for manual runs. It reads the LIVE
 * sitemap, so it only ever submits pages that are deployed.
 * IndexNow asks for changed URLs only, so the default sends just recent lastmod dates rather
 * than the whole site each time.
 *
 * Google does not use IndexNow. For Google: the sitemap (with accurate lastmod) is re-read on
 * Google's own schedule, and priority URLs can be submitted by hand with Search Console's URL
 * Inspection → Request indexing.
 *
 * The key is public by design: it must be served at https://disruptorsmedia.com/<key>.txt
 * (public/<key>.txt) to prove the site owns the submissions.
 */
const HOST = 'disruptorsmedia.com';
const KEY = '1a30b59c355ca7eb98adc0a7ce2859d5';
const SITEMAP = `https://${HOST}/sitemap.xml`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const all = args.includes('--all');
const dry = args.includes('--dry-run');
const daysArg = args.indexOf('--days');
const days = daysArg >= 0 ? Number(args[daysArg + 1]) : 4;

const res = await fetch(SITEMAP, { headers: { 'User-Agent': 'disruptorsmedia-indexnow/1.0' } });
if (!res.ok) {
  console.error(`[indexnow] couldn't read ${SITEMAP}: HTTP ${res.status}`);
  process.exit(1);
}
const xml = await res.text();
const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => ({
  loc: block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim().replace(/&amp;/g, '&'),
  lastmod: block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim(),
}));

const since = Date.now() - days * 86_400_000;
const urls = entries
  .filter((e) => e.loc && e.loc.startsWith(`https://${HOST}/`))
  .filter((e) => all || (e.lastmod && Date.parse(e.lastmod) >= since))
  .map((e) => e.loc);

console.log(`[indexnow] ${entries.length} URLs in sitemap; ${urls.length} to submit (${all ? 'all' : `lastmod in last ${days} days`}).`);
if (!urls.length || dry) {
  if (dry) urls.forEach((u) => console.log(`  ${u}`));
  process.exit(0);
}

// The protocol accepts up to 10,000 URLs per request.
for (let i = 0; i < urls.length; i += 10_000) {
  const batch = urls.slice(i, i + 10_000);
  const r = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: batch }),
  });
  // 200 = accepted, 202 = accepted, key validation pending. Anything else is a problem.
  console.log(`[indexnow] submitted ${batch.length} URL(s): HTTP ${r.status} ${r.statusText}`);
  if (r.status !== 200 && r.status !== 202) {
    console.error(await r.text());
    process.exit(1);
  }
}
