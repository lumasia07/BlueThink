import type { Metadata } from "next";
import Words from "@/components/Words";
import { CtaPanel, PageHero, SectionHead } from "@/components/blocks";
import { NumRow, card, panel } from "@/components/ui";
import { differences, process } from "@/lib/content";

export const metadata: Metadata = { title: "Approach" };

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function ApproachPage() {
  return (
    <>
      <PageHero
        crumb="Approach"
        title="From insight to influence."
        lede="Deliberate thinking. Disciplined creativity. Purposeful execution. Five stages, each one protecting the outcome."
        image="/images/glass_tower.webp"
        alt="Glass office tower reflecting clouds"
      />

      {/* stage overview */}
      <section className={`${panel} !py-8`}>
        <ol className="grid grid-cols-5 gap-2" data-stagger="80">
          {process.map((p, i) => (
            <li key={p.title} className="reveal">
              <a href={`#stage-${i + 1}`} className="group block rounded-2xl bg-card p-3 text-center transition hover:bg-ink hover:text-panel sm:p-5">
                <span className="block text-xs text-muted group-hover:text-panel/60">{pad(i)}</span>
                <span className="mt-1 block text-sm sm:text-xl">{p.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      {process.map((p, i) => (
        <section key={p.title} id={`stage-${i + 1}`} className={`${panel} scroll-mt-28`}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="reveal mb-4 text-[13px] text-muted">
                Stage {pad(i)} of {pad(process.length - 1)}
              </p>
              <div className="flex items-end gap-5">
                <span className="reveal text-[clamp(4rem,10vw,9rem)] font-extralight leading-[0.8] tracking-[-0.06em] text-accent">
                  {pad(i)}
                </span>
                <h2 className="pb-1 text-[clamp(2.4rem,5vw,4.4rem)] font-normal leading-none tracking-[-0.04em]">
                  <Words text={p.title} />
                </h2>
              </div>
              <p className="reveal mt-8 text-lg leading-relaxed">{p.text}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2" data-stagger="100">
              <div className={`reveal ${card} sm:p-8`}>
                <p className="mb-5 text-[13px] text-muted">Questions we answer</p>
                <ul className="space-y-4">
                  {p.questions.map((q) => (
                    <li key={q} className="text-xl leading-snug tracking-[-0.01em]">
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`reveal ${card} sm:p-8`}>
                <p className="mb-5 text-[13px] text-muted">What comes out of it</p>
                <ul className="space-y-3">
                  {p.outputs.map((o) => (
                    <li key={o} className="flex gap-3 text-[15px]">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="reveal relative h-2 overflow-hidden rounded-full bg-card sm:col-span-2">
                <span
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent to-blue-600"
                  style={{ width: `${((i + 1) / process.length) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className={panel}>
        <SectionHead
          label="Principles throughout"
          title="Accountable from first thought to final frame."
          lede="Every stage is held to the same standards, so the strategy survives contact with execution."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger="90">
          {differences.map((d, i) => (
            <div key={d.title} className={`reveal ${card} min-h-[240px] hover:-translate-y-1.5 hover:bg-accent-soft`}>
              <NumRow n={pad(i)} />
              <h3 className="mt-12 text-xl tracking-[-0.02em]">{d.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaPanel title="Let’s start with Think." />
    </>
  );
}
