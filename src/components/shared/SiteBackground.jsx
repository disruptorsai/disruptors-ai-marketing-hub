import { useEffect } from 'react';
import { enableSiteBackground } from '@/utils/site-background';

/**
 * Full-viewport plaster texture. First paint is a solid paper color; the
 * responsive AVIF/WebP loads after first paint so it does not compete with LCP.
 */
export default function SiteBackground() {
  useEffect(() => {
    let idleId;
    let timeoutId;
    const start = () => enableSiteBackground();
    // Wait until load, then idle, so the texture swap is outside first paint and TBT.
    const afterLoad = () => {
      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(start, { timeout: 2500 });
      } else {
        timeoutId = window.setTimeout(start, 1500);
      }
    };
    if (document.readyState === 'complete') afterLoad();
    else window.addEventListener('load', afterLoad, { once: true });
    return () => {
      window.removeEventListener('load', afterLoad);
      if (idleId) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="site-paper-bg pointer-events-none fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
    />
  );
}
