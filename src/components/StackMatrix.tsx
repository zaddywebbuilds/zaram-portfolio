"use client";

import { useState } from "react";
import { matrix } from "@/data/site";

/**
 * Not a logo soup and not skill bars: the intersections of what gets
 * delivered and what it is built with. Pointing anywhere lights the whole
 * crosshair, so a row or a column can be read on its own.
 */
export function StackMatrix() {
  const [cell, setCell] = useState<{ r: number; c: number } | null>(null);

  return (
    <div data-reveal>
      <div className="hidden lg:block">
        <table
          className="w-full border-collapse text-left"
          onMouseLeave={() => setCell(null)}
        >
          <caption className="sr-only">
            What gets delivered, and what it is built with
          </caption>
          <thead>
            <tr>
              <th scope="col" className="w-[280px] border-b border-line pb-3">
                <span className="label text-fg-faint">Delivery</span>
              </th>
              {matrix.columns.map((c, ci) => (
                <th
                  key={c}
                  scope="col"
                  className="border-b border-line pb-3 align-bottom"
                >
                  <span
                    className={`label block origin-bottom-left translate-y-1 -rotate-45 whitespace-nowrap transition-colors duration-200 ${
                      cell?.c === ci ? "text-accent" : "text-fg-dim"
                    }`}
                  >
                    {c}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.rows.map((r, ri) => {
              const rowOn = cell?.r === ri;
              return (
                <tr
                  key={r.name}
                  className={`transition-colors duration-200 ${
                    rowOn ? "bg-accent-wash" : ""
                  }`}
                >
                  <th
                    scope="row"
                    className="border-b border-line py-4 pr-6 align-top"
                  >
                    <span
                      className={`block font-display text-base font-bold tracking-tight transition-colors duration-200 ${
                        rowOn ? "text-accent" : "text-fg"
                      }`}
                    >
                      {r.name}
                    </span>
                    <span className="mt-1 block text-[13px] leading-snug text-fg-dim">
                      {r.note}
                    </span>
                  </th>
                  {matrix.columns.map((c, ci) => {
                    const on = r.on.includes(c);
                    const lit = rowOn || cell?.c === ci;
                    return (
                      <td
                        key={c}
                        onMouseEnter={() => setCell({ r: ri, c: ci })}
                        className={`border-b border-line py-4 text-center transition-colors duration-200 ${
                          cell?.c === ci ? "bg-accent-wash" : ""
                        }`}
                      >
                        <span className="sr-only">
                          {on ? `${r.name} uses ${c}` : ""}
                        </span>
                        <span
                          aria-hidden
                          className={`mx-auto block transition-all duration-200 ease-[cubic-bezier(.2,.8,.2,1)] ${
                            on
                              ? lit
                                ? "h-3.5 w-3.5 bg-accent"
                                : "h-2.5 w-2.5 bg-accent"
                              : "h-2.5 w-2.5 bg-transparent ring-1 ring-inset ring-line"
                          }`}
                          style={
                            on && lit
                              ? {
                                  boxShadow:
                                    "0 0 0 4px color-mix(in srgb, var(--accent) 22%, transparent)",
                                }
                              : undefined
                          }
                        />
                      </td>
                    );
                  })}
                </tr>
              );
            })}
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
