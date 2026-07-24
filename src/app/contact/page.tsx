import type { Metadata } from "next";
import { Mail, Clock, MapPin } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { LinkedInIcon, GitHubIcon, XIcon } from "@/components/ui/BrandIcons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a technical consult with Corpro Soft — the engineers who would build your system, not a sales team.",
};

const CHANNELS = [
  {
    icon: Mail,
    label: "Email",
    value: "support@corprosoft.com",
    href: "mailto:support@corprosoft.com",
  },
  {
    icon: Clock,
    label: "Response time",
    value: "Within one business day",
  },
  {
    icon: MapPin,
    label: "Working hours",
    value: "Mon–Fri, 9:00–18:00 (PKT)",
  },
];

const SOCIALS = [
  { label: "LinkedIn", href: "https://linkedin.com/company/corprosoft", icon: LinkedInIcon },
  { label: "GitHub", href: "https://github.com/corprosoft", icon: GitHubIcon },
  { label: "X", href: "https://x.com/corprosoft", icon: XIcon },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Talk to the people who&apos;d
            <br />
            <span className="text-gradient">actually build it.</span>
          </>
        }
        lede="A 30-minute technical consult, no sales deck. Tell us what the system has to do and we'll tell you how we'd approach it."
      />

      <div className="px-6 pb-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          {/* Info column */}
          <Reveal>
            <div className="flex flex-col gap-8 lg:sticky lg:top-32">
              <div className="flex flex-col gap-5">
                {CHANNELS.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-wash/[0.04] text-accent-ink ring-1 ring-line">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
                    </span>
                    <div>
                      <div className="text-xs tracking-[0.15em] text-subtle uppercase">
                        {label}
                      </div>
                      {href ? (
                        <a
                          href={href}
                          className="mt-1 block font-medium text-ink transition-colors hover:text-accent-ink"
                        >
                          {value}
                        </a>
                      ) : (
                        <div className="mt-1 font-medium text-ink">{value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-line pt-6">
                <div className="text-xs tracking-[0.15em] text-subtle uppercase">
                  Elsewhere
                </div>
                <div className="mt-3 flex gap-3">
                  {SOCIALS.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center rounded-xl bg-wash/[0.04] text-muted ring-1 ring-line transition-colors duration-200 hover:text-ink hover:ring-line-strong"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>

              <p className="rounded-xl bg-wash/[0.03] p-4 text-xs leading-relaxed text-subtle ring-1 ring-line">
                Working on something sensitive? Say so in your first message —
                we&apos;re used to signing NDAs before hearing specifics.
              </p>
            </div>
          </Reveal>

          {/* Form column */}
          <Reveal delay={0.12}>
            <div className="border-gradient glass rounded-[--radius-panel] bg-surface/40 p-6 after:border-gradient-after md:p-10">
              <h2 className="text-xl font-semibold">Start the conversation</h2>
              <p className="mt-2 mb-8 text-sm text-muted">
                Three fields and a description. We read every one.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
