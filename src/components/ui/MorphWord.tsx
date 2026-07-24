"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { EASE_EXPO_OUT } from "@/lib/motion";

/**
 * Cycles through words with a blur-morph transition — the outgoing word
 * dissolves upward, the incoming one condenses into focus. Animating
 * filter is fine at this scale (one small text node, not a surface).
 *
 * Under reduced motion the first word renders statically — an auto-
 * rotating word is exactly the kind of ambient motion that setting
 * opts out of.
 */
export function MorphWord({
  words,
  interval = 2600,
  className,
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % words.length),
      interval
    );
    return () => window.clearInterval(id);
  }, [interval, words.length, prefersReduced]);

  if (prefersReduced) {
    return <span className={className}>{words[0]}</span>;
  }

  return (
    <span className={`relative inline-grid overflow-visible ${className ?? ""}`}>
      {/* Invisible longest word reserves width so the line doesn't reflow
          as words of different lengths cycle through. */}
      <span aria-hidden className="invisible col-start-1 row-start-1">
        {words.reduce((a, b) => (a.length >= b.length ? a : b))}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -14, filter: "blur(8px)" }}
          transition={{ duration: 0.5, ease: EASE_EXPO_OUT }}
          className="col-start-1 row-start-1 text-center"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
