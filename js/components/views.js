import {
  STUDIO_INFO,
  COLLECTIONS,
  DESIGNS,
  getCollectionBySlug,
  getDesignBySlug,
  getDesignsByCollection,
} from '../data/studioData.js?v=48';
import { escapeHtml, renderMediaSlot, renderLotusDivider } from '../utils/mediaSlot.js?v=43';

function renderDesignCard(design) {
  const leadMedia = design.gallery[0];
  return `
    <article class="design-card">
      <div
        class="design-card-media"
        data-nav="/designs/${escapeHtml(design.slug)}"
        data-cursor="view"
        role="button"
        tabindex="0"
        aria-label="Inspect ${escapeHtml(design.name)}"
      >
        <span class="design-card-badge"><span class="accent-leaf-dot" aria-hidden="true"></span>Curated Piece</span>
        ${renderMediaSlot(leadMedia, { alt: design.name })}
      </div>

      <div class="design-card-info">
        <span class="design-card-collection">${escapeHtml(design.collectionName)}</span>
        <h3
          class="design-card-title"
          data-nav="/designs/${escapeHtml(design.slug)}"
          data-cursor="interactive"
        >
          ${escapeHtml(design.name)}
        </h3>
        <p class="design-card-subtitle">${escapeHtml(design.subtitle)}</p>
        <p class="design-card-craft">${escapeHtml(design.craftSummary)}</p>

        <div class="design-card-actions">
          <button
            type="button"
            class="design-action-link design-action-details"
            data-nav="/designs/${escapeHtml(design.slug)}"
            data-cursor="interactive"
          >
            <span class="design-action-text">View Details</span>
            <span class="design-action-arrow" aria-hidden="true">&#8599;</span>
          </button>
          <button
            type="button"
            class="design-action-link design-action-enquire"
            data-open-enquiry="${escapeHtml(`${design.collectionName} — ${design.name}`)}"
            data-enquiry-type="Pre-Book Piece"
            data-cursor="magnetic"
          >
            <span class="design-action-text">Pre-Book / Enquire</span>
            <span class="design-action-arrow" aria-hidden="true">&#8594;</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

export function renderHomeView() {
  const { hero, brandPersonality, purposeAndVision, uspSection, occasions, brandKeywords, appointments } = STUDIO_INFO;

  return `
    <main>
      <!-- 1. CINEMATIC HERO -->
      <section id="home" class="hero-section" aria-label="Neha Gandhi Studio Hero">
        <div class="hero-media-layer">
          ${renderMediaSlot(hero.media, { alt: 'Neha Gandhi Studio Contemporary Indian Wear', autoplayVideo: true })}
        </div>
        <div class="hero-scrim" aria-hidden="true"></div>

        <div class="hero-content">
          <div class="hero-box">
            <span class="kicker kicker-accent">${escapeHtml(hero.kicker)}</span>
            <h1 class="hero-title">
              ${hero.headline.map((line) => escapeHtml(line)).join('<br />')}
            </h1>
            <p class="hero-subtitle">${escapeHtml(hero.subtitle)}</p>

            <div class="hero-cta-row">
              <a href="#collections" class="btn-editorial" data-scroll="collections" data-cursor="magnetic">
                Explore Collections
              </a>
              <button
                type="button"
                class="btn-editorial btn-editorial-accent"
                data-open-enquiry="Private Studio Appointment"
                data-enquiry-type="Private Studio Appointment"
                data-cursor="magnetic"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>

        <div class="hero-scroll-cue" aria-hidden="true">
          <span>Scroll</span>
          <span class="hero-scroll-line"></span>
        </div>
      </section>

      <!-- 2. BRAND PERSONALITY / ABOUT THE STUDIO (PDF Page 2 & Page 8) -->
      <section id="about-studio" class="editorial-section pattern-kolam reveal-target" aria-label="Brand Personality">
        <div class="editorial-inner studio-grid">
          <div class="studio-portrait-frame" data-reveal="2">
            ${renderMediaSlot(brandPersonality.portrait, { alt: 'Neha Gandhi Studio design studio' })}
          </div>

          <div class="studio-copy-col">
            <span class="kicker kicker-accent" data-reveal="1">${escapeHtml(brandPersonality.kicker)}</span>
            <h2 class="section-heading" data-reveal="2">${escapeHtml(brandPersonality.heading)}</h2>

            <div class="manifesto-body-block" data-reveal="3">
              <div class="manifesto-rule" aria-hidden="true"></div>
              <div class="manifesto-paragraphs">
                ${brandPersonality.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
              </div>
            </div>

            <div class="positioning-callout" data-reveal="4">
              &ldquo;${escapeHtml(brandPersonality.positioningStatement)}&rdquo;
            </div>
          </div>
        </div>
      </section>

      <!-- 3. OUR PURPOSE & OUR VISION (PDF Page 3 — Deep Maroon Alternating Section) -->
      <section id="purpose-vision" class="editorial-section section-maroon pattern-paisley reveal-target" aria-label="Our Purpose and Vision">
        <div class="editorial-inner">
          <div class="section-header-copy">
            <span class="kicker kicker-accent" data-reveal="1">${escapeHtml(purposeAndVision.kicker)}</span>
            <h2 class="section-heading" data-reveal="2">${escapeHtml(purposeAndVision.heading)}</h2>
          </div>

          ${renderLotusDivider()}

          <div class="purpose-vision-grid" data-reveal="3">
            <article class="pv-card">
              <span class="pv-pill">${escapeHtml(purposeAndVision.purposeLabel)}</span>
              <p class="pv-statement">${escapeHtml(purposeAndVision.purposeText)}</p>
            </article>

            <article class="pv-card">
              <span class="pv-pill">${escapeHtml(purposeAndVision.visionLabel)}</span>
              <p class="pv-statement">${escapeHtml(purposeAndVision.visionText)}</p>
            </article>
          </div>
        </div>
      </section>

      <!-- 4. WHY NEHA GANDHI STUDIO — 5 USPs (PDF Page 4 — Cream Section) -->
      <section id="why-studio" class="editorial-section pattern-kolam reveal-target" aria-label="Why Neha Gandhi Studio">
        <div class="editorial-inner">
          <div class="section-header-row">
            <div class="section-header-copy">
              <span class="kicker kicker-accent" data-reveal="1">${escapeHtml(uspSection.kicker)}</span>
              <h2 class="section-heading" data-reveal="2">${escapeHtml(uspSection.heading)}</h2>
              <p class="section-lead" data-reveal="3">${escapeHtml(uspSection.lead)}</p>
            </div>
          </div>

          <div class="usp-grid" data-reveal="4">
            ${uspSection.items
              .map(
                (usp) => `
              <article class="usp-card">
                <span class="usp-num"><span class="accent-leaf-dot" aria-hidden="true"></span>${escapeHtml(usp.num)}</span>
                <h3 class="usp-title">${escapeHtml(usp.title)}</h3>
                <p class="usp-desc">${escapeHtml(usp.description)}</p>
              </article>
            `
              )
              .join('')}
          </div>

          <div class="usp-visual-banner" data-reveal="4">
            <div class="usp-visual-media">
              ${renderMediaSlot(uspSection.craftMedia, { alt: 'Refined finishing and surface embellishment' })}
            </div>
            <div class="section-header-copy">
              <span class="kicker kicker-accent">Detail &amp; Finishing</span>
              <h3 class="section-heading" style="font-size: clamp(1.5rem, 2.4vw, 2.1rem);">
                Considered craftsmanship across every silhouette.
              </h3>
              <p class="section-lead">
                From surface embellishments and finishing techniques to thoughtful construction, every collection balances elegance, versatility, and durability.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. FEATURED COLLECTIONS, OCCASIONS & BRAND KEYWORDS (PDF Page 6 — Maroon Section) -->
      <section id="collections" class="editorial-section section-maroon pattern-paisley reveal-target" aria-label="Collections and Occasions">
        <div class="editorial-inner">
          <div class="section-header-row">
            <div class="section-header-copy">
              <span class="kicker kicker-accent" data-reveal="1">Limited, Thoughtful Collections</span>
              <h2 class="section-heading" data-reveal="2">Collections &amp; Occasions</h2>
              <p class="section-lead" data-reveal="3">
                Small, curated collections designed with intention rather than volume, giving each piece a sense of exclusivity.
              </p>
            </div>
          </div>

          <div class="collections-grid" data-reveal="4">
            ${COLLECTIONS.map(
              (col) => `
              <article
                class="collection-card"
                data-nav="/collections/${escapeHtml(col.slug)}"
                data-cursor="explore"
                tabindex="0"
                role="button"
                aria-label="Explore ${escapeHtml(col.title)} collection"
              >
                <div class="collection-card-media">
                  ${renderMediaSlot(col.coverMedia, { alt: col.title })}
                </div>
                <div class="collection-card-body">
                  <div class="collection-card-meta">
                    <span>${escapeHtml(col.indexLabel)}</span>
                    <span class="collection-card-meta-tag"><span class="accent-leaf-dot" aria-hidden="true"></span>Curated</span>
                  </div>
                  <h3 class="collection-card-title">${escapeHtml(col.title)}</h3>
                  <p class="collection-card-desc">${escapeHtml(col.subtitle)}</p>
                  <span class="collection-card-cta">Explore Collection &rarr;</span>
                </div>
              </article>
            `
            ).join('')}
          </div>

          <div class="occasions-band" data-reveal="4">
            <div>
              <span class="kicker kicker-accent">Occasions</span>
              <div class="occasions-pills">
                ${occasions
                  .map(
                    (occ) => `
                  <span class="occasion-pill"><span class="accent-leaf-dot" aria-hidden="true"></span>${escapeHtml(occ)}</span>
                `
                  )
                  .join('')}
              </div>
            </div>

            <div>
              <span class="kicker kicker-accent">Brand Attributes</span>
              <div class="occasions-pills">
                ${brandKeywords.map((kw) => `<span class="occasion-pill keyword-pill">${escapeHtml(kw)}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. SIGNATURE DESIGNS (Cream Section) -->
      <section id="signature-designs" class="editorial-section pattern-kolam reveal-target" aria-label="Signature Designs">
        <div class="editorial-inner">
          <div class="section-header-row">
            <div class="section-header-copy">
              <span class="kicker kicker-accent" data-reveal="1">Curated Edit</span>
              <h2 class="section-heading" data-reveal="2">Signature Pieces</h2>
              <p class="section-lead" data-reveal="3">
                Select any piece to view silhouette angles, finishing details, or submit a Pre-Book / Enquire request.
              </p>
            </div>
          </div>

          ${renderLotusDivider()}

          <div class="designs-grid" data-reveal="4">
            ${DESIGNS.map((design) => renderDesignCard(design)).join('')}
          </div>
        </div>
      </section>

      <!-- 7. APPOINTMENTS & LONG-TERM BRAND ASPIRATION (PDF Page 8 — Deep Maroon Section) -->
      <section id="appointments" class="editorial-section section-maroon pattern-paisley reveal-target" aria-label="Appointments and Contact">
        <div class="editorial-inner">
          <div class="appointments-grid">
            <div class="studio-copy-col">
              <span class="kicker kicker-accent" data-reveal="1">${escapeHtml(appointments.kicker)}</span>
              <h2 class="section-heading" data-reveal="2">${escapeHtml(appointments.heading)}</h2>
              <p class="section-lead" data-reveal="3">${escapeHtml(appointments.lead)}</p>
              <div class="hero-cta-row" data-reveal="4">
                <button
                  type="button"
                  class="btn-editorial btn-editorial-accent"
                  data-open-enquiry="Private Studio Appointment"
                  data-enquiry-type="Private Studio Appointment"
                  data-cursor="magnetic"
                >
                  Book Appointment
                </button>
                <a
                  href="${escapeHtml(STUDIO_INFO.instagramUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-editorial"
                  data-cursor="interactive"
                >
                  Follow @nehagandhistudio
                </a>
              </div>
            </div>

            <div class="appointment-cards" data-reveal="4">
              ${appointments.cards
                .map(
                  (card) => `
                <div class="appointment-box">
                  <span class="appointment-box-label">${escapeHtml(card.label)}</span>
                  ${
                    card.href
                      ? `<a href="${escapeHtml(card.href)}" target="_blank" rel="noopener noreferrer" class="appointment-box-value" data-cursor="interactive">${escapeHtml(card.value)} &nearr;</a>`
                      : `<div class="appointment-box-value">${escapeHtml(card.value)}</div>`
                  }
                  <p class="appointment-box-note">${escapeHtml(card.note)}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <p class="aspiration-closing" data-reveal="4">
            &ldquo;${escapeHtml(appointments.aspiration)}&rdquo;
          </p>
        </div>
      </section>
    </main>
  `;
}

export function renderCollectionView(slug) {
  const collection = getCollectionBySlug(slug);
  const pieces = getDesignsByCollection(collection.slug);

  return `
    <main class="detail-page">
      <section class="collection-hero" aria-label="${escapeHtml(collection.title)} Collection Hero">
        <div class="collection-hero-media">
          ${renderMediaSlot(collection.coverMedia, { alt: collection.title, lazy: false })}
        </div>
        <div class="hero-scrim" aria-hidden="true"></div>

        <div class="collection-hero-overlay">
          <div class="back-bar">
            <a href="#/" class="back-link" data-nav="/" data-cursor="interactive">
              &larr; Back to All Collections
            </a>
          </div>
          <span class="kicker kicker-accent">${escapeHtml(collection.indexLabel)}</span>
          <h1 class="collection-hero-title">${escapeHtml(collection.title)}</h1>
          <p class="collection-hero-statement">${escapeHtml(collection.heroStatement)}</p>
          <p class="section-lead">${escapeHtml(collection.subtitle)}</p>

          <div class="hero-cta-row">
            <a href="#collection-pieces" class="btn-editorial" data-scroll="collection-pieces" data-cursor="magnetic">
              View Pieces
            </a>
            <button
              type="button"
              class="btn-editorial btn-editorial-accent"
              data-open-enquiry="${escapeHtml(collection.title)} Collection Enquiry"
              data-enquiry-type="Private Studio Appointment"
              data-cursor="magnetic"
            >
              Pre-Book / Enquire
            </button>
          </div>
        </div>
      </section>

      <section class="collection-philosophy pattern-kolam">
        <div class="editorial-inner collection-philosophy-inner">
          <span class="kicker kicker-accent">Collection Notes</span>
          <h2 class="section-heading" style="font-size: clamp(1.7rem, 2.8vw, 2.4rem);">
            ${escapeHtml(collection.title)}
          </h2>
          <p class="section-lead">${escapeHtml(collection.philosophy)}</p>
        </div>
      </section>

      <section id="collection-pieces" class="editorial-section section-maroon pattern-paisley">
        <div class="editorial-inner">
          <div class="section-header-row">
            <div class="section-header-copy">
              <span class="kicker kicker-accent">Curated Edit</span>
              <h2 class="section-heading">${escapeHtml(collection.title)} Pieces</h2>
            </div>
          </div>

          <div class="collection-pieces-grid">
            ${pieces.map((design) => renderDesignCard(design)).join('')}
          </div>
        </div>
      </section>

      <section class="next-collection-band pattern-kolam">
        <span class="kicker">Continue Exploring</span>
        <h2 class="section-heading">Next: ${escapeHtml(collection.nextCollectionTitle)}</h2>
        <button
          type="button"
          class="btn-editorial"
          data-nav="/collections/${escapeHtml(collection.nextCollectionSlug)}"
          data-cursor="magnetic"
        >
          Explore ${escapeHtml(collection.nextCollectionTitle)}
        </button>
      </section>
    </main>
  `;
}

export function renderDesignDetailView(slug) {
  const design = getDesignBySlug(slug);
  const related = DESIGNS.filter((d) => d.slug !== design.slug).slice(0, 3);
  const firstFrame = design.gallery[0];

  return `
    <main class="detail-page pattern-kolam">
      <div class="design-detail-wrapper">
        <div class="back-bar">
          <a
            href="#/collections/${escapeHtml(design.collectionSlug)}"
            class="back-link"
            data-nav="/collections/${escapeHtml(design.collectionSlug)}"
            data-cursor="interactive"
          >
            &larr; Back to ${escapeHtml(design.collectionName)}
          </a>
        </div>

        <div class="design-detail-grid">
          <div class="design-gallery-col">
            <div class="design-main-frame" id="design-main-frame">
              ${
                design.video
                  ? design.video.includes('drive.google.com')
                    ? `<iframe class="design-main-video-iframe" src="${escapeHtml(design.video)}?autoplay=1&mute=1" title="${escapeHtml(design.name)} video" allow="autoplay; fullscreen" allowfullscreen></iframe>`
                    : `<video class="design-main-video" autoplay muted loop playsinline controls preload="metadata" poster="${escapeHtml(firstFrame.imageSrc)}"><source src="${escapeHtml(design.video)}" type="video/mp4"></video>`
                  : renderMediaSlot(firstFrame, { alt: `${design.name} — ${firstFrame.angle}`, lazy: false })
              }
            </div>

            <div class="design-thumbs-row" role="tablist" aria-label="Garment angle selector">
              ${design.gallery
                .map(
                  (item, index) => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${!design.video && index === 0 ? 'true' : 'false'}"
                  class="design-thumb-btn ${!design.video && index === 0 ? 'is-active' : ''}"
                  data-gallery-index="${index}"
                  data-design-slug="${escapeHtml(design.slug)}"
                  aria-label="View ${escapeHtml(item.angle)}"
                >
                  ${renderMediaSlot(item, { alt: `${design.name} — ${item.angle}` })}
                  <span class="design-thumb-caption">${escapeHtml(item.angle)}</span>
                </button>
              `
                )
                .join('')}
              ${
                design.video
                  ? `
                <button
                  type="button"
                  role="tab"
                  aria-selected="true"
                  class="design-thumb-btn design-thumb-video-btn is-active"
                  data-gallery-video="true"
                  data-design-slug="${escapeHtml(design.slug)}"
                  aria-label="Watch Video"
                >
                  <span class="design-thumb-video-wrap">
                    ${renderMediaSlot(firstFrame, { alt: `${design.name} — Watch Video` })}
                    <span class="design-thumb-play-icon" aria-hidden="true">&#9654;</span>
                  </span>
                  <span class="design-thumb-caption">Watch Video</span>
                </button>
              `
                  : ''
              }
            </div>
          </div>

          <div class="design-specs-col">
            <span class="kicker kicker-accent">${escapeHtml(design.collectionName)}</span>
            <h1 class="design-detail-title">${escapeHtml(design.name)}</h1>
            <p class="design-detail-subtitle">${escapeHtml(design.subtitle)}</p>
            <p class="section-lead">${escapeHtml(design.story)}</p>

            <div class="design-meta-table">
              <div class="design-meta-row">
                <span class="design-meta-key">Category</span>
                <span class="design-meta-val">${escapeHtml(design.category)}</span>
              </div>
              <div class="design-meta-row">
                <span class="design-meta-key">Detailing</span>
                <span class="design-meta-val">${escapeHtml(design.craftSummary)}</span>
              </div>
              <div class="design-meta-row">
                <span class="design-meta-key">Availability</span>
                <span class="design-meta-val"><span class="accent-leaf-dot" aria-hidden="true"></span>${escapeHtml(design.commerce.priceDisplay)}</span>
              </div>
            </div>

            <div class="customisation-box">
              <span class="kicker kicker-accent">Appointment &amp; Styling Preferences</span>

              <div>
                <label class="customisation-field-label" for="custom-fit">Occasion</label>
                <select class="editorial-select" id="custom-fit">
                  ${design.customisationOptions.occasions
                    .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
                    .join('')}
                </select>
              </div>

              <div>
                <label class="customisation-field-label" for="custom-palette">Sizing &amp; Fit</label>
                <select class="editorial-select" id="custom-palette">
                  ${design.customisationOptions.sizing
                    .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
                    .join('')}
                </select>
              </div>

              <div>
                <label class="customisation-field-label" for="custom-styling">Styling Notes</label>
                <select class="editorial-select" id="custom-styling">
                  ${design.customisationOptions.notes
                    .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
                    .join('')}
                </select>
              </div>
            </div>

            <div class="design-cta-stack">
              <button
                type="button"
                class="btn-editorial btn-editorial-accent"
                id="design-prebook-btn"
                data-design-name="${escapeHtml(`${design.collectionName} — ${design.name}`)}"
                data-cursor="magnetic"
              >
                Pre-Book / Enquire
              </button>
              <button
                type="button"
                class="btn-editorial"
                data-open-enquiry="Private Studio Appointment — ${escapeHtml(design.name)}"
                data-enquiry-type="Private Studio Appointment"
                data-cursor="interactive"
              >
                Book Studio Appointment
              </button>
              <p class="design-collection-note">
                Small, curated collections designed with intention. Submit an enquiry to pre-book or schedule a private viewing.
              </p>
            </div>
          </div>
        </div>
      </div>

      <section class="editorial-section section-maroon pattern-paisley">
        <div class="editorial-inner">
          <div class="section-header-row">
            <div class="section-header-copy">
              <span class="kicker kicker-accent">More From The Label</span>
              <h2 class="section-heading">Explore Other Pieces</h2>
            </div>
          </div>
          <div class="designs-grid">
            ${related.map((item) => renderDesignCard(item)).join('')}
          </div>
        </div>
      </section>
    </main>
  `;
}
