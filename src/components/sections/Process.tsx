"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "@/components/ui/Section";

const STEPS = [
  {
    n: "01",
    title: "Discover",
    body: "We embed with the people who will actually use the system — floor staff, clinicians, back office — and map the workflow as it is, not as the org chart says it is.",
    artifacts: ["Workflow map", "Compliance surface", "Failure-mode inventory"],
  },
  {
    n: "02",
    title: "Architect",
    body: "System design happens in the open: data model, integration boundaries, and the degraded-mode behaviour for every dependency that can fail. You review it before we write code.",
    artifacts: ["Architecture doc", "Data model", "Integration contracts"],
  },
  {
    n: "03",
    title: "Build",
    body: "A working slice ships in weeks, not quarters — real software on real data, demoed every week. Scope is negotiated against evidence instead of a stale spec.",
    artifacts: ["Weekly demos", "CI/CD from day one", "Working slice in ~4 wks"],
  },
  {
    n: "04",
    title: "Operate",
    body: "Launch is the midpoint. We run the system with your team, instrument it, and hand over runbooks and code your engineers can own without us.",
    artifacts: ["Runbooks", "Observability", "Full handover"],
  },
];

/**
 * "How we ship" — pinned horizontal scroll sequence.
 *
 * Desktop: the section pins while vertical scroll scrubs the card track
 * horizontally (translate-only, so it composites). A progress line fills
 * in lockstep because it's driven by the same tween's onUpdate.
 *
 * Mobile and reduced-motion get a plain vertical stack — pinning on touch
 * fights the thumb, and hijacked scroll is exactly what reduced-motion
 * users opted out of. gsap.matchMedia handles setup/teardown per query.
 */
export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1024px)",
        noReduce: "(prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        if (!ctx.conditions?.desktop || !ctx.conditions?.noReduce) return;
        const track = trackRef.current;
        const section = sectionRef.current;
        if (!track || !section) return;

        const distance = () => track.scrollWidth - window.innerWidth;

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative overflow-hidden py-24 md:py-32 lg:flex lg:min-h-screen lg:flex-col lg:justify-center"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            align="left"
            eyebrow="How we ship"
            title="Four phases. No black box."
          />
          {/* Progress line — filled by the ScrollTrigger's onUpdate. */}
          <div className="hidden h-px w-48 overflow-hidden rounded bg-line lg:block">
            <div
              ref={progressRef}
              className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-accent to-violet"
            />
          </div>
        </div>
      </div>

      {/* Card track. Desktop: single row translated by GSAP; below lg it
          wraps into a normal vertical stack. */}
      <div className="mt-14 lg:mt-16">
        <div
          ref={trackRef}
          className="flex flex-col gap-4 px-6 lg:w-max lg:flex-row lg:gap-6 lg:pr-[38vw] lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:will-change-transform"
        >
          {STEPS.map((step) => (
            <article
              key={step.n}
              className="border-gradient glass relative shrink-0 rounded-[--radius-panel] bg-surface/60 p-8 after:border-gradient-after md:p-10 lg:w-[560px]"
            >
              <span className="text-gradient font-mono text-5xl font-semibold md:text-6xl">
                {step.n}
              </span>
              <h3 className="mt-6 text-2xl font-semibold">{step.title}</h3>
              <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-muted">
                {step.body}
              </p>
              <ul className="mt-7 flex flex-wrap gap-2">
                {step.artifacts.map((a) => (
                  <li
                    key={a}
                    className="rounded-full bg-wash/[0.04] px-3.5 py-1.5 text-xs font-medium text-accent-ink ring-1 ring-line"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
