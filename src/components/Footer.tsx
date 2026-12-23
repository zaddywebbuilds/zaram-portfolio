import Link from "next/link";
import { site } from "@/data/site";
import { stats } from "@/data/projects";

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1440px] px-5 py-10 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label text-fg-faint">
              {stats.repos} public repositories / {stats.builds} builds on file
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-fg-dim">
              Built in a text editor, deployed from the command line, hosted on
              static files. No platform rent.
            </p>
          </div>

          <nav aria-label="Elsewhere" className="flex flex-wrap gap-5">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer noopener"
              className="label text-fg-dim transition-colors duration-200 hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={`mailto:${site.email}`}
              className="label text-fg-dim transition-colors duration-200 hover:text-accent"
            >
              Email
            </a>
            <Link
              href="/#contact"
              className="label text-fg-dim transition-colors duration-200 hover:text-accent"
            >
              Start a project
            </Link>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-5 sm:flex-row sm:justify-between">
          <p className="label text-fg-faint">
            {site.name} / {year}
          </p>
          <p className="label text-fg-faint">Nigeria, shipping worldwide</p>
        </div>
      </div>
    </footer>
  );
}
