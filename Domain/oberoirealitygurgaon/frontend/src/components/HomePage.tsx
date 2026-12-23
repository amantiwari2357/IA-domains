"use client";

import { useState } from "react";
import { content } from "@/lib/site-content";
import AppInfo from "@/lib/web-meta";
import { EnquireForm } from "./EnquireForm";

function IconArrow({ dir = "right" }: { dir?: "right" | "down" | "up-right" }) {
  if (dir === "down") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d="M12 5v14M5 12l7 7 7-7" />
      </svg>
    );
  }
  if (dir === "up-right") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d="M7 17L17 7M8 7h9v9" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

export function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="site-header">
        <div className="site-header-inner section-shell">
          <a href="#top" className="brand-mark" aria-label="Oberoi Realty home" onClick={closeMenu}>
            <span className="font-display text-2xl leading-none">OBEROI</span>
            <span className="brand-submark">REALTY</span>
          </a>

          <nav aria-label="Main navigation" className="desktop-nav">
            {content.nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="header-cta">
            Enquire <IconArrow dir="up-right" />
          </a>

          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            className="mobile-menu-button"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        {isMenuOpen ? (
          <nav aria-label="Mobile navigation" className="mobile-nav section-shell">
            {content.nav.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <a href="#contact" onClick={closeMenu}>
              Enquire <IconArrow dir="up-right" />
            </a>
          </nav>
        ) : null}
      </header>

      <main id="top">
        <section aria-labelledby="hero-title" className="hero-section">
          <div className="hero-visual" aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              className="hero-image"
              fetchPriority="high"
              src="/oberoi-residences-hero.jpg"
            />
            <div className="hero-overlay" />
          </div>
          <div className="hero-content section-shell">
            <p className="hero-eyebrow">{content.heroEyebrow}</p>
            <h1 id="hero-title" className="hero-title font-display">
              <span>{content.heroTitle[0]}</span>
              <span className="hero-title-second">{content.heroTitle[1]}</span>
            </h1>
            <p className="hero-description">
              {content.heroDescription[0]}
              <span>{content.heroDescription[1]}</span>
            </p>
            <a className="hero-button" href="#residences">
              Discover residences <IconArrow dir="down" />
            </a>
          </div>
          <p className="hero-location">{content.heroLocation}</p>
          <p className="hero-image-note">Architectural impression</p>
        </section>

        <section id="philosophy" className="section-padding">
          <div className="section-shell philosophy-layout">
            <div className="philosophy-copy">
              <p className="section-eyebrow">{content.philosophy.eyebrow}</p>
              <h2 className="section-title font-display">
                {content.philosophy.titleBefore}
                <em>{content.philosophy.titleEm}</em>
              </h2>
              <p className="section-description">{content.philosophy.body}</p>
              <a className="text-link" href="#life">
                {content.philosophy.linkLabel} <IconArrow />
              </a>
            </div>
            <figure className="photo-frame philosophy-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Illustrative monochrome interior with a wide view across the city"
                loading="lazy"
                src="/oberoi-residences-interior.jpg"
              />
              <figcaption>{content.philosophy.caption}</figcaption>
            </figure>
          </div>

          <div className="section-shell philosophy-points">
            {content.philosophy.points.map((p) => (
              <article key={p.n}>
                <span>{p.n}</span>
                <h3 className="font-display">{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="residences" className="section-padding residences-section">
          <div className="section-shell">
            <div className="residences-heading">
              <div>
                <p className="section-eyebrow">{content.residences.eyebrow}</p>
                <h2 className="section-title font-display">{content.residences.title}</h2>
              </div>
              <p className="section-description">{content.residences.lead}</p>
            </div>

            <div className="residences-grid">
              {content.residences.items.map((residence, index) => (
                <article className="residence-card" key={residence.name}>
                  <a
                    aria-label={`Explore ${residence.name}`}
                    className="photo-frame residence-photo"
                    href={residence.href}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img alt={residence.alt} loading="lazy" src={residence.image} />
                    <span className="residence-index">0{index + 1}</span>
                    <span className="residence-photo-arrow" aria-hidden>
                      <IconArrow dir="up-right" />
                    </span>
                  </a>
                  <div className="residence-details">
                    <div>
                      <p className="residence-location">{residence.location}</p>
                      <h3 className="font-display">{residence.name}</h3>
                    </div>
                    <span className="residence-status">{residence.status}</span>
                  </div>
                  <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.55 }}>
                    {residence.meta}
                  </p>
                  <a className="text-link residence-link" href={residence.href}>
                    {residence.href === "#contact" ? "Enquire now" : "Explore"} <IconArrow />
                  </a>
                </article>
              ))}
            </div>
            <p className="image-disclaimer">
              Images are illustrative. {content.residences.rera}
            </p>
          </div>
        </section>

        <section id="life" className="section-padding life-section">
          <div className="section-shell life-layout">
            <figure className="photo-frame life-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Illustrative garden courtyard with residential towers"
                loading="lazy"
                src="/oberoi-residences-garden.jpg"
              />
              <figcaption>{content.life.caption}</figcaption>
            </figure>
            <div className="life-copy">
              <p className="section-eyebrow">{content.life.eyebrow}</p>
              <h2 className="section-title font-display">{content.life.title}</h2>
              <p className="section-description">{content.life.body}</p>
              <div className="life-signature">
                <span className="font-display">{content.life.signature[0]}</span>
                <span>{content.life.signature[1]}</span>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="inquiry-section section-padding">
          <div className="section-shell inquiry-layout">
            <div className="inquiry-copy">
              <p className="section-eyebrow">{content.contact.eyebrow}</p>
              <h2 className="section-title font-display">{content.contact.title}</h2>
              <p className="section-description">{content.contact.body}</p>
              <p className="inquiry-aside">{content.contact.aside}</p>
            </div>
            <div className="inquiry-form-wrap">
              <EnquireForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-content">
          <a href="#top" className="brand-mark footer-brand" aria-label="Back to top">
            <span className="font-display text-2xl leading-none">OBEROI</span>
            <span className="brand-submark">REALTY</span>
          </a>
          <p>Thoughtfully made for living · {content.project}</p>
          <p>
            <a href={`tel:${AppInfo.phone}`}>{AppInfo.phone}</a> ·{" "}
            <a href={`mailto:${AppInfo.email}`}>{AppInfo.email}</a>
          </p>
          <a href="https://www.oberoirealty.com/" rel="noreferrer" target="_blank">
            Official website <IconArrow dir="up-right" />
          </a>
          <div className="footer-links">
            <a href="/privacy">Privacy</a>
            <a href="/disclaimer">Disclaimer</a>
            <a href="https://haryanarera.gov.in/" target="_blank" rel="noreferrer">
              Haryana RERA
            </a>
          </div>
          <p className="footer-disclaimer">{content.disclaimer}</p>
          <span className="footer-copyright">
            Independent marketing microsite · © Investors Avenue channel enquiry page
          </span>
        </div>
      </footer>
    </div>
  );
}
