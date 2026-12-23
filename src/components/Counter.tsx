"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts to `value` once, then stays still.
 *
 * The final number is what renders on the server and what stays on screen if
 * animation frames never run, for instance in a background tab. It only drops
 * to zero inside the first real frame, so the figure is never stuck at 0.
 */
export function Counter({ value }: { value: number }) {
  const [n, setN] = useState(value);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    if (
      typeof requestAnimationFrame !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const duration = 900;
    let start = 0;
    let raf = 0;

    const tick = (now: number) => {
      if (!start) start = now;
      const t = Math.min((now - start) / duration, 1);
      // easeOutExpo, so it decelerates into the final number
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setN(Math.round(eased * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {n}
    </span>
  );
}
