"use client";

import { useState } from "react";
import { contact, site } from "@/data/site";

/**
 * Posts to a form endpoint when one is configured, so the site stays fully
 * static. With no endpoint set it falls back to a prefilled email instead of
 * pretending to submit.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

type State = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [state, setState] = useState<State>("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!ENDPOINT) {
      const body = Array.from(data.entries())
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        "Project enquiry",
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    setState("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  };

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.75fr)] lg:gap-16">
      <form onSubmit={onSubmit} className="grid gap-5" data-reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Your name" name="name" required />
          <Field label="Business" name="business" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Email" name="email" type="email" required />
          <Select label="What you need" name="need" options={contact.needs} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Select label="Budget" name="budget" options={contact.budgets} />
          <Select
            label="Timeline"
            name="timeline"
            options={contact.timelines}
          />
        </div>

        <label className="block">
          <span className="label text-fg-faint">Details</span>
          <textarea
            name="details"
            rows={5}
            required
            placeholder="What the business does, and what this has to make happen."
            className="mt-2 w-full resize-y border border-line bg-bg-raised px-3 py-3 text-sm text-fg placeholder:text-fg-faint focus:border-accent focus:outline-none"
          />
        </label>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <button
            type="submit"
            disabled={state === "sending"}
            className="label flex h-12 items-center bg-accent px-7 text-accent-ink transition-opacity duration-200 hover:opacity-85 disabled:opacity-50"
          >
            {state === "sending" ? "Sending" : "Send the brief"}
          </button>

          <p aria-live="polite" className="text-sm text-fg-dim">
            {state === "sent"
              ? "Got it. I will reply within one working day."
              : state === "error"
                ? "That did not send. Email me directly and it will reach me."
                : !ENDPOINT
                  ? "This opens your email app with the brief filled in."
                  : ""}
          </p>
        </div>
      </form>

      <aside data-reveal className="border border-line bg-bg-raised p-6 md:p-7">
        <h3 className="label text-fg-faint">What happens next</h3>
        <ol className="mt-5 grid gap-5">
          {contact.whatHappens.map((s, i) => (
            <li key={s} className="grid grid-cols-[28px_minmax(0,1fr)] gap-3">
              <span className="label text-accent">{`0${i + 1}`}</span>
              <span className="text-sm leading-relaxed text-fg-dim">{s}</span>
            </li>
          ))}
        </ol>

        <div className="mt-8 border-t border-line pt-6">
          <h3 className="label text-fg-faint">Or go direct</h3>
          <ul className="mt-4 grid gap-3">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="label text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
              >
                Email
              </a>
            </li>
            {site.whatsapp ? (
              <li>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="label text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
                >
                  WhatsApp
                </a>
              </li>
            ) : null}
            <li>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer noopener"
                className="label text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="label text-fg-faint">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        className="mt-2 h-11 w-full border border-line bg-bg-raised px-3 text-sm text-fg placeholder:text-fg-faint focus:border-accent focus:outline-none"
      />
    </label>
  );
}

function Select({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="label text-fg-faint">{label}</span>
      <select
        name={name}
        defaultValue=""
        className="mt-2 h-11 w-full border border-line bg-bg-raised px-3 text-sm text-fg focus:border-accent focus:outline-none"
      >
        <option value="" disabled>
          Choose one
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
