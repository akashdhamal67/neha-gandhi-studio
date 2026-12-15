import { STUDIO_INFO } from '../data/studioData.js?v=47';
import { escapeHtml } from '../utils/mediaSlot.js?v=43';

export function renderHeader() {
  const crestMarkup = STUDIO_INFO.logoSrc
    ? `<img src="${escapeHtml(STUDIO_INFO.logoSrc)}" alt="${escapeHtml(STUDIO_INFO.brandName)} emblem" class="brand-lockup-img" />`
    : '';

  const logoMarkup = `
    ${crestMarkup}
    <span class="brand-lockup-text">
      <span class="brand-wordmark">NEHA GANDHI</span>
      <span class="brand-submark">STUDIO</span>
    </span>
  `;

  return `
    <header class="studio-header" id="studio-header">
      <a href="#home" class="brand-lockup" data-nav="/" data-cursor="interactive" aria-label="Go to home page">
        ${logoMarkup}
      </a>

      <nav class="header-nav" aria-label="Primary Navigation">
        <ul class="header-nav-list">
          <li><a href="#about-studio" class="nav-link" data-scroll="about-studio" data-cursor="interactive">The Studio</a></li>
          <li><a href="#purpose-vision" class="nav-link" data-scroll="purpose-vision" data-cursor="interactive">Purpose</a></li>
          <li><a href="#why-studio" class="nav-link" data-scroll="why-studio" data-cursor="interactive">Why Us</a></li>
          <li><a href="#collections" class="nav-link" data-scroll="collections" data-cursor="interactive">Collections</a></li>
          <li><a href="#signature-designs" class="nav-link" data-scroll="signature-designs" data-cursor="interactive">Designs</a></li>
          <li><a href="#appointments" class="nav-link" data-scroll="appointments" data-cursor="interactive">Appointments</a></li>
        </ul>
      </nav>

      <div class="header-actions">
        <button
          type="button"
          class="btn-editorial header-enquiry-btn"
          data-open-enquiry="Private Studio Appointment"
          data-enquiry-type="Private Studio Appointment"
          data-cursor="magnetic"
        >
          Pre-Book / Enquire
        </button>
      </div>

      <button
        type="button"
        class="mobile-menu-trigger"
        id="mobile-menu-open"
        aria-expanded="false"
        aria-controls="mobile-drawer"
        aria-label="Open navigation menu"
      >
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true">
          <line x1="0" y1="1.5" x2="16" y2="1.5" stroke="currentColor" stroke-width="1.3" />
          <line x1="0" y1="6" x2="16" y2="6" stroke="currentColor" stroke-width="1.3" />
          <line x1="0" y1="10.5" x2="16" y2="10.5" stroke="currentColor" stroke-width="1.3" />
        </svg>
        <span>Menu</span>
      </button>
    </header>

    <div class="mobile-drawer pattern-kolam" id="mobile-drawer" aria-hidden="true" role="dialog" aria-label="Mobile Navigation">
      <div class="mobile-drawer-top">
        <a href="#home" class="brand-lockup" data-nav="/" data-close-drawer aria-label="Go to home page">
          ${logoMarkup}
        </a>
        <button type="button" class="mobile-drawer-close" id="mobile-menu-close">Close</button>
      </div>

      <nav class="mobile-drawer-links" aria-label="Mobile Menu Links">
        <a href="#/" class="mobile-drawer-link" data-nav="/" data-close-drawer>Home</a>
        <a href="#about-studio" class="mobile-drawer-link" data-scroll="about-studio" data-close-drawer>The Studio</a>
        <a href="#purpose-vision" class="mobile-drawer-link" data-scroll="purpose-vision" data-close-drawer>Our Purpose &amp; Vision</a>
        <a href="#why-studio" class="mobile-drawer-link" data-scroll="why-studio" data-close-drawer>Why Neha Gandhi Studio</a>
        <a href="#collections" class="mobile-drawer-link" data-scroll="collections" data-close-drawer>Collections &amp; Occasions</a>
        <a href="#signature-designs" class="mobile-drawer-link" data-scroll="signature-designs" data-close-drawer>Signature Designs</a>
        <a href="#appointments" class="mobile-drawer-link" data-scroll="appointments" data-close-drawer>Appointments</a>
      </nav>

      <div class="mobile-drawer-footer">
        <button
          type="button"
          class="btn-editorial btn-editorial-accent"
          data-open-enquiry="Private Studio Appointment"
          data-enquiry-type="Private Studio Appointment"
          data-close-drawer
        >
          Pre-Book / Enquire
        </button>
        <a
          href="${escapeHtml(STUDIO_INFO.instagramUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="kicker"
        >
          Instagram: ${escapeHtml(STUDIO_INFO.instagramHandle)} &nearr;
        </a>
      </div>
    </div>
  `;
}

export function renderFooter() {
  const year = new Date().getFullYear();
  return `
    <footer class="studio-footer pattern-paisley">
      <div class="footer-inner">
        <div class="footer-brand">
          ${
            STUDIO_INFO.logoSrc
              ? `<a href="#home" class="footer-logo-link" data-nav="/" data-cursor="interactive" aria-label="Go to home page"><img src="${escapeHtml(STUDIO_INFO.logoSrc)}" alt="${escapeHtml(STUDIO_INFO.brandName)} emblem" class="footer-logo-img" /></a>`
              : ''
          }
          <div class="footer-copy">
            &copy; ${year} NEHA GANDHI STUDIO · CONTEMPORARY INDIAN WEAR LABEL
          </div>
        </div>

        <div class="footer-links">
          <a href="${escapeHtml(STUDIO_INFO.instagramUrl)}" target="_blank" rel="noopener noreferrer" class="nav-link" data-cursor="interactive">
            Instagram
          </a>
          <a href="#appointments" class="nav-link" data-scroll="appointments" data-cursor="interactive">
            Appointments
          </a>
          <button
            type="button"
            class="btn-editorial-ghost"
            data-open-enquiry="Private Studio Appointment"
            data-enquiry-type="Private Studio Appointment"
            data-cursor="interactive"
          >
            Pre-Book / Enquire
          </button>
        </div>
      </div>
    </footer>
  `;
}
