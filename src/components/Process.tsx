import { process, faqs } from "@/data/site";

export function Process() {
  return (
    <div className="grid gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
      <ol className="grid gap-px border border-line bg-line">
        {process.map((s) => (
          <li
            key={s.num}
            data-reveal
            className="group grid gap-4 bg-bg p-6 transition-colors duration-200 hover:bg-bg-raised sm:grid-cols-[72px_minmax(0,1fr)] md:p-7"
          >
            <div className="label text-accent">{s.num}</div>
            <div>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="font-display text-xl font-extrabold tracking-tight text-fg">
                  {s.title}
                </h3>
                <span className="label text-fg-faint">{s.time}</span>
              </div>
              <p className="measure mt-3 text-sm leading-relaxed text-fg-dim">
                {s.body}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div data-reveal>
        <h3 className="label text-fg-faint">Before you ask</h3>
        <dl className="mt-5 border-t border-line">
          {faqs.map((f) => (
            <div key={f.q} className="border-b border-line py-5">
              <dt className="font-display text-base font-bold tracking-tight text-fg">
                {f.q}
              </dt>
              <dd className="measure mt-2 text-sm leading-relaxed text-fg-dim">
                {f.a}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
