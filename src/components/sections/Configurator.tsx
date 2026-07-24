"use client";

import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { EASE_EXPO_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/* ============================================================
   CONFIGURATOR — "the same backbone, shaped to your floor."

   Interactive proof of the bespoke pitch: switching industry keeps
   the shared platform modules on screen (they glide to their new
   slots via layoutId) while industry modules swap in and the
   requirements ledger rewrites itself. The animation IS the message:
   one spine, different shapes.
   ============================================================ */

interface Industry {
  id: string;
  label: string;
  modules: string[];
  ledger: [string, string][];
}

/** On every board, in the same order — these carry layoutIds. */
const SHARED = ["Identity & access", "Audit trail", "Observability", "Data platform"];

const INDUSTRIES: Industry[] = [
  {
    id: "healthcare",
    label: "Healthcare",
    modules: ["HL7 / FHIR interface", "Patient scheduling", "Claims workflow"],
    ledger: [
      ["Compliance surface", "HIPAA · HL7/FHIR"],
      ["Offline behaviour", "read-only ward mode"],
      ["Key integrations", "EHR · labs · payers"],
      ["First working slice", "~4 weeks"],
    ],
  },
  {
    id: "retail",
    label: "Retail / POS",
    modules: ["Offline transaction queue", "Terminal fleet mgmt", "Inventory sync"],
    ledger: [
      ["Compliance surface", "PCI-DSS scope minimised"],
      ["Offline behaviour", "full sell-through outage"],
      ["Key integrations", "processors · ERP"],
      ["First working slice", "~4 weeks"],
    ],
  },
  {
    id: "restaurant",
    label: "Restaurant",
    modules: ["Kitchen display", "Table & reservations", "Delivery integrations"],
    ledger: [
      ["Compliance surface", "PCI via tokenisation"],
      ["Offline behaviour", "orders keep flowing"],
      ["Key integrations", "delivery apps · payroll"],
      ["First working slice", "~4 weeks"],
    ],
  },
  {
    id: "hr",
    label: "HR",
    modules: ["Payroll engine", "Onboarding workflows", "Leave & attendance"],
    ledger: [
      ["Compliance surface", "multi-jurisdiction payroll"],
      ["Offline behaviour", "n/a — durable queues"],
      ["Key integrations", "banks · benefits · SSO"],
      ["First working slice", "~5 weeks"],
    ],
  },
  {
    id: "custom",
    label: "Custom",
    modules: ["Domain data model", "Legacy adapters", "Partner APIs"],
    ledger: [
      ["Compliance surface", "mapped in discovery"],
      ["Offline behaviour", "specified per workflow"],
      ["Key integrations", "whatever you run today"],
      ["First working slice", "scoped week one"],
    ],
  },
];

export function Configurator() {
  const [active, setActive] = useState(INDUSTRIES[0]);

  return (
    <Section id="configurator">
      <SectionHeader
        eyebrow="One spine, five shapes"
        title="The same backbone, shaped to your floor."
        lede="Identity, audit, and observability ship with every system we build. Pick an industry and watch what changes — and what never does."
      />

      {/* Industry tabs */}
      <div
        role="tablist"
        aria-label="Industry"
        className="mt-12 flex flex-wrap justify-center gap-2"
      >
        {INDUSTRIES.map((ind) => {
          const selected = ind.id === active.id;
          return (
            <button
              key={ind.id}
              role="tab"
              aria-selected={selected}
              aria-controls="configurator-panel"
              onClick={() => setActive(ind)}
              className={cn(
                "relative min-h-[44px] cursor-pointer rounded-full px-5 text-sm font-medium",
                "transition-colors duration-200",
                selected ? "text-white" : "text-muted hover:text-ink"
              )}
            >
              {/* Active pill slides between tabs via shared layoutId. */}
              {selected && (
                <motion.span
                  layoutId="configurator-tab-pill"
                  transition={{ type: "spring", stiffness: 250, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-accent shadow-[0_8px_24px_-8px_var(--color-accent)]"
                />
              )}
              <span className="relative z-10">{ind.label}</span>
            </button>
          );
        })}
      </div>

      <div
        id="configurator-panel"
        role="tabpanel"
        className="mx-auto mt-10 grid max-w-5xl gap-6 lg:grid-cols-[1.5fr_1fr]"
      >
        {/* Module board */}
        <LayoutGroup>
          <div className="border-gradient glass rounded-[--radius-panel] bg-surface/30 p-6 after:border-gradient-after sm:p-8">
            <p className="text-xs font-medium tracking-[0.15em] text-subtle uppercase">
              Platform modules
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {/* Industry-specific modules swap in and out… */}
              <AnimatePresence mode="popLayout" initial={false}>
                {active.modules.map((mod) => (
                  <motion.span
                    key={mod}
                    layout
                    initial={{ opacity: 0, scale: 0.85, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.85, y: -8 }}
                    transition={{ duration: 0.35, ease: EASE_EXPO_OUT }}
                    className="inline-flex items-center gap-2 rounded-xl bg-accent/10 px-4 py-2.5 text-sm font-medium text-accent-ink ring-1 ring-accent/25"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {mod}
                  </motion.span>
                ))}
              </AnimatePresence>

              {/* …while the shared spine stays put (layout-animated, so it
                  glides when the row reflows around new neighbours). */}
              {SHARED.map((mod) => (
                <motion.span
                  key={mod}
                  layout
                  layoutId={`shared-${mod}`}
                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-wash/[0.04] px-4 py-2.5 text-sm font-medium text-muted ring-1 ring-line"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  {mod}
                </motion.span>
              ))}
            </div>
            <p className="mt-6 flex items-center gap-4 border-t border-line pt-5 text-xs text-subtle">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" /> shaped to
                you
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-success" /> every
                build
              </span>
            </p>
          </div>
        </LayoutGroup>

        {/* Requirements ledger */}
        <div className="border-gradient glass rounded-[--radius-panel] bg-surface/30 p-6 after:border-gradient-after sm:p-8">
          <p className="text-xs font-medium tracking-[0.15em] text-subtle uppercase">
            What we&apos;d scope first
          </p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.dl
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE_EXPO_OUT }}
              className="mt-5 flex flex-col"
            >
              {active.ledger.map(([label, value], i) => (
                <div
                  key={label}
                  className={cn(
                    "flex items-baseline justify-between gap-4 py-3",
                    i > 0 && "border-t border-line"
                  )}
                >
                  <dt className="text-xs text-subtle">{label}</dt>
                  <dd className="text-right font-mono text-xs font-medium text-ink">
                    {value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
