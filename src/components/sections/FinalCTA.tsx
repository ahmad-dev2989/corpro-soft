import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Aurora } from "@/components/ui/Aurora";
import { MorphWord } from "@/components/ui/MorphWord";

export function FinalCTA() {
  return (
    <Section className="relative overflow-hidden">
      {/* Reuses the hero's aurora, scaled down and dimmed — bookends the page
          without competing with the hero for attention. */}
      <div className="absolute inset-0 opacity-60">
        <Aurora />
      </div>

      <div className="relative z-10 flex flex-col items-center py-8 text-center">
        <Reveal>
          <h2 className="max-w-3xl text-4xl font-semibold md:text-5xl">
            Tell us what your{" "}
            <MorphWord
              words={["system", "clinic", "store", "kitchen", "payroll"]}
              className="text-gradient"
            />{" "}
            has to do.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-xl text-lg text-muted">
            A 30-minute technical consult with the engineers who would build it.
            No sales deck, no discovery fee.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <Button href="/contact" size="lg" magnetic>
              Book a technical consult
            </Button>
            <Button href="mailto:support@corprosoft.com" variant="ghost" size="lg">
              support@corprosoft.com
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
