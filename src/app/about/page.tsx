import type { Metadata } from "next";
import Image from "next/image";
import { Compass, Scale, Wrench, Eye } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Corpro Soft is a custom enterprise software firm building healthcare, POS, restaurant, and HR systems for regulated, high-stakes operations.",
};

const VALUES = [
  {
    icon: Compass,
    title: "Workflow first",
    body: "We design from how your people actually work — not from a feature list. The org chart lies; the floor doesn't.",
  },
  {
    icon: Scale,
    title: "Compliance as craft",
    body: "Audit trails, access control, and data handling are architecture, not paperwork. We treat the regulator as a user.",
  },
  {
    icon: Wrench,
    title: "Boring where it counts",
    body: "Proven technology at the core, novelty only at the edges. Your payroll doesn't need to be an experiment.",
  },
  {
    icon: Eye,
    title: "Nothing behind the curtain",
    body: "You see the repository, the backlog, and the demo every week. If it's going sideways, you know before we've spent your money.",
  },
];

/** Placeholder team — swap names, roles, and photos before launch. */
const TEAM = [
  { name: "Placeholder Name", role: "Founder & Principal Engineer", initials: "PN" },
  { name: "Placeholder Name", role: "Head of Delivery", initials: "PN" },
  { name: "Placeholder Name", role: "Healthcare Practice Lead", initials: "PN" }
];

const OFFICE_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    alt: "Engineering team collaborating at a shared desk",
  },
  {
    src: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
    alt: "Developers pairing on code in a dark office",
  }
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Built by engineers who have
            <br />
            <span className="text-gradient">carried the pager.</span>
          </>
        }
        lede="Corpro Soft exists because we kept watching good operations get bent around bad software. We build the other way round."
      />

      {/* Story */}
      <Section className="pt-4 md:pt-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <Reveal>
            <h2 className="text-2xl font-semibold md:text-3xl">
              The story so far
            </h2>
            <div className="mt-6 space-y-5 leading-relaxed text-muted">
              <p>
                We started as the engineers on the other side of the table —
                running clinical systems, store fleets, and payroll platforms
                that someone else had built and left behind. We learned what
                enterprise software looks like at 2 a.m. when the sync queue is
                stuck and the vendor&apos;s support line is closed.
              </p>
              <p>
                Corpro Soft was founded on a simple bet: teams that have
                operated these systems build better ones. Every practice we run
                — healthcare, POS, restaurant, HR, and bespoke platforms —
                started with an engineer who had lived inside that domain&apos;s
                failure modes.
              </p>
              <p>
                Today we ship systems for organisations where software failure
                has real consequences, and we stay accountable for them after
                launch. The measure we care about is unglamorous: how rarely
                anyone has to think about us once the system is theirs.
              </p>
            </div>
          </Reveal>

          {/* Photo stack */}
          <RevealGroup stagger={0.12} className="flex flex-col gap-4">
            {OFFICE_IMAGES.map((img, i) => (
              <RevealItem key={img.src}>
                <div
                  className={`border-gradient relative overflow-hidden rounded-[--radius-card] after:border-gradient-after ${
                    i === 1 ? "lg:translate-x-8" : ""
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={1200}
                    height={675}
                    className="aspect-video w-full object-cover"
                    sizes="(min-width: 1024px) 35vw, 90vw"
                  />
                  <div className="absolute inset-0 bg-accent/10 mix-blend-overlay" />
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* Values */}
      <Section>
        <SectionHeader
          eyebrow="What we optimise for"
          title="Four commitments, kept boringly."
        />
        <RevealGroup
          stagger={0.08}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {VALUES.map(({ icon: Icon, title, body }) => (
            <RevealItem key={title} className="h-full">
              <TiltCard className="h-full">
                <div className="flex h-full flex-col p-7">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent-ink ring-1 ring-accent/20">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
                  </span>
                  <h3 className="mt-5 font-semibold">{title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {body}
                  </p>
                </div>
              </TiltCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Team */}
      <Section>
        <SectionHeader
          eyebrow="The team"
          title="Small by design."
          lede="Placeholder roster — names and photos to come. The structure is real: every engagement is led by a practice lead who writes code."
        />
        <RevealGroup
          stagger={0.06}
          className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3"
        >
          {TEAM.map((member, i) => (
            <RevealItem key={i}>
              <div className="flex flex-col items-center rounded-[--radius-card] border border-line bg-surface/50 px-4 py-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent/30 to-violet/30 text-lg font-semibold text-ink ring-1 ring-line-strong">
                  {member.initials}
                </span>
                <span className="mt-4 text-sm font-medium">{member.name}</span>
                <span className="mt-1 text-xs text-subtle">{member.role}</span>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-16 flex justify-center">
          <Button href="/contact" size="lg" magnetic>
            Work with us
          </Button>
        </Reveal>
      </Section>
    </>
  );
}
