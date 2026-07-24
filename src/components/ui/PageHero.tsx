"use client";

import { motion } from "motion/react";
import { Aurora } from "@/components/ui/Aurora";
import { staggerParent, fadeUp } from "@/lib/motion";

/**
 * Compact hero for inner pages: dimmed aurora, eyebrow, headline, lede.
 * Keeps every page opening with the same brand moment as the landing hero
 * without the full-viewport height.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
}) {
  return (
    <section className="relative overflow-hidden px-6 pt-40 pb-20 md:pt-48 md:pb-24">
      <div className="absolute inset-0 opacity-50">
        <Aurora />
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerParent(0.1, 0.1)}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.span
          variants={fadeUp}
          className="text-xs font-medium tracking-[0.2em] text-accent-ink uppercase"
        >
          {eyebrow}
        </motion.span>
        <motion.h1
          variants={fadeUp}
          className="mt-5 text-4xl leading-[1.05] font-semibold md:text-5xl"
        >
          {title}
        </motion.h1>
        {lede && (
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-lg text-muted"
          >
            {lede}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
