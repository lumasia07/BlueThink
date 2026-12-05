import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import Services from "@/components/Services";
import InquiryForm from "@/components/InquiryForm";
import CardStrip from "@/components/CardStrip";
import Logo from "@/components/Logo";
import { Label, Mark, NumRow, O, card, display, panel, pillBtn } from "@/components/ui";
import { asset } from "@/lib/asset";
import { differences, industries, process, services, work } from "@/lib/content";

const pad = (n: number) => String(n + 1).padStart(2, "0");

const stripImages: Record<number, string> = {
  0: "/images/strategy_boardroom.webp",
  3: "/images/film_production.webp",
};
const stripTags = ["Strategy", "Digital", "Image", "Motion", "Perspective"];

const linkArrow = "group inline-flex items-center gap-2 text-sm text-ink/80 hover:text-ink";
const head = "mb-10 grid items-end gap-6 lg:mb-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16";
const body = "text-[15px] leading-relaxed text-muted";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="fixed -top-20 left-4 z-[100] rounded-xl bg-accent px-4 py-2 text-white focus:top-4"
      >
        Skip to content
      </a>

      {/* soft gradient backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <i className="blob -left-40 -top-40 size-[640px] bg-accent/35 dark:bg-accent/20" />
        <i className="blob -right-32 top-1/3 size-[560px] bg-sky-200/70 [animation-delay:-8s] dark:bg-blue-600/20" />
        <i className="blob -bottom-48 left-1/3 size-[520px] bg-cyan-100/80 [animation-delay:-14s] dark:bg-cyan-500/10" />
      </div>
      <Reveal />

      <div className="mx-auto max-w-[1480px] p-3 sm:p-5">
        <Header />

        <main id="main" className="flex flex-col gap-3 sm:gap-5">
          {/* ───────── HERO ───────── */}
          <section id="top" aria-labelledby="hero-title" className={`${panel} overflow-hidden !pt-32 lg:!pt-36`}>
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_minmax(300px,400px)]">
              <div className="relative z-10">
                <p className="mb-6 text-[13px] text-ink/80">Strategic communications &amp; creative production</p>
                <h1
                  id="hero-title"
                  className="text-[clamp(2.7rem,6.2vw,5.6rem)] font-normal leading-[1.02] tracking-[-0.04em]"
                >
                  <span className="xl:whitespace-nowrap">The Art Of Limitless</span>
                  <br />
                  <span aria-hidden="true" className="whitespace-nowrap">
                    <span className="font-light">–</span>St<O />rytelling
                  </span>
                  <span className="sr-only">Storytelling</span>
                </h1>
                <p className="mt-8 max-w-md text-sm leading-relaxed text-ink/80">
                  We unite strategic communications and cinematic production to turn complex ideas into stories people
                  understand, trust and remember.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <a className={pillBtn} href="#contact">
                    Start a project
                  </a>
                  <a className={linkArrow} href="#expertise">
                    Explore our expertise
                    <span aria-hidden="true" className="transition group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              </div>

              {/* visual: mirror panel + accent disc + glass orb */}
              <div aria-hidden="true" className="relative mx-auto h-[340px] w-full max-w-[420px] sm:h-[420px]">
                <div className="absolute right-4 top-0 h-[78%] w-[62%] overflow-hidden rounded-sm shadow-[0_30px_60px_-30px_rgba(10,40,80,0.5)] [transform:perspective(900px)_rotateY(-14deg)]">
                  <img
                    src={asset("/images/african_landscape_detail.webp")}
                    alt=""
                    className="size-full object-cover opacity-90 saturate-[0.6]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-white/10 to-transparent dark:from-white/20" />
                </div>
                <div className="absolute bottom-[14%] left-[6%] size-[46%] rounded-full bg-accent/80 dark:bg-accent/60" />
                <div className="orb absolute bottom-[-2%] left-[16%] grid size-[62%] place-items-center rounded-full">
                  <Mark className="w-[44%] opacity-90 drop-shadow-[0_6px_12px_rgba(0,40,80,0.35)]" />
                </div>
              </div>
            </div>

            {/* disciplines strip */}
            <div className="mt-12 lg:mt-6">
              <CardStrip label="BlueThink disciplines">
                {services.map((s, i) => (
                  <a
                    key={s.id}
                    href="#expertise"
                    className={`${card} flex w-[280px] shrink-0 snap-start flex-col gap-4 hover:-translate-y-1 hover:shadow-lg sm:w-[330px]`}
                  >
                    <NumRow n={pad(i)} tag={stripTags[i]} />
                    {stripImages[i] && (
                      <img
                        src={asset(stripImages[i])}
                        alt=""
                        loading="lazy"
                        className="aspect-[16/7] w-full rounded-xl object-cover"
                      />
                    )}
                    <span className={stripImages[i] ? "text-2xl leading-tight tracking-[-0.02em]" : "mt-8 text-2xl leading-tight tracking-[-0.02em]"}>
                      {s.title}
                    </span>
                    {!stripImages[i] && <span className="text-[13px] leading-relaxed text-muted">{s.tagline}</span>}
                  </a>
                ))}
              </CardStrip>
            </div>
          </section>

          {/* ───────── ABOUT ───────── */}
          <section id="about" className={panel}>
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
              <div>
                <Label>Who we are</Label>
                <h2 className={`reveal ${display}`}>Great stories begin with great thinking.</h2>
              </div>
              <div className="reveal">
                <p className="mb-5 text-lg leading-relaxed sm:text-xl">
                  The world is not short of information. It is searching for meaning. BlueThink is a multidisciplinary
                  strategic communications and creative production house built to close the distance between
                  organizational intent and audience understanding.
                </p>
                <p className={body}>
                  From reputation and stakeholder engagement to digital campaigns, photography, film and aerial
                  storytelling, our integrated model keeps one powerful idea coherent from first thought to final frame.
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {["Think strategically", "Create beautifully", "Move people"].map((t) => (
                    <span key={t} className="rounded-full border border-line px-4 py-2 text-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
              <figure className="reveal relative min-h-[320px] overflow-hidden rounded-3xl">
                <img
                  src={asset("/images/strategy_boardroom.webp")}
                  alt="Communications strategists collaborating around a campaign table"
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition duration-[1.2s] hover:scale-105"
                />
              </figure>
              <div className={`reveal ${card} sm:p-8`}>
                <NumRow n="→" tag="We think beyond the brief" />
                <h3 className="mt-8 text-2xl leading-snug tracking-[-0.02em] sm:text-3xl">
                  Because the real opportunity often lies beneath the assignment.
                </h3>
                <ul className="mt-6 divide-y divide-line border-t border-line">
                  {[
                    "What perception needs to change?",
                    "What relationship needs to be strengthened?",
                    "What story deserves greater visibility?",
                    "What action should follow?",
                  ].map((q) => (
                    <li key={q} className="py-3 text-sm">
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* ───────── EXPERTISE ───────── */}
          <section id="expertise" className={panel}>
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <Label>Integrated expertise</Label>
                <h2 className={`reveal ${display}`}>
                  <span aria-hidden="true">
                    One vision.
                    <br />
                    <span className="font-light">–</span>Limitless{" "}
                    <span className="whitespace-nowrap">
                      p<O />ssibilities.
                    </span>
                  </span>
                  <span className="sr-only">One vision. Limitless possibilities.</span>
                </h2>
                <p className={`reveal mt-6 max-w-md ${body}`}>
                  Our communications and production teams work under one creative direction, protecting the strategy as
                  it moves into execution.
                </p>
              </div>
              <Services />
            </div>
          </section>

          {/* ───────── WORK ───────── */}
          <section id="work" className={panel}>
            <div className={head}>
              <div>
                <Label>Creative capability</Label>
                <h2 className={`reveal ${display}`}>Where strategy becomes visible.</h2>
              </div>
              <p className={`reveal ${body}`}>A curated view of the kinds of stories BlueThink is built to create.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {work.map((w, i) => (
                <a
                  key={w.index}
                  href="#contact"
                  className={`reveal group ${card} flex flex-col gap-4 ${w.wide ? "md:col-span-2" : ""}`}
                >
                  <NumRow n={pad(i)} tag={w.kicker} />
                  <span className={`block overflow-hidden rounded-2xl ${w.wide ? "aspect-[21/9]" : "aspect-[4/3]"}`}>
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
                </a>
              ))}
            </div>
          </section>

          {/* ───────── APPROACH ───────── */}
          <section id="approach" className={panel}>
            <div className={head}>
              <div>
                <Label>The BlueThink method</Label>
                <h2 className={`reveal ${display}`}>
                  <span className="font-light">–</span>From insight to influence.
                </h2>
              </div>
              <p className={`reveal ${body}`}>
                Deliberate thinking. Disciplined creativity. Purposeful execution. Every stage protects the outcome.
              </p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {process.map((p, i) => (
                <li
                  key={p.title}
                  style={{ transitionDelay: `${i * 60}ms` }}
                  className={`reveal ${card} flex min-h-[240px] flex-col sm:last:col-span-2 lg:last:col-span-1`}
                >
                  <span className="text-[22px] leading-none">{pad(i)}</span>
                  <h3 className="mb-2 mt-auto pt-10 text-3xl tracking-[-0.03em]">{p.title}</h3>
                  <p className="text-[13px] leading-relaxed text-muted">{p.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* ───────── QUOTE ───────── */}
          <section aria-label="Philosophy" className="relative grid min-h-[70vh] place-items-center overflow-hidden rounded-[28px] p-8 text-white">
            <img
              src={asset("/images/african_landscape_detail.webp")}
              alt="Layered East African landscape beneath a glowing horizon"
              loading="lazy"
              className="absolute inset-0 -z-10 size-full object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-black/35" />
            <blockquote className="reveal max-w-4xl text-center">
              <p className="text-[clamp(2rem,5vw,4.2rem)] font-light leading-[1.08] tracking-[-0.035em]">
                “The most compelling creative expression begins with a clear purpose.”
              </p>
              <footer className="mt-8 text-[13px] text-white/75">BlueThink — The Art of Limitless</footer>
            </blockquote>
          </section>

          {/* ───────── INDUSTRIES ───────── */}
          <section id="industries" className={panel}>
            <div className={head}>
              <div>
                <Label>Sectors of focus</Label>
                <h2 className={`reveal ${display}`}>Different worlds. One standard of excellence.</h2>
              </div>
              <p className={`reveal ${body}`}>
                Sector awareness meets creative adaptability—especially where institutional credibility, audience
                relevance and visual execution must work together.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {industries.map((it, i) => (
                <article
                  key={it.title}
                  className={`reveal ${card} transition hover:-translate-y-1 hover:bg-accent-soft`}
                >
                  <span className="text-[22px] leading-none">{pad(i)}</span>
                  <h3 className="mb-2 mt-12 text-xl leading-snug tracking-[-0.02em]">{it.title}</h3>
                  <p className="text-[13px] leading-relaxed text-muted">{it.text}</p>
                </article>
              ))}
            </div>
          </section>

          {/* ───────── WHY + LEADERSHIP ───────── */}
          <div className="grid gap-3 sm:gap-5 lg:grid-cols-[1.3fr_1fr]">
            <section aria-labelledby="why-title" className={panel}>
              <Label>Why BlueThink</Label>
              <h2 id="why-title" className={`reveal ${display} !text-[clamp(1.9rem,3.4vw,3rem)]`}>
                We don’t just create content. We create meaning.
              </h2>
              <div className="mt-10 divide-y divide-line border-t border-line">
                {differences.map((d, i) => (
                  <div key={d.title} className="reveal grid grid-cols-[3rem_1fr] gap-4 py-5">
                    <span className="text-[22px] leading-none">{pad(i)}</span>
                    <div>
                      <h3 className="mb-1 text-lg tracking-[-0.01em]">{d.title}</h3>
                      <p className="text-[13px] leading-relaxed text-muted">{d.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="leader-title" className={`${panel} flex flex-col`}>
              <Label>Leadership</Label>
              <div className={`reveal ${card} mt-2 sm:p-8`}>
                <div
                  aria-hidden="true"
                  className="mb-10 grid size-20 place-items-center rounded-full bg-gradient-to-br from-accent to-blue-600 text-2xl text-white"
                >
                  SN
                </div>
                <p className="text-[13px] text-muted">Managing Director / CEO</p>
                <h2 id="leader-title" className="mt-2 text-4xl tracking-[-0.03em]">
                  Susan Nyamasege
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Guiding BlueThink’s strategic direction, client counsel and commitment to creative excellence.
                </p>
              </div>
              <p className="reveal mt-auto pt-8 text-[13px] leading-relaxed text-muted">
                Our model brings strategy, communications, digital and production talent together around the
                assignment—scalable for focused engagements, defined campaigns and longer-term partnerships.
              </p>
            </section>
          </div>

          {/* ───────── CONTACT ───────── */}
          <section id="contact" className={panel}>
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div>
                <Label>Your next chapter starts here</Label>
                <h2 className={`reveal ${display}`}>
                  <span aria-hidden="true">
                    Let’s create{" "}
                    <span className="whitespace-nowrap">
                      s<O />mething
                    </span>{" "}
                    remarkable.
                  </span>
                  <span className="sr-only">Let’s create something remarkable.</span>
                </h2>
                <p className={`reveal mt-6 max-w-md ${body}`}>
                  Tell us what you are working toward. We’ll help frame the opportunity and explore what is possible.
                </p>
                <div className="reveal mt-10 border-t border-line pt-6">
                  <p className="text-[13px] text-muted">Studio base</p>
                  <p className="mt-1 text-2xl tracking-tight">Nairobi, Kenya</p>
                  <p className="mt-1 text-[13px] text-muted">Working across Africa &amp; beyond</p>
                </div>
              </div>
              <InquiryForm />
            </div>
          </section>
        </main>

        {/* ───────── FOOTER ───────── */}
        <footer className={`${panel} mt-3 sm:mt-5`}>
          <div className="flex flex-col justify-between gap-8 border-b border-line pb-10 sm:flex-row sm:items-center">
            <a href="#top" aria-label="Back to top">
              <Logo />
            </a>
            <p className="text-2xl leading-tight tracking-[-0.02em] sm:text-right">
              Ideas without boundaries.
              <br />
              <span className="text-muted">Stories without limits.</span>
            </p>
          </div>
          <div className="grid gap-8 py-10 sm:grid-cols-3">
            {[
              { title: "Explore", links: [["#about", "About"], ["#expertise", "Expertise"], ["#work", "Creative capability"], ["#approach", "Approach"]] },
              { title: "Expertise", links: [["#expertise", "Communications & PR"], ["#expertise", "Digital communications"], ["#expertise", "Photography & film"], ["#expertise", "Aerial media"]] },
              { title: "Connect", links: [["#contact", "Start a project"], ["#industries", "Industries"]] },
            ].map((col) => (
              <div key={col.title} className="flex flex-col gap-2.5 text-sm">
                <p className="mb-1 text-[13px] text-muted">{col.title}</p>
                {col.links.map(([href, label]) => (
                  <a key={label} href={href} className="text-ink/80 transition hover:text-ink">
                    {label}
                  </a>
                ))}
                {col.title === "Connect" && <span className="text-ink/80">Nairobi, Kenya</span>}
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-between gap-2 border-t border-line pt-6 text-[13px] text-muted sm:flex-row">
            <span>© {new Date().getFullYear()} BlueThink. All rights reserved.</span>
            <a href="#top" className="hover:text-ink">
              Back to top ↑
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
