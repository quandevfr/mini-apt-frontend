import { stagger, type Variants } from 'motion/react';

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { delayChildren: stagger(0.08, { startDelay: 0.1 }) },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
};
