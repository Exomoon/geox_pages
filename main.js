/**
 * GeoX (GeoX Sweden AB) — Minimal Interaction & Config Sync Script
 * Where location meets data.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Header scroll blur indicator
  const header = document.getElementById('site-header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 24) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const siteNav = document.getElementById('site-nav');

  if (mobileToggle && siteNav) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    siteNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Robust video autoplay handling (for pages with hero video such as GeoX Labs; respects reduced motion)
  const video = document.querySelector('video.hero-video');
  if (video) {
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      video.pause();
      video.removeAttribute('autoplay');
    } else {
      video.play().catch(() => {
        // Autoplay blocked — poster displays seamlessly
      });
    }
  }

  // 4. Interactive Visual Switcher for Showcase Items (Mars Explorer, etc.)
  const switchers = document.querySelectorAll('[data-view-switcher]');
  switchers.forEach(switcher => {
    const targetImgId = switcher.getAttribute('data-target-img');
    const targetCaptionId = switcher.getAttribute('data-target-caption');
    const targetImg = document.getElementById(targetImgId);
    const targetCaption = document.getElementById(targetCaptionId);
    const buttons = switcher.querySelectorAll('.view-tab-btn');

    buttons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const src = btn.getAttribute('data-src');
        const webp = btn.getAttribute('data-webp');
        const alt = btn.getAttribute('data-alt');
        const caption = btn.getAttribute('data-caption');

        if (targetImg && src) {
          const sourceEl = targetImg.parentElement?.querySelector('source[type="image/webp"]');
          if (sourceEl) {
            if (webp) {
              sourceEl.setAttribute('srcset', webp);
            } else {
              sourceEl.removeAttribute('srcset');
            }
          }
          targetImg.src = src;
          if (alt) targetImg.alt = alt;
        }

        if (targetCaption && caption) {
          targetCaption.textContent = caption;
        }

        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  });

  // 5. Sync central company placeholders (pre-launch configurable via company-config.js)
  const cfg = window.GEOX_COMPANY_CONFIG;
  if (cfg) {
    const lang = document.documentElement.lang === 'sv' ? 'sv' : 'en';
    const fieldValues = {
      companyName: cfg.companyName,
      brandName: cfg.brandName,
      orgNumber: cfg.orgNumber,
      registeredOffice: lang === 'sv' ? cfg.registeredOfficeSv : cfg.registeredOfficeEn,
      country: lang === 'sv' ? cfg.countrySv : cfg.countryEn,
      email: cfg.email,
      founderName: cfg.founderName,
      copyrightYear: cfg.copyrightYear,
      pendingNotice: cfg.pendingVerification
        ? (lang === 'sv' ? cfg.pendingNoticeSv : cfg.pendingNoticeEn)
        : ''
    };

    document.querySelectorAll('[data-company-field]').forEach(el => {
      const key = el.getAttribute('data-company-field');
      if (Object.prototype.hasOwnProperty.call(fieldValues, key)) {
        el.textContent = fieldValues[key];
        if (key === 'pendingNotice' && !cfg.pendingVerification) {
          el.style.display = 'none';
        }
      }
    });

    document.querySelectorAll('[data-company-email-link]').forEach(el => {
      const subject = el.getAttribute('data-email-subject');
      el.href = subject ? `mailto:${cfg.email}?subject=${encodeURIComponent(subject)}` : `mailto:${cfg.email}`;
    });

    document.querySelectorAll('[data-company-linkedin]').forEach(el => {
      el.href = cfg.linkedinUrl;
    });
  }
});
