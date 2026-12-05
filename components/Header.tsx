"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/nav";
import ThemeToggle from "./ThemeToggle";
import { Mark, iconBtn } from "./ui";

const norm = (p: string) => (p.endsWith("/") ? p : p + "/");

export default function Header() {
  const pathname = norm(usePathname() || "/");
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

  useEffect(() => setOpen(false), [pathname]);

  const raised = scrolled || open;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-3 z-50 -mb-[84px] h-[84px] px-3 sm:px-5">
      <div
        className={`relative mx-auto flex h-[72px] items-center gap-4 overflow-hidden rounded-[24px] px-4 transition-all duration-500 sm:px-6 lg:px-8 ${
          raised
            ? "mt-0 border border-line bg-panel/75 shadow-[0_20px_60px_-30px_rgba(10,40,80,0.45)] backdrop-blur-xl"
            : "mt-3 border border-transparent"
        }`}
      >
        {/* scroll progress */}
        <span
          aria-hidden="true"
          className={`absolute bottom-0 left-0 h-[2px] origin-left bg-accent transition-opacity ${raised ? "opacity-100" : "opacity-0"}`}
          style={{ width: "100%", transform: "scaleX(var(--scroll-progress, 0))" }}
        />

        <Link href="/" aria-label="BlueThink home" className={`${iconBtn} shrink-0`}>
          <Mark className="h-6 w-auto" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`relative rounded-full px-3.5 py-2 text-sm transition ${
                isActive(l.href) ? "bg-card text-ink" : "text-ink/70 hover:bg-card hover:text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/contact/"
            className="group hidden h-10 items-center gap-6 rounded-full bg-card pl-5 pr-3 text-sm text-muted transition hover:bg-ink hover:text-panel sm:inline-flex"
          >
            Start a project
            <svg
              viewBox="0 0 24 24"
              className="size-4 fill-none stroke-current stroke-[1.8] transition group-hover:rotate-45"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </Link>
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
        <nav aria-label="Mobile" className="flex flex-col" data-stagger="40">
          {[...nav, { href: "/contact/", label: "Start a project" }].map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-baseline gap-4 rounded-2xl px-4 py-3 text-2xl tracking-tight hover:bg-card ${
                isActive(l.href) ? "text-accent" : ""
              }`}
            >
              <span className="text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
