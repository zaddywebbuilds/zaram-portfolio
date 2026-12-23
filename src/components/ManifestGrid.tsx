"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CATEGORY_COLOR,
  CATEGORY_LABEL,
  projects,
  type Category,
} from "@/data/projects";
import { useShotViewer } from "./ShotViewer";

/**
 * The signature element. One cell per build, coloured by category, filling in
 * on scroll. Pointing at a cell writes that build into the fixed readout, so
 * the volume is visible in one glance and legible one project at a time.
 */
export function ManifestGrid() {
  const [filled, setFilled] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const viewer = useShotViewer();
  const hostRef = useRef<HTMLDivElement>(null);

  const counts = useMemo(() => {
    const out = {} as Record<Category, number>;
    for (const p of projects) out[p.category] = (out[p.category] ?? 0) + 1;
    return out;
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const instant =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window);

    let io: IntersectionObserver | undefined;

    if (!instant) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setFilled(true);
            io?.disconnect();
          }
        },
        { threshold: 0.15 },
      );
      io.observe(el);
    }

    // Fills immediately when motion is off, and acts as a safety net when
    // frames are throttled, for instance in a background tab.
    const fallback = window.setTimeout(
      () => setFilled(true),
      instant ? 0 : 1600,
    );

    return () => {
      io?.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  const shown = active !== null ? projects[active] : null;

  return (
    <div ref={hostRef} className="w-full">
      {/* Readout. Fixed height, so hovering never shifts the page. */}
      <div
        className="flex min-h-[104px] flex-col justify-center border border-line bg-bg-raised px-4 py-3 sm:min-h-[92px] sm:px-5"
        aria-live="polite"
      >
        {shown ? (
          <>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span
                aria-hidden
                className="inline-block h-2.5 w-2.5 shrink-0"
                style={{ background: CATEGORY_COLOR[shown.category] }}
              />
              <span className="font-display text-base font-bold tracking-tight text-fg sm:text-lg">
                {shown.name}
              </span>
              <span className="label text-fg-faint">
                {CATEGORY_LABEL[shown.category]}
              </span>
              {shown.place ? (
                <span className="label text-fg-faint">{shown.place}</span>
              ) : null}
            </div>
            <p className="mt-1.5 line-clamp-2 text-[13px] leading-snug text-fg-dim">
              {shown.line}
            </p>
          </>
        ) : (
          <>
            <p className="label text-fg-faint">The manifest</p>
            <p className="mt-1.5 max-w-xl text-[13px] leading-snug text-fg-dim">
              One cell per build. Point at any of them to read what it is,
              click to see the site as it opens. Colour is the category.
            </p>
          </>
        )}
      </div>

      {/* The grid. */}
      <div
        className="mt-2 grid gap-[3px] border border-line bg-bg-raised p-2"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(18px, 1fr))",
        }}
        onMouseLeave={() => setActive(null)}
      >
        {projects.map((p, i) => {
          const colour = CATEGORY_COLOR[p.category];
          const isActive = active === i;
          return (
            <button
              key={p.slug}
              type="button"
              onClick={() => viewer?.open(p)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              aria-label={`${p.name}, ${CATEGORY_LABEL[p.category]}. See it full size.`}
              className="relative block aspect-square cursor-pointer transition-[background-color,transform,opacity] duration-200 ease-[cubic-bezier(.2,.8,.2,1)]"
              style={{
                backgroundColor: filled ? colour : "var(--grid-empty)",
                opacity: filled ? (isActive ? 1 : 0.68) : 0.25,
                transform: isActive ? "scale(1.35)" : "none",
                transitionDelay: filled ? `${Math.min(i * 11, 900)}ms` : "0ms",
                zIndex: isActive ? 2 : 1,
              }}
            />
          );
        })}
      </div>

      {/* Legend. */}
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
        {(Object.keys(CATEGORY_LABEL) as Category[]).map((c) => (
          <li key={c} className="flex items-center gap-2">
            <span
              aria-hidden
              className="inline-block h-2 w-2 shrink-0"
              style={{ background: CATEGORY_COLOR[c] }}
            />
            <span className="label text-fg-dim">
              {CATEGORY_LABEL[c]}
              <span className="ml-1.5 text-fg-faint">{counts[c] ?? 0}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
