import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of the Corpro Soft website.",
  robots: { index: false },
};

/**
 * PLACEHOLDER legal copy — must be replaced by counsel-reviewed text
 * before launch.
 */
export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Service" lede="Placeholder draft — pending legal review. Last updated July 2026." />
      <div className="mx-auto max-w-2xl px-6 pb-28">
        <div className="space-y-10 leading-relaxed text-muted [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-ink">
          <section>
            <h2>Use of this site</h2>
            <p className="mt-3">
              This website presents Corpro Soft&apos;s services and is provided
              for informational purposes. Content may change without notice and
              does not constitute a binding offer.
            </p>
          </section>
          <section>
            <h2>Engagements</h2>
            <p className="mt-3">
              Software engagements are governed by individually negotiated
              agreements — statements of work, master service agreements, and
              where applicable, data processing agreements. Nothing on this
              site overrides those documents.
            </p>
          </section>
          <section>
            <h2>Contact</h2>
            <p className="mt-3">
              Questions about these terms:{" "}
              <a href="mailto:support@corprosoft.com" className="text-accent-ink underline decoration-line underline-offset-4">
                support@corprosoft.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
