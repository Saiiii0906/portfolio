import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger only on the client
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  // Default ease and config
  gsap.defaults({
    ease: 'power2.out',
    duration: 0.8,
  });
}

export { gsap, ScrollTrigger };

/**
 * Standard animation curves for consistent feel
 */
export const transitions = {
  smooth: { duration: 1.0, ease: 'power3.out' },
  snappy: { duration: 0.5, ease: 'power2.out' },
  cinematic: { duration: 1.4, ease: 'expo.out' },
};
