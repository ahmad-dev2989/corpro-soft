import { Section } from "@/components/ui/Section";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";

/** Placeholder figures — replace with audited numbers before launch. */
const STATS = [
  { value: 12, suffix: "+", label: "Years building regulated systems" },
  { value: 60, suffix: "+", label: "Platforms shipped to production" },
  { value: 99.98, suffix: "%", label: "Median uptime across deployments", decimals: 2 },
  { value: 4, suffix: " wks", label: "Typical time to first working slice" },
];

export function Stats() {
  return (
    <Section className="py-20 md:py-24">
      <RevealGroup
        stagger={0.1}
        className="border-gradient glass grid grid-cols-2 gap-y-12 rounded-[--radius-panel] bg-surface/40 px-6 py-14 after:border-gradient-after md:grid-cols-4 md:px-10"
      >
        {STATS.map((s) => (
          <RevealItem key={s.label} className="text-center">
            <div className="text-4xl font-semibold tracking-tight md:text-5xl">
              <span className="text-gradient">
                <Counter
                  value={s.value}
                  suffix={s.suffix}
                  decimals={s.decimals ?? 0}
                />
              </span>
            </div>
            <p className="mx-auto mt-3 max-w-[18ch] text-sm text-muted">
              {s.label}
            </p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
