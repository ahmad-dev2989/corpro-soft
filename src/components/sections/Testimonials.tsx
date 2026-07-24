import { Section, SectionHeader } from "@/components/ui/Section";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

/**
 * PLACEHOLDER TESTIMONIALS.
 *
 * These are illustrative copy written to show the layout — they are not real
 * quotes from real people. Replace every entry with attributed, approved
 * quotes before this page goes public.
 */
const QUOTES = [
  {
    quote:
      "They rebuilt our scheduling layer around how our clinics actually run, not how the last vendor assumed they did. Intake time dropped by a third in the first quarter.",
    name: "Placeholder Name",
    role: "Director of Operations",
    company: "Meridian Health",
  },
  {
    quote:
      "The offline handling is the part that sold us. Our terminals kept taking payments through a two-hour outage and reconciled cleanly when the network came back.",
    name: "Placeholder Name",
    role: "VP Engineering",
    company: "Northgate Retail",
  },
  {
    quote:
      "We got the repository, the runbooks, and a team that could actually operate it. That handover was the most professional part of the engagement.",
    name: "Placeholder Name",
    role: "CTO",
    company: "Volta Labs",
  },
];

export function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeader
        eyebrow="Client feedback"
        title="Judged on what happens after launch."
        lede="Placeholder quotes shown below — pending client approval."
      />

      <RevealGroup
        stagger={0.1}
        delayChildren={0.1}
        className="mt-16 grid gap-4 md:grid-cols-3"
      >
        {QUOTES.map((q, i) => (
          <RevealItem key={i} className="h-full">
            <figure className="border-gradient glass flex h-full flex-col rounded-[--radius-card] bg-surface/50 p-7 after:border-gradient-after">
              <svg
                className="h-6 w-6 text-accent/40"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M9.5 4C6 4 3 7 3 10.5c0 3 2 5.5 5 5.5.3 0 .6 0 .9-.1C8.2 18 6.5 19.4 4.5 20l.8 1.5C9.6 20 12 16.4 12 11.5 12 7.2 11 4 9.5 4Zm10 0C16 4 13 7 13 10.5c0 3 2 5.5 5 5.5.3 0 .6 0 .9-.1-.7 2.1-2.4 3.5-4.4 4.1l.8 1.5c4.3-1.5 6.7-5.1 6.7-10 0-4.3-1-7.5-2.5-7.5Z" />
              </svg>
              <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-muted">
                {q.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-5">
                <div className="text-sm font-medium text-ink">{q.name}</div>
                <div className="mt-0.5 text-xs text-subtle">
                  {q.role}, {q.company}
                </div>
              </figcaption>
            </figure>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
