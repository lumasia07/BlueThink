import Link from "next/link";
import Services from "@/components/Services";
import CardStrip from "@/components/CardStrip";
import HeroVisual from "@/components/HeroVisual";
import Words from "@/components/Words";
import { CtaPanel, ExploreLink, Marquee, SectionHead } from "@/components/blocks";
import { NumRow, O, card, panel, pillBtn } from "@/components/ui";
import { asset } from "@/lib/asset";
import { disciplines, industries, process, services, values, work } from "@/lib/content";

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function Home() {
  return (
    <>
      {/* ───────── HERO ───────── */}
      <section aria-labelledby="hero-title" className={`${panel} hero-in overflow-hidden !pt-32 lg:!pt-36`}>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_minmax(300px,400px)]">
          <div className="relative z-10">
            <p className="reveal mb-6 text-[13px] text-ink/80">Strategic communications &amp; creative production</p>
            <h1 id="hero-title" className="text-[clamp(2.7rem,6.2vw,5.6rem)] font-normal leading-[1.02] tracking-[-0.04em]">
              <span className="xl:whitespace-nowrap">
                <Words text="The Art Of Limitless" />
              </span>
              <br />
              <span aria-hidden="true" className="reveal inline-block whitespace-nowrap [--d:350ms]">
                <span className="font-light">–</span>St<O />rytelling
              </span>
              <span className="sr-only">Storytelling</span>
            </h1>
            <p className="reveal mt-8 max-w-md text-sm leading-relaxed text-ink/80 [--d:500ms]">
              We unite strategic communications and cinematic production to turn complex ideas into stories people
              understand, trust and remember.
            </p>
            <div className="reveal mt-8 flex flex-wrap items-center gap-6 [--d:650ms]">
              <Link className={pillBtn} href="/contact/">
                Start a project
              </Link>
              <Link className="group inline-flex items-center gap-2 text-sm text-ink/80 hover:text-ink" href="/expertise/">
                Explore our expertise
                <span aria-hidden="true" className="transition group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
          <div className="reveal [--d:300ms]">
            <HeroVisual />
          </div>
        </div>

        {/* disciplines strip — glides left as you scroll */}
        <div className="mt-12 lg:mt-6">
          <CardStrip label="BlueThink disciplines">
            {services.map((s, i) => (
              <Link
                key={s.id}
                href={`/expertise/#${s.id}`}
                className={`reveal ${card} group flex w-[280px] shrink-0 flex-col gap-4 hover:-translate-y-1.5 hover:shadow-xl sm:w-[340px]`}
              >
                <NumRow n={pad(i)} tag={s.short} />
                {i % 3 === 0 ? (
                  <img src={asset(s.img)} alt="" loading="lazy" className="aspect-[16/7] w-full rounded-xl object-cover" />
                ) : null}
                <span className={`${i % 3 === 0 ? "" : "mt-8 "}text-2xl leading-tight tracking-[-0.02em]`}>{s.title}</span>
                {i % 3 !== 0 && <span className="text-[13px] leading-relaxed text-muted">{s.tagline}</span>}
                <span className="mt-auto flex items-center gap-2 pt-2 text-xs text-muted transition group-hover:text-accent">
                  Learn more <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </CardStrip>
        </div>
      </section>

      {/* ───────── ABOUT PREVIEW ───────── */}
      <section className={panel}>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="reveal mb-5 text-[13px] text-muted">Who we are</p>
            <h2 className="text-[clamp(2.1rem,4.6vw,3.9rem)] font-normal leading-[1.04] tracking-[-0.035em]">
              <Words text="Great stories begin with great thinking." />
            </h2>
          </div>
          <div className="reveal">
            <p className="mb-5 text-lg leading-relaxed sm:text-xl">
              The world is not short of information. It is searching for meaning. BlueThink is a multidisciplinary
              strategic communications and creative production house built to close the distance between
              organizational intent and audience understanding.
            </p>
            <ExploreLink href="/about/">More about BlueThink</ExploreLink>
          </div>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <figure className="reveal-img relative min-h-[340px] overflow-hidden rounded-3xl">
            <div data-speed="-0.1" className="absolute -inset-y-[15%] inset-x-0">
              <img
                src={asset("/images/team_meeting.webp")}
                alt="Team collaborating around a whiteboard in a modern office"
                loading="lazy"
                className="size-full object-cover"
              />
            </div>
          </figure>
          <div className="grid gap-4" data-stagger="100">
            {values.map((v, i) => (
              <div key={v.title} className={`reveal ${card} hover:translate-x-1`}>
                <NumRow n={pad(i)} />
                <h3 className="mt-6 text-2xl tracking-[-0.02em]">{v.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── EXPERTISE PREVIEW ───────── */}
      <section className={panel}>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="reveal mb-5 text-[13px] text-muted">Integrated expertise</p>
            <h2 className="text-[clamp(2.1rem,4.6vw,3.9rem)] font-normal leading-[1.04] tracking-[-0.035em]">
              <Words text="One vision." />
              <br />
              <span aria-hidden="true" className="reveal inline-block [--d:200ms]">
                <span className="font-light">–</span>Limitless{" "}
                <span className="whitespace-nowrap">
                  p<O />ssibilities.
                </span>
              </span>
              <span className="sr-only">Limitless possibilities.</span>
            </h2>
            <p className="reveal mt-6 max-w-md text-[15px] leading-relaxed text-muted">
              Our communications and production teams work under one creative direction, protecting the strategy as it
              moves into execution.
            </p>
            <div className="reveal mt-8">
              <ExploreLink href="/expertise/">Explore all expertise</ExploreLink>
            </div>
          </div>
          <Services />
        </div>
      </section>

      <Marquee items={disciplines} />

      {/* ───────── WORK PREVIEW ───────── */}
      <section className={panel}>
        <SectionHead
          label="Creative capability"
          title="Where strategy becomes visible."
          lede="A curated view of the kinds of stories BlueThink is built to create."
          href="/work/"
          cta="See all work"
        />
        <div className="grid gap-4 md:grid-cols-2" data-stagger="120">
          {work.slice(0, 3).map((w, i) => (
            <Link
              key={w.title}
              href="/work/"
              className={`reveal group ${card} flex flex-col gap-4 ${w.wide ? "md:col-span-2" : ""}`}
            >
              <NumRow n={pad(i)} tag={w.kicker} />
              <span className={`relative block overflow-hidden rounded-2xl ${w.wide ? "aspect-[21/9]" : "aspect-[4/3]"}`}>
                <img
                  src={asset(w.img)}
                  alt={w.alt}
                  loading="lazy"
                  className="size-full object-cover transition duration-[1.2s] group-hover:scale-105"
                />
              </span>
              <span className="flex items-end justify-between gap-4">
                <span>
                  <span className="block text-2xl tracking-[-0.02em] sm:text-3xl">{w.title}</span>
                  <span className="mt-1 block text-[13px] text-muted">{w.tags}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-panel"
                >
                  ↗
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── APPROACH PREVIEW ───────── */}
      <section className={panel}>
        <SectionHead
          label="The BlueThink method"
          title="From insight to influence."
          lede="Deliberate thinking. Disciplined creativity. Purposeful execution. Every stage protects the outcome."
          href="/approach/"
          cta="How we work"
        />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5" data-stagger="90">
          {process.map((p, i) => (
            <li key={p.title} className={`reveal ${card} group flex min-h-[250px] flex-col hover:-translate-y-1.5 hover:bg-accent-soft`}>
              <span className="text-[22px] leading-none">{pad(i)}</span>
              <span className="mt-4 h-px w-8 bg-ink/30 transition-all duration-500 group-hover:w-full group-hover:bg-accent" />
              <h3 className="mb-2 mt-auto pt-10 text-3xl tracking-[-0.03em]">{p.title}</h3>
              <p className="text-[13px] leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────── QUOTE ───────── */}
      <section aria-label="Philosophy" className="relative grid min-h-[75vh] place-items-center overflow-hidden rounded-[28px] p-8 text-white">
        <div data-speed="-0.2" className="absolute -inset-y-[20%] inset-x-0 -z-10">
          <img
            src={asset("/images/mountain_sunset.webp")}
            alt="Mountain silhouettes beneath a glowing sunset sky"
            loading="lazy"
            className="size-full object-cover"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-black/35" />
        <blockquote className="max-w-4xl text-center">
          <p className="text-[clamp(2rem,5vw,4.2rem)] font-light leading-[1.08] tracking-[-0.035em]">
            <Words text="“The most compelling creative expression begins with a clear purpose.”" />
          </p>
          <footer className="reveal mt-8 text-[13px] text-white/75 [--d:600ms]">BlueThink — The Art of Limitless</footer>
        </blockquote>
      </section>

      {/* ───────── INDUSTRIES PREVIEW ───────── */}
      <section className={panel}>
        <SectionHead
          label="Sectors of focus"
          title="Different worlds. One standard of excellence."
          lede="Sector awareness meets creative adaptability—especially where institutional credibility, audience relevance and visual execution must work together."
          href="/industries/"
          cta="Explore industries"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-stagger="80">
          {industries.map((it, i) => (
            <Link
              key={it.id}
              href={`/industries/#${it.id}`}
              className={`reveal group ${card} relative overflow-hidden hover:-translate-y-1.5`}
            >
              <img
                src={asset(it.img)}
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 opacity-0 transition duration-700 group-hover:opacity-100" />
              <span className="relative block transition-colors duration-500 group-hover:text-white">
                <span className="text-[22px] leading-none">{pad(i)}</span>
                <span className="mb-2 mt-12 block text-xl leading-snug tracking-[-0.02em]">{it.title}</span>
                <span className="block text-[13px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/80">
                  {it.text}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
