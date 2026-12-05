import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import Services from "@/components/Services";
import InquiryForm from "@/components/InquiryForm";
import Logo from "@/components/Logo";
import { asset } from "@/lib/asset";
import { differences, disciplines, industries, process, work } from "@/lib/content";

const pad = (n: number) => String(n + 1).padStart(2, "0");

function Kicker({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="kicker reveal">
      <span>{n}</span>
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <Reveal />

      <main id="main">
        {/* HERO */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <picture className="hero-media" aria-hidden="true">
            <source media="(max-width: 767px)" srcSet={asset("/images/hero_nairobi_creative-768.webp")} />
            <source media="(max-width: 1199px)" srcSet={asset("/images/hero_nairobi_creative-1200.webp")} />
            <img src={asset("/images/hero_nairobi_creative-1536.webp")} alt="" width={1536} height={1024} />
          </picture>
          <div className="hero-veil" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="orb orb-a" aria-hidden="true" />
          <div className="orb orb-b" aria-hidden="true" />

          <div className="shell hero-inner">
            <p className="chip">
              <i /> Strategy · Creativity · Influence
            </p>
            <h1 id="hero-title">
              Beyond <span className="grad">communication.</span>
              <br />
              Beyond imagination.
            </h1>
            <p className="hero-lede">
              We unite strategic communications and cinematic production to turn complex ideas into stories people
              understand, trust and remember.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#expertise">
                Explore our expertise <span aria-hidden="true">↗</span>
              </a>
              <a className="btn btn-ghost" href="#work">
                Enter the studio <span aria-hidden="true">→</span>
              </a>
            </div>
            <dl className="hero-stats">
              <div>
                <dt>Based in</dt>
                <dd>Nairobi, Kenya</dd>
              </div>
              <div>
                <dt>Working across</dt>
                <dd>Africa &amp; beyond</dd>
              </div>
              <div>
                <dt>Disciplines</dt>
                <dd>5 under one roof</dd>
              </div>
            </dl>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to introduction">
            <i />
          </a>
        </section>

        {/* TICKER */}
        <section className="ticker" aria-label="BlueThink disciplines">
          <div className="ticker-track">
            {[0, 1].map((k) =>
              disciplines.map((d) => (
                <span key={`${k}-${d}`} aria-hidden={k === 1 || undefined}>
                  {d}
                  <i />
                </span>
              ))
            )}
          </div>
        </section>

        {/* ABOUT */}
        <section className="section" id="about">
          <div className="shell">
            <Kicker n="01">Who we are</Kicker>
            <h2 className="display reveal">
              Great stories begin with <span className="grad">great thinking.</span>
            </h2>
            <div className="bento about-bento">
              <div className="card reveal">
                <p className="lead">
                  The world is not short of information. It is searching for meaning. BlueThink is a multidisciplinary
                  strategic communications and creative production house built to close the distance between
                  organizational intent and audience understanding.
                </p>
                <p>
                  From reputation and stakeholder engagement to digital campaigns, photography, film and aerial
                  storytelling, our integrated model keeps one powerful idea coherent from first thought to final frame.
                </p>
                <div className="signature">
                  <span>Think strategically.</span>
                  <span>Create beautifully.</span>
                  <span>Move people.</span>
                </div>
              </div>
              <figure className="card card-media reveal">
                <img
                  src={asset("/images/strategy_boardroom.webp")}
                  alt="Communications strategists collaborating around a campaign table"
                  width={1536}
                  height={1024}
                  loading="lazy"
                />
                <figcaption className="chip chip-float">The BlueThink philosophy</figcaption>
              </figure>
              <div className="card card-accent reveal">
                <p className="eyebrow">We think beyond the brief</p>
                <h3>
                  Because the real opportunity often lies <em>beneath</em> the assignment.
                </h3>
                <ul className="questions">
                  <li>What perception needs to change?</li>
                  <li>What relationship needs to be strengthened?</li>
                  <li>What story deserves greater visibility?</li>
                  <li>What action should follow?</li>
                </ul>
                <p>
                  We begin with the questions that reveal the bigger picture—then build communication that earns
                  attention and achieves something.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERTISE */}
        <section className="section section-alt" id="expertise">
          <div className="shell split">
            <div className="split-sticky">
              <Kicker n="02">Integrated expertise</Kicker>
              <h2 className="display reveal">
                One vision. Multiple disciplines. <span className="grad">Limitless possibilities.</span>
              </h2>
              <p className="lede reveal">
                Our communications and production teams work under one creative direction, protecting the strategy as it
                moves into execution.
              </p>
            </div>
            <Services />
          </div>
        </section>

        {/* WORK */}
        <section className="section" id="work">
          <div className="shell">
            <div className="section-head">
              <div>
                <Kicker n="03">Creative capability</Kicker>
                <h2 className="display reveal">
                  Where strategy becomes <span className="grad">visible.</span>
                </h2>
              </div>
              <p className="lede reveal">A curated view of the kinds of stories BlueThink is built to create.</p>
            </div>
            <div className="work-grid">
              {work.map((w) => (
                <article key={w.index} className={`work-card reveal${w.wide ? " is-wide" : ""}`}>
                  <a href="#contact" aria-label={`Discuss: ${w.kicker}`}>
                    <img src={asset(w.img)} alt={w.alt} width={1536} height={1024} loading="lazy" />
                    <span className="chip chip-float">{w.index}</span>
                    <div className="work-caption">
                      <p>{w.kicker}</p>
                      <h3>{w.title}</h3>
                      <span>{w.tags}</span>
                    </div>
                    <span className="work-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section className="section section-alt" id="approach">
          <div className="shell">
            <div className="section-head">
              <div>
                <Kicker n="04">The BlueThink method</Kicker>
                <h2 className="display reveal">
                  From insight to <span className="grad">influence.</span>
                </h2>
              </div>
              <p className="lede reveal">
                Deliberate thinking. Disciplined creativity. Purposeful execution. Every stage protects the outcome.
              </p>
            </div>
            <ol className="process" aria-label="BlueThink five-stage process">
              {process.map((p, i) => (
                <li key={p.title} className="card reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                  <span className="step">{pad(i)}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* QUOTE */}
        <section className="quote" aria-label="Philosophy">
          <img
            src={asset("/images/african_landscape_detail.webp")}
            alt="Layered East African landscape beneath a glowing horizon"
            width={1536}
            height={1024}
            loading="lazy"
          />
          <div className="quote-veil" aria-hidden="true" />
          <blockquote className="shell reveal">
            <p>“The most compelling creative expression begins with a clear purpose.”</p>
            <footer>BlueThink / The Art of Limitless</footer>
          </blockquote>
        </section>

        {/* INDUSTRIES */}
        <section className="section" id="industries">
          <div className="shell">
            <div className="section-head">
              <div>
                <Kicker n="05">Sectors of focus</Kicker>
                <h2 className="display reveal">
                  Different worlds. One standard of <span className="grad">excellence.</span>
                </h2>
              </div>
              <p className="lede reveal">
                Sector awareness meets creative adaptability—especially where institutional credibility, audience
                relevance and visual execution must work together.
              </p>
            </div>
            <div className="industry-grid">
              {industries.map((it, i) => (
                <article key={it.title} className="card glow-card reveal">
                  <span className="step">{pad(i)}</span>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHY */}
        <section className="section section-alt">
          <div className="shell split">
            <div className="split-sticky">
              <Kicker n="06">Why BlueThink</Kicker>
              <h2 className="display reveal">
                We don’t just create content. We create <span className="grad">meaning.</span>
              </h2>
              <p className="lede reveal">
                Executive-level thinking, production discipline and a Nairobi perspective combine in one accountable
                creative partner.
              </p>
            </div>
            <div className="diff-list">
              {differences.map((d, i) => (
                <article key={d.title} className="card reveal">
                  <span className="step">{pad(i)}</span>
                  <div>
                    <h3>{d.title}</h3>
                    <p>{d.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* LEADERSHIP */}
        <section className="section">
          <div className="shell">
            <Kicker n="07">Leadership</Kicker>
            <div className="leader reveal">
              <div className="leader-card card">
                <div className="monogram" aria-hidden="true">
                  SN
                </div>
                <div>
                  <p className="eyebrow">Managing Director / CEO</p>
                  <h2>Susan Nyamasege</h2>
                  <p>Guiding BlueThink’s strategic direction, client counsel and commitment to creative excellence.</p>
                </div>
              </div>
              <p className="lede">
                Our model brings strategy, communications, digital and production talent together around the
                assignment—scalable for focused engagements, defined campaigns and longer-term partnerships.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact" id="contact">
          <div className="orb orb-c" aria-hidden="true" />
          <div className="shell contact-grid">
            <div className="contact-copy reveal">
              <p className="chip">
                <i /> Your next chapter starts here
              </p>
              <h2 className="display">
                Let’s create something <span className="grad">remarkable.</span>
              </h2>
              <p className="lede">
                Tell us what you are working toward. We’ll help frame the opportunity and explore what is possible.
              </p>
              <div className="contact-location">
                <span>Studio base</span>
                <strong>Nairobi, Kenya</strong>
              </div>
            </div>
            <InquiryForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-top">
          <a href="#top" aria-label="Back to top" className="footer-logo">
            <Logo />
          </a>
          <p className="footer-claim">
            Strategic thinking. Creative excellence.
            <br />
            Meaningful influence.
          </p>
        </div>
        <div className="shell footer-grid">
          <div>
            <p className="footer-label">Explore</p>
            <a href="#about">About</a>
            <a href="#expertise">Expertise</a>
            <a href="#work">Creative capability</a>
            <a href="#approach">Approach</a>
          </div>
          <div>
            <p className="footer-label">Expertise</p>
            <a href="#expertise">Communications &amp; PR</a>
            <a href="#expertise">Digital communications</a>
            <a href="#expertise">Photography &amp; film</a>
            <a href="#expertise">Aerial media</a>
          </div>
          <div>
            <p className="footer-label">Connect</p>
            <span>Nairobi, Kenya</span>
            <a href="#contact">Start a project</a>
          </div>
          <p className="footer-statement">
            Ideas without boundaries.
            <br />
            <span className="grad">Stories without limits.</span>
          </p>
        </div>
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} BlueThink. All rights reserved.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
