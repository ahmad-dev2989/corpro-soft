import { cn } from "@/lib/utils";

/**
 * Shared chrome for every code-built product mock: window dots, address
 * pill, dark panel.
 *
 * `data-theme="dark"` pins the whole subtree to dark tokens even when the
 * site is in light mode — the mocks are product shots, and a dark panel on
 * a light page reads as premium rather than unthemed.
 *
 * All mocks are decorative: aria-hidden, no focusable elements inside.
 */
export function WindowFrame({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      data-theme="dark"
      className={cn(
        "overflow-hidden rounded-2xl border border-line bg-[#0a0a12] text-ink",
        "shadow-[0_32px_80px_-24px_rgba(0,0,0,0.8)]",
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        <span className="ml-3 hidden rounded-md bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-subtle sm:block">
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}

/** Soft accent glow bed to sit under a mock. Wrap both in a relative parent. */
export function MockGlow() {
  return (
    <div
      aria-hidden
      className="absolute -inset-x-10 top-8 bottom-0 rounded-[3rem] bg-accent/10 blur-[70px]"
    />
  );
}
