"use client";

import { useEffect, useRef, useState } from "react";

/** Horizontal snap-scroll row with a thin progress bar underneath. */
export default function CardStrip({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState({ size: 0.3, left: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const size = Math.min(1, el.clientWidth / el.scrollWidth);
      setBar({ size, left: max > 0 ? (el.scrollLeft / max) * (1 - size) : 0 });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div>
      <div
        ref={ref}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="-mx-2 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-2 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <div className="relative mt-5 h-[3px] overflow-hidden rounded-full bg-line" aria-hidden="true">
        <span
          className="absolute inset-y-0 rounded-full bg-ink/70 transition-[left] duration-150"
          style={{ width: `${bar.size * 100}%`, left: `${bar.left * 100}%` }}
        />
      </div>
    </div>
  );
}
