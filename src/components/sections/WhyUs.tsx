import { ShieldCheck, GitBranch, Gauge, HandshakeIcon } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { TerminalMock } from "@/components/mocks/TerminalMock";
import { MockGlow } from "@/components/mocks/WindowFrame";

const REASONS = [
  {
    icon: ShieldCheck,
    title: "Compliance is a design input",
    body: "HIPAA, PCI-DSS, SOC 2 — we architect around your regulatory surface from day one. Retrofitting compliance costs more than building for it.",
  },
  {
    icon: GitBranch,
    title: "You own the code",
    body: "No proprietary runtime, no licence hostage-taking. You get the repository, the documentation, and a team that can run it without us.",
  },
  {
    icon: Gauge,
    title: "Built for the bad day",
    body: "Systems are designed against failure modes, not the happy path. Offline behaviour, degraded modes, and recovery are specified up front.",
  },
  {
    icon: HandshakeIcon,
    title: "Senior engineers, directly",
    body: "The people who scope your system are the people who build it. No handoff to an offshore team you never met.",
  },
];

export function WhyUs() {
  return (
    <Section id="why-us">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader
            align="left"
            eyebrow="Why Corpro Soft"
            title="Most enterprise software fails for boring reasons."
            lede="Not exotic technical problems — mismatched process, ignored edge cases, and compliance bolted on at the end. We build for those first."
          />
          {/* A release the way we actually run one. */}
          <Reveal delay={0.15} className="relative mt-10 hidden lg:block">
            <MockGlow />
            <div className="relative">
              <TerminalMock
                title="corpro — release"
                lines={[
                  { text: "corpro release --service intake-api", tone: "cmd" },
                  { text: "✓ contract tests green (94/94)", tone: "ok" },
                  { text: "✓ degraded-mode drill passed", tone: "ok" },
                  { text: "→ canary 5% · p99 41ms · errors 0.00%", tone: "info" },
                  { text: "✓ promoted · rollback point pinned", tone: "ok" },
                  { text: "audit trail written · change #482", tone: "dim" },
                ]}
              />
            </div>
          </Reveal>
        </div>

        <RevealGroup stagger={0.1} className="flex flex-col gap-px">
          {REASONS.map(({ icon: Icon, title, body }) => (
            <RevealItem key={title}>
              {/* Hairline separators instead of boxes — lighter, and lets the
                  aurora read through the section. */}
              <div className="group border-t border-line py-8 transition-colors duration-300 hover:border-line-strong">
                <div className="flex gap-5">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-wash/[0.04] text-accent-ink ring-1 ring-line transition-colors duration-300 group-hover:bg-accent/10 group-hover:ring-accent/25">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-medium">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {body}
                    </p>
                  </div>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
