"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { Aurora } from "@/components/ui/Aurora";
import { Hero3D } from "@/components/three/Hero3D";
import { Button } from "@/components/ui/Button";
import { staggerParent, wordReveal, fadeUp, fadeUpIn } from "@/lib/motion";

const HEADLINE = ["Enterprise", "software,", "engineered", "to", "fit."];

/** Logos are placeholders — swap for real client marks when available. */
const PROOF = ["Meridian Health", "Northgate Retail", "Sable & Co", "Volta Labs", "Kestrel Group"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  /* Parallax: content drifts up and dissolves as the hero leaves.
     Tied to scroll progress rather than a timed animation, so it
     tracks the wheel exactly and never desyncs. */
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, prefersReduced ? 1 : 0]);
  const auroraY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -80]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-32 pb-20"
    >
      {/* Aurora sits on its own parallax layer, moving slower than the
          content — the depth cue that sells the whole fold. */}
      <motion.div style={{ y: auroraY }} className="absolute inset-0">
        <Aurora />
      </motion.div>

      {/* WebGL layer: between aurora and copy. The wireframe core sits
          behind the headline and descends/rotates as you scroll. */}
      <Hero3D className="absolute inset-0 z-[1]" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        {/* Eyebrow */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-8"
        >
          {/* Copy kept short enough to stay on one line at 360px — a
              wrapped pill reads as a bug, not a badge. */}
          <span className="border-gradient glass inline-flex items-center gap-2 rounded-full bg-wash/[0.03] px-4 py-1.5 text-xs font-medium whitespace-nowrap text-muted after:border-gradient-after">
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Custom systems for regulated operations
          </span>
        </motion.div>

        {/* Headline — per-word mask reveal. Each word gets an
            overflow-hidden wrapper so it rises from behind a hard edge. */}
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={staggerParent(0.09, 0.15)}
          className="text-5xl leading-[1.02] font-semibold md:text-6xl"
        >
          {HEADLINE.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                variants={wordReveal}
                className={`inline-block ${i >= 3 ? "text-gradient" : ""}`}
              >
                {word}
                {i < HEADLINE.length - 1 && " "}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="visible"
          variants={fadeUpIn(0.7)}
          className="mt-7 max-w-2xl text-lg text-muted"
        >
          Corpro Soft builds the healthcare platforms, point-of-sale systems, and
          operations software that off-the-shelf tools can&apos;t. Purpose-built for your
          workflow, your compliance requirements, and your scale.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerParent(0.1, 0.85)}
          className="mt-10 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
        >
          {/* Full-width when stacked so both CTAs share one edge; intrinsic
              width once they sit side by side. */}
          <motion.div variants={fadeUp} className="w-full sm:w-auto">
            <Button href="/contact" size="lg" magnetic className="w-full sm:w-auto">
              Book a technical consult
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden
              >
                <path
                  d="M6 3l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Button>
          </motion.div>
          <motion.div variants={fadeUp} className="w-full sm:w-auto">
            <Button
              href="/services"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Explore our work
            </Button>
          </motion.div>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUpIn(1.1)}
          className="mt-14 w-full md:mt-20"
        >
          <p className="text-xs tracking-[0.2em] text-subtle uppercase">
            Trusted by teams shipping critical systems
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {PROOF.map((name) => (
              <span
                key={name}
                className="text-sm font-medium text-subtle transition-colors duration-300 hover:text-muted"
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll cue — fades out with the rest of the hero content. */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="absolute inset-x-0 bottom-6 z-10 hidden justify-center md:flex"
        aria-hidden
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.25em] text-subtle uppercase">
            Scroll
          </span>
          <span className="flex h-9 w-5 justify-center rounded-full border border-line-strong pt-1.5">
            {!prefersReduced && (
              <motion.span
                animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="h-1.5 w-1 rounded-full bg-accent-ink"
              />
            )}
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
