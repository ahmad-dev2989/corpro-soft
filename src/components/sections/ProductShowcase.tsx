"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { ShieldCheck, Radio, FileSearch } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { DashboardMock } from "@/components/ui/DashboardMock";

/**
 * Product showcase: the code-built dashboard mockup framed by floating
 * stat chips on independent parallax speeds. Each layer maps the same
 * scroll progress to a different translate range — the speed difference
 * is what creates depth.
 */
export function ProductShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Layer speeds: dashboard barely moves; chips travel further.
  const dashY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [40, -40]);
  const chipSlowY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [90, -90]);
  const chipFastY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [150, -150]);

  return (
    <Section id="product">
      <SectionHeader
        eyebrow="Built like a product, not a project"
        title="Software your operators open every morning."
        lede="Every system ships with the same spine: live operational dashboards, full audit trails, and observability your team can actually read."
      />

      <div ref={ref} className="relative mx-auto mt-16 max-w-4xl">
        {/* Glow bed under the mock */}
        <div
          aria-hidden
          className="absolute -inset-x-16 top-10 bottom-0 rounded-[3rem] bg-accent/10 blur-[80px]"
        />

        <motion.div style={{ y: dashY }} className="relative">
          <Reveal>
            <DashboardMock />
          </Reveal>
        </motion.div>

        {/* Floating chips — hidden below md where they'd crowd the mock. */}
        <motion.div
          style={{ y: chipSlowY }}
          className="absolute top-1/4 -left-24 hidden lg:block"
        >
          <Chip
            icon={<ShieldCheck className="h-4 w-4 text-success" aria-hidden />}
            title="HIPAA audit trail"
            sub="Every access, logged"
          />
        </motion.div>

        <motion.div
          style={{ y: chipFastY }}
          className="absolute -right-28 top-1/2 hidden lg:block"
        >
          <Chip
            icon={<Radio className="h-4 w-4 text-accent-ink" aria-hidden />}
            title="Offline-first sync"
            sub="0 lost transactions"
          />
        </motion.div>

        <motion.div
          style={{ y: chipSlowY }}
          className="absolute -bottom-6 -left-16 hidden lg:block"
        >
          <Chip
            icon={<FileSearch className="h-4 w-4 text-violet-ink" aria-hidden />}
            title="SOC 2 evidence"
            sub="Export-ready reports"
          />
        </motion.div>
      </div>
    </Section>
  );
}

function Chip({
  icon,
  title,
  sub,
}: {
  icon: React.ReactNode;
  title: string;
  sub: string;
}) {
  return (
    <div className="border-gradient glass flex items-center gap-3 rounded-2xl bg-elevated/60 px-4 py-3 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.7)] after:border-gradient-after">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-wash/[0.05] ring-1 ring-line">
        {icon}
      </span>
      <span>
        <span className="block text-sm font-medium text-ink">{title}</span>
        <span className="block text-xs text-subtle">{sub}</span>
      </span>
    </div>
  );
}
