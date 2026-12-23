import { hero, heroStats, site } from "@/data/site";
import { Counter } from "./Counter";
import { GalleryStage } from "./GalleryStage";

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-3.5rem)] flex-col overflow-hidden border-b border-line">
      {/* The work, filling the whole screen behind everything. */}
      <div className="absolute inset-0">
        <GalleryStage />
      </div>

      {/* Scrim: keeps the claim readable without hiding the work. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,var(--bg)_0%,var(--bg)_42%,color-mix(in_srgb,var(--bg)_60%,transparent)_60%,transparent_84%)] lg:bg-[linear-gradient(96deg,var(--bg)_0%,var(--bg)_34%,color-mix(in_srgb,var(--bg)_62%,transparent)_52%,transparent_76%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bg to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-bg via-bg/80 to-transparent"
      />

      {/* The claim. Transparent to the pointer so the gallery stays draggable. */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 pb-8 pt-12 md:px-8 md:pb-10 md:pt-16">
        <div>
          <p className="label flex items-center gap-3 text-fg-faint">
            <span aria-hidden className="inline-block h-px w-8 bg-accent" />
            {hero.kicker}
          </p>

          <h1 className="display mt-7 max-w-[15ch] text-[clamp(2.4rem,6vw,5rem)] text-fg">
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

          <p className="mt-7 max-w-[34rem] text-[15px] leading-relaxed text-fg-dim md:text-base">
            {hero.sub}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={hero.primary.href}
              className="label pointer-events-auto flex h-12 items-center bg-accent px-6 text-accent-ink transition-opacity duration-200 hover:opacity-85"
            >
              {hero.primary.label}
            </a>
            <a
              href={hero.secondary.href}
              className="label pointer-events-auto flex h-12 items-center border border-line-strong bg-bg/70 px-6 text-fg backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              {hero.secondary.label}
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer noopener"
              className="label pointer-events-auto flex h-12 items-center border border-line bg-bg/70 px-4 text-fg-faint backdrop-blur-sm transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              /{site.handle}
            </a>
          </div>
        </div>

        {/* Stat strip, sitting on the scrim at the foot of the screen. */}
        <dl className="mt-10 grid grid-cols-2 border-l border-t border-line sm:max-w-3xl sm:grid-cols-4">
          {heroStats.map((s) => (
            <div
              key={s.label}
              className="border-b border-r border-line bg-bg/55 px-4 py-4 backdrop-blur-sm"
            >
              <dd className="font-display text-2xl font-extrabold leading-none tracking-tight text-fg md:text-3xl">
                <Counter value={s.value} />
                {s.suffix}
              </dd>
              <dt className="label mt-2.5 text-fg-faint">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
