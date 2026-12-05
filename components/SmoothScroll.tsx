"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * Site-wide motion driver:
 *  - Lenis inertial smooth scrolling (skipped for reduced-motion users)
 *  - parallax for any element with data-speed="0.1" (positive = slower than scroll)
 *  - --scroll-progress (0–1) on <html> for the header progress bar
 */
let lenis: Lenis | null = null;

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -100 } });
    }
    let frame = 0;
    const tick = (t: number) => {
      lenis?.raf(t);
      update();
      frame = requestAnimationFrame(tick);
    };

    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty("--scroll-progress", String(max > 0 ? scrollY / max : 0));
      if (reduce) return;
      document.querySelectorAll<HTMLElement>("[data-speed]").forEach((el) => {
        const speed = Number(el.dataset.speed) || 0;
        const r = el.parentElement!.getBoundingClientRect();
        const offset = r.top + r.height / 2 - innerHeight / 2;
        el.style.transform = `translate3d(0, ${(offset * speed).toFixed(1)}px, 0)`;
      });
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // New page: start at the top (or at the hash target).
  useEffect(() => {
    if (location.hash) {
      // Deep link (e.g. /industries/#hospitality): glide to the section once the page has laid out.
      const id = decodeURIComponent(location.hash.slice(1));
      const glide = (immediate: boolean) => {
        const el = document.getElementById(id);
        if (!el) return;
        const y = el.getBoundingClientRect().top + scrollY - 100;
        if (Math.abs(el.getBoundingClientRect().top - 100) < 8) return;
        if (lenis) lenis.scrollTo(y, immediate ? { immediate: true, force: true } : { duration: 1.2, force: true });
        else scrollTo(0, y);
      };
      const t1 = setTimeout(() => glide(false), 300);
      const t2 = setTimeout(() => glide(false), 1700); // correct for late layout shifts
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
    // Run after Next.js' own post-navigation scroll so the new page always opens at the top.
    const toTop = () => (lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0));
    toTop();
    const f = requestAnimationFrame(() => requestAnimationFrame(toTop));
    return () => cancelAnimationFrame(f);
  }, [pathname]);

  return null;
}
