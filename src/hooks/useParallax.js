import { useEffect, useRef } from 'react';

let gsapBundle;
function loadGsap() {
  if (!gsapBundle) {
    gsapBundle = Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]).then(([gsapMod, triggerMod]) => {
      const gsap = gsapMod.gsap || gsapMod.default;
      const ScrollTrigger = triggerMod.ScrollTrigger || triggerMod.default;
      gsap.registerPlugin(ScrollTrigger);
      return { gsap, ScrollTrigger };
    });
  }
  return gsapBundle;
}

function whenNearViewport(element, start) {
  if (typeof IntersectionObserver === 'undefined') {
    start();
    return () => {};
  }
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      observer.disconnect();
      start();
    }
  }, { rootMargin: '200px 0px' });
  observer.observe(element);
  return () => observer.disconnect();
}

/**
 * Custom hook for creating parallax scroll effects
 * @param {Object} options - Configuration options
 * @param {number} options.speed - Parallax speed multiplier (default: 0.5, lower = slower)
 * @param {string} options.direction - Direction of parallax: 'up', 'down', 'left', 'right' (default: 'up')
 * @param {number} options.scale - Scale transformation (default: 1, >1 for zoom out effect)
 * @param {boolean} options.scrub - Enable smooth scrubbing (default: true)
 * @returns {Object} - Ref object to attach to the element
 */
export function useParallax({
  speed = 0.5,
  direction = 'up',
  scale = 1,
  scrub = true
} = {}) {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    const getMovement = (value) => {
      switch (direction) {
        case 'up':
          return { y: value };
        case 'down':
          return { y: -value };
        case 'left':
          return { x: value };
        case 'right':
          return { x: -value };
        default:
          return { y: value };
      }
    };

    let cancelled = false;
    let ctx;
    const stopWatching = whenNearViewport(element, () => {
      loadGsap().then(({ gsap }) => {
        if (cancelled || !elementRef.current) return;
        ctx = gsap.context(() => {
          gsap.fromTo(
            element,
            {
              ...getMovement(0),
              scale: scale,
            },
            {
              ...getMovement(100 * speed),
              scale: scale > 1 ? 1 : scale,
              ease: 'none',
              scrollTrigger: {
                trigger: element,
                start: 'top bottom',
                end: 'bottom top',
                scrub: scrub ? 1 : false,
                invalidateOnRefresh: true,
              },
            }
          );
        }, element);
      });
    });

    return () => {
      cancelled = true;
      stopWatching();
      ctx?.revert();
    };
  }, [speed, direction, scale, scrub]);

  return elementRef;
}

/**
 * Custom hook for creating layered parallax effects (multiple layers at different speeds)
 * @param {Array} layers - Array of layer configurations [{speed, direction, scale}]
 * @returns {Array} - Array of ref objects for each layer
 */
export function useLayeredParallax(layers = []) {
  const refsArray = useRef(layers.map(() => ({ current: null })));

  useEffect(() => {
    let cancelled = false;
    const animations = [];
    const stops = refsArray.current.map((ref, index) => {
      const element = ref.current;
      if (!element) return () => {};

      const { speed = 0.5, direction = 'up', scale = 1, scrub = true } = layers[index] || {};

      const getMovement = (value) => {
        switch (direction) {
          case 'up':
            return { y: value };
          case 'down':
            return { y: -value };
          case 'left':
            return { x: value };
          case 'right':
            return { x: -value };
          default:
            return { y: value };
        }
      };

      return whenNearViewport(element, () => {
        loadGsap().then(({ gsap }) => {
          if (cancelled || !ref.current) return;
          animations[index] = gsap.fromTo(
            element,
            {
              ...getMovement(0),
              scale: scale,
            },
            {
              ...getMovement(100 * speed),
              scale: scale > 1 ? 1 : scale,
              ease: 'none',
              scrollTrigger: {
                trigger: element,
                start: 'top bottom',
                end: 'bottom top',
                scrub: scrub ? 1 : false,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      });
    });

    return () => {
      cancelled = true;
      stops.forEach((stop) => stop());
      animations.forEach((anim) => {
        if (anim && anim.scrollTrigger) {
          anim.scrollTrigger.kill();
        }
        if (anim) {
          anim.kill();
        }
      });
    };
  }, [layers]);

  return refsArray.current;
}

/**
 * Custom hook for image parallax with scale effect
 * Perfect for background images that zoom and move
 * @param {Object} options - Configuration options
 * @param {number} options.speed - Movement speed (default: 0.3)
 * @param {number} options.scaleFrom - Starting scale (default: 1.2)
 * @param {number} options.scaleTo - Ending scale (default: 1)
 * @returns {Object} - Ref object to attach to the image
 */
export function useImageParallax({
  speed = 0.3,
  scaleFrom = 1.2,
  scaleTo = 1
} = {}) {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    let cancelled = false;
    let ctx;
    const stopWatching = whenNearViewport(element, () => {
      loadGsap().then(({ gsap }) => {
        if (cancelled || !elementRef.current) return;
        ctx = gsap.context(() => {
          gsap.fromTo(
            element,
            {
              y: -50 * speed,
              scale: scaleFrom,
            },
            {
              y: 50 * speed,
              scale: scaleTo,
              ease: 'none',
              scrollTrigger: {
                trigger: element.parentElement || element,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
                invalidateOnRefresh: true,
              },
            }
          );
        }, element);
      });
    });

    return () => {
      cancelled = true;
      stopWatching();
      ctx?.revert();
    };
  }, [speed, scaleFrom, scaleTo]);

  return elementRef;
}
