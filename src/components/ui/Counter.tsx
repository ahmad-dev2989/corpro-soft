"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/**
 * Counter that animates from 0 to `value` when scrolled into view.
 *
 * Driven by rAF against a real timestamp rather than a per-frame increment,
 * so the duration is honest regardless of frame rate.
 *
 * Under reduced motion the final value is derived at render rather than
 * pushed through state — the number is the information, the count-up is
 * decoration, and setting state synchronously in an effect would trigger a
 * cascading render.
 */
export function Counter({
  value,
  suffix = "",
  prefix = "",
  duration = 1800,
  decimals = 0,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!inView || prefersReduced) return;

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // Cubic ease-out — the numeric sibling of the house expo-out curve.
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, duration, prefersReduced]);

  const display = prefersReduced ? value : value * progress;

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}
