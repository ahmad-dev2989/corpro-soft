import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { MockGlow } from "@/components/mocks/WindowFrame";
import { SERVICE_MOCKS } from "@/components/mocks/ServiceMocks";
import { SERVICES } from "@/lib/services";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Healthcare systems, POS, restaurant management, HR platforms, and bespoke custom software — engineered for regulated, high-stakes operations.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Deep in five domains.
            <br />
            <span className="text-gradient">Dilettante in none.</span>
          </>
        }
        lede="Each practice runs on the same engineering standard: compliance designed in, failure modes specified up front, and code your team ends up owning."
      />

      <div className="px-6 pb-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-24 md:gap-32">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            const Mock = SERVICE_MOCKS[service.slug];
            const reversed = i % 2 === 1;
            return (
              <section
                key={service.slug}
                id={service.slug}
                className="scroll-mt-28"
              >
                <div
                  className={cn(
                    "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
                    reversed && "lg:[direction:rtl]"
                  )}
                >
                  {/* [direction:ltr] restores text flow inside the rtl trick
                      used to alternate column order without duplicate markup. */}
                  <Reveal className="lg:[direction:ltr]">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent-ink ring-1 ring-accent/20">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    </span>
                    <h2 className="mt-6 text-3xl font-semibold md:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-accent-ink/80">{service.tagline}</p>
                    <p className="mt-5 max-w-prose leading-relaxed text-muted">
                      {service.description}
                    </p>

                    <RevealGroup
                      stagger={0.06}
                      className="mt-8 grid gap-3 sm:grid-cols-2"
                    >
                      {service.features.map((f) => (
                        <RevealItem key={f}>
                          <div className="flex items-start gap-2.5 rounded-xl bg-wash/[0.03] px-4 py-3 ring-1 ring-line">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-success"
                              strokeWidth={2}
                              aria-hidden
                            />
                            <span className="text-sm text-muted">{f}</span>
                          </div>
                        </RevealItem>
                      ))}
                    </RevealGroup>
                  </Reveal>

                  {/* Code-built product mock — a plausible slice of the
                      actual system instead of stock photography. */}
                  <Reveal delay={0.12} className="lg:[direction:ltr]">
                    <div className="relative">
                      <MockGlow />
                      <div className="relative">
                        <Mock />
                      </div>
                    </div>
                  </Reveal>
                </div>
              </section>
            );
          })}
        </div>

        <Reveal className="mx-auto mt-24 flex max-w-6xl flex-col items-center gap-4 rounded-[--radius-panel] border border-line bg-surface/50 px-8 py-14 text-center md:mt-32">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Not sure which bucket you fall into?
          </h2>
          <p className="max-w-xl text-muted">
            Most of our best work started as &ldquo;none of the above.&rdquo;
            Describe the operation and we&apos;ll tell you what we&apos;d build.
          </p>
          <div className="mt-4">
            <Button href="/contact" size="lg" magnetic>
              Talk to an engineer
            </Button>
          </div>
        </Reveal>
      </div>
    </>
  );
}
