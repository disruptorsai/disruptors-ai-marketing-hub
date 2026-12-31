// 🔍 DEBUG: Track chunk loading and React availability
console.log('🟢 [MAIN.JSX] Script executing - timestamp:', new Date().toISOString());
console.log('🟢 [MAIN.JSX] Window.React available?', typeof window.React !== 'undefined');
console.log('🟢 [MAIN.JSX] Attempting React import...');

// ⚡ CRITICAL: Initialize cache buster FIRST
import { initCacheBuster } from '@/utils/cacheBuster';

console.log('🚀 [MAIN.JSX] Initializing cache buster...');
initCacheBuster();

// ⚡ CRITICAL: Check build version BEFORE importing anything else
import { checkBuildVersion } from '@/utils/versionCheck';

console.log('🔍 [MAIN.JSX] Checking build version...');
const versionCheckPassed = checkBuildVersion();

if (!versionCheckPassed) {
  console.log('🔄 [MAIN.JSX] Version mismatch - reload initiated');
  throw new Error('Version mismatch - reload in progress');
}

console.log('✅ [MAIN.JSX] Version check passed - proceeding with app load');

import React from 'react'

console.log('✅ [MAIN.JSX] React imported successfully!');
console.log('✅ [MAIN.JSX] React.version:', React.version);
console.log('✅ [MAIN.JSX] React.forwardRef:', typeof React.forwardRef);

import ReactDOM from 'react-dom/client'

console.log('✅ [MAIN.JSX] ReactDOM imported successfully!');

import App from '@/App.jsx'

console.log('✅ [MAIN.JSX] App imported successfully!');

import ChunkErrorBoundary from '@/components/ChunkErrorBoundary'

console.log('✅ [MAIN.JSX] ChunkErrorBoundary imported successfully!');

import '@/index.css'

console.log('✅ [MAIN.JSX] CSS imported successfully!');
console.log('✅ [MAIN.JSX] All imports complete, rendering app...');

const rootElement = document.getElementById('root');

// Homepage prerender wraps everything below the hero in [data-home-deferred].
// createRoot() replaces #root, so stash that markup first. Home restores it
// into a placeholder and only mounts the interactive sections when they near
// the viewport. Crawlers still get the full prerendered HTML.
const deferredHome = rootElement?.querySelector('[data-home-deferred]');
if (deferredHome) {
  window.__HOME_DEFERRED_HTML__ = deferredHome.innerHTML;
}

// Blog snapshots include the post JSON so the first client render can skip the
// loading skeleton. createRoot() clears #root, so stash the payload first.
const blogBoot = rootElement?.querySelector('#blog-post-bootstrap');
if (blogBoot?.textContent) {
  window.__BLOG_POST_BOOTSTRAP__ = blogBoot.textContent;
}

const appTree = (
  <ChunkErrorBoundary>
    <App />
  </ChunkErrorBoundary>
);

// Prerendered routes (scripts/prerender.mjs) ship real HTML inside #root so crawlers and
// first paint get content. We deliberately do NOT hydrate it: the snapshots are taken
// after scroll/in-view animations and lazy sections have run, so they never match the
// first client render exactly (React #418/#423 on every page). createRoot clears the
// snapshot on its first commit and renders fresh. This also covers routes that aren't
// prerendered, which receive the homepage snapshot via the SPA fallback.
ReactDOM.createRoot(rootElement).render(appTree);

console.log('✅ [MAIN.JSX] App rendered successfully!');

// Load GA4 after load or the first interaction (no-op unless VITE_GA4_MEASUREMENT_ID is set).
// Events fired before that, including help_need_select, queue in analytics.js and flush on init.
// Meta Pixel loads from index.html after the first pointer, key, or scroll.
import { initAnalytics } from '@/lib/analytics';

const startAnalytics = () => initAnalytics();
const scheduleAnalytics = () => {
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(startAnalytics, { timeout: 4000 });
  } else {
    startAnalytics();
  }
};
if (document.readyState === 'complete') scheduleAnalytics();
else window.addEventListener('load', scheduleAnalytics, { once: true });
['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((type) => {
  window.addEventListener(type, startAnalytics, { once: true, passive: true });
});

// Register service worker for Presentation Mode
import { registerServiceWorker } from '@/lib/register-sw';

// presentation-sw.js self-destructs on these hosts (unregisters and reloads every open tab),
// so registering it there — e.g. a production build served locally with `vite preview` —
// loops forever: register → activate → unregister + reload → register… Must match
// IS_DEV_HOST in public/presentation-sw.js.
const isDevHost = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);

if ('serviceWorker' in navigator) {
  if (import.meta.env.PROD && !isDevHost) {
    window.addEventListener('load', () => {
      registerServiceWorker().then((registered) => {
        if (registered) {
          console.log('📦 Presentation Mode available');
        }
      });
    });
  } else {
    // In dev (and on localhost), the presentation service worker caches JS modules cache-first and serves
    // stale Vite dev bundles — this breaks HMR and causes "does not provide an export
    // named X" errors. Tear down any previously-registered SW and clear its caches so
    // the dev server is always the source of truth.
    navigator.serviceWorker.getRegistrations().then((regs) => {
      regs.forEach((r) => r.unregister());
    });
    if (window.caches) {
      caches.keys().then((keys) => keys.forEach((k) => caches.delete(k)));
    }
  }
}