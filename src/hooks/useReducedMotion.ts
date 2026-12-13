import { useReducedMotion as useMotionReducedMotion } from 'motion/react';

/** True when the visitor has asked the OS to reduce motion. */
export function useReducedMotion(): boolean {
  return Boolean(useMotionReducedMotion());
}
