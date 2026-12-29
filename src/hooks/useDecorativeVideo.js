import { useIsMobile } from '@/hooks/use-mobile';
import { useConnectionQuality } from '@/hooks/useConnectionQuality';
import { usePrefersReducedMotion } from '@/hooks/useImageOptimization';

/**
 * Decorative autoplay heroes stay on desktop. Phones, Save-Data, and
 * reduced-motion visitors get the poster only, so the MP4 is never downloaded.
 */
export function useDecorativeVideoEnabled() {
  const isMobile = useIsMobile();
  const reduceMotion = usePrefersReducedMotion();
  const { preset, saveData } = useConnectionQuality();
  if (typeof window === 'undefined') return false;
  if (isMobile || reduceMotion || saveData) return false;
  if (window.matchMedia && window.matchMedia('(max-width: 767px)').matches) return false;
  return Boolean(preset?.enableVideo);
}
