"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import type { Group } from "three";

/* ============================================================
   HERO 3D SCENE — ambient particle field.
   (The wireframe polyhedron this used to contain was cut by design
   review: it crowded the headline. The field alone gives depth.)

   - Scroll drives a slow drift + descent, read per-frame so it
     stays in sync with Lenis.
   - Cursor tilts the whole field a few degrees.
   - `animate={false}` renders one static frame (reduced motion).
   ============================================================ */

/**
 * Deterministic PRNG (mulberry32). Math.random during render violates
 * React purity rules — and a fixed seed means the field is identical on
 * every mount instead of reshuffling.
 */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Even-ish shell distribution of points. */
function useShellPositions(count: number, radius: number) {
  return useMemo(() => {
    const rand = mulberry32(1337);
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = radius * (0.35 + 0.65 * rand());
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count, radius]);
}

function Field({ animate, tint }: { animate: boolean; tint: string }) {
  const field = useRef<Group>(null);
  const particles = useShellPositions(1100, 7);

  useFrame((state, delta) => {
    if (!animate || !field.current) return;

    const p = window.scrollY / window.innerHeight;
    const t = state.clock.elapsedTime;

    field.current.rotation.y = t * 0.02 + p * 0.4;
    field.current.position.y = -p * 1.6;

    // Cursor tilt eases in, frame-rate independent.
    field.current.rotation.x +=
      (state.pointer.y * 0.06 - field.current.rotation.x) * Math.min(delta * 3, 1);
    field.current.rotation.z +=
      (state.pointer.x * 0.04 - field.current.rotation.z) * Math.min(delta * 3, 1);
  });

  return (
    <group ref={field}>
      <Points positions={particles} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color={tint}
          size={0.03}
          sizeAttenuation
          depthWrite={false}
          opacity={0.45}
        />
      </Points>
    </group>
  );
}

export default function HeroScene({
  animate,
  tint,
}: {
  animate: boolean;
  /** Particle colour — passed in per theme (light blue on dark, indigo on light). */
  tint: string;
}) {
  return (
    <Canvas
      frameloop={animate ? "always" : "demand"}
      camera={{ position: [0, 0, 6.5], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
      aria-hidden
    >
      <Field animate={animate} tint={tint} />
    </Canvas>
  );
}
