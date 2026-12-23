"use client";

import { useEffect, useLayoutEffect } from "react";

/**
 * Reveals every [data-reveal] element once, staggered by its position in the
 * batch. Nothing animates when the visitor asks for reduced motion.
 */
export function RevealRoot() {
  // Arm the hidden state before paint. Until this runs, and if it never runs,
  // every [data-reveal] block stays visible.
  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    if (reduce) return;
    document.documentElement.setAttribute("data-reveal-active", "on");
    return () => {
      document.documentElement.removeAttribute("data-reveal-active");
    };
  }, []);

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (nodes.length === 0) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;

    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.setAttribute("data-shown", "true"));
      return;
    }

    const show = (el: HTMLElement, i: number) => {
      el.style.setProperty("--reveal-delay", `${Math.min(i, 8) * 40}ms`);
      el.setAttribute("data-shown", "true");
    };

    const io = new IntersectionObserver(
      (entries) => {
        const hits = entries.filter((e) => e.isIntersecting);
        hits.forEach((e, i) => {
          show(e.target as HTMLElement, i);
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    nodes.forEach((n) => io.observe(n));

    // Safety net: content must never stay invisible because frames or
    // observer callbacks were throttled.
    const fallback = window.setTimeout(() => {
      nodes.forEach((n) => n.setAttribute("data-shown", "true"));
    }, 2500);

    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return null;
}
