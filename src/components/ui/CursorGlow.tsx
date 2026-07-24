"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

/**
 * Soft accent glow that trails the pointer.
 *
 * Deliberately NOT a custom cursor — the native cursor stays, this is an
 * ambient light source underneath it. mix-blend screen means it brightens
 * what it passes over instead of sitting on top as a grey disc.
 *
 * MotionValues + springs write transforms directly to the DOM: zero React
 * renders per mousemove. Skipped for touch (no hover) and reduced motion.
 */
export function CursorGlow() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 200, damping: 30, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 200, damping: 30, mass: 0.5 });
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    // matchMedia over touch events: detects "no hover pointer" up front.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed top-0 left-0 z-[55] hidden h-0 w-0 md:block"
    >
      {/* No blend mode on purpose: a blended layer moving over the whole
          page re-blends everything beneath it each frame. Plain low-alpha
          accent + blur reads nearly the same and composites for free. */}
      <div className="h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.09] blur-2xl light:bg-accent/[0.07]" />
    </motion.div>
  );
}
