import {
  Lock,
  KeyRound,
  HeartPulse,
  CreditCard,
  ArchiveRestore,
  PackageCheck,
} from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

/* ============================================================
   SECURITY POSTURE — the section a security reviewer screenshots.

   Liquid gradient blobs morph slowly behind a grid of glass cards;
   the glass needs something moving underneath to read as glass, and
   the blobs need the cards to give their motion a purpose.

   Wording is deliberate: these are engineering practices we build to,
   not certifications we hold on the client's behalf. Don't "upgrade"
   the copy to claims like "SOC 2 certified" — that's an audit
   outcome, not a website decision.
   ============================================================ */

const PRACTICES = [
  {
    icon: Lock,
    title: "Encryption everywhere",
    body: "TLS 1.3 in transit, AES-256 at rest, managed keys with rotation. Plaintext PHI or PANs never touch a disk.",
  },
  {
    icon: KeyRound,
    title: "Access & audit",
    body: "Role-based access with least privilege, append-only audit trails, and session logging a reviewer can replay.",
  },
  {
    icon: HeartPulse,
    title: "HIPAA-ready architecture",
    body: "PHI isolation, BAA-compatible hosting patterns, and access logging designed for OCR audit requests.",
  },
  {
    icon: CreditCard,
    title: "PCI scope, minimised",
    body: "Tokenisation from the terminal onward — raw card numbers never enter systems you have to defend.",
  },
  {
    icon: ArchiveRestore,
    title: "Tested recovery",
    body: "Automated backups with rehearsed restores, and RPO/RTO targets written into the architecture doc.",
  },
  {
    icon: PackageCheck,
    title: "Supply-chain hygiene",
    body: "Pinned dependencies, SBOMs on request, and signed builds — you know exactly what's running.",
  },
];

export function SecurityPosture() {
  return (
    <Section id="security" className="overflow-hidden">
      {/* Morphing liquid masses behind the glass grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="blob absolute top-[10%] left-[8%] h-[420px] w-[420px] bg-gradient-to-br from-accent/25 to-violet/15 blur-[70px]" />
        <div
          className="blob absolute right-[5%] bottom-[5%] h-[380px] w-[380px] bg-gradient-to-tl from-violet/20 to-accent-deep/20 blur-[80px]"
          style={{ animationDelay: "-9s", animationDuration: "22s" }}
        />
      </div>

      <div className="relative">
        <SectionHeader
          eyebrow="Security posture"
          title="Built to pass security review."
          lede="When your security team sends the questionnaire, these are the answers already in the architecture — practices we engineer to on every build, with evidence to show for it."
        />

        <RevealGroup
          stagger={0.07}
          className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PRACTICES.map(({ icon: Icon, title, body }) => (
            <RevealItem key={title} className="h-full">
              {/* glass-blur is earned here: the morphing blobs behind these
                  cards are what the blur refracts. Keep it nowhere else
                  in this section. */}
              <div className="glass glass-blur border-gradient h-full rounded-[--radius-card] bg-surface/25 p-6 after:border-gradient-after">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-wash/[0.05] text-accent-ink ring-1 ring-line">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
                </span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mx-auto mt-10 max-w-xl text-center text-xs leading-relaxed text-subtle">
          Practices we build to on every engagement. Formal certification (SOC 2,
          ISO 27001) is scoped per project with your compliance team.
        </p>
      </div>
    </Section>
  );
}
