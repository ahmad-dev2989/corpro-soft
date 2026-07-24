"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig, useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Lenis smooth scroll, wired into GSAP's ticker.
 *
 * Driving Lenis from gsap.ticker (rather than its own rAF loop) keeps
 * ScrollTrigger and Lenis on a single frame loop. Two independent rAF
 * loops would race and produce visible jitter in pinned sections.
 *
 * Skipped entirely when the user prefers reduced motion — hijacking
 * scroll is exactly what that preference is asking us not to do.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out
      smoothWheel: true,
      // Touch devices already have native momentum; overriding it feels wrong.
      syncTouch: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [prefersReduced]);

  /**
   * reducedMotion="user" makes Motion honour the OS setting for every
   * component at once: transform/layout animations are dropped while
   * opacity still fades, so content arrives without motion sickness.
   * The global CSS rule only covers CSS transitions — it can't touch
   * these JS-driven animations, so this is the part that actually
   * satisfies the requirement.
   */
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
