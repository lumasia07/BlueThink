"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Card row that glides left as the page scrolls down (desktop / fine pointer).
 * On touch devices it stays a native swipeable row.
 */
export default function CardStrip({ children, label }: { children: React.ReactNode; label: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState({ size: 0.3, left: 0 });

  useEffect(() => {
    const w = wrap.current!;
    const t = track.current!;
    const linked = matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0;
    let frame = 0;

    const loop = () => {
      const max = Math.max(0, t.scrollWidth - w.clientWidth);
      const size = Math.min(1, w.clientWidth / t.scrollWidth);
      let progress: number;
      if (linked) {
        // 0 when the row first enters the viewport (or at page top), 1 once it has scrolled well up.
        const top = w.getBoundingClientRect().top + scrollY;
        const start = Math.max(0, top - innerHeight);
        const end = top + w.offsetHeight * 0.6;
        const target = Math.min(1, Math.max(0, (scrollY - start) / Math.max(1, end - start)));
        current += (target - current) * 0.09; // ease toward target for a buttery glide
        if (Math.abs(target - current) < 0.0005) current = target;
        t.style.transform = `translate3d(${(-current * max).toFixed(1)}px,0,0)`;
        progress = current;
      } else {
        progress = max > 0 ? w.scrollLeft / max : 0;
      }
      setBar((b) => {
        const left = progress * (1 - size);
        return Math.abs(b.left - left) < 0.001 && b.size === size ? b : { size, left };
      });
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div>
      <div
        ref={wrap}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="-mx-2 overflow-x-auto px-2 pb-2 [scrollbar-width:none] pointer-fine:overflow-hidden [&::-webkit-scrollbar]:hidden"
      >
        <div ref={track} className="flex w-max gap-4 will-change-transform" data-stagger="90">
          {children}
        </div>
      </div>
      <div className="relative mt-5 h-[3px] overflow-hidden rounded-full bg-line" aria-hidden="true">
        <span
          className="absolute inset-y-0 rounded-full bg-ink/70"
          style={{ width: `${bar.size * 100}%`, left: `${bar.left * 100}%` }}
        />
      </div>
    </div>
  );
}
