"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";
import { Mark } from "./ui";

/** Mirror panel + accent disc + glass orb, each layer drifting with the pointer at a different depth. */
export default function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0, ty = 0, x = 0, y = 0, frame = 0;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
    };
    const loop = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      el.style.setProperty("--mx", x.toFixed(4));
      el.style.setProperty("--my", y.toFixed(4));
      frame = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", onMove);
    frame = requestAnimationFrame(loop);
    return () => {
      removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const layer = (depth: number) => ({
    transform: `translate3d(calc(var(--mx, 0) * ${depth}px), calc(var(--my, 0) * ${depth}px), 0)`,
  });

  return (
    <div ref={ref} aria-hidden="true" className="relative mx-auto h-[340px] w-full max-w-[420px] sm:h-[420px]">
      <div className="absolute inset-0" style={layer(-24)}>
        <div data-speed="0.08" className="absolute right-4 top-0 h-[78%] w-[62%]">
          <div className="size-full overflow-hidden rounded-sm shadow-[0_30px_60px_-30px_rgba(10,40,80,0.5)] [transform:perspective(900px)_rotateY(-14deg)]">
            <img src={asset("/images/glass_tower.webp")} alt="" className="size-full object-cover opacity-90 saturate-[0.6]" />
            <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-white/10 to-transparent dark:from-white/20" />
          </div>
        </div>
      </div>
      <div className="absolute inset-0" style={layer(18)}>
        <div className="absolute bottom-[14%] left-[6%] size-[46%] rounded-full bg-accent/80 dark:bg-accent/60" />
      </div>
      <div className="absolute inset-0" style={layer(40)}>
        <div data-speed="-0.1" className="absolute bottom-[-2%] left-[16%] size-[62%]">
          <div className="orb grid size-full place-items-center rounded-full">
            <Mark className="w-[44%] opacity-90 drop-shadow-[0_6px_12px_rgba(0,40,80,0.35)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
