import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { SERVICES } from "@/lib/services";

/**
 * Services overview. Five cards on a 6-col grid: the first two span 3
 * columns each and the last three span 2 — an asymmetric layout that avoids
 * the dead cell a plain 3-col grid leaves with five items.
 */
export function Services() {
  return (
    <Section id="services">
      <SectionHeader
        eyebrow="What we build"
        title="Five practices. One engineering standard."
        lede="We work in the domains where software failure has consequences — patient care, payments, payroll. The bar is the same in each."
      />

      <RevealGroup
        stagger={0.08}
        delayChildren={0.1}
        className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-6"
      >
        {SERVICES.map((service, i) => {
          const Icon = service.icon;
          // First two cards are wide (3/6), remaining three are narrow (2/6).
          const wide = i < 2;
          return (
            <RevealItem
              key={service.slug}
              className={wide ? "md:col-span-3" : "md:col-span-2"}
            >
              <TiltCard className="h-full">
                <Link
                  href={`/services#${service.slug}`}
                  className="flex h-full flex-col p-7"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent-ink ring-1 ring-accent/20">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </span>

                  <h3 className="mt-5 text-xl font-semibold">{service.title}</h3>
                  <p className="mt-1 text-sm text-accent-ink/80">
                    {service.tagline}
                  </p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink">
                    Learn more
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </Link>
              </TiltCard>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
