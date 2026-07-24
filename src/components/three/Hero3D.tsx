"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useInView, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { useMounted } from "@/lib/use-mounted";

/**
 * Lazy mount for the WebGL particle field.
 *
 * - `dynamic(..., { ssr: false })` keeps three.js out of the initial
 *   bundle; the aurora is painted underneath, so nothing looks missing
 *   while it streams in.
 * - Animates only while the hero is on screen; frozen (frameloop
 *   "demand") once scrolled past.
 * - Particle colour follows the theme: pale blue on dark, deep indigo
 *   on light — read after mount to avoid a hydration mismatch.
 */
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export function Hero3D({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "200px" });
  const prefersReduced = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();

  const tint =
    mounted && resolvedTheme === "light" ? "#3b52c9" : "#7c9bff";

  return (
    <div ref={ref} aria-hidden className={className}>
      <HeroScene animate={inView && !prefersReduced} tint={tint} />
    </div>
  );
}
