"use client";

import { useState } from "react";
import { content } from "@/lib/site-content";
import AppInfo from "@/lib/web-meta";
import { LeadForm } from "./LeadForm";

export function DistrictPage() {
  const [source, setSource] = useState("m3m-billionaire-enquiry");

  return (
    <div className="m3m-page">
      <header className="m3m-hero" id="top">
        <nav className="m3m-nav" aria-label="Primary">
          <div className="m3m-nav-brand">
            <a className="mark" href="#top">
              M3M
            </a>
            <p className="sub">SCDA · Smart City Delhi Airport · Sector 111</p>
          </div>
          <div className="m3m-nav-links">
            {content.nav.map((n) => (
              <a key={n.href} href={n.href} className={n.href === "#enquire" ? "cta" : undefined}>
                {n.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="m3m-hero-center">
          <p className="brand">{content.brand}</p>
          <h1>{content.district}</h1>
          <p className="by">Branded residences district</p>
          <p className="tag">{content.tagline}</p>
          <p className="line">{content.heroLine}</p>
        </div>

        <div className="m3m-hero-meta">
          <span>{content.locatedAt}</span>
          <span>{content.nextTo}</span>
        </div>
      </header>

      <section className="m3m-section m3m-story" id="story">
        <div className="m3m-wrap m3m-story-grid">
          <div>
            <p className="m3m-kicker">{content.aboutDistrict.kicker}</p>
            <h2 className="m3m-h2">{content.aboutDistrict.title}</h2>
            <p className="m3m-lead">{content.aboutDistrict.body}</p>
          </div>
          <div>
            <p className="m3m-kicker">{content.aboutBrand.kicker}</p>
            <h2 className="m3m-h2">{content.aboutBrand.title}</h2>
            <p className="m3m-lead">{content.aboutBrand.body}</p>
          </div>
        </div>
      </section>

      <section className="m3m-section" id="collections">
        <div className="m3m-wrap">
          <p className="m3m-kicker">Our offerings</p>
          <h2 className="m3m-h2">A collection of global icons.</h2>
          <div className="m3m-collections">
            {content.collections.map((c) => (
              <article className="m3m-card" key={c.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.image} alt="" />
                <div className="m3m-card-body">
                  <h3>{c.name}</h3>
                  <p className="meta">{c.meta}</p>
                  <p>{c.body}</p>
                  <a
                    href="#enquire"
                    onClick={() => setSource(c.source)}
                  >
                    {c.cta}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="m3m-section" style={{ paddingTop: 0 }} id="residences">
        <div className="m3m-wrap">
          <p className="m3m-kicker">The residences</p>
          <h2 className="m3m-h2">Quiet sophistication, by design.</h2>
          <div className="m3m-features">
            {content.residences.map((r) => (
              <article className="m3m-feature" key={r.title}>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="m3m-section m3m-club" id="club">
        <div className="m3m-wrap">
          <p className="m3m-kicker">{content.club.kicker}</p>
          <h2 className="m3m-h2">{content.club.title}</h2>
          <p className="m3m-lead">{content.club.body}</p>
          <ul className="m3m-chips">
            {content.club.spaces.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="m3m-section" id="scda">
        <div className="m3m-wrap">
          <p className="m3m-kicker">{content.scda.kicker}</p>
          <h2 className="m3m-h2">{content.scda.title}</h2>
          <p className="m3m-lead">{content.scda.body}</p>
          <dl className="m3m-connect">
            {content.connect.map((c) => (
              <div key={c.k}>
                <dt>{c.k}</dt>
                <dd>{c.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="m3m-section m3m-faq" id="faq">
        <div className="m3m-wrap">
          <p className="m3m-kicker">FAQ</p>
          <h2 className="m3m-h2">District questions.</h2>
          {content.faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="m3m-section m3m-enquire" id="enquire">
        <div className="m3m-wrap">
          <p className="m3m-kicker">Enquire</p>
          <h2 className="m3m-h2">Speak with our desk.</h2>
          <p className="m3m-lead">
            Tell us which collection interests you. Indicative figures are for guidance — we will share
            current inventory notes.
          </p>
          <LeadForm source={source} />
        </div>
      </section>

      <footer className="m3m-footer">
        <div className="m3m-wrap">
          <p>
            <strong style={{ color: "var(--m3m-white)" }}>{content.district}</strong> · {content.brand} ·
            Sector 111
          </p>
          <p>
            <a href={`tel:${AppInfo.phone}`}>{AppInfo.phone}</a> ·{" "}
            <a href={`mailto:${AppInfo.email}`}>{AppInfo.email}</a>
          </p>
          <p style={{ marginTop: "1rem" }}>{content.disclaimer}</p>
          <div className="m3m-footer-links">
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

      <div className="m3m-sticky">
        <span
          style={{
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            fontSize: "0.68rem",
          }}
        >
          Billionaire’s Block · Sector 111
        </span>
        <a href="#enquire">Enquire</a>
      </div>
    </div>
  );
}
