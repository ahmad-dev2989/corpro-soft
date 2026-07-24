"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { transitions } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Next's Link, wrapped once so it accepts motion props. */
const MotionLink = motion.create(Link);

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Pull toward the cursor on hover. Off for dense/secondary UI. */
  magnetic?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  "aria-label"?: string;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset,0_8px_32px_-8px_var(--color-accent)] hover:bg-accent/90",
  secondary:
    "glass bg-wash/[0.04] text-ink ring-1 ring-line-strong hover:bg-wash/[0.08]",
  ghost: "text-muted hover:text-ink",
};

const sizes: Record<Size, string> = {
  // min-h values keep every button at/above the 44px touch target.
  sm: "min-h-[44px] px-4 text-sm gap-1.5",
  md: "min-h-[48px] px-6 text-sm gap-2",
  lg: "min-h-[56px] px-8 text-base gap-2",
};

/**
 * Button / link with an optional magnetic hover.
 *
 * The magnet maps cursor offset from centre to a damped translation
 * (~28% of the distance, capped by the element's own size). A spring
 * returns it to origin, so the release feels elastic rather than snapped.
 * Disabled under reduced motion and never applied on touch, where there
 * is no hover to drive it.
 */
export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  magnetic = false,
  onClick,
  type = "button",
  ...rest
}: ButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState<
    { id: number; x: number; y: number; size: number }[]
  >([]);
  const prefersReduced = useReducedMotion();

  const magnetActive = magnetic && !prefersReduced;

  /** Water-ring ripple from the press point (see .btn-ripple in globals). */
  const spawnRipple = (e: React.PointerEvent) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = {
      id: Date.now(),
      x: e.clientX - rect.left - size / 2,
      y: e.clientY - rect.top - size / 2,
      size,
    };
    setRipples((r) => [...r, ripple]);
    // Cull after the 650ms animation; keeps the array from growing.
    window.setTimeout(
      () => setRipples((r) => r.filter((x) => x.id !== ripple.id)),
      700
    );
  };

  const handleMove = (e: React.MouseEvent) => {
    if (!magnetActive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: x * 0.28, y: y * 0.28 });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const classes = cn(
    "group relative inline-flex items-center justify-center rounded-full font-medium",
    "cursor-pointer select-none transition-colors duration-200",
    // touch-action: manipulation removes the legacy 300ms tap delay.
    "touch-manipulation",
    variants[variant],
    sizes[size],
    className
  );

  const inner = (
    <>
      {/* Sheen sweep on hover. translate-only, so it composites cheaply. */}
      {variant === "primary" && !prefersReduced && (
        <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
          <span className="absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/20 blur-md transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[300%]" />
        </span>
      )}
      {/* Press ripples */}
      <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
        {ripples.map((r) => (
          <span
            key={r.id}
            className={cn(
              "btn-ripple",
              variant === "primary" ? "bg-white" : "bg-wash"
            )}
            style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
          />
        ))}
      </span>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </>
  );

  const motionProps = {
    ref: ref as never,
    className: classes,
    onMouseMove: handleMove,
    onMouseLeave: reset,
    onPointerDown: spawnRipple,
    animate: { x: offset.x, y: offset.y },
    transition: transitions.spring,
    whileTap: prefersReduced ? undefined : { scale: 0.97 },
    ...rest,
  };

  if (href) {
    const external = href.startsWith("http") || href.startsWith("mailto:");
    if (external) {
      return (
        <motion.a href={href} {...motionProps}>
          {inner}
        </motion.a>
      );
    }
    return (
      <MotionLink href={href} {...motionProps}>
        {inner}
      </MotionLink>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} {...motionProps}>
      {inner}
    </motion.button>
  );
}
