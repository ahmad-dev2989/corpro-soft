import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Corpro Soft handles personal data.",
  robots: { index: false },
};

/**
 * PLACEHOLDER legal copy — must be replaced by counsel-reviewed text
 * before launch. Structured so real sections can drop straight in.
 */
export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" lede="Placeholder draft — pending legal review. Last updated July 2026." />
      <div className="mx-auto max-w-2xl px-6 pb-28">
        <div className="space-y-10 leading-relaxed text-muted [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-ink">
          <section>
            <h2>What we collect</h2>
            <p className="mt-3">
              When you contact us we receive the details you choose to send —
              typically your name, work email, company, and a description of
              your project. We do not run third-party advertising trackers on
              this site.
            </p>
          </section>
          <section>
            <h2>How we use it</h2>
            <p className="mt-3">
              To respond to your inquiry, scope potential work, and maintain
              our business relationship. We do not sell personal data, and we
              do not add you to marketing lists you didn&apos;t ask for.
            </p>
          </section>
          <section>
            <h2>Retention & your rights</h2>
            <p className="mt-3">
              Inquiry correspondence is retained for as long as a business
              relationship is active or reasonably prospective. Email{" "}
              <a href="mailto:support@corprosoft.com" className="text-accent-ink underline decoration-line underline-offset-4">
                support@corprosoft.com
              </a>{" "}
              to request access to, correction of, or deletion of your data.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
