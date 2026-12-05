import type { Metadata } from "next";
import Link from "next/link";
import Words from "@/components/Words";
import { CtaPanel, PageHero } from "@/components/blocks";
import { panel } from "@/components/ui";
import { asset } from "@/lib/asset";
import { industries } from "@/lib/content";

export const metadata: Metadata = { title: "Industries" };

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumb="Industries"
        title="Different worlds. One standard of excellence."
        lede="Sector awareness meets creative adaptability—especially where institutional credibility, audience relevance and visual execution must work together."
        image="/images/conference_stage.webp"
        alt="Audience watching a speaker on a lit conference stage"
      />

      {industries.map((it, i) => (
        <section key={it.id} id={it.id} className="group relative scroll-mt-28 overflow-hidden rounded-[28px] bg-panel">
          <div className="grid lg:grid-cols-2">
            <figure className={`reveal-img relative min-h-[320px] overflow-hidden lg:min-h-[520px] ${i % 2 ? "lg:order-2" : ""}`}>
              <div data-speed="-0.1" className="absolute -inset-y-[15%] inset-x-0">
                <img src={asset(it.img)} alt={it.alt} loading="lazy" className="size-full object-cover" />
              </div>
              <span className="absolute left-5 top-5 rounded-full bg-black/40 px-4 py-2 text-xs text-white backdrop-blur-md">
                {pad(i)} / {pad(industries.length - 1)}
              </span>
            </figure>
            <div className="flex flex-col p-6 sm:p-10 lg:p-14">
              <p className="reveal mb-6 text-[13px] text-muted">Sector {pad(i)}</p>
              <h2 className="text-[clamp(2rem,3.6vw,3.2rem)] font-normal leading-[1.05] tracking-[-0.035em]">
                <Words text={it.title} />
              </h2>
              <p className="reveal mt-6 border-l-2 border-accent pl-4 text-xl leading-snug tracking-[-0.01em]">
                {it.challenge}
              </p>
              <p className="reveal mt-6 text-[15px] leading-relaxed text-muted">{it.text}</p>
              <ul className="mt-8 grid gap-2 sm:grid-cols-2" data-stagger="70">
                {it.work.map((w) => (
                  <li key={w} className="reveal flex items-center gap-3 rounded-2xl bg-card px-4 py-3 text-sm">
                    <span className="size-1.5 shrink-0 rounded-full bg-accent" />
                    {w}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact/"
                className="reveal group/link mt-auto inline-flex items-center gap-2 pt-10 text-sm text-ink/80 hover:text-ink"
              >
                Talk to us about {it.title.split(" ")[0].replace(",", "").toLowerCase()} work
                <span aria-hidden="true" className="transition group-hover/link:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </section>
      ))}

      <CtaPanel title="Whatever your world, let’s make it understood." />
    </>
  );
}
