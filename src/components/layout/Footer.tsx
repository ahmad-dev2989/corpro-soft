import Link from "next/link";
import { LinkedInIcon, GitHubIcon, XIcon } from "@/components/ui/BrandIcons";
import { SERVICES } from "@/lib/services";

/** TODO: point these at the real company profiles before launch. */
const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/corprosoft",
    icon: LinkedInIcon,
  },
  { label: "GitHub", href: "https://github.com/corprosoft", icon: GitHubIcon },
  { label: "X", href: "https://x.com/corprosoft", icon: XIcon },
];

const COMPANY = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line px-6 pt-20 pb-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="text-[15px] font-semibold tracking-tight">
              Corpro<span className="text-accent-ink">Soft</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-subtle">
              Custom enterprise software for regulated, high-stakes operations.
            </p>
            <a
              href="mailto:support@corprosoft.com"
              className="mt-4 inline-block text-sm text-muted transition-colors hover:text-ink"
            >
              support@corprosoft.com
            </a>
          </div>

          <FooterCol title="Services">
            {SERVICES.map((s) => (
              <FooterLink key={s.slug} href={`/services#${s.slug}`}>
                {s.title}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Company">
            {COMPANY.map((c) => (
              <FooterLink key={c.href} href={c.href}>
                {c.label}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Elsewhere">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              </li>
            ))}
          </FooterCol>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-xs text-subtle sm:flex-row">
          <p>© {new Date().getFullYear()} Corpro Soft. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-muted">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-muted">
              Terms
            </Link>
          </div>
        </div>
      </div>

      {/* Watermark wordmark — enormous, almost invisible, cropped by the
          page edge. Pure text: costs nothing, reads as confidence. */}
      <div
        aria-hidden
        className="pointer-events-none -mb-8 flex justify-center overflow-hidden select-none md:-mb-14"
      >
        <span className="text-gradient -mb-[0.32em] text-[21vw] leading-none font-bold tracking-tight whitespace-nowrap opacity-[0.05]">
          CorproSoft
        </span>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-xs font-medium tracking-[0.15em] text-ink uppercase">
        {title}
      </h3>
      <ul className="mt-4 flex flex-col gap-1">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="inline-flex min-h-[44px] items-center text-sm text-muted transition-colors hover:text-ink"
      >
        {children}
      </Link>
    </li>
  );
}
