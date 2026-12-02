import type { BezierDefinition } from 'motion/react';

// Thời gian chạy
export const duration = {
  instant: 0.08,
  fast: 0.15,
  base: 0.22,
  slow: 0.35,
  page: 0.5,
} as const;

// Kiểu animation
export const ease = {
  out: [0.22, 1, 0.36, 1],
  inOut: [0.65, 0, 0.35, 1],
} satisfies Record<string, BezierDefinition>;

// Quãng dịch chuyển (õ)
export const distance = {
  xs: 4,
  sm: 8,
  md: 16,
} as const;
