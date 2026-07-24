import type { Variants, Transition } from "motion/react";

/* ============================================================
   MOTION SYSTEM
   Every animated component imports from here. Tuning the feel of
   the whole site should mean editing this file, not 30 others.

   Two rules hold throughout:
   1. Only transform + opacity are animated. Animating width/height
      /top/left forces layout on every frame and drops below 60fps.
   2. Distances stay small (16–28px). Large travel reads as cheap.
   ============================================================ */

/** House easing, mirrors --ease-expo-out. Fast out, long settle. */
export const EASE_EXPO_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_EXPO_IN_OUT = [0.87, 0, 0.13, 1] as const;

export const transitions = {
  fast: { duration: 0.25, ease: EASE_EXPO_OUT },
  base: { duration: 0.5, ease: EASE_EXPO_OUT },
  slow: { duration: 0.8, ease: EASE_EXPO_OUT },
  /** For anything the cursor drives — springs track the pointer better than tweens. */
  spring: { type: "spring", stiffness: 150, damping: 20, mass: 0.6 },
  springSoft: { type: "spring", stiffness: 90, damping: 20 },
} satisfies Record<string, Transition>;

/** Standard reveal: rise and fade. The workhorse. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: transitions.base },
};

/**
 * Delayed variant of `fadeUp`.
 *
 * Necessary because a `transition` defined *inside* a variant beats the
 * component's `transition` prop. So `variants={fadeUp} transition={{delay}}`
 * silently drops the delay — the delay has to be baked into the variant.
 */
export const fadeUpIn = (delay = 0): Variants => ({
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { ...transitions.base, delay },
  },
});

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -24 },
  visible: { opacity: 1, y: 0, transition: transitions.base },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.slow },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: transitions.base },
};

/**
 * Parent for staggered groups. Children inherit `hidden`/`visible`
 * automatically, so children need no `animate` prop of their own.
 */
export const staggerParent = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/**
 * Per-word headline reveal. Words rise from behind a mask, which is
 * why the parent needs `overflow-hidden` on each word wrapper.
 */
export const wordReveal: Variants = {
  hidden: { y: "110%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.9, ease: EASE_EXPO_OUT },
  },
};

/** Shared viewport config: fire once, slightly before fully in view. */
export const viewportOnce = { once: true, margin: "-80px" } as const;
