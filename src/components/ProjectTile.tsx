import { CATEGORY_COLOR, type Project } from "@/data/projects";
import { asset } from "@/lib/asset";

/**
 * Browser chrome drawn in CSS, holding the capture of the site as it appears
 * when you open it. Where no capture exists the frame states the project name,
 * so the gap reads as deliberate rather than broken.
 */
export function ProjectTile({
  project,
  interactive,
}: {
  project: Project;
  interactive?: boolean;
}) {
  const colour = CATEGORY_COLOR[project.category];

  return (
    <div className="relative overflow-hidden border border-line bg-bg-sunk transition-colors duration-200 group-hover/shot:border-line-strong">
      {/* Chrome bar: dots, then the address the capture came from. */}
      <div className="flex items-center gap-2 border-b border-line px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-[5px] w-[5px] rounded-full bg-line-strong" />
          <span className="h-[5px] w-[5px] rounded-full bg-line-strong" />
          <span className="h-[5px] w-[5px] rounded-full bg-line-strong" />
        </span>
        <span className="label truncate text-fg-faint">
          {project.live
            ? project.live.replace(/^https?:\/\//, "").replace(/\/$/, "")
            : project.repo
              ? project.repo
              : "private build"}
        </span>
      </div>

      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {project.shot ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(project.shot)}
              alt={`${project.name} as it appears when you open it: ${project.line}`}
              width={1600}
              height={1000}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-top saturate-[0.6] transition-[filter,transform] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/shot:scale-[1.02] group-hover/shot:saturate-100"
            />
            {interactive ? (
              <span className="pointer-events-none absolute inset-0 flex items-end justify-start p-3 opacity-0 transition-opacity duration-200 group-hover/shot:opacity-100 group-focus-visible/shot:opacity-100">
                <span className="label bg-accent px-2.5 py-1.5 text-accent-ink">
                  See it full size
                </span>
              </span>
            ) : null}
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col justify-between p-4">
            <div
              aria-hidden
              className="h-1 w-10 shrink-0"
              style={{ background: colour }}
            />
            <div>
              <p className="font-display text-xl font-extrabold leading-none tracking-tight text-fg-dim">
                {project.name}
              </p>
              <p className="label mt-2 text-fg-faint">
                {project.private ? "Closed source, no public URL" : "Capture pending"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
