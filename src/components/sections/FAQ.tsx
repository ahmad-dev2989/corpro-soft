"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { EASE_EXPO_OUT } from "@/lib/motion";
import { FAQ_ITEMS } from "@/lib/faq";
import { cn } from "@/lib/utils";

/**
 * FAQ accordion. One panel open at a time; height animates 0 ↔ auto.
 * The chevron and the border glow track the open state.
 */
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq">
      <SectionHeader
        eyebrow="Before you ask"
        title="The questions procurement asks anyway."
      />

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className={cn(
                  "overflow-hidden rounded-2xl border transition-colors duration-300",
                  isOpen
                    ? "border-accent/30 bg-surface/60"
                    : "border-line bg-surface/30 hover:border-line-strong"
                )}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span
                    className={cn(
                      "text-[15px] font-medium transition-colors duration-200",
                      isOpen ? "text-ink" : "text-muted"
                    )}
                  >
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: EASE_EXPO_OUT }}
                    className={cn(
                      "shrink-0 transition-colors duration-200",
                      isOpen ? "text-accent-ink" : "text-subtle"
                    )}
                  >
                    <ChevronDown className="h-4 w-4" aria-hidden />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE_EXPO_OUT }}
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-muted">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}
