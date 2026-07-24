"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Section, SectionHeader } from "@/components/ui/Section";

/* ============================================================
   BLUEPRINT — the reference architecture draws itself on scroll.

   Every connection is an SVG path whose dash-offset is scrubbed by
   ScrollTrigger, so scrolling literally draws the system; nodes fade
   up as their inputs connect, then packet dots run the live paths.

   Rendering rules:
   - The finished diagram is the DEFAULT state. Animation code hides
     things only after mount and only when motion is allowed — no JS,
     no IntersectionObserver, or reduced-motion all show the complete
     blueprint.
   - Colors come from theme tokens, so the blueprint works in both
     themes (it is NOT a dark island — it's a first-class diagram).
   ============================================================ */

type Node = {
  id: string;
  x: number;
  y: number;
  w: number;
  label: string;
  sub?: string;
};

const NODES: Node[] = [
  { id: "web", x: 30, y: 60, w: 150, label: "Web portal", sub: "Next.js" },
  { id: "mobile", x: 30, y: 180, w: 150, label: "Mobile", sub: "iOS · Android" },
  { id: "pos", x: 30, y: 300, w: 150, label: "POS / devices", sub: "offline-first" },
  { id: "gw", x: 330, y: 172, w: 180, label: "API gateway", sub: "authN · rate limits" },
  { id: "records", x: 610, y: 60, w: 160, label: "Records service", sub: "domain core" },
  { id: "sync", x: 610, y: 180, w: 160, label: "Sync engine", sub: "conflict-free" },
  { id: "pay", x: 610, y: 300, w: 160, label: "Payments", sub: "PCI scope" },
  { id: "db", x: 880, y: 120, w: 150, label: "PostgreSQL", sub: "encrypted at rest" },
  { id: "audit", x: 880, y: 270, w: 150, label: "Audit log", sub: "append-only" },
];

const NODE_H = 58;

/** Right-edge → left-edge curve between two nodes. */
function link(a: Node, b: Node) {
  const x1 = a.x + a.w;
  const y1 = a.y + NODE_H / 2;
  const x2 = b.x;
  const y2 = b.y + NODE_H / 2;
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

const LINKS = [
  ["web", "gw"],
  ["mobile", "gw"],
  ["pos", "gw"],
  ["gw", "records"],
  ["gw", "sync"],
  ["gw", "pay"],
  ["records", "db"],
  ["sync", "db"],
  ["pay", "audit"],
  ["records", "audit"],
].map(([a, b]) => ({ a, b, d: link(byId[a], byId[b]) }));

const GUARANTEES = [
  "Degraded modes specified",
  "Audit-first data flow",
  "Observability included",
  "Rollback always pinned",
];

export function Blueprint() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const root = rootRef.current;
      if (!root) return;

      const paths = root.querySelectorAll<SVGPathElement>(".bp-line");
      const nodes = root.querySelectorAll<SVGGElement>(".bp-node");
      const packets = root.querySelectorAll<SVGCircleElement>(".bp-packet");

      // Hide only now that we know we'll animate (see header comment).
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set(nodes, { opacity: 0, y: 14 });
      gsap.set(packets, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 75%",
          end: "top 15%",
          scrub: 0.6,
        },
      });

      // Clients appear → draw into gateway → services → data stores.
      tl.to(nodes[0], { opacity: 1, y: 0, duration: 0.2 }, 0)
        .to(nodes[1], { opacity: 1, y: 0, duration: 0.2 }, 0.05)
        .to(nodes[2], { opacity: 1, y: 0, duration: 0.2 }, 0.1)
        .to(paths[0], { strokeDashoffset: 0, duration: 0.35 }, 0.15)
        .to(paths[1], { strokeDashoffset: 0, duration: 0.35 }, 0.2)
        .to(paths[2], { strokeDashoffset: 0, duration: 0.35 }, 0.25)
        .to(nodes[3], { opacity: 1, y: 0, duration: 0.25 }, 0.45)
        .to(paths[3], { strokeDashoffset: 0, duration: 0.3 }, 0.55)
        .to(paths[4], { strokeDashoffset: 0, duration: 0.3 }, 0.6)
        .to(paths[5], { strokeDashoffset: 0, duration: 0.3 }, 0.65)
        .to([nodes[4], nodes[5], nodes[6]], { opacity: 1, y: 0, duration: 0.25, stagger: 0.06 }, 0.75)
        .to([paths[6], paths[7], paths[8], paths[9]], { strokeDashoffset: 0, duration: 0.3, stagger: 0.05 }, 0.9)
        .to([nodes[7], nodes[8]], { opacity: 1, y: 0, duration: 0.25, stagger: 0.08 }, 1.05);

      // Packets loop along live paths once the diagram is on screen;
      // paused offscreen so they never burn frames invisibly.
      const packetTweens = [
        { el: packets[0], path: paths[1], dur: 2.6 }, // mobile → gateway
        { el: packets[1], path: paths[4], dur: 2.2 }, // gateway → sync
        { el: packets[2], path: paths[9], dur: 3.0 }, // records → audit
      ].map(({ el, path, dur }, i) =>
        gsap.to(el, {
          motionPath: { path, align: path, alignOrigin: [0.5, 0.5] },
          opacity: 1,
          duration: dur,
          delay: i * 0.7,
          repeat: -1,
          repeatDelay: 0.9,
          ease: "power1.inOut",
          paused: true,
        })
      );

      const packetTrigger = ScrollTrigger.create({
        trigger: root,
        start: "top 60%",
        end: "bottom top",
        onToggle: (self) =>
          packetTweens.forEach((t) => (self.isActive ? t.play() : t.pause())),
      });

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
        packetTrigger.kill();
        packetTweens.forEach((t) => t.kill());
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <Section id="blueprint">
      <SectionHeader
        eyebrow="Under the hood"
        title="The architecture is the pitch."
        lede="Every engagement starts with a reference architecture you can interrogate — degraded modes, audit paths, and blast radii decided before the first sprint."
      />

      <div
        ref={rootRef}
        className="border-gradient glass relative mx-auto mt-16 max-w-5xl rounded-[--radius-panel] bg-surface/40 p-4 after:border-gradient-after sm:p-8"
      >
        {/* Blueprint grid backdrop */}
        <div
          aria-hidden
          className="absolute inset-0 rounded-[inherit] opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--color-ink) 1px, transparent 1px), linear-gradient(to bottom, var(--color-ink) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />

        <svg
          viewBox="0 0 1060 420"
          className="relative w-full"
          role="img"
          aria-label="Reference architecture: web, mobile and POS clients connect through an API gateway to records, sync and payment services backed by PostgreSQL and an append-only audit log"
        >
          {/* Connections */}
          {LINKS.map(({ a, b, d }) => (
            <path
              key={`${a}-${b}`}
              d={d}
              className="bp-line"
              fill="none"
              stroke="var(--color-line-strong)"
              strokeWidth="1.5"
            />
          ))}

          {/* Packets */}
          <circle className="bp-packet" r="3.5" fill="var(--color-accent)" opacity="0" />
          <circle className="bp-packet" r="3.5" fill="var(--color-violet)" opacity="0" />
          <circle className="bp-packet" r="3.5" fill="var(--color-accent)" opacity="0" />

          {/* Nodes */}
          {NODES.map((n) => (
            <g key={n.id} className="bp-node">
              <rect
                x={n.x}
                y={n.y}
                width={n.w}
                height={NODE_H}
                rx="12"
                fill="var(--color-elevated)"
                stroke={n.id === "gw" ? "var(--color-accent)" : "var(--color-line-strong)"}
                strokeWidth={n.id === "gw" ? 1.5 : 1}
              />
              <circle
                cx={n.x + 16}
                cy={n.y + NODE_H / 2}
                r="3"
                fill={n.id === "audit" ? "var(--color-violet)" : "var(--color-success)"}
              />
              <text
                x={n.x + 30}
                y={n.y + 25}
                fill="var(--color-ink)"
                fontSize="13"
                fontWeight="600"
              >
                {n.label}
              </text>
              {n.sub && (
                <text
                  x={n.x + 30}
                  y={n.y + 42}
                  fill="var(--color-subtle)"
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                >
                  {n.sub}
                </text>
              )}
            </g>
          ))}
        </svg>

        {/* Guarantees strip */}
        <div className="relative mt-6 flex flex-wrap justify-center gap-2 border-t border-line pt-6">
          {GUARANTEES.map((g) => (
            <span
              key={g}
              className="rounded-full bg-wash/[0.04] px-3.5 py-1.5 text-xs font-medium text-accent-ink ring-1 ring-line"
            >
              {g}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
