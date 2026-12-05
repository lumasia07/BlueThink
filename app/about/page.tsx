import type { Metadata } from "next";
import Words from "@/components/Words";
import { CtaPanel, PageHero, SectionHead } from "@/components/blocks";
import { NumRow, card, panel } from "@/components/ui";
import { asset } from "@/lib/asset";
import { differences, values } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        title="We think beyond the brief."
        lede="BlueThink is a multidisciplinary strategic communications and creative production house—built to close the distance between what organizations intend and what audiences understand."
        image="/images/team_meeting.webp"
        alt="Team collaborating around a whiteboard in a modern office"
      />

      {/* Story */}
      <section className={panel}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="reveal mb-5 text-[13px] text-muted">Our story</p>
            <h2 className="text-[clamp(2.1rem,4.6vw,3.9rem)] font-normal leading-[1.04] tracking-[-0.035em]">
              <Words text="The world is searching for meaning." />
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed sm:text-xl" data-stagger="120">
            <p className="reveal">The world is not short of information. It is searching for meaning.</p>
            <p className="reveal text-muted">
              Organizations have more channels than ever, yet it has never been harder to be understood. Messages
              compete with noise; intent gets lost between strategy and execution.
            </p>
            <p className="reveal text-muted">
              BlueThink exists to close that gap. From reputation and stakeholder engagement to digital campaigns,
              photography, film and aerial storytelling, our integrated model keeps one powerful idea coherent from first
              thought to final frame.
            </p>
            <p className="reveal">Great stories begin with great thinking—and that is where we always start.</p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className={panel}>
        <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          <figure className="reveal-img relative min-h-[420px] overflow-hidden rounded-3xl">
            <div data-speed="-0.12" className="absolute -inset-y-[15%] inset-x-0">
              <img src={asset("/images/glass_tower.webp")} alt="Glass office tower reflecting clouds" className="size-full object-cover" />
            </div>
          </figure>
          <div className={`reveal ${card} flex flex-col sm:p-10`}>
            <NumRow n="→" tag="The BlueThink philosophy" />
            <h2 className="mt-8 text-3xl leading-snug tracking-[-0.025em] sm:text-4xl">
              The real opportunity often lies beneath the assignment.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              We begin with the questions that reveal the bigger picture—then build communication that earns attention
              and achieves something.
            </p>
            <ul className="mt-auto divide-y divide-line border-t border-line pt-2" data-stagger="80">
              {[
                "What perception needs to change?",
                "What relationship needs to be strengthened?",
                "What story deserves greater visibility?",
                "What action should follow?",
              ].map((q) => (
                <li key={q} className="reveal flex items-center justify-between py-4 text-[15px]">
                  {q} <span className="text-accent">→</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={panel}>
        <SectionHead label="What we stand for" title="Think strategically. Create beautifully. Move people." />
        <div className="grid gap-4 md:grid-cols-3" data-stagger="120">
          {values.map((v, i) => (
            <div key={v.title} className={`reveal ${card} min-h-[280px] hover:-translate-y-1.5 hover:bg-accent-soft sm:p-8`}>
              <NumRow n={pad(i)} />
              <h3 className="mt-20 text-3xl tracking-[-0.03em]">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className={panel}>
        <SectionHead
          label="Why BlueThink"
          title="We don’t just create content. We create meaning."
          lede="Executive-level thinking and production discipline combine in one accountable creative partner."
        />
        <div className="divide-y divide-line border-y border-line">
          {differences.map((d, i) => (
            <div key={d.title} className="reveal group grid gap-4 py-8 transition sm:grid-cols-[6rem_1fr_1.2fr] sm:items-center">
              <span className="text-4xl font-light text-muted transition group-hover:text-accent">{pad(i)}</span>
              <h3 className="text-2xl tracking-[-0.02em] transition group-hover:translate-x-2 sm:text-3xl">{d.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section className={panel}>
        <SectionHead label="Leadership" title="Led with clarity and conviction." />
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <div className={`reveal ${card} flex flex-col gap-8 sm:flex-row sm:items-center sm:p-10`}>
            <div
              aria-hidden="true"
              className="grid size-32 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-blue-600 text-4xl text-white shadow-[0_20px_50px_-20px_var(--accent)]"
            >
              SN
            </div>
            <div>
              <p className="text-[13px] text-muted">Managing Director / CEO</p>
              <h3 className="mt-2 text-4xl tracking-[-0.03em]">Susan Nyamasege</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Guiding BlueThink’s strategic direction, client counsel and commitment to creative excellence.
              </p>
            </div>
          </div>
          <div className={`reveal ${card} flex flex-col justify-between sm:p-10`}>
            <NumRow n="↗" tag="Our model" />
            <p className="mt-10 text-xl leading-relaxed tracking-[-0.01em]">
              Our model brings strategy, communications, digital and production talent together around the
              assignment—scalable for focused engagements, defined campaigns and longer-term partnerships.
            </p>
          </div>
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
