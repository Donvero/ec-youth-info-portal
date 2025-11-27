import { Transition } from 'framer-motion';

// Shared curves (cubic-bezier approximations of product-grade easing)
export const EASE_OUT: Transition['ease'] = [0.25, 0.8, 0.25, 1];
export const EASE_IN_OUT: Transition['ease'] = [0.4, 0, 0.2, 1];

// Generic stagger helper
export const fadeUp = (i = 0, distance = 12, duration = 0.55) => ({
  hidden: { opacity: 0, y: distance },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration, delay: 0.05 * i, ease: EASE_OUT }
  }
});

export const scaleIn = (i = 0, duration = 0.5) => ({
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration, delay: 0.05 * i, ease: EASE_OUT } }
});

export const fade = (i = 0, duration = 0.45) => ({
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration, delay: 0.04 * i, ease: EASE_OUT } }
});
