import type { Metadata } from "next";
import InquiryForm from "@/components/InquiryForm";
import Words from "@/components/Words";
import { NumRow, O, card, panel } from "@/components/ui";
import { nextSteps } from "@/lib/content";
import Link from "next/link";

export const metadata: Metadata = { title: "Start a project" };

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function ContactPage() {
  return (
    <>
      <section className={`${panel} hero-in overflow-hidden !pt-32 lg:!pt-40`}>
        <p className="reveal mb-8 flex items-center gap-2 text-[13px] text-muted">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">Start a project</span>
        </p>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <h1 className="text-[clamp(2.6rem,5.6vw,5rem)] font-normal leading-[1.02] tracking-[-0.04em]">
              <Words text="Let’s create" />
              <br />
              <span aria-hidden="true" className="reveal inline-block whitespace-nowrap [--d:250ms]">
                s<O />mething
              </span>
              <span className="sr-only">something</span>
              <br />
              <Words text="remarkable." delay={350} />
            </h1>
            <p className="reveal mt-8 max-w-md text-[15px] leading-relaxed text-muted">
              Tell us what you are working toward. We’ll help frame the opportunity and explore what is possible.
            </p>
            <div className="mt-10 grid gap-3" data-stagger="100">
              {nextSteps.map((s, i) => (
                <div key={s.title} className={`reveal ${card} flex gap-5`}>
                  <NumRow n={pad(i)} />
                  <div>
                    <h2 className="text-lg tracking-[-0.01em]">{s.title}</h2>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div id="inquiry" className="scroll-mt-28">
            <InquiryForm />
          </div>
        </div>
      </section>

      <section className={panel}>
        <div className="grid gap-4 md:grid-cols-3" data-stagger="100">
          {[
            ["Focused engagements", "A defined piece of work—an audit, a shoot, a film or a launch—delivered to a clear scope."],
            ["Defined campaigns", "Integrated campaigns that carry one idea across communications, content and channels."],
            ["Long-term partnerships", "An ongoing creative and communications partner that knows your organization deeply."],
          ].map(([t, d]) => (
            <div key={t} className={`reveal ${card} min-h-[200px] hover:-translate-y-1.5 hover:bg-accent-soft sm:p-8`}>
              <p className="text-[13px] text-muted">How we engage</p>
              <h2 className="mt-10 text-2xl tracking-[-0.02em]">{t}</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
