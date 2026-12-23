import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/data/caseStudies";
import { getProject, repoUrl, CATEGORY_COLOR } from "@/data/projects";
import { site } from "@/data/site";
import { Tilt } from "@/components/Tilt";
import { asset } from "@/lib/asset";

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) return {};

  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `${site.url}/work/${slug}/` },
    openGraph: {
      type: "article",
      title: study.title,
      description: study.summary,
      url: `${site.url}/work/${slug}/`,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) notFound();

  const project = getProject(slug);
  const source = repoUrl(project?.repo);
  const colour = project ? CATEGORY_COLOR[project.category] : "var(--accent)";

  const others = Object.values(caseStudies).filter((c) => c.slug !== slug);

  return (
    <article>
      {/* Header */}
      <header className="relative border-b border-line">
        <div aria-hidden className="blueprint absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-[1440px] px-5 pb-14 pt-12 md:px-8 md:pb-18 md:pt-16">
          <Link
            href="/#builds"
            className="label inline-flex items-center gap-2 text-fg-dim transition-colors duration-200 hover:text-accent"
          >
            <span aria-hidden>&#8592;</span> All builds
          </Link>

          <p className="label mt-10 flex items-center gap-3 text-fg-faint">
            <span
              aria-hidden
              className="inline-block h-2.5 w-2.5 shrink-0"
              style={{ background: colour }}
            />
            {study.kind}
          </p>

          <h1 className="display mt-5 max-w-4xl text-[clamp(2rem,5.5vw,4rem)] text-fg">
            {study.title}
          </h1>

          <p className="measure mt-7 text-base leading-relaxed text-fg-dim md:text-lg">
            {study.summary}
          </p>

          <ul className="mt-9 flex flex-wrap gap-1.5">
            {study.stack.map((s) => (
              <li
                key={s}
                className="label border border-line px-2.5 py-1.5 text-fg-dim"
              >
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
          {project?.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer noopener"
              className="label inline-flex h-11 items-center bg-accent px-5 text-accent-ink transition-opacity duration-200 hover:opacity-85"
            >
              Open the live site
            </a>
          ) : null}
          {source ? (
            <a
              href={source}
              target="_blank"
              rel="noreferrer noopener"
              className="label inline-flex h-11 items-center border border-line-strong px-5 text-fg transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              Source on GitHub
            </a>
          ) : (
            <p className="label flex h-11 items-center text-fg-faint">
              Closed source, sold per client
            </p>
          )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <div className="grid gap-14 border-b border-line py-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20 lg:py-20">
          <div className="grid gap-14">
            <Block num="01" title="The situation">
              <p className="measure text-base leading-relaxed text-fg-dim">
                {study.situation}
              </p>
            </Block>

            <Block num="02" title="The constraint">
              <p className="measure text-base leading-relaxed text-fg-dim">
                {study.constraint}
              </p>
            </Block>

            <Block num="03" title="What I built">
              <ul className="grid gap-4">
                {study.built.map((b) => (
                  <li
                    key={b}
                    className="measure grid grid-cols-[14px_minmax(0,1fr)] gap-4 text-base leading-relaxed text-fg-dim"
                  >
                    <span
                      aria-hidden
                      className="mt-2.5 inline-block h-1.5 w-1.5 shrink-0 bg-accent"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </Block>

            {/* Screenshots */}
            <Block num="04" title="What it looks like">
              {project?.shot ? (
                <figure className="mb-6">
                  <Tilt max={4} lift={6}>
                  <div className="overflow-hidden border border-line bg-bg-sunk shadow-[0_40px_80px_-30px_rgba(0,0,0,0.65)]">
                    <div className="flex items-center gap-2 border-b border-line px-3 py-2">
                      <span className="flex gap-1.5" aria-hidden>
                        <span className="h-[5px] w-[5px] rounded-full bg-line-strong" />
                        <span className="h-[5px] w-[5px] rounded-full bg-line-strong" />
                        <span className="h-[5px] w-[5px] rounded-full bg-line-strong" />
                      </span>
                      <span className="label truncate text-fg-faint">
                        {project.live
                          ?.replace(/^https?:\/\//, "")
                          .replace(/\/$/, "")}
                      </span>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={asset(project.shot)}
                      alt={`${project.name} as it appears when you open it`}
                      width={1600}
                      height={1000}
                      className="block h-auto w-full"
                    />
                  </div>
                  </Tilt>
                  <figcaption className="label mt-5 text-fg-faint">
                    The live site, captured as it opens
                  </figcaption>
                </figure>
              ) : null}

              {!project?.shot ? (
                <div className="border border-line bg-bg-raised p-6">
                  <p className="label text-fg-faint">No public capture</p>
                  <p className="measure mt-3 text-sm leading-relaxed text-fg-dim">
                    This one is desktop software sold per client, so there is no
                    public URL to screenshot. A walkthrough is available on
                    request.
                  </p>
                </div>
              ) : null}
            </Block>

            <Block num="05" title="The decisions, and why">
              <ol className="grid gap-px border border-line bg-line">
                {study.decisions.map((d, i) => (
                  <li key={d.title} className="bg-bg p-6 md:p-7">
                    <div className="flex items-baseline gap-4">
                      <span className="label text-accent">{`0${i + 1}`}</span>
                      <h3 className="font-display text-lg font-extrabold tracking-tight text-fg">
                        {d.title}
                      </h3>
                    </div>
                    <p className="measure mt-3 pl-0 text-sm leading-relaxed text-fg-dim sm:pl-[56px]">
                      {d.body}
                    </p>
                  </li>
                ))}
              </ol>
            </Block>

            <Block num="06" title="Where it stands">
              <ul className="grid gap-4">
                {study.now.map((n) => (
                  <li
                    key={n}
                    className="measure grid grid-cols-[14px_minmax(0,1fr)] gap-4 text-base leading-relaxed text-fg-dim"
                  >
                    <span
                      aria-hidden
                      className="mt-2.5 inline-block h-1.5 w-1.5 shrink-0"
                      style={{ background: colour }}
                    />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </Block>
          </div>

          {/* Sticky side panel */}
          <aside className="lg:sticky lg:top-20 lg:self-start">
            <div className="border border-line bg-bg-raised p-6">
              <h2 className="label text-fg-faint">What it cost them</h2>
              <p className="mt-4 text-sm leading-relaxed text-fg-dim">
                {study.timeCost}
              </p>
              <Link
                href="/#contact"
                className="label mt-7 flex h-12 items-center justify-center bg-accent px-5 text-accent-ink transition-opacity duration-200 hover:opacity-85"
              >
                Start something like this
              </Link>
            </div>
          </aside>
        </div>

        {/* Next */}
        <nav aria-label="Other case studies" className="py-14">
          <h2 className="label text-fg-faint">Other case studies</h2>
          <ul className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug} className="bg-bg">
                <Link
                  href={`/work/${o.slug}`}
                  className="group flex h-full flex-col gap-3 p-6 transition-colors duration-200 hover:bg-bg-raised"
                >
                  <span className="label text-fg-faint">{o.kind}</span>
                  <span className="font-display text-xl font-extrabold leading-tight tracking-tight text-fg">
                    {o.title}
                  </span>
                  <span className="label mt-auto flex items-center gap-2 text-accent">
                    Read it
                    <span
                      aria-hidden
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      &#8594;
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </article>
  );
}

function Block({
  num,
  title,
  children,
}: {
  num: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section data-reveal>
      <h2 className="label flex items-center gap-3 border-b border-line pb-4 text-fg-faint">
        <span className="text-accent">{num}</span>
        <span aria-hidden className="inline-block h-px w-6 bg-line-strong" />
        {title}
      </h2>
      <div className="pt-6">{children}</div>
    </section>
  );
}
