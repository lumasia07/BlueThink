import type { Metadata } from "next";
import Link from "next/link";
import { CtaPanel, Marquee, PageHero, SectionHead } from "@/components/blocks";
import { NumRow, card, panel } from "@/components/ui";
import { asset } from "@/lib/asset";
import { formats, work } from "@/lib/content";

export const metadata: Metadata = { title: "Work" };

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function WorkPage() {
  return (
    <>
      <PageHero
        crumb="Work"
        title="Where strategy becomes visible."
        lede="A curated view of the kinds of stories BlueThink is built to create—across film, photography, aerial, digital and live events."
        image="/images/aerial_city.webp"
        alt="Aerial view of a city at sunset"
      />

      <section className={panel}>
        <SectionHead
          label="Capability showcase"
          title="Six ways we bring ideas to life."
          lede="Each showcase represents a type of assignment we deliver end to end, from strategy and narrative to production and distribution."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {work.map((w, i) => (
            <article
              key={w.title}
              className={`reveal group ${card} flex flex-col gap-5 ${i === 0 ? "md:col-span-2" : ""} ${i === 3 ? "md:col-span-2" : ""}`}
            >
              <NumRow n={pad(i)} tag={w.kicker} />
              <div
                className={`reveal-img relative overflow-hidden rounded-2xl ${
                  i === 0 || i === 3 ? "aspect-[4/3] sm:aspect-[21/9]" : "aspect-[4/3]"
                }`}
              >
                <img
                  src={asset(w.img)}
                  alt={w.alt}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition duration-[1.4s] group-hover:!scale-105"
                />
              </div>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-2xl tracking-[-0.02em] sm:text-4xl">{w.title}</h2>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">{w.text}</p>
                </div>
                <span className="shrink-0 rounded-full border border-line px-4 py-2 text-xs text-muted">{w.tags}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Marquee items={["Film", "Photography", "Aerial", "Digital", "Campaigns", "Events"]} />

      <section className={panel}>
        <SectionHead
          label="Formats we create"
          title="One coherent story, in every format it needs."
          lede="Strategy and production under one roof means the same idea carries from a statement to a film to a single frame."
        />
        <ul className="flex flex-wrap gap-3" data-stagger="35">
          {formats.map((f) => (
            <li
              key={f}
              className="reveal cursor-default rounded-full border border-line px-5 py-3 text-[15px] transition hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-white"
            >
              {f}
            </li>
          ))}
        </ul>
        <div className="reveal mt-12 flex flex-col justify-between gap-6 rounded-3xl bg-card p-6 sm:flex-row sm:items-center sm:p-8">
          <p className="max-w-xl text-[15px] leading-relaxed text-muted">
            Selected client case studies—with deliverables and measured outcomes—will be published here as they are
            approved for release.
          </p>
          <Link href="/contact/" className="shrink-0 text-sm text-ink underline-offset-4 hover:underline">
            Ask about relevant work →
          </Link>
        </div>
      </section>

      <CtaPanel title="Your story could be next." />
    </>
  );
}
