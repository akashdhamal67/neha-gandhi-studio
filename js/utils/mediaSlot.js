/**
 * Safely escape HTML strings before interpolating into templates.
 */
export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Renders the Brand Profile PDF lotus motif with dusty pink petals and leaf green leaves
 * as a subtle section divider.
 */
export function renderLotusDivider() {
  return `
    <div class="lotus-divider" aria-hidden="true">
      <span class="lotus-divider-line"></span>
      <svg class="lotus-divider-svg" viewBox="0 0 64 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 34C24 34 18 29 14 23C19 23 26 26 32 34Z" fill="#6E8F3C" />
        <path d="M32 34C40 34 46 29 50 23C45 23 38 26 32 34Z" fill="#6E8F3C" />
        <path d="M32 35C29 31 28 27 32 23C36 27 35 31 32 35Z" fill="#6E8F3C" />
        <path d="M32 4C27 11 26 21 32 28C38 21 37 11 32 4Z" fill="#E3A0B0" stroke="#843F32" stroke-width="0.9" />
        <path d="M21 9C19 16 21 24 30 28C29 20 26 13 21 9Z" fill="#F0C6D0" stroke="#843F32" stroke-width="0.9" />
        <path d="M43 9C45 16 43 24 34 28C35 20 38 13 43 9Z" fill="#F0C6D0" stroke="#843F32" stroke-width="0.9" />
        <path d="M13 16C14 22 19 27 28 28C24 22 19 18 13 16Z" fill="#E3A0B0" stroke="#843F32" stroke-width="0.9" />
        <path d="M51 16C50 22 45 27 36 28C40 22 45 18 51 16Z" fill="#E3A0B0" stroke="#843F32" stroke-width="0.9" />
      </svg>
      <span class="lotus-divider-line"></span>
    </div>
  `;
}

/**
 * Renders brand video or photography inside an aspect-locked container.
 */
export function renderMediaSlot(media, { alt = '', autoplayVideo = false, hoverVideo = false, lazy = true } = {}) {
  const hasImage = Boolean(media?.imageSrc);
  const hasVideo = Boolean(media?.videoSrc);

  if (hasVideo && autoplayVideo) {
    const isMobileViewport =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(max-width: 768px)').matches;
    const activeSrc =
      media.mobileVideoSrc && isMobileViewport ? media.mobileVideoSrc : media.videoSrc;
    const responsiveAttrs = media.mobileVideoSrc
      ? `data-desktop-src="${escapeHtml(media.videoSrc)}" data-mobile-src="${escapeHtml(media.mobileVideoSrc)}"`
      : '';

    return `
      <div class="media-slot">
        <video
          class="media-slot-video"
          src="${escapeHtml(activeSrc)}"
          ${responsiveAttrs}
          autoplay
          muted
          loop
          playsinline
          preload="auto"
          ${hasImage ? `poster="${escapeHtml(media.imageSrc)}"` : ''}
          aria-label="${escapeHtml(alt || media.label || 'Neha Gandhi Studio campaign film')}"
        ></video>
      </div>
    `;
  }

  if (hasImage) {
    return `
      <div class="media-slot" ${hoverVideo && hasVideo ? 'data-hover-video="true"' : ''}>
        <img
          src="${escapeHtml(media.imageSrc)}"
          alt="${escapeHtml(alt || media.label || 'Neha Gandhi Studio contemporary Indian wear')}"
          class="media-slot-img"
          loading="${lazy ? 'lazy' : 'eager'}"
          ${lazy ? '' : 'fetchpriority="high"'}
          decoding="async"
        />
        ${
          hoverVideo && hasVideo
            ? `<video class="media-slot-video media-slot-video-hover" muted loop playsinline preload="none">
                 <source src="${escapeHtml(media.videoSrc)}" type="video/mp4" />
               </video>`
            : ''
        }
      </div>
    `;
  }

  return `<div class="media-slot" aria-label="${escapeHtml(alt || media?.label || '')}"></div>`;
}
