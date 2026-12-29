/**
 * POST /api/seo-audit-lead
 *
 * Optional contact request from the free AI SEO audit. The report itself stays
 * visible without this form.
 *
 * GHL delivery reuses the same webhook secrets and JSON fields as
 * supabase/functions/ghl-calendar-booking:
 *   GHL_BOOKING_WEBHOOK_URL or GHL_WEBHOOK_URL
 *   full_name, business_name, email, phone, website, monthly_revenue, message, source
 *
 * Supabase persistence stays best-effort and is separate from GHL delivery.
 */

import { jsonResponse } from './seo-audit.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SOURCE = 'AI SEO Audit';

export async function handleSeoAuditLeadRequest(request, env = {}) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: { Allow: 'POST, OPTIONS' } });
  }
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Use POST with email and website fields.' }, 405);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: 'Request body must be JSON.' }, 400);
  }

  const email = String(payload?.email || '').trim().toLowerCase();
  const name = String(payload?.name || '').trim().slice(0, 120);
  const phone = String(payload?.phone || '').trim().slice(0, 40);
  const website = String(payload?.website || payload?.url || '').trim().slice(0, 2048);
  const overallScore = Number(payload?.overallScore);
  const score = Number.isFinite(overallScore) ? Math.max(0, Math.min(100, Math.round(overallScore))) : null;

  if (!name) {
    return jsonResponse({ error: 'Enter your name.' }, 400);
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return jsonResponse({ error: 'Enter a valid email address.' }, 400);
  }
  if (!website) {
    return jsonResponse({ error: 'Website URL is required.' }, 400);
  }

  const record = {
    email,
    name,
    phone: phone || null,
    website,
    overallScore: score,
    source: SOURCE,
    createdAt: new Date().toISOString(),
  };

  const ghl = await sendLeadToGhl(record, env);
  const stored = await persistLead(record, env);

  if (!ghl.configured) {
    return jsonResponse({
      ok: false,
      ghl: false,
      stored,
      error: 'Lead delivery is not configured.',
    }, 503);
  }
  if (!ghl.sent) {
    return jsonResponse({
      ok: false,
      ghl: false,
      stored,
      error: 'Unable to send the request. Try again or book a strategy call.',
    }, 502);
  }

  return jsonResponse({
    ok: true,
    ghl: true,
    stored,
  });
}

async function sendLeadToGhl(record, env) {
  const webhookUrl = env.GHL_BOOKING_WEBHOOK_URL || env.GHL_WEBHOOK_URL;
  if (!webhookUrl) return { configured: false, sent: false };

  const scoreText = record.overallScore == null ? 'not scored' : `${record.overallScore}/100`;
  const body = {
    full_name: record.name,
    business_name: '',
    email: record.email,
    phone: record.phone || '',
    website: record.website,
    monthly_revenue: '',
    message: `${SOURCE}. Audited URL: ${record.website}. Overall score: ${scoreText}. The visitor asked for the full report and a free strategy call.`,
    source: SOURCE,
  };

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
    return { configured: true, sent: res.ok };
  } catch {
    return { configured: true, sent: false };
  }
}

async function persistLead(record, env) {
  const supabaseUrl = env.SUPABASE_URL || env.VITE_SUPABASE_URL;
  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY || env.VITE_SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) return false;

  const row = {
    email: record.email,
    lead_magnet_slug: 'seo-audit',
    signup_method: 'email_opt_in',
    utm_source: 'AI SEO Audit',
    utm_content: record.website.slice(0, 200),
  };

  try {
    const res = await fetch(`${supabaseUrl.replace(/\/$/, '')}/rest/v1/lead_captures`, {
      method: 'POST',
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) return true;
  } catch {
    /* fall through to alternate table */
  }

  try {
    const res = await fetch(`${supabaseUrl.replace(/\/$/, '')}/rest/v1/seo_audit_leads`, {
      method: 'POST',
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        email: record.email,
        name: record.name,
        website: record.website,
        overall_score: record.overallScore,
        created_at: record.createdAt,
      }),
      signal: AbortSignal.timeout(4000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
