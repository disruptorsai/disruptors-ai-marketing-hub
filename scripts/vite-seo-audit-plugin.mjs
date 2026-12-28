/**
 * Vite plugin: serve POST /api/seo-audit and /api/seo-audit-lead during
 * `vite` and `vite preview` using the same Worker handlers Cloudflare runs.
 */
import { handleSeoAuditRequest } from '../worker/seo-audit.js';
import { handleSeoAuditLeadRequest } from '../worker/seo-audit-lead.js';

function nodeEnv() {
  return {
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
    XAI_API_KEY: process.env.XAI_API_KEY,
    SUPABASE_URL: process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_SERVICE_ROLE_KEY,
    VITE_SUPABASE_URL: process.env.VITE_SUPABASE_URL,
    VITE_SUPABASE_SERVICE_ROLE_KEY: process.env.VITE_SUPABASE_SERVICE_ROLE_KEY,
  };
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks);
}

async function toWebRequest(req) {
  const host = req.headers.host || 'localhost';
  const url = `http://${host}${req.url}`;
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value == null) continue;
    headers.set(key, Array.isArray(value) ? value.join(', ') : String(value));
  }
  const method = req.method || 'GET';
  const hasBody = method !== 'GET' && method !== 'HEAD';
  const body = hasBody ? await readBody(req) : undefined;
  return new Request(url, { method, headers, body });
}

async function writeWebResponse(res, webRes) {
  res.statusCode = webRes.status;
  webRes.headers.forEach((value, key) => {
    res.setHeader(key, value);
  });
  const buf = Buffer.from(await webRes.arrayBuffer());
  res.end(buf);
}

function attach(server) {
  server.middlewares.use(async (req, res, next) => {
    const path = (req.url || '').split('?')[0];
    if (path !== '/api/seo-audit' && path !== '/api/seo-audit-lead') {
      next();
      return;
    }
    try {
      const request = await toWebRequest(req);
      const handler = path === '/api/seo-audit' ? handleSeoAuditRequest : handleSeoAuditLeadRequest;
      const response = await handler(request, nodeEnv());
      await writeWebResponse(res, response);
    } catch (err) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ error: err?.message || 'Audit API failed.' }));
    }
  });
}

export function seoAuditApiPlugin() {
  return {
    name: 'seo-audit-api',
    configureServer: attach,
    configurePreviewServer: attach,
  };
}
