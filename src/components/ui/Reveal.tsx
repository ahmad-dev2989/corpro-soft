"use client";

import { motion } from "motion/react";
import { fadeUpIn, staggerParent, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Scroll-triggered reveal. The workhorse wrapper for every section.
 *
 * Uses Motion's `whileInView` (IntersectionObserver under the hood) rather
 * than a GSAP ScrollTrigger per element — one observer per element is far
 * cheaper than a scroll handler, and it needs no cleanup on unmount.
 * Fires once; re-animating on every pass upward is nauseating.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li";
}) {
  const Comp = motion[as];
  return (
    <Comp
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUpIn(delay)}
      className={className}
    >
      {children}
    </Comp>
  );
}

/**
 * Staggered group. Children must be <RevealItem> (or any element with
 * `variants`), which inherit the hidden/visible state from this parent.
 */
export function RevealGroup({
  children,
  stagger = 0.08,
  delayChildren = 0,
  className,
}: {
  children: React.ReactNode;
  stagger?: number;
  delayChildren?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerParent(stagger, delayChildren)}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Child of <RevealGroup>. Timing comes from the parent's stagger. */
export function RevealItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={fadeUpIn(0)} className={cn(className)}>
      {children}
    </motion.div>
  );
}
