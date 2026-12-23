"use client";

import { useSyncExternalStore } from "react";

type Theme = "dark" | "light";

/**
 * The document element is the source of truth, set before first paint by the
 * inline script in the layout. This component subscribes to it rather than
 * keeping a second copy of the same state.
 */
const subscribe = (onChange: () => void) => {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => mo.disconnect();
};

const read = (): Theme =>
  (document.documentElement.getAttribute("data-theme") as Theme) ?? "dark";

const readOnServer = (): Theme => "dark";

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, read, readOnServer);

  const flip = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("zaram-theme", next);
    } catch {
      /* storage blocked, the choice just will not persist */
    }
  };

  return (
    <button
      type="button"
      onClick={flip}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="label flex h-9 items-center gap-2 border border-line px-3 text-fg-dim transition-colors duration-200 hover:border-accent hover:text-accent"
    >
      <span
        aria-hidden
        className="inline-block h-2 w-2 rounded-full"
        style={{
          background: theme === "dark" ? "var(--fg-faint)" : "var(--accent)",
        }}
      />
      {theme === "dark" ? "Dark" : "Light"}
    </button>
  );
}
