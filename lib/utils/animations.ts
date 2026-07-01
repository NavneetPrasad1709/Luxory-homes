import type { Variants } from 'framer-motion';

export const EASE = [0.16, 1, 0.3, 1] as const; // expo-out
export const viewportOnce = { once: true, margin: '-12% 0px' } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 48, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.95, ease: EASE } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1, ease: EASE } },
};

// Container that staggers its children (use with the items below).
export const stagger = (gap = 0.09, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
};

// Line-mask reveal: a parent line clips its child which rises into place.
export const maskLineParent = (gap = 0.12, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

export const maskLineChild: Variants = {
  hidden: { y: '120%', skewY: 3.5 },
  show: { y: '0%', skewY: 0, transition: { duration: 1.05, ease: EASE } },
};

// Cinematic image reveal that wipes up from the bottom while easing scale.
export const imageClip: Variants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.12 },
  show: {
    clipPath: 'inset(0% 0% 0% 0%)',
    scale: 1,
    transition: { duration: 1.2, ease: EASE },
  },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 36 },
  show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: EASE } },
};
