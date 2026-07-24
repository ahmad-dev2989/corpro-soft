import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected engagements: healthcare platforms, POS systems, restaurant operations, and HR software shipped to production.",
};

/**
 * PLACEHOLDER CASE STUDIES — illustrative engagements written to show the
 * layout. Replace with real, client-approved case studies before launch.
 */
const CASES = [
  {
    client: "Meridian Health",
    sector: "Healthcare",
    title: "Patient intake platform for a 14-clinic network",
    summary:
      "Replaced a paper-and-fax intake flow with a FHIR-native platform. Intake time down 34%, zero audit findings in the first compliance cycle.",
    metrics: [
      ["-34%", "intake time"],
      ["14", "clinics live"],
      ["0", "audit findings"],
    ],
    image: {
      src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1400&q=80",
      alt: "Clinician using a tablet in a medical setting",
    },
  },
  {
    client: "Northgate Retail",
    sector: "Point of Sale",
    title: "Offline-first POS across 60 stores",
    summary:
      "A transaction engine that keeps selling through outages and reconciles automatically. Survived a regional network failure in week two — no lost sales.",
    metrics: [
      ["60", "stores"],
      ["0", "lost transactions"],
      ["99.98%", "uptime"],
    ],
    image: {
      src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80",
      alt: "Card payment at a retail counter",
    },
  },
  {
    client: "Sable & Co",
    sector: "Restaurant",
    title: "Unified ops for a growing restaurant group",
    summary:
      "Kitchen display, table management, and delivery integration in one system. Food cost variance visible per-location for the first time.",
    metrics: [
      ["9", "locations"],
      ["-11%", "food cost variance"],
      ["1", "system of record"],
    ],
    image: {
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80",
      alt: "Modern restaurant interior at service time",
    },
  },
  {
    client: "Kestrel Group",
    sector: "HR",
    title: "Payroll and onboarding for a 2,000-person workforce",
    summary:
      "Multi-jurisdiction payroll with document workflows that cut onboarding from nine days to two. HR runs it without engineering support.",
    metrics: [
      ["2,000+", "employees"],
      ["9→2", "days to onboard"],
      ["3", "jurisdictions"],
    ],
    image: {
      src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1400&q=80",
      alt: "Team collaborating around a table in an office",
    },
  },
];

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title={
          <>
            Systems that are still
            <br />
            <span className="text-gradient">running today.</span>
          </>
        }
        lede="Engagement summaries below are illustrative placeholders pending client approval — the shape of the work is real, the names and numbers await sign-off."
      />

      <div className="px-6 pb-24">
        <RevealGroup
          stagger={0.1}
          className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2"
        >
          {CASES.map((c) => (
            <RevealItem key={c.client} className="h-full">
              <TiltCard className="h-full">
                <article className="flex h-full flex-col">
                  <div className="relative overflow-hidden">
                    <Image
                      src={c.image.src}
                      alt={c.image.alt}
                      width={1400}
                      height={800}
                      className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      sizes="(min-width: 768px) 45vw, 90vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full bg-base/80 px-3 py-1 text-xs font-medium text-accent-ink">
                      {c.sector}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <span className="text-xs tracking-[0.15em] text-subtle uppercase">
                      {c.client}
                    </span>
                    <h2 className="mt-2 text-xl font-semibold">{c.title}</h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {c.summary}
                    </p>

                    <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-5">
                      {c.metrics.map(([value, label]) => (
                        <div key={label}>
                          <dt className="sr-only">{label}</dt>
                          <dd className="text-lg font-semibold text-accent-ink">
                            {value}
                          </dd>
                          <dd className="mt-0.5 text-[11px] text-subtle">
                            {label}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </article>
              </TiltCard>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-20 flex flex-col items-center gap-4 text-center">
          <p className="max-w-md text-muted">
            Detailed case studies — architecture, trade-offs, and numbers — are
            available under NDA.
          </p>
          <Button href="/contact" size="lg" magnetic>
            Request a case study
          </Button>
        </Reveal>
      </div>
    </>
  );
}
