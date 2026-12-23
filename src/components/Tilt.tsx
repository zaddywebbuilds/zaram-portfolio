"use client";

import { useRef } from "react";

/**
 * Pointer-driven tilt. Writes transforms straight to the node on pointermove,
 * so there is no React render per frame and no animation library. Does
 * nothing at all when the visitor has asked for reduced motion.
 */
export function Tilt({
  children,
  max = 7,
  lift = 10,
  className = "",
}: {
  children: React.ReactNode;
  /** Maximum rotation in degrees on each axis. */
  max?: number;
  /** How far the card comes toward the viewer, in pixels. */
  lift?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useRef<boolean | null>(null);

  const allowed = () => {
    if (reduce.current === null) {
      reduce.current = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
    }
    return !reduce.current;
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !allowed()) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1100px) rotateY(${px * max * 2}deg) rotateX(${-py * max * 2}deg) translateZ(${lift}px)`;
    el.style.setProperty("--sheen-x", `${(px + 0.5) * 100}%`);
    el.style.setProperty("--sheen-y", `${(py + 0.5) * 100}%`);
    el.style.setProperty("--sheen-o", "1");
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(1100px) rotateY(0deg) rotateX(0deg)";
    el.style.setProperty("--sheen-o", "0");
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`relative transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] will-change-transform ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
      {/* Specular sheen that follows the pointer. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[var(--sheen-o,0)] transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(420px circle at var(--sheen-x,50%) var(--sheen-y,50%), color-mix(in srgb, var(--accent) 16%, transparent), transparent 62%)",
        }}
      />
    </div>
  );
}
