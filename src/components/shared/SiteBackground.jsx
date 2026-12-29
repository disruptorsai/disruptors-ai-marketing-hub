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
    let raf2;
    const start = () => enableSiteBackground();
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        if (typeof window.requestIdleCallback === 'function') {
          idleId = window.requestIdleCallback(start, { timeout: 1200 });
        } else {
          timeoutId = window.setTimeout(start, 200);
        }
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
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
