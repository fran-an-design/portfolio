(function (global) {
  if (global.__SUKI_MOTION_INIT__) return;
  global.__SUKI_MOTION_INIT__ = true;

  const reducedMedia = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const isReduced = () => Boolean(reducedMedia && reducedMedia.matches);
  const BASE_SCALE = 1.18; // 9% top & 9% bottom bleed -> mathematically impossible to expose white edges
  const HOVER_SCALE_BONUS = 0.035;

  let parallaxItems = [];
  let rafId = 0;

  function ensureLoop() {
    if (isReduced() || rafId || !parallaxItems.length) return;
    rafId = requestAnimationFrame(tickParallax);
  }

  function computeTarget(item, vh) {
    const r = item.box.getBoundingClientRect();
    if (r.bottom < -120 || r.top > vh + 120) return null;
    // Clamp travel to <= 6.8% of box height (always strictly inside the 9% scale(1.18) bleed!)
    const maxAmp = Math.min(62, Math.floor(r.height * 0.068));
    const progress = (r.top + r.height * 0.5) / vh; // 0 near top, 1 near bottom
    const y = Math.max(-maxAmp, Math.min(maxAmp, (0.5 - progress) * maxAmp * 2.15));
    const s = BASE_SCALE + (item.hovered ? HOVER_SCALE_BONUS : 0);
    return { y, s };
  }

  function tickParallax() {
    rafId = 0;
    if (isReduced() || !parallaxItems.length) return;
    const vh = window.innerHeight || 900;
    let needsMore = false;

    for (let i = 0; i < parallaxItems.length; i++) {
      const item = parallaxItems[i];
      if (!item.box.isConnected) continue;
      const target = computeTarget(item, vh);
      if (!target) continue;

      if (!item.initialized) {
        item.currentY = target.y;
        item.currentScale = target.s;
        item.initialized = true;
      } else {
        const dy = target.y - item.currentY;
        const ds = target.s - item.currentScale;
        if (Math.abs(dy) > 0.08 || Math.abs(ds) > 0.0005) {
          item.currentY += dy * 0.14;
          item.currentScale += ds * 0.14;
          needsMore = true;
        } else {
          item.currentY = target.y;
          item.currentScale = target.s;
        }
      }
      item.img.style.transform = `translate3d(0, ${item.currentY.toFixed(2)}px, 0) scale(${item.currentScale.toFixed(4)})`;
    }

    if (needsMore) {
      rafId = requestAnimationFrame(tickParallax);
    }
  }

  function collectParallax() {
    if (isReduced()) {
      parallaxItems.forEach((it) => { it.img.style.transform = ''; });
      parallaxItems = [];
      return;
    }
    const sels = [
      '.home-feature-banner > .home-feature-img',
      '.home-card-media > img',
      '.work-card-media > img',
      '.case-cover.case-cover-photo > img',
      '.case-nike .nike-cover > img',
      '.case-orbit .orbit-finding-photo > img'
    ];
    const found = document.querySelectorAll(sels.join(','));
    const existing = new Map(parallaxItems.map((it) => [it.img, it]));
    const nextList = [];

    found.forEach((img) => {
      const box = img.parentElement;
      if (!box) return;
      box.classList.add('suki-px-box');
      img.classList.add('suki-px-img');

      let item = existing.get(img);
      if (!item) {
        item = { box, img, currentY: 0, currentScale: BASE_SCALE, hovered: false, initialized: false };
        const hoverHost = box.closest('.home-feature-banner, .home-card, .work-card') || box;
        hoverHost.addEventListener('pointerenter', () => { item.hovered = true; ensureLoop(); }, { passive: true });
        hoverHost.addEventListener('pointerleave', () => { item.hovered = false; ensureLoop(); }, { passive: true });
      }
      nextList.push(item);
    });

    parallaxItems = nextList;
    tickParallax();
  }

  /* ---------- Masked Heading Slide-Up & Soft Below-The-Fold Reveal (Zero First-Screen Blocking) ---------- */
  let io = null;

  function revealVisibleFallback() {
    const vh = window.innerHeight || 900;
    document.querySelectorAll('.suki-reveal-head:not(.is-shown), .suki-reveal-item:not(.is-shown)').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.96) {
        el.classList.add('is-shown');
        if (io) io.unobserve(el);
      }
    });
  }

  function ensureObserver() {
    if (io || typeof IntersectionObserver === 'undefined') return;
    io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-shown');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -30px 0px', threshold: 0.01 });
  }

  function applyMotionToDOM() {
    collectParallax();
    if (isReduced()) {
      document.querySelectorAll('.suki-reveal-head, .suki-reveal-item').forEach((el) => el.classList.add('is-shown'));
      return;
    }
    ensureObserver();

    const vh = window.innerHeight || 900;

    // A. Masked curtain slide-up for headings strictly below the fold
    const headingSels = [
      '.home-card-title',
      '.work-card-title',
      '.case-nike .nike-section-head > h2',
      '.case-orbit .orbit-h2',
      '.about-layout h2',
      '.footer-main h2',
      '.more-works-heading > h2'
    ];
    document.querySelectorAll(headingSels.join(',')).forEach((el) => {
      if (el.dataset.sukiHeading) return;
      el.dataset.sukiHeading = '1';
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.94) return;
      if (!el.querySelector('.suki-mask')) {
        const inner = el.innerHTML;
        el.innerHTML = `<span class="suki-mask"><span class="suki-line">${inner}</span></span>`;
      }
      el.classList.add('suki-reveal-head');
      if (io) io.observe(el); else el.classList.add('is-shown');
    });

    // B. Soft editorial upward glide for plates, cards, copy & panels strictly below the fold
    const blockSels = [
      '.home-card',
      '.work-card',
      '.case-nike .nike-section-copy',
      '.case-nike .nike-plate',
      '.case-orbit .orbit-figure',
      '.case-orbit .orbit-finding',
      '.case-arc .arc-plate',
      '.case-arc .arc-material-row',
      '.case-arc .arc-quality',
      '.case-arc .arc-concept-note',
      '.resume-item',
      '.timeline-item',
      '.contact-panel'
    ];
    let stagger = 0;
    document.querySelectorAll(blockSels.join(',')).forEach((el) => {
      if (el.dataset.sukiReveal) return;
      el.dataset.sukiReveal = '1';
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.94) return;
      el.classList.add('suki-reveal-item');
      el.style.setProperty('--suki-delay', `${(stagger % 3) * 80}ms`);
      stagger += 1;
      if (io) io.observe(el); else el.classList.add('is-shown');
    });

    revealVisibleFallback();
  }

  // 100% passive scroll & resize listeners — NEVER hijacks or blocks native scroll!
  window.addEventListener('scroll', () => {
    ensureLoop();
    revealVisibleFallback();
  }, { passive: true });

  window.addEventListener('resize', () => {
    ensureLoop();
    revealVisibleFallback();
  }, { passive: true });

  if (reducedMedia && typeof reducedMedia.addEventListener === 'function') {
    reducedMedia.addEventListener('change', () => {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      applyMotionToDOM();
    });
  }

  global.initSukiMotion = applyMotionToDOM;
})(window);
