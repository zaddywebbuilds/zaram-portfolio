import { CATEGORY_COLOR, type Project } from "@/data/projects";

/**
 * Browser chrome drawn in CSS. Where a real screenshot exists it sits inside
 * the frame; where it does not, the frame states the project name so the gap
 * reads as deliberate rather than broken.
 */
export function ProjectTile({ project }: { project: Project }) {
  const colour = CATEGORY_COLOR[project.category];

  return (
    <div className="relative overflow-hidden border border-line bg-bg-sunk">
      {/* Chrome bar */}
      <div className="flex items-center gap-2 border-b border-line px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-[5px] w-[5px] rounded-full bg-line-strong" />
          <span className="h-[5px] w-[5px] rounded-full bg-line-strong" />
          <span className="h-[5px] w-[5px] rounded-full bg-line-strong" />
        </span>
        <span className="label truncate text-fg-faint">
          {project.repo ? `${project.repo}` : "private build"}
        </span>
      </div>

      <div className="relative aspect-[16/10] w-full">
        {project.shot ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.shot}
            alt={`${project.name}: ${project.line}`}
            width={1600}
            height={1000}
            loading="lazy"
            decoding="async"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="absolute inset-0 h-full w-full object-cover object-top saturate-[0.55] transition-[filter] duration-300 group-hover:saturate-100"
          />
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
              <p className="label mt-2 text-fg-faint">Screenshot pending</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
