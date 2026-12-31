import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import assert from 'node:assert/strict';
import { auditHtmlDocument, runSeoAudit } from '../worker/seo-audit.js';
import { handleSeoAuditLeadRequest } from '../worker/seo-audit-lead.js';

const fixtures = join(dirname(fileURLToPath(import.meta.url)), 'fixtures/seo-audit');

function load(name) {
  return readFileSync(join(fixtures, name), 'utf8');
}

function conversionCheck(report, id) {
  return report.checks.conversion.find((item) => item.id === id);
}

function geoCheck(report, id) {
  return report.checks.geo.find((item) => item.id === id);
}

function assertCleanCopy(report) {
  const strings = [
    report.overview,
    ...report.findings.flatMap((item) => [item.title, item.detail]),
  ];
  for (const value of strings) {
    assert.equal(value.includes('\u2014'), false, `em dash found in: ${value}`);
    assert.equal(value.includes('\u2013'), false, `en dash found in: ${value}`);
  }
  assert.match(report.overview, /[.!?]/);
  for (const item of report.findings) {
    assert.match(item.detail, /[.!?]$/, `finding copy should end with punctuation: ${item.detail}`);
  }
}

test('disruptorsmedia.com prerendered homepage finds phone, address, social, and CTA', () => {
  const report = auditHtmlDocument({
    html: load('disruptorsmedia-home.html'),
    url: 'https://disruptorsmedia.com/',
    llmsTxt: '# Disruptors Media',
  });

  assert.equal(conversionCheck(report, 'tel').status, 'pass');
  assert.equal(conversionCheck(report, 'cta').status, 'pass');
  assert.equal(geoCheck(report, 'entity').status, 'pass');
  assert.match(report.extracted.telLink, /^tel:/i);
  assert.ok(report.extracted.address);
  assert.ok(report.extracted.socialLinks.length >= 1);
  assert.ok(report.extracted.cta);
  assert.ok(report.extracted.schemaTypes.includes('ProfessionalService'));
  assertCleanCopy(report);
  assert.ok(report.topFindings.length <= 3);
});

test('typical WordPress local business homepage passes conversion checks', () => {
  const report = auditHtmlDocument({
    html: load('wordpress-local-business.html'),
    url: 'https://wordpress-plumber.example/',
  });
  assert.equal(conversionCheck(report, 'tel').status, 'pass');
  assert.equal(conversionCheck(report, 'cta').status, 'pass');
  assert.equal(conversionCheck(report, 'form').status, 'pass');
  assert.equal(geoCheck(report, 'entity').status, 'pass');
  assert.match(report.extracted.address, /340 W 500 N/);
  assertCleanCopy(report);
});

test('typical Wix local business homepage passes conversion checks', () => {
  const report = auditHtmlDocument({
    html: load('wix-local-business.html'),
    url: 'https://wix-hvac.example/',
  });
  assert.equal(conversionCheck(report, 'tel').status, 'pass');
  assert.equal(conversionCheck(report, 'cta').status, 'pass');
  assert.equal(geoCheck(report, 'entity').status, 'pass');
  assert.ok(report.extracted.socialLinks.includes('facebook.com'));
  assertCleanCopy(report);
});

test('weak brochure site fails phone, CTA, and entity checks', () => {
  const report = auditHtmlDocument({
    html: load('weak-site.html'),
    url: 'https://weak-site.example/',
    robotsTxt: '',
    sitemapXml: '',
  });
  assert.equal(conversionCheck(report, 'tel').status, 'fail');
  assert.equal(conversionCheck(report, 'cta').status, 'fail');
  assert.equal(geoCheck(report, 'entity').status, 'fail');
  assert.ok(report.overallScore < 50);
  assertCleanCopy(report);
});

test('auditor follows redirects and reads the final homepage', async () => {
  const html = load('wordpress-local-business.html');
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url === 'https://redirect-plumber.example/' || url === 'https://redirect-plumber.example') {
      return new Response(null, { status: 301, headers: { Location: 'https://www.redirect-plumber.example/' } });
    }
    if (url.startsWith('https://www.redirect-plumber.example/')) {
      if (url.endsWith('/robots.txt')) {
        return new Response('User-agent: *\nAllow: /\n', { status: 200, headers: { 'content-type': 'text/plain' } });
      }
      if (url.endsWith('/sitemap.xml')) {
        return new Response('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>', { status: 200, headers: { 'content-type': 'application/xml' } });
      }
      if (url.endsWith('/llms.txt')) {
        return new Response('not found', { status: 404 });
      }
      return new Response(html, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } });
    }
    if (url.includes('cloudflare-dns.com')) {
      return new Response(JSON.stringify({ Answer: [{ type: 1, data: '1.1.1.1' }] }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    return new Response('not found', { status: 404 });
  };

  try {
    const report = await runSeoAudit('https://redirect-plumber.example/', {});
    assert.equal(report.finalUrl, 'https://www.redirect-plumber.example/');
    assert.equal(report.extracted.telLink, 'tel:+18015059505');
    assert.equal(conversionCheck(report, 'cta').status, 'pass');
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('same-origin audits read prerendered assets instead of a Cloudflare error page', async () => {
  const html = load('disruptorsmedia-home.html');
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url.includes('cloudflare-dns.com')) {
      return new Response(JSON.stringify({ Answer: [{ type: 1, data: '1.1.1.1' }] }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    return new Response('error code: 522\n', { status: 522 });
  };

  const env = {
    ASSETS: {
      fetch: async (request) => {
        const url = new URL(request.url);
        if (url.pathname === '/robots.txt') {
          return new Response('User-agent: *\nAllow: /\n', { status: 200, headers: { 'content-type': 'text/plain' } });
        }
        if (url.pathname === '/sitemap.xml') {
          return new Response('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>', { status: 200 });
        }
        if (url.pathname === '/llms.txt') {
          return new Response('# Disruptors Media\n', { status: 200, headers: { 'content-type': 'text/plain' } });
        }
        return new Response(html, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } });
      },
    },
  };

  try {
    const report = await runSeoAudit('https://disruptorsmedia.com/', env);
    assert.equal(report.extracted.httpStatus, 200);
    assert.match(report.extracted.telLink, /^tel:/i);
    assert.ok(report.extracted.cta);
    assert.ok(report.overallScore > 23);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('lead capture posts the existing GHL payload and does not call a live webhook', async () => {
  const calls = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input, init = {}) => {
    calls.push({ url: String(input), body: init.body ? JSON.parse(init.body) : null });
    return new Response('ok', { status: 200 });
  };

  try {
    const request = new Request('https://disruptorsmedia.com/api/seo-audit-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Owner',
        email: 'owner@example.com',
        phone: '4355550100',
        website: 'https://example.com',
        overallScore: 81,
      }),
    });
    const response = await handleSeoAuditLeadRequest(request, {
      GHL_WEBHOOK_URL: 'https://ghl.example/webhook',
    });
    const payload = await response.json();
    assert.equal(response.status, 200);
    assert.equal(payload.ok, true);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, 'https://ghl.example/webhook');
    assert.deepEqual(Object.keys(calls[0].body).sort(), [
      'business_name',
      'email',
      'full_name',
      'message',
      'monthly_revenue',
      'phone',
      'source',
      'website',
    ]);
    assert.equal(calls[0].body.email, 'owner@example.com');
    assert.equal(calls[0].body.source, 'AI SEO Audit');
  } finally {
    globalThis.fetch = originalFetch;
  }
});
