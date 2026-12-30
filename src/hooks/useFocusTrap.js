import { useEffect } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function isVisible(el) {
  if (!(el instanceof HTMLElement)) return false;
  if (el.hasAttribute('disabled') || el.getAttribute('aria-hidden') === 'true') return false;
  const style = window.getComputedStyle(el);
  if (style.visibility === 'hidden' || style.display === 'none') return false;
  const rect = el.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

export function getFocusable(container) {
  if (!container) return [];
  return [...container.querySelectorAll(FOCUSABLE)].filter(isVisible);
}

/**
 * Keep keyboard focus inside `containerRef` while `active` is true.
 * Escape calls `onEscape`. On cleanup, focus returns to `returnFocusRef` when provided.
 */
export function useFocusTrap(active, containerRef, { onEscape, returnFocusRef, autoFocus = true } = {}) {
  useEffect(() => {
    if (!active) return undefined;
    const container = containerRef?.current;
    if (!container) return undefined;

    const previouslyFocused = document.activeElement;

    if (autoFocus && !container.contains(document.activeElement)) {
      const first = getFocusable(container)[0];
      first?.focus();
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onEscape?.();
        return;
      }
      if (event.key !== 'Tab') return;
      const nodes = getFocusable(container);
      if (nodes.length === 0) {
        event.preventDefault();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      const restore = returnFocusRef?.current || previouslyFocused;
      if (restore && typeof restore.focus === 'function') {
        restore.focus();
      }
    };
  }, [active, autoFocus, containerRef, onEscape, returnFocusRef]);
}
