import { matrix } from "@/data/site";

export function StackMatrix() {
  return (
    <div data-reveal>
      {/* Wide: the real matrix. */}
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            What gets delivered, and what it is built with
          </caption>
          <thead>
            <tr>
              <th scope="col" className="w-[280px] border-b border-line pb-3">
                <span className="label text-fg-faint">Delivery</span>
              </th>
              {matrix.columns.map((c) => (
                <th
                  key={c}
                  scope="col"
                  className="border-b border-line pb-3 align-bottom"
                >
                  <span className="label block origin-bottom-left translate-y-1 -rotate-45 whitespace-nowrap text-fg-dim">
                    {c}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.rows.map((r) => (
              <tr key={r.name} className="group">
                <th
                  scope="row"
                  className="border-b border-line py-4 pr-6 align-top"
                >
                  <span className="block font-display text-base font-bold tracking-tight text-fg">
                    {r.name}
                  </span>
                  <span className="mt-1 block text-[13px] leading-snug text-fg-dim">
                    {r.note}
                  </span>
                </th>
                {matrix.columns.map((c) => {
                  const on = r.on.includes(c);
                  return (
                    <td
                      key={c}
                      className="border-b border-line py-4 text-center"
                    >
                      <span className="sr-only">
                        {on ? `${r.name} uses ${c}` : ""}
                      </span>
                      <span
                        aria-hidden
                        className={`mx-auto block h-2.5 w-2.5 ${
                          on
                            ? "bg-accent"
                            : "bg-transparent ring-1 ring-inset ring-line"
                        }`}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Narrow: the same information as stacked rows. */}
      <ul className="grid gap-px border border-line bg-line lg:hidden">
        {matrix.rows.map((r) => (
          <li key={r.name} className="bg-bg p-5">
            <h3 className="font-display text-lg font-extrabold tracking-tight text-fg">
              {r.name}
            </h3>
            <p className="mt-1 text-[13px] leading-snug text-fg-dim">
              {r.note}
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {r.on.map((c) => (
                <li
                  key={c}
                  className="label border border-line px-2 py-1 text-fg-dim"
                >
                  {c}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
