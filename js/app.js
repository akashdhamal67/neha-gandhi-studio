import { getCollectionBySlug, getDesignBySlug } from './data/studioData.js?v=51';
import { renderMediaSlot } from './utils/mediaSlot.js?v=43';
import { renderHeader, renderFooter } from './components/header.js?v=51';
import { renderEnquiryModal, formatEnquirySummary } from './components/enquiryModal.js?v=43';
import { renderHomeView, renderCollectionView, renderDesignDetailView } from './components/views.js?v=51';

const appRoot = document.getElementById('app');
let pendingScrollSectionId = null;
let lastModalTrigger = null;
let lastDrawerTrigger = null;

function parseRoute() {
  const hash = window.location.hash || '#/';
  const clean = hash.startsWith('#') ? hash.slice(1) : hash;

  if (clean.startsWith('/collections/')) {
    const slug = clean.replace('/collections/', '').replace(/\/$/, '');
    return { view: 'collection', slug };
  }
  if (clean.startsWith('/designs/')) {
    const slug = clean.replace('/designs/', '').replace(/\/$/, '');
    return { view: 'design', slug };
  }
  return { view: 'home', anchor: clean.startsWith('/') ? null : clean };
}

function updateRouteMetadata(route) {
  const defaultTitle = 'Neha Gandhi Studio — Contemporary Indian Wear Label';
  const defaultDesc =
    'Neha Gandhi Studio is a contemporary Indian wear label creating refined, timeless pieces with thoughtful detailing and modern elegance.';
  const descMeta = document.querySelector('meta[name="description"]');

  if (route.view === 'collection') {
    const col = getCollectionBySlug(route.slug);
    document.title = `${col.title} — Neha Gandhi Studio`;
    if (descMeta) descMeta.setAttribute('content', col.subtitle);
  } else if (route.view === 'design') {
    const design = getDesignBySlug(route.slug);
    document.title = `${design.name} — Neha Gandhi Studio`;
    if (descMeta) descMeta.setAttribute('content', `${design.name}: ${design.subtitle}`);
  } else {
    document.title = defaultTitle;
    if (descMeta) descMeta.setAttribute('content', defaultDesc);
  }
}

function releaseActiveVideos() {
  appRoot.querySelectorAll('video').forEach((video) => {
    video.pause();
    video.removeAttribute('src');
    video.querySelectorAll('source').forEach((source) => source.remove());
    video.load();
  });
}

function renderApp({ scrollToTop = true } = {}) {
  const route = parseRoute();
  let pageHtml = '';

  if (route.view === 'collection') {
    pageHtml = renderCollectionView(route.slug);
  } else if (route.view === 'design') {
    pageHtml = renderDesignDetailView(route.slug);
  } else {
    pageHtml = renderHomeView();
  }

  updateRouteMetadata(route);
  releaseActiveVideos();

  appRoot.innerHTML = `
    ${renderHeader()}
    ${pageHtml}
    ${renderFooter()}
    ${renderEnquiryModal()}
  `;

  const targetSectionId = pendingScrollSectionId || route.anchor;
  pendingScrollSectionId = null;

  if (targetSectionId && route.view === 'home') {
    window.scrollTo(0, 0);
    requestAnimationFrame(() => scrollToSection(targetSectionId));
  } else if (scrollToTop) {
    window.scrollTo(0, 0);
  }

  initRevealObserver();
  initHeroVideoPlayback();
  initHoverVideos();
  updateHeaderScrollState();
}

function navigateTo(path) {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const current = parseRoute();

  if (normalized === '/' && current.view === 'home') {
    closeEnquiryModal({ restoreFocus: false });
    if (window.location.hash && window.location.hash !== '#/' && window.location.hash !== '#home') {
      history.replaceState(null, '', '#/');
    }
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    return;
  }

  window.location.hash = `#${normalized}`;
}

function scrollToSection(sectionId) {
  const route = parseRoute();
  if (sectionId === 'home' || sectionId === 'top') {
    if (route.view !== 'home') {
      window.location.hash = '#/';
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (route.view !== 'home') {
    pendingScrollSectionId = sectionId;
    window.location.hash = '#/';
    return;
  }

  const target = document.getElementById(sectionId);
  if (!target) return;
  const headerH = document.getElementById('studio-header')?.offsetHeight || 80;
  const top = target.getBoundingClientRect().top + window.scrollY - headerH;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}

/* Intersection Observer for Staggered Editorial Reveals */
function initRevealObserver() {
  const targets = document.querySelectorAll('.reveal-target');
  if (!targets.length) return;

  if (
    typeof IntersectionObserver === 'undefined' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    targets.forEach((el) => el.classList.add('visible'));
    return;
  }

  const revealVisibleTargets = (observer) => {
    const viewportH = window.innerHeight || document.documentElement.clientHeight;
    const margin = viewportH > 120 ? 24 : 0;
    targets.forEach((el) => {
      if (el.classList.contains('visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= viewportH - margin && rect.bottom >= 0) {
        el.classList.add('visible');
        observer.unobserve(el);
      }
    });
  };

  // threshold: 0 ensures tall sections (e.g. 19-card #signature-designs) reveal even when
  // 12% of their height exceeds the viewport height on laptops and mobile devices.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0, rootMargin: '0px 0px -24px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
  revealVisibleTargets(observer);
}

/* Hero & Product Video Autoplay with Smooth Reveal, Loop Safety & Fallback */
function attachVideoLoopFallback(video) {
  if (video.dataset.loopBound === 'true') return;
  video.dataset.loopBound = 'true';
  video.addEventListener('ended', () => {
    if (video.loop && !video.hidden && document.contains(video)) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  });
}

function initHeroVideoPlayback() {
  const videos = document.querySelectorAll('.hero-media-layer video, .collection-hero-media video, .design-main-video');
  if (!videos.length) return;

  videos.forEach((video) => {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    attachVideoLoopFallback(video);

    const markReady = () => video.classList.add('is-ready');
    const tryPlay = () => {
      if (video.hidden || !document.contains(video)) return;
      video.muted = true;
      const promise = video.play();
      if (promise !== undefined) {
        promise.then(markReady).catch(() => {
          markReady();
          const resumeOnInteract = () => {
            if (video.hidden || !document.contains(video)) return;
            video.muted = true;
            video.play().catch(() => {});
          };
          window.addEventListener('pointerdown', resumeOnInteract, { once: true });
        });
      } else {
        markReady();
      }
    };

    if (video.readyState >= 2) {
      markReady();
      tryPlay();
    } else {
      video.addEventListener('loadeddata', markReady, { once: true });
      video.addEventListener('canplay', tryPlay, { once: true });
    }
  });
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  document.querySelectorAll('.hero-media-layer video, .collection-hero-media video, .design-main-video').forEach((video) => {
    if (video.paused && !video.hidden && document.contains(video)) {
      video.muted = true;
      video.play().catch(() => {});
    }
  });
});

/* Hover Video Playback on Collection Cards */
function initHoverVideos() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-hover-video="true"]').forEach((slot) => {
    const video = slot.querySelector('.media-slot-video-hover');
    if (!video) return;

    const card = slot.closest('.collection-card') || slot;
    card.addEventListener('mouseenter', () => {
      video.classList.add('active');
      video.currentTime = 0;
      video.play().catch(() => {});
    });
    card.addEventListener('mouseleave', () => {
      video.classList.remove('active');
      video.pause();
    });
  });
}

function updateHeaderScrollState() {
  const header = document.getElementById('studio-header');
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 36);

  const navLinks = document.querySelectorAll('.header-nav .nav-link[data-scroll]');
  let activeId = null;
  const threshold = (header.offsetHeight || 76) + 80;
  navLinks.forEach((link) => {
    const sec = document.getElementById(link.getAttribute('data-scroll'));
    if (sec && sec.getBoundingClientRect().top <= threshold) {
      activeId = link.getAttribute('data-scroll');
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('data-scroll') === activeId);
  });
}

/* Mobile Drawer Control */
function setDrawerOpen(isOpen, triggerEl = null, { restoreFocus = true } = {}) {
  const drawer = document.getElementById('mobile-drawer');
  const trigger = document.getElementById('mobile-menu-open');
  if (!drawer) return;
  if (isOpen) {
    lastDrawerTrigger = triggerEl || document.activeElement;
  }
  drawer.classList.toggle('is-open', isOpen);
  drawer.setAttribute('aria-hidden', String(!isOpen));
  if (trigger) trigger.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';

  if (isOpen) {
    document.getElementById('mobile-menu-close')?.focus({ preventScroll: true });
  } else {
    if (restoreFocus && lastDrawerTrigger && document.contains(lastDrawerTrigger)) {
      lastDrawerTrigger.focus({ preventScroll: true });
    }
    lastDrawerTrigger = null;
  }
}

/* Enquiry Modal Control */
function openEnquiryModal({ subject = 'Private Studio Appointment', enquiryType = 'Pre-Book Piece', prefillNotes = '', triggerEl = null } = {}) {
  const modal = document.getElementById('enquiry-modal');
  const pill = document.getElementById('enquiry-subject-pill');
  const subjectInput = document.getElementById('enquiry-subject-input');
  const typeSelect = document.getElementById('enquiry-type');
  const notesInput = document.getElementById('enquiry-notes');
  const formContainer = document.getElementById('enquiry-form-container');
  const successContainer = document.getElementById('enquiry-success-container');

  if (!modal) return;
  lastModalTrigger = triggerEl || document.activeElement;
  if (pill) pill.textContent = subject;
  if (subjectInput) subjectInput.value = subject;
  if (typeSelect && enquiryType) typeSelect.value = enquiryType;
  if (notesInput) notesInput.value = prefillNotes || '';
  if (formContainer) formContainer.hidden = false;
  if (successContainer) successContainer.hidden = true;

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.getElementById('enquiry-modal-close')?.focus({ preventScroll: true });
}

function closeEnquiryModal({ restoreFocus = true } = {}) {
  const modal = document.getElementById('enquiry-modal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (restoreFocus && lastModalTrigger && document.contains(lastModalTrigger)) {
    lastModalTrigger.focus({ preventScroll: true });
  }
  lastModalTrigger = null;
}

/* Custom Crosshair Cursor (Desktop Fine Pointer) */
function initCustomCursor() {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  const cursor = document.getElementById('custom-cursor');
  const label = document.getElementById('custom-cursor-label');
  if (!cursor) return;

  window.addEventListener('mousemove', (e) => {
    cursor.classList.add('is-active');
    cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;

    const target = e.target.closest('[data-cursor]');
    const state = target ? target.getAttribute('data-cursor') : 'default';
    cursor.setAttribute('data-state', state);
    if (label) {
      label.textContent = state === 'explore' || state === 'view' ? state : '';
    }
  });

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('is-active');
  });
}

/* Global Delegated Event Listeners */
document.addEventListener('click', (e) => {
  const navEl = e.target.closest('[data-nav]');
  if (navEl) {
    e.preventDefault();
    setDrawerOpen(false, null, { restoreFocus: false });
    navigateTo(navEl.getAttribute('data-nav'));
    return;
  }

  const scrollEl = e.target.closest('[data-scroll]');
  if (scrollEl) {
    e.preventDefault();
    setDrawerOpen(false, null, { restoreFocus: false });
    scrollToSection(scrollEl.getAttribute('data-scroll'));
    return;
  }

  if (e.target.closest('#mobile-menu-open')) {
    setDrawerOpen(true, e.target.closest('#mobile-menu-open'));
    return;
  }

  if (e.target.closest('#mobile-menu-close') || e.target.closest('[data-close-drawer]')) {
    setDrawerOpen(false);
  }

  const enquiryBtn = e.target.closest('[data-open-enquiry]');
  if (enquiryBtn) {
    openEnquiryModal({
      subject: enquiryBtn.getAttribute('data-open-enquiry'),
      enquiryType: enquiryBtn.getAttribute('data-enquiry-type') || 'Pre-Book Piece',
      triggerEl: enquiryBtn,
    });
    return;
  }

  if (e.target.closest('#design-prebook-btn')) {
    const btn = e.target.closest('#design-prebook-btn');
    const designName = btn.getAttribute('data-design-name');
    const fit = document.getElementById('custom-fit')?.value || '';
    const palette = document.getElementById('custom-palette')?.value || '';
    const styling = document.getElementById('custom-styling')?.value || '';
    openEnquiryModal({
      subject: designName,
      enquiryType: 'Pre-Book Piece',
      prefillNotes: `Occasion: ${fit}\nSizing: ${palette}\nStyling: ${styling}`,
      triggerEl: btn,
    });
    return;
  }

  const thumbBtn = e.target.closest('[data-gallery-index]');
  if (thumbBtn) {
    const idx = Number(thumbBtn.getAttribute('data-gallery-index'));
    const slug = thumbBtn.getAttribute('data-design-slug');
    const design = getDesignBySlug(slug);
    const frame = document.getElementById('design-main-frame');
    if (design && design.gallery[idx] && frame) {
      const existingVideo = frame.querySelector('.design-main-video, .design-main-video-iframe');
      if (existingVideo) {
        if (existingVideo.tagName === 'VIDEO') existingVideo.pause();
        existingVideo.hidden = true;
      }
      let angleWrap = frame.querySelector('.design-main-angle-wrap');
      if (!angleWrap) {
        angleWrap = document.createElement('div');
        angleWrap.className = 'design-main-angle-wrap';
        frame.appendChild(angleWrap);
      }
      angleWrap.hidden = false;
      angleWrap.innerHTML = renderMediaSlot(design.gallery[idx], {
        alt: `${design.name} — ${design.gallery[idx].angle}`,
        lazy: false,
      });
      document.querySelectorAll('.design-thumb-btn').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      thumbBtn.classList.add('is-active');
      thumbBtn.setAttribute('aria-selected', 'true');
    }
    return;
  }

  const videoThumbBtn = e.target.closest('[data-gallery-video]');
  if (videoThumbBtn) {
    const slug = videoThumbBtn.getAttribute('data-design-slug');
    const design = getDesignBySlug(slug);
    const frame = document.getElementById('design-main-frame');
    if (design && design.video && frame) {
      const angleWrap = frame.querySelector('.design-main-angle-wrap');
      if (angleWrap) angleWrap.hidden = true;
      const existingVideo = frame.querySelector('.design-main-video, .design-main-video-iframe');
      if (existingVideo) {
        existingVideo.hidden = false;
        if (existingVideo.tagName === 'VIDEO') {
          existingVideo.muted = true;
          existingVideo.play().catch(() => {});
        }
      } else {
        const posterSrc = design.gallery[0]?.imageSrc || '';
        const isDriveEmbed = design.video.includes('drive.google.com');
        if (isDriveEmbed) {
          const iframe = document.createElement('iframe');
          iframe.className = 'design-main-video-iframe';
          iframe.src = `${design.video}?autoplay=1&mute=1`;
          iframe.title = `${design.name} video`;
          iframe.allow = 'autoplay; fullscreen';
          iframe.allowFullscreen = true;
          frame.replaceChildren(iframe);
        } else {
          const video = document.createElement('video');
          video.className = 'design-main-video';
          video.autoplay = true;
          video.muted = true;
          video.defaultMuted = true;
          video.loop = true;
          video.controls = true;
          video.playsInline = true;
          video.preload = 'auto';
          if (posterSrc) video.poster = posterSrc;
          const source = document.createElement('source');
          source.src = design.video;
          source.type = 'video/mp4';
          video.appendChild(source);
          attachVideoLoopFallback(video);
          frame.replaceChildren(video);
          video.play().catch(() => {});
        }
      }
      document.querySelectorAll('.design-thumb-btn').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      videoThumbBtn.classList.add('is-active');
      videoThumbBtn.setAttribute('aria-selected', 'true');
    }
    return;
  }

  if (e.target.closest('#enquiry-modal-close') || e.target.closest('#enquiry-done-btn')) {
    closeEnquiryModal();
    return;
  }

  if (e.target.id === 'enquiry-modal') {
    closeEnquiryModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (document.getElementById('enquiry-modal')?.classList.contains('is-open')) {
      closeEnquiryModal();
    }
    if (document.getElementById('mobile-drawer')?.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"][data-nav]')) {
    e.preventDefault();
    navigateTo(e.target.getAttribute('data-nav'));
  }
});

document.addEventListener('submit', (e) => {
  if (e.target.id !== 'enquiry-form') return;
  e.preventDefault();

  const data = Object.fromEntries(new FormData(e.target).entries());
  const formContainer = document.getElementById('enquiry-form-container');
  const successContainer = document.getElementById('enquiry-success-container');
  const summaryEl = document.getElementById('enquiry-success-summary');

  if (summaryEl) summaryEl.innerHTML = formatEnquirySummary(data);
  if (formContainer) formContainer.hidden = true;
  if (successContainer) successContainer.hidden = false;
});

window.addEventListener('hashchange', () => renderApp({ scrollToTop: true }));
window.addEventListener('scroll', updateHeaderScrollState, { passive: true });

if (typeof window.matchMedia === 'function') {
  const mobileVideoMq = window.matchMedia('(max-width: 768px)');
  const syncResponsiveVideos = (matchesMobile) => {
    document.querySelectorAll('.media-slot-video[data-desktop-src][data-mobile-src]').forEach((videoEl) => {
      const targetSrc = matchesMobile
        ? videoEl.getAttribute('data-mobile-src')
        : videoEl.getAttribute('data-desktop-src');
      if (targetSrc && videoEl.getAttribute('src') !== targetSrc) {
        videoEl.setAttribute('src', targetSrc);
        videoEl.load();
        const playPromise = videoEl.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }
    });
  };
  mobileVideoMq.addEventListener('change', (evt) => syncResponsiveVideos(evt.matches));
}

renderApp();
initCustomCursor();
