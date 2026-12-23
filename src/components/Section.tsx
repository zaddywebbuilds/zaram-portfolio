export function Section({
  id,
  num,
  title,
  lead,
  aside,
  children,
}: {
  id: string;
  num: string;
  title: string;
  lead?: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative scroll-mt-14 border-b border-line">
      {/* Ghost numeral, sitting behind the header. */}
      <span
        aria-hidden
        className="ghost-num pointer-events-none absolute right-4 top-6 select-none text-[clamp(6rem,17vw,15rem)] opacity-70 md:right-10"
      >
        {num}
      </span>

      <div className="relative mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-24">
        <header
          data-reveal
          className="flex flex-col gap-5 border-b border-line pb-7 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="label flex items-center gap-3 text-fg-faint">
              <span className="text-accent">{num}</span>
              <span
                aria-hidden
                className="inline-block h-px w-6 bg-line-strong"
              />
              {title}
            </p>
            {lead ? (
              <h2 className="display mt-5 max-w-3xl text-[clamp(1.85rem,4.2vw,3.1rem)] text-fg">
                {lead}
              </h2>
            ) : null}
          </div>
          {aside ? <div className="shrink-0">{aside}</div> : null}
        </header>

        <div className="pt-10 md:pt-12">{children}</div>
      </div>
    </section>
  );
}
