import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Standard section shell. Owns vertical rhythm and max-width so individual
 * sections never hand-roll their own spacing (which is how a design system
 * drifts).
 */
export function Section({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      // scroll-mt clears the fixed navbar when an #anchor is targeted,
      // otherwise the heading lands underneath it.
      className={cn("relative scroll-mt-28 px-6 py-24 md:py-32", className)}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

/** Eyebrow + heading + optional lede. Centred by default. */
export function SectionHeader({
  eyebrow,
  title,
  lede,
  align = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center" : "items-start text-left"
      )}
    >
      <Reveal>
        <span className="text-xs font-medium tracking-[0.2em] text-accent-ink uppercase">
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold md:text-4xl">
          {title}
        </h2>
      </Reveal>
      {lede && (
        <Reveal delay={0.16}>
          <p
            className={cn(
              "mt-5 max-w-2xl text-lg text-muted",
              align === "center" && "mx-auto"
            )}
          >
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  );
}
