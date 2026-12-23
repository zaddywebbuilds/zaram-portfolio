import { projects, CATEGORY_COLOR, stats } from "@/data/projects";
import { site } from "@/data/site";

const MONTH_LABEL: Record<string, string> = {
  "01": "Jan",
  "02": "Feb",
  "03": "Mar",
  "04": "Apr",
  "05": "May",
  "06": "Jun",
  "07": "Jul",
  "08": "Aug",
  "09": "Sep",
  "10": "Oct",
  "11": "Nov",
  "12": "Dec",
};

/**
 * Shipping cadence, built from the real `shipped` dates in the project data.
 * No invented metrics and no testimonials that were never given.
 */
export function Cadence() {
  const byMonth = new Map<string, typeof projects>();
  for (const p of projects) {
    const list = byMonth.get(p.shipped) ?? [];
    list.push(p);
    byMonth.set(p.shipped, list);
  }

  const months = Array.from(byMonth.keys()).sort();
  const peak = Math.max(...Array.from(byMonth.values()).map((v) => v.length));
  const first = months[0];
  const last = months[months.length - 1];

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
      <div data-reveal>
        <h3 className="label text-fg-faint">Shipping cadence</h3>
        <p className="measure mt-4 text-sm leading-relaxed text-fg-dim">
          Every build on this page, plotted by the month it last shipped. The
          bars are the data in the index, not a graphic.
        </p>

        <div className="mt-8 flex items-end gap-2 sm:gap-3">
          {months.map((m) => {
            const list = byMonth.get(m)!;
            const [year, mm] = m.split("-");
            const h = Math.max(8, Math.round((list.length / peak) * 180));
            return (
              <div
                key={m}
                className="group flex min-w-0 flex-1 flex-col items-center gap-2"
              >
                <span className="label text-fg-dim">{list.length}</span>
                <div
                  className="flex w-full flex-col-reverse overflow-hidden"
                  style={{ height: h }}
                  role="img"
                  aria-label={`${list.length} builds shipped in ${MONTH_LABEL[mm]} ${year}`}
                >
                  {list.map((p, i) => (
                    <span
                      key={p.slug}
                      className="w-full"
                      style={{
                        flex: 1,
                        background: CATEGORY_COLOR[p.category],
                        opacity: 0.55 + (i % 3) * 0.15,
                      }}
                    />
                  ))}
                </div>
                <span className="label whitespace-nowrap text-fg-faint">
                  {MONTH_LABEL[mm]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <dl data-reveal className="grid grid-cols-2 gap-px border border-line bg-line">
        <Fact k="Public repositories" v={String(stats.repos)} />
        <Fact k="Builds catalogued here" v={String(stats.builds)} />
        <Fact k="Busiest month" v={`${peak} builds`} />
        <Fact k="Span on this page" v={`${first} to ${last}`} />
        <div className="col-span-2 bg-bg p-5">
          <dt className="label text-fg-faint">Check it yourself</dt>
          <dd className="mt-3">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer noopener"
              className="label text-accent underline decoration-accent/40 underline-offset-4 transition-colors duration-200 hover:decoration-accent"
            >
              github.com/{site.handle}
            </a>
            <p className="mt-3 text-sm leading-relaxed text-fg-dim">
              Every repository is public. The commit history is the reference.
            </p>
          </dd>
        </div>
      </dl>
    </div>
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <div className="bg-bg p-5">
      <dd className="font-display text-2xl font-extrabold leading-none tracking-tight text-fg">
        {v}
      </dd>
      <dt className="label mt-2.5 text-fg-faint">{k}</dt>
    </div>
  );
}
