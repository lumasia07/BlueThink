"use client";

import { useState } from "react";
import { services } from "@/lib/content";

export default function Services() {
  const [openId, setOpenId] = useState<string | null>(services[0].id);

  return (
    <div className="service-list">
      {services.map((s, i) => {
        const open = openId === s.id;
        return (
          <article key={s.id} className={`service-row reveal${open ? " is-open" : ""}`}>
            <button
              type="button"
              className="service-head"
              aria-expanded={open}
              aria-controls={`service-${s.id}`}
              onClick={() => setOpenId(open ? null : s.id)}
            >
              <span className="service-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="service-title">
                <span className="h3">{s.title}</span>
                <span className="service-tagline">{s.tagline}</span>
              </span>
              <span className="service-plus" aria-hidden="true" />
            </button>
            <div className="service-body" id={`service-${s.id}`} role="region">
              <div className="service-body-inner">
                <p>{s.detail}</p>
                <ul>
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
