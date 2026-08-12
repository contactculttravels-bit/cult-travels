"use client";

import { useState } from "react";

const navLinks = [
  { href: "#services", label: "Wine Experiences" },
  { href: "#programs", label: "Wine Journeys" },
  { href: "#curators", label: "Curators" },
  { href: "#destinations", label: "Bordeaux" },
  { href: "#services", label: "Services" },
  { href: "#footer", label: "More" },
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="topbar">
      <div className="shell topbar-inner">
        <a className="brand" href="#hero" onClick={closeMenu}>
          Cult Travels
        </a>

        <button
          type="button"
          className="mobile-menu-button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation-panel"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className="topnav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={`${link.href}-${link.label}`} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="topbar-actions">
          <span className="search-chip">Search</span>
          <span className="lang-chip">EN</span>
          <a className="quote-button" href="#cta">
            Request a Quote
          </a>
        </div>
      </div>

      <div
        id="mobile-navigation-panel"
        className={`mobile-menu-panel-shell${isOpen ? " is-open" : ""}`}
      >
        <div className="shell mobile-menu-shell">
          <div className="mobile-menu-panel">
            <nav className="mobile-menu-links" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a key={`mobile-${link.href}-${link.label}`} href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mobile-menu-actions">
              <span className="search-chip">Search</span>
              <span className="lang-chip">EN</span>
              <a className="quote-button" href="#cta" onClick={closeMenu}>
                Request a Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
