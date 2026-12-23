"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  CATEGORY_COLOR,
  CATEGORY_LABEL,
  projects,
  repoUrl,
  type Category,
  type Project,
} from "@/data/projects";
import { ProjectTile } from "./ProjectTile";

type Filter = "all" | Category;

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  ...(Object.keys(CATEGORY_LABEL) as Category[]).map((k) => ({
    key: k as Filter,
    label: CATEGORY_LABEL[k],
  })),
];

export function BuildsIndex() {
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);
  const gridRef = useRef<HTMLUListElement>(null);
  const positions = useRef(new Map<string, DOMRect>());

  const counts = useMemo(() => {
    const out: Record<string, number> = { all: projects.length };
    for (const p of projects) out[p.category] = (out[p.category] ?? 0) + 1;
    return out;
  }, []);

  const visible = useMemo(() => {
    const matched =
      filter === "all" ? projects : projects.filter((p) => p.category === filter);
    if (expanded || filter !== "all") return matched;
    return matched.filter((p) => p.featured);
  }, [filter, expanded]);

  /** FLIP: measure before paint, then play the delta back. */
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(
      grid.querySelectorAll<HTMLElement>("[data-flip]"),
    );

    for (const el of items) {
      const key = el.dataset.flip!;
      const prev = positions.current.get(key);
      const next = el.getBoundingClientRect();
      if (prev) {
        const dx = prev.left - next.left;
        const dy = prev.top - next.top;
        if (dx || dy) {
          el.animate(
            [
              { transform: `translate(${dx}px, ${dy}px)` },
              { transform: "translate(0, 0)" },
            ],
            { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" },
          );
        }
      } else {
        el.animate(
          [
            { opacity: 0, transform: "translateY(10px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 220, easing: "cubic-bezier(.2,.8,.2,1)" },
        );
      }
      positions.current.set(key, next);
    }

    for (const key of Array.from(positions.current.keys())) {
      if (!items.some((el) => el.dataset.flip === key)) {
        positions.current.delete(key);
      }
    }
  }, [visible]);

  return (
    <div>
      {/* Filters */}
      <div
        role="group"
        aria-label="Filter builds by category"
        className="flex flex-wrap gap-2"
      >
        {FILTERS.map((f) => {
          const on = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f.key)}
              className={`label flex h-9 items-center gap-2 border px-3 transition-colors duration-200 ${
                on
                  ? "border-accent bg-accent text-accent-ink"
                  : "border-line text-fg-dim hover:border-line-strong hover:text-fg"
              }`}
            >
              {f.label}
              <span className={on ? "opacity-70" : "text-fg-faint"}>
                {counts[f.key] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      <p className="label mt-5 text-fg-faint">
        Showing {visible.length} of {projects.length}
        {filter === "all" && !expanded ? " / featured first" : ""}
      </p>

      {/* Cards */}
      <ul
        ref={gridRef}
        className="mt-6 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-3"
      >
        {visible.map((p) => (
          <BuildCard key={p.slug} project={p} />
        ))}
      </ul>

      {filter === "all" ? (
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="label flex h-11 items-center border border-line-strong px-5 text-fg transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            {expanded
              ? "Show featured only"
              : `Show all ${projects.length} builds`}
          </button>
          <p className="text-sm text-fg-dim">
            This page lists {projects.length} builds. There are 66 public
            repositories in total.
          </p>
        </div>
      ) : null}
    </div>
  );
}

function BuildCard({ project: p }: { project: Project }) {
  const href = repoUrl(p.repo);

  return (
    <li
      data-flip={p.slug}
      id={`build-${p.slug}`}
      className="group relative scroll-mt-20 bg-bg p-5 transition-colors duration-200 hover:bg-bg-raised md:p-6"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px scale-x-0 bg-accent transition-transform duration-200 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-x-100"
      />

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-display text-[1.35rem] font-extrabold leading-tight tracking-tight text-fg">
            {p.name}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="label flex items-center gap-1.5 text-fg-faint">
              <span
                aria-hidden
                className="inline-block h-2 w-2 shrink-0"
                style={{ background: CATEGORY_COLOR[p.category] }}
              />
              {CATEGORY_LABEL[p.category]}
            </span>
            {p.place ? (
              <span className="label text-fg-faint">{p.place}</span>
            ) : null}
            <span className="label text-fg-faint">{p.shipped}</span>
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-fg-dim">{p.line}</p>

      <div className="mt-5">
        <ProjectTile project={p} />
      </div>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <li
            key={s}
            className="label border border-line px-2 py-1 text-fg-faint"
          >
            {s}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        {p.caseStudy ? (
          <Link
            href={`/work/${p.slug}`}
            className="label text-accent underline decoration-accent/40 underline-offset-4 transition-colors duration-200 hover:decoration-accent"
          >
            Read the case study
          </Link>
        ) : null}
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            className="label text-fg-dim underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
          >
            Source
          </a>
        ) : (
          <span className="label text-fg-faint">Closed source</span>
        )}
        {p.live ? (
          <a
            href={p.live}
            target="_blank"
            rel="noreferrer noopener"
            className="label text-fg-dim underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
          >
            Live site
          </a>
        ) : null}
      </div>
    </li>
  );
}
