"use client";

import { content } from "@/lib/site-content";
import AppInfo from "@/lib/web-meta";
import { InterestForm } from "./InterestForm";

export function Landing() {
  return (
    <div className="elan-page">
      <header className="elan-hero" id="top">
        <div className="elan-top">
          <a className="elan-logo" href="#top">
            elan
          </a>
          <div className="elan-top-links">
            {content.nav.map((n) => (
              <a key={n.href} href={n.href} className={n.href === "#interest" ? "cta" : undefined}>
                {n.label}
              </a>
            ))}
          </div>
        </div>

        <div className="elan-hero-grid">
          <div>
            <p className="elan-kicker">{content.brandLine}</p>
            <h1>{content.heroTitle}</h1>
            <p className="elan-hero-support">{content.heroSupport}</p>
            <a className="elan-hero-cta" href="#interest">
              {content.cta} →
            </a>
          </div>
          <aside className="elan-spotlight">
            <p className="label">{content.nowShowing.label}</p>
            <h2>{content.nowShowing.name}</h2>
            <p className="meta">{content.nowShowing.meta}</p>
            <a href="#residences">View project →</a>
          </aside>
        </div>
        <p className="elan-scroll">Scroll</p>
      </header>

      <section className="elan-stats">
        <div className="elan-wrap elan-stats-grid">
          {content.stats.map((s) => (
            <div key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="elan-section" id="about">
        <div className="elan-wrap">
          <p className="elan-section-kicker">{content.about.kicker}</p>
          <h2 className="elan-h2">{content.about.title}</h2>
          <p className="elan-lead">{content.about.body}</p>
          <div className="elan-pillars">
            {content.pillars.map((p) => (
              <article className="elan-pillar" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="elan-section" style={{ paddingTop: 0 }} id="residences">
        <div className="elan-wrap">
          <p className="elan-section-kicker">Signature residences</p>
          <h2 className="elan-h2">Homes shaped for branded living.</h2>
          <div className="elan-features">
            {content.features.map((f) => (
              <article className="elan-feature" key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
          <ul className="elan-configs">
            {content.configs.map((c) => (
              <li key={c.label}>
                <strong>{c.label}</strong>
                <span>{c.detail}</span>
              </li>
            ))}
          </ul>
          <p className="elan-notice">{content.notice}</p>
        </div>
      </section>

      <section className="elan-section elan-dark" id="location">
        <div className="elan-wrap">
          <p className="elan-section-kicker">{content.location.kicker}</p>
          <h2 className="elan-h2">{content.location.title}</h2>
          <div className="elan-connect">
            {content.location.points.map((p) => (
              <div key={p.t}>
                <strong>{p.t}</strong>
                <span>{p.d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="elan-section">
        <div className="elan-wrap">
          <p className="elan-section-kicker">Atmosphere</p>
          <h2 className="elan-h2">A destination, not a tower alone.</h2>
          <div className="elan-gallery">
            {content.gallery.map((g) => (
              <figure key={g.caption}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt={g.alt} />
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="elan-section elan-faq" id="faq">
        <div className="elan-wrap">
          <p className="elan-section-kicker">Questions buyers ask</p>
          <h2 className="elan-h2">What we can say today.</h2>
          {content.faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="elan-section elan-enquire" id="interest">
        <div className="elan-wrap">
          <p className="elan-section-kicker">Interest list</p>
          <h2 className="elan-h2">Be first when RERA opens sales.</h2>
          <p className="elan-lead">
            Leave your details for launch updates. No obligation — and no booking before registration.
          </p>
          <InterestForm />
        </div>
      </section>

      <footer className="elan-footer">
        <div className="elan-wrap">
          <p>
            <strong style={{ color: "var(--elan-white)" }}>{content.project}</strong> · {AppInfo.address}
          </p>
          <p>
            <a href={`tel:${AppInfo.phone}`}>{AppInfo.phone}</a> ·{" "}
            <a href={`mailto:${AppInfo.email}`}>{AppInfo.email}</a>
          </p>
          <p style={{ marginTop: "1.1rem" }}>{content.disclaimer}</p>
          <div className="elan-footer-links">
            <a href="/privacy">Privacy</a>
            <a href="/disclaimer">Disclaimer</a>
            <a href="https://haryanarera.gov.in/" target="_blank" rel="noreferrer">
              Haryana RERA
            </a>
          </div>
          <p style={{ marginTop: "1rem", opacity: 0.7 }}>
            Independent channel marketing microsite · © Investors Avenue
          </p>
        </div>
      </footer>
    </div>
  );
}
