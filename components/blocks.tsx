import Link from "next/link";
import { asset } from "@/lib/asset";
import Words from "./Words";
import { panel, pillBtn } from "./ui";

/** Top panel for inner pages: breadcrumb, big word-by-word title, lede and a parallax image. */
export function PageHero({
  crumb,
  title,
  lede,
  image,
  alt,
}: {
  crumb: string;
  title: string;
  lede: string;
  image: string;
  alt: string;
}) {
  return (
    <section className={`${panel} hero-in overflow-hidden !pt-32 lg:!pt-40`}>
      <p className="reveal mb-8 flex items-center gap-2 text-[13px] text-muted">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink">{crumb}</span>
      </p>
      <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <h1 className="text-[clamp(2.6rem,6.4vw,5.8rem)] font-normal leading-[1.02] tracking-[-0.04em]">
          <Words text={title} />
        </h1>
        <p className="reveal max-w-md text-[15px] leading-relaxed text-muted [--d:300ms]">{lede}</p>
      </div>
      <figure className="reveal-img relative mt-12 aspect-[16/9] overflow-hidden rounded-3xl sm:aspect-[21/8]">
        <div data-speed="-0.12" className="absolute -inset-y-[12%] inset-x-0">
          <img src={asset(image)} alt={alt} className="size-full object-cover" />
        </div>
      </figure>
    </section>
  );
}

/** Section heading row with optional "explore" link to an inner page. */
export function SectionHead({
  label,
  title,
  lede,
  href,
  cta,
}: {
  label: string;
  title: string;
  lede?: string;
  href?: string;
  cta?: string;
}) {
  return (
    <div className="mb-10 grid items-end gap-6 lg:mb-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
      <div>
        <p className="reveal mb-5 text-[13px] text-muted">{label}</p>
        <h2 className="text-[clamp(2.1rem,4.6vw,3.9rem)] font-normal leading-[1.04] tracking-[-0.035em]">
          <Words text={title} />
        </h2>
      </div>
      <div className="reveal flex flex-col items-start gap-6">
        {lede && <p className="text-[15px] leading-relaxed text-muted">{lede}</p>}
        {href && <ExploreLink href={href}>{cta ?? "Explore"}</ExploreLink>}
      </div>
    </div>
  );
}

export function ExploreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={`group ${pillBtn}`}>
      {children}
      <span aria-hidden="true" className="transition group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

/** Inverted call-to-action panel used at the bottom of pages. */
export function CtaPanel({ title = "Let’s create something remarkable." }: { title?: string }) {
  return (
    <section className="relative overflow-hidden rounded-[28px] bg-ink p-8 text-panel sm:p-14 lg:p-20">
      <div aria-hidden="true" className="absolute -right-24 -top-24 size-[420px] rounded-full bg-accent/40 blur-3xl" />
      <div aria-hidden="true" className="orb absolute -bottom-20 right-[8%] hidden size-56 rounded-full opacity-80 lg:block" />
      <p className="reveal relative mb-6 text-[13px] text-panel/60">Your next chapter starts here</p>
      <h2 className="relative max-w-4xl text-[clamp(2.4rem,6vw,5.4rem)] font-normal leading-[1.02] tracking-[-0.04em]">
        <Words text={title} />
      </h2>
      <div className="reveal relative mt-10 flex flex-wrap items-center gap-6">
        <Link
          href="/contact/"
          className="group inline-flex items-center gap-3 rounded-full bg-panel px-6 py-3.5 text-sm text-ink transition hover:scale-[1.03]"
        >
          Start a project
          <span aria-hidden="true" className="transition group-hover:rotate-45">
            ↗
          </span>
        </Link>
        <p className="max-w-sm text-sm text-panel/60">
          Tell us what you are working toward. We’ll help frame the opportunity and explore what is possible.
        </p>
      </div>
    </section>
  );
}

/** Big outlined marquee band. */
export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-[28px] bg-panel py-8 sm:py-10">
      <div className="marquee flex w-max items-center gap-10 pr-10">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap text-[clamp(2.2rem,5vw,4.5rem)] font-light tracking-[-0.04em]">
            <span className={i % 2 ? "text-transparent [-webkit-text-stroke:1px_var(--muted)]" : ""}>{t}</span>
            <span className="size-3 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}
