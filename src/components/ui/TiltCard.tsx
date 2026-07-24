"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Card with subtle 3D tilt and a spotlight that tracks the cursor.
 *
 * Implementation notes:
 * - Pointer position is stored in MotionValues, not React state. State would
 *   re-render the subtree on every mousemove; MotionValues write straight to
 *   the DOM and keep this off the React render path entirely.
 * - Springs smooth the tilt so it eases rather than snapping to the cursor.
 * - Max tilt is 6deg. Anything more looks like a novelty rather than depth.
 */
export function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  // Normalised pointer position, -0.5 → 0.5 from card centre.
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-6, 6]), {
    stiffness: 150,
    damping: 20,
  });

  // Spotlight follows the raw (unsprung) pointer for a tight feel.
  // useMotionTemplate keeps the gradient string live — interpolating the
  // MotionValues directly would freeze them at their first-render value.
  const glowX = useTransform(px, (v) => `${(v + 0.5) * 100}%`);
  const glowY = useTransform(py, (v) => `${(v + 0.5) * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${glowX} ${glowY}, color-mix(in oklab, var(--color-accent) 14%, transparent), transparent 70%)`;

  const handleMove = (e: React.MouseEvent) => {
    if (prefersReduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  const reset = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={
        prefersReduced
          ? undefined
          : { rotateX, rotateY, transformStyle: "preserve-3d", perspective: 900 }
      }
      className={cn(
        "group border-gradient relative overflow-hidden rounded-[--radius-card]",
        "glass bg-surface/40 after:border-gradient-after",
        "transition-colors duration-300 hover:bg-surface/70",
        className
      )}
    >
      {/* Cursor spotlight. Opacity-only transition keeps it composited. */}
      {!prefersReduced && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlight }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
