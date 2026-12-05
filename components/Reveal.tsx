"use client";

import { useEffect } from "react";

/**
 * Scroll-triggered entrances. Watches the DOM, so content from client-side page changes is picked up too.
 *  .reveal        fade + rise + un-blur
 *  .reveal-img    image unmasks from a rounded inset
 *  .words         headings built with <Words>, each word slides up in turn
 *  [data-stagger] children of this element animate one after another
 */
const SELECTOR = ".reveal, .reveal-img, .words";

export default function Reveal() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window);
    const io = reduce
      ? null
      : new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("is-visible");
                io!.unobserve(e.target);
              }
            });
          },
          { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
        );

    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-stagger]:not([data-staggered])").forEach((group) => {
        group.dataset.staggered = "";
        const step = Number(group.dataset.stagger) || 80;
        Array.from(group.children).forEach((child, i) => (child as HTMLElement).style.setProperty("--d", `${i * step}ms`));
      });
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (el.dataset.revealed !== undefined) return;
        el.dataset.revealed = "";
        if (io) io.observe(el);
        else el.classList.add("is-visible");
      });
    };

    scan();
    let queued = 0;
    const mo = new MutationObserver(() => {
      if (!queued) queued = requestAnimationFrame(() => ((queued = 0), scan()));
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io?.disconnect();
      cancelAnimationFrame(queued);
    };
  }, []);

  return null;
}
