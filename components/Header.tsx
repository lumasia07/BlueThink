"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { Mark, iconBtn } from "./ui";

const links = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise" },
  { href: "#work", label: "Work" },
  { href: "#approach", label: "Approach" },
  { href: "#industries", label: "Industries" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const raised = scrolled || open;

  return (
    // Sits over the top of the hero panel; turns into a floating glass bar on scroll.
    <header className="sticky top-3 z-50 -mb-[84px] h-[84px] px-3 sm:px-5">
      <div
        className={`mx-auto flex h-[72px] items-center gap-4 rounded-[24px] px-4 transition-all duration-500 sm:px-6 lg:px-8 ${
          raised ? "mt-0 border border-line bg-panel/80 shadow-[0_20px_60px_-30px_rgba(10,40,80,0.45)] backdrop-blur-xl" : "mt-3 border border-transparent"
        }`}
      >
        <a href="#top" aria-label="BlueThink home" onClick={() => setOpen(false)} className={`${iconBtn} shrink-0`}>
          <Mark className="h-6 w-auto" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-3 py-2 text-sm text-ink/80 transition hover:bg-card hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a
            href="#contact"
            className="hidden h-10 items-center gap-6 rounded-full bg-card pl-5 pr-3 text-sm text-muted transition hover:text-ink sm:inline-flex"
          >
            Start a project
            <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-[1.8]" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>
          <ThemeToggle />
          <button
            type="button"
            className={`${iconBtn} lg:hidden`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`absolute h-px w-4 bg-current transition ${open ? "rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute h-px w-4 bg-current transition ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="mx-auto mt-2 rounded-[24px] border border-line bg-panel/90 p-3 shadow-xl backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {[...links, { href: "#contact", label: "Start a project" }].map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 rounded-2xl px-4 py-3 text-2xl tracking-tight hover:bg-card"
            >
              <span className="text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
