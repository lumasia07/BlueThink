import type { Metadata } from "next";
import Link from "next/link";
import Words from "@/components/Words";
import { CtaPanel, PageHero } from "@/components/blocks";
import { panel } from "@/components/ui";
import { asset } from "@/lib/asset";
import { services } from "@/lib/content";

export const metadata: Metadata = { title: "Expertise" };

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function ExpertisePage() {
  return (
    <>
      <PageHero
        crumb="Expertise"
        title="One vision. Multiple disciplines."
        lede="Our communications and production teams work under one creative direction, protecting the strategy as it moves into execution."
        image="/images/film_crew.webp"
        alt="Film crew operating a cinema camera on a city street"
      />

      {/* jump nav */}
      <nav aria-label="Disciplines" className={`${panel} !py-6`}>
        <ul className="flex flex-wrap gap-2" data-stagger="60">
          {services.map((s, i) => (
            <li key={s.id} className="reveal">
              <Link
                href={`#${s.id}`}
                className="inline-flex items-center gap-3 rounded-full bg-card px-5 py-3 text-sm transition hover:bg-ink hover:text-panel"
              >
                <span className="text-xs text-muted">{pad(i)}</span>
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`${panel} scroll-mt-28`}>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className={i % 2 ? "lg:order-2" : ""}>
              <p className="reveal mb-6 flex items-baseline gap-3">
                <span className="text-[22px]">{pad(i)}</span>
                <span className="text-[13px] text-muted">{s.short}</span>
              </p>
              <h2 className="text-[clamp(2.1rem,4.4vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.035em]">
                <Words text={s.title} />
              </h2>
              <p className="reveal mt-3 text-lg text-accent">{s.tagline}</p>
              <p className="reveal mt-6 text-[15px] leading-relaxed text-muted">{s.intro}</p>
              <p className="reveal mt-4 text-[15px] leading-relaxed text-muted">{s.detail}</p>
              {s.note && <p className="reveal mt-6 rounded-2xl bg-card p-4 text-[13px] text-muted">{s.note}</p>}
            </div>
            <figure className={`reveal-img relative min-h-[360px] overflow-hidden rounded-3xl ${i % 2 ? "lg:order-1" : ""}`}>
              <div data-speed="-0.1" className="absolute -inset-y-[15%] inset-x-0">
                <img src={asset(s.img)} alt={s.alt} loading="lazy" className="size-full object-cover" />
              </div>
            </figure>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3" data-stagger="100">
            <div className="reveal rounded-3xl bg-card p-6 sm:p-8">
              <p className="mb-5 text-[13px] text-muted">What we do</p>
              <ul className="space-y-2.5">
                {s.capabilities.map((c) => (
                  <li key={c} className="flex gap-3 text-[15px]">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal rounded-3xl bg-card p-6 sm:p-8">
              <p className="mb-5 text-[13px] text-muted">What you receive</p>
              <ul className="space-y-2.5">
                {s.deliverables.map((c) => (
                  <li key={c} className="flex gap-3 text-[15px]">
                    <span className="text-accent">↳</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal flex flex-col rounded-3xl bg-ink p-6 text-panel sm:p-8">
              <p className="mb-5 text-[13px] text-panel/60">Ideal when you need</p>
              <ul className="flex flex-wrap gap-2">
                {s.bestFor.map((c) => (
                  <li key={c} className="rounded-full border border-panel/20 px-3 py-1.5 text-[13px]">
                    {c}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact/"
                className="group mt-auto inline-flex items-center gap-2 pt-8 text-sm text-panel/80 hover:text-panel"
              >
                Discuss {s.short.toLowerCase()} work
                <span aria-hidden="true" className="transition group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </section>
      ))}

      <CtaPanel title="One idea. Every format. Let’s begin." />
    </>
  );
}
