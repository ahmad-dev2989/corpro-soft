"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Ambient aurora mesh — the signature background layer.
 *
 * Performance notes (this is the most expensive visual on the page):
 * - Blur is baked via `blur-[Npx]` on a few large blobs; the GPU
 *   rasterises each once and then only composites transforms.
 * - Blob size is capped in px: vmax alone made 4K screens rasterise
 *   enormous layers for zero visible gain.
 * - The drift loops PAUSE when the aurora is offscreen (useInView) —
 *   a hero aurora kept animating for the entire page scroll otherwise.
 * - Only transform/opacity animate. Never filter or background-position.
 *
 * With reduced motion the blobs render static — depth is brand,
 * drifting is not.
 */
export function Aurora({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "120px" });
  const prefersReduced = useReducedMotion();
  const animate = inView && !prefersReduced;

  const drift = (x: number[], y: number[], duration: number) =>
    animate
      ? {
          animate: { x, y },
          transition: {
            duration,
            repeat: Infinity,
            repeatType: "mirror" as const,
            ease: "easeInOut" as const,
          },
        }
      : {};

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      {/* Electric blue — primary mass, upper left */}
      <motion.div
        className="absolute -top-[20%] -left-[15%] h-[65vmax] max-h-[680px] w-[65vmax] max-w-[680px] rounded-full bg-accent/25 blur-[90px]"
        {...drift([0, 60, -30, 0], [0, -40, 30, 0], 22)}
      />
      {/* Violet — counterweight, right */}
      <motion.div
        className="absolute top-[5%] right-[-20%] h-[58vmax] max-h-[620px] w-[58vmax] max-w-[620px] rounded-full bg-violet/20 blur-[100px]"
        {...drift([0, -50, 30, 0], [0, 50, -20, 0], 26)}
      />
      {/* Deep blue — anchors the fold line */}
      <motion.div
        className="absolute bottom-[-30%] left-[10%] h-[52vmax] max-h-[560px] w-[52vmax] max-w-[560px] rounded-full bg-accent-deep/25 blur-[90px]"
        {...drift([0, 40, -40, 0], [0, -30, 20, 0], 30)}
      />

      {/* Grid — engineering texture behind the blobs, faded radially.
          var(--color-ink) so it's white-on-dark and ink-on-light. */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-ink) 1px, transparent 1px), linear-gradient(to bottom, var(--color-ink) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, #000 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, #000 20%, transparent 75%)",
        }}
      />

      {/* Vignette into the page background — no hard seam. */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-base" />
    </div>
  );
}
