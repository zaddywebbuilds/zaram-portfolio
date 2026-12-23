import Link from "next/link";
import { site, sections } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-6 px-5 md:px-8">
        <Link
          href="/"
          className="group flex items-baseline gap-2.5"
          aria-label={`${site.name} home`}
        >
          <span
            aria-hidden
            className="inline-block h-2.5 w-2.5 shrink-0 translate-y-[-1px] bg-accent transition-transform duration-200 group-hover:rotate-45"
          />
          <span className="label text-fg">Zaram</span>
          <span className="label hidden text-fg-faint sm:inline">
            Digital Solutions
          </span>
        </Link>

        <nav
          aria-label="Sections"
          className="hidden items-center gap-1 lg:flex"
        >
          {sections.map((s) => (
            <Link
              key={s.id}
              href={`/#${s.id}`}
              className="label group flex items-center gap-2 whitespace-nowrap px-3 py-2 text-fg-dim transition-colors duration-200 hover:text-fg"
            >
              <span className="text-fg-faint transition-colors duration-200 group-hover:text-accent">
                {s.num}
              </span>
              {s.title}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer noopener"
            className="label hidden h-9 items-center border border-line px-3 text-fg-dim transition-colors duration-200 hover:border-accent hover:text-accent sm:flex"
          >
            GitHub
          </a>
          <ThemeToggle />
          <Link
            href="/#contact"
            className="label flex h-9 items-center bg-accent px-4 text-accent-ink transition-opacity duration-200 hover:opacity-85"
          >
            Hire me
          </Link>
        </div>
      </div>
      {/* Below desktop the sections move to their own scrollable strip,
          so a phone still gets the whole table of contents. */}
      <nav
        aria-label="Sections"
        className="flex gap-0 overflow-x-auto border-t border-line lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {sections.map((s) => (
          <Link
            key={s.id}
            href={`/#${s.id}`}
            className="label flex shrink-0 items-center gap-2 whitespace-nowrap border-r border-line px-4 py-3 text-fg-dim transition-colors duration-200 hover:text-fg"
          >
            <span className="text-accent">{s.num}</span>
            {s.title}
          </Link>
        ))}
      </nav>
    </header>
  );
}
