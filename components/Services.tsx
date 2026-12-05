"use client";

import { useState } from "react";
import { services } from "@/lib/content";

export default function Services() {
  const [openId, setOpenId] = useState<string | null>(services[0].id);

  return (
    <div className="flex flex-col gap-3">
      {services.map((s, i) => {
        const open = openId === s.id;
        return (
          <article key={s.id} className={`reveal rounded-3xl transition-colors ${open ? "bg-card" : "bg-card/60 hover:bg-card"}`}>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`service-${s.id}`}
              onClick={() => setOpenId(open ? null : s.id)}
              className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-5 p-6 text-left"
            >
              <span className="text-[22px] leading-none">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="block text-xl tracking-[-0.02em] sm:text-2xl">{s.title}</span>
                <span className="mt-1 block text-[13px] text-muted">{s.tagline}</span>
              </span>
              <span
                aria-hidden="true"
                className={`relative grid size-10 place-items-center rounded-full border transition duration-500 ${
                  open ? "rotate-45 border-accent bg-accent text-white" : "border-line"
                }`}
              >
                <span className="absolute h-px w-3.5 bg-current" />
                <span className="absolute h-3.5 w-px bg-current" />
              </span>
            </button>
            <div
              id={`service-${s.id}`}
              role="region"
              className={`grid transition-[grid-template-rows] duration-500 ease-out-expo ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <div className="px-6 pb-6 sm:pl-[4.6rem]">
                  <p className="mb-4 text-sm leading-relaxed text-muted">{s.detail}</p>
                  <ul className="flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <li key={it} className="rounded-full border border-line bg-panel px-3 py-1.5 text-xs">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
