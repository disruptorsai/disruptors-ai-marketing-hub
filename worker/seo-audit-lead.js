/**
 * POST /api/seo-audit-lead
 *
 * Records an email opt-in for the SEO audit. Persistence is best-effort:
 * if Supabase (or another store) is not configured, the handler still
 * returns unlocked: true so the UI can reveal the full report.
 */

import { jsonResponse } from './seo-audit.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
  const website = String(payload?.website || payload?.url || '').trim().slice(0, 2048);
  const overallScore = Number(payload?.overallScore);
  const score = Number.isFinite(overallScore) ? Math.max(0, Math.min(100, Math.round(overallScore))) : null;

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return jsonResponse({ error: 'Enter a valid email address.' }, 400);
  }
  if (!website) {
    return jsonResponse({ error: 'Website URL is required.' }, 400);
  }

  const record = {
    email,
    name: name || null,
    website,
    overallScore: score,
    source: 'seo-audit',
    createdAt: new Date().toISOString(),
  };

  const stored = await persistLead(record, env);

  return jsonResponse({
    ok: true,
    unlocked: true,
    stored,
  });
}

async function persistLead(record, env) {
  const supabaseUrl = env.SUPABASE_URL || env.VITE_SUPABASE_URL;
  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY || env.VITE_SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) return false;

  const row = {
    email: record.email,
    lead_magnet_slug: 'seo-audit',
    signup_method: 'email_opt_in',
    utm_source: 'seo-audit',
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
