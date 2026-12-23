import { hero, heroStats, site } from "@/data/site";
import { Counter } from "./Counter";
import { ManifestGrid } from "./ManifestGrid";

export function Hero() {
  return (
    <section className="relative border-b border-line">
      <div aria-hidden className="blueprint absolute inset-0 opacity-50" />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-14 pt-16 md:px-8 md:pb-20 md:pt-24">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-16">
          {/* Left: the claim. */}
          <div>
            <p className="label flex items-center gap-3 text-fg-faint">
              <span aria-hidden className="inline-block h-px w-8 bg-accent" />
              {hero.kicker}
            </p>

            <h1 className="display mt-6 text-[clamp(2.5rem,7vw,5.25rem)] text-fg">
              {hero.headline.map((line, i) => (
                <span key={line} className="block">
                  {i === hero.headline.length - 1 ? (
                    <span className="text-accent">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </h1>

            <p className="measure mt-7 text-[15px] leading-relaxed text-fg-dim md:text-base">
              {hero.sub}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={hero.primary.href}
                className="label flex h-12 items-center bg-accent px-6 text-accent-ink transition-opacity duration-200 hover:opacity-85"
              >
                {hero.primary.label}
              </a>
              <a
                href={hero.secondary.href}
                className="label flex h-12 items-center border border-line-strong px-6 text-fg transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                {hero.secondary.label}
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer noopener"
                className="label flex h-12 items-center px-2 text-fg-faint underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
              >
                /{site.handle}
              </a>
            </div>

            {/* Stat strip. */}
            <dl className="mt-12 grid grid-cols-2 border-l border-t border-line sm:grid-cols-4">
              {heroStats.map((s) => (
                <div
                  key={s.label}
                  className="border-b border-r border-line px-4 py-4"
                >
                  <dd className="font-display text-3xl font-extrabold leading-none tracking-tight text-fg md:text-4xl">
                    <Counter value={s.value} />
                    {s.suffix}
                  </dd>
                  <dt className="label mt-2.5 text-fg-faint">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: the signature element. */}
          <div className="lg:pt-2">
            <ManifestGrid />
          </div>
        </div>
      </div>
    </section>
  );
}
