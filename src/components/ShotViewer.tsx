"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Project } from "@/data/projects";
import { CATEGORY_COLOR, CATEGORY_LABEL, repoUrl } from "@/data/projects";
import { asset } from "@/lib/asset";

type Ctx = { open: (p: Project) => void };

const ViewerContext = createContext<Ctx | null>(null);

export const useShotViewer = () => useContext(ViewerContext);

/**
 * Shows a build the way it looks when you open it: the full opening view,
 * at size, with the links out to the live site and the source.
 */
export function ShotViewerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [project, setProject] = useState<Project | null>(null);

  const open = useCallback((p: Project) => setProject(p), []);
  const close = useCallback(() => setProject(null), []);

  useEffect(() => {
    if (!project) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [project, close]);

  return (
    <ViewerContext.Provider value={{ open }}>
      {children}
      {project ? <Viewer project={project} onClose={close} /> : null}
    </ViewerContext.Provider>
  );
}

function Viewer({
  project: p,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const source = repoUrl(p.repo);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${p.name}, full view`}
      className="fixed inset-0 z-50 flex flex-col bg-bg/96 backdrop-blur-sm"
    >
      {/* Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-3 md:px-8">
        <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1">
          <span
            aria-hidden
            className="inline-block h-2.5 w-2.5 shrink-0"
            style={{ background: CATEGORY_COLOR[p.category] }}
          />
          <span className="font-display text-lg font-extrabold tracking-tight text-fg">
            {p.name}
          </span>
          <span className="label text-fg-faint">
            {CATEGORY_LABEL[p.category]}
          </span>
          {p.place ? (
            <span className="label text-fg-faint">{p.place}</span>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          {p.live ? (
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer noopener"
              className="label flex h-9 items-center bg-accent px-4 text-accent-ink transition-opacity duration-200 hover:opacity-85"
            >
              Open the live site
            </a>
          ) : null}
          {source ? (
            <a
              href={source}
              target="_blank"
              rel="noreferrer noopener"
              className="label hidden h-9 items-center border border-line px-3 text-fg-dim transition-colors duration-200 hover:border-accent hover:text-accent sm:flex"
            >
              Source
            </a>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            className="label flex h-9 items-center border border-line px-3 text-fg-dim transition-colors duration-200 hover:border-accent hover:text-accent"
            autoFocus
          >
            Close
          </button>
        </div>
      </div>

      {/* The shot */}
      <div className="min-h-0 flex-1 overflow-auto p-4 md:p-8">
        <div className="mx-auto max-w-[1600px] border border-line bg-bg-sunk">
          {p.shot ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={asset(p.shot)}
              alt={`${p.name} as it appears when you open it`}
              width={1600}
              height={1000}
              className="block h-auto w-full"
            />
          ) : (
            <div className="flex aspect-[16/10] items-center justify-center">
              <span className="label text-fg-faint">No capture yet</span>
            </div>
          )}
        </div>

        <p className="measure mx-auto mt-5 text-sm leading-relaxed text-fg-dim">
          {p.line}
        </p>
      </div>
    </div>
  );
}
