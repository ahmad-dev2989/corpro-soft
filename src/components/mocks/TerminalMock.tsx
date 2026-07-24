import { WindowFrame } from "./WindowFrame";

export type TermLine = {
  text: string;
  /** cmd = prompt line, ok = green, info = blue, dim = secondary */
  tone: "cmd" | "ok" | "info" | "dim";
};

const TONES: Record<TermLine["tone"], string> = {
  cmd: "text-ink",
  ok: "text-success",
  info: "text-accent-ink",
  dim: "text-subtle",
};

/**
 * Terminal window with tinted output lines. Static by design — an
 * animated typing effect in a decorative panel is motion without meaning.
 */
export function TerminalMock({
  title,
  lines,
  className,
}: {
  title: string;
  lines: TermLine[];
  className?: string;
}) {
  return (
    <WindowFrame title={title} className={className}>
      <div className="flex flex-col gap-1.5 p-5 font-mono text-xs leading-relaxed">
        {lines.map((line, i) => (
          <div key={i} className={TONES[line.tone]}>
            {line.tone === "cmd" && (
              <span className="text-violet-ink select-none">$ </span>
            )}
            {line.text}
          </div>
        ))}
        {/* Block cursor — static, so it survives reduced motion untouched. */}
        <span className="mt-1 inline-block h-3.5 w-2 bg-accent/70" />
      </div>
    </WindowFrame>
  );
}
