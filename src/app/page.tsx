import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { Process } from "@/components/sections/Process";
import { Blueprint } from "@/components/sections/Blueprint";
import { Configurator } from "@/components/sections/Configurator";
import { Stats } from "@/components/sections/Stats";
import { WhyUs } from "@/components/sections/WhyUs";
import { SecurityPosture } from "@/components/sections/SecurityPosture";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { FAQ_ITEMS } from "@/lib/faq";
import { FinalCTA } from "@/components/sections/FinalCTA";

/** FAQPage structured data — mirrors the visible FAQ exactly. */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero />
      <Services />
      <ProductShowcase />
      <Process />
      <Blueprint />
      <Configurator />
      <Stats />
      <WhyUs />
      <SecurityPosture />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </>
  );
}
