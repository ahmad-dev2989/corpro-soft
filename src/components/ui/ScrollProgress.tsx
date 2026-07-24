"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";

/**
 * Hairline gradient bar across the top of the viewport showing page
 * progress. scaleX is a MotionValue written straight to the compositor —
 * no React re-renders while scrolling.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-gradient-to-r from-accent via-violet to-accent-ink"
    />
  );
}
