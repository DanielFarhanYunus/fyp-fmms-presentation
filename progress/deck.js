/* ==========================================================================
   AMKOR FMMS — CSP650 Progress Deck Engine
   - Keyboard & touch swipe navigation + URL hash sync (#slide-N)
   - Animated tabular count-up metrics on slide entry
   - 15:00 countdown timer (click start/pause, double-click reset)
   - Speaker Notes drawer [S], Fullscreen [F], Print PDF, Lightbox zoom
   - Interactive Prototype v1 vs vN Tab Switcher
   ========================================================================== */

(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  const viewport = document.getElementById('viewport');
  const progressFill = document.getElementById('progressFill');
  const slideCounter = document.getElementById('slideCounter');
  const sectionPill = document.getElementById('sectionPill');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  const notesBtn = document.getElementById('notesBtn');
  const notesDrawer = document.getElementById('notesDrawer');
  const notesClose = document.getElementById('notesClose');
  const notesTitle = document.getElementById('notesTitle');
  const notesBody = document.getElementById('notesBody');

  const timerBtn = document.getElementById('timerBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const exportPdfBtn = document.getElementById('exportPdfBtn');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  let currentIndex = 0;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad2 = (n) => String(n).padStart(2, '0');

  function animateCounters(slideEl) {
    const counters = slideEl.querySelectorAll('[data-count]');
    counters.forEach((el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';

      const format = (v) => `${prefix}${v.toFixed(decimals)}${suffix}`;
      if (prefersReduced) {
        el.textContent = format(target);
        return;
      }

      const start = performance.now();
      const duration = 640;
      const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

      function step(now) {
        const elapsed = Math.min(1, (now - start) / duration);
        el.textContent = format(target * easeOutExpo(elapsed));
        if (elapsed < 1) requestAnimationFrame(step);
        else el.textContent = format(target);
      }
      requestAnimationFrame(step);
    });
  }

  function updateNotes(slideEl, idx) {
    const label = slideEl.dataset.section || `Slide ${idx + 1}`;
    const note = slideEl.dataset.notes || 'No speaker notes for this slide.';
    notesTitle.textContent = `Speaker Notes · ${pad2(idx + 1)} / ${label}`;
    notesBody.textContent = note;
  }

  function goTo(targetIdx, pushHash = true) {
    const nextIdx = Math.max(0, Math.min(total - 1, targetIdx));
    const goingBack = nextIdx < currentIndex;

    slides.forEach((s, i) => {
      s.classList.remove('active', 'from-left');
      if (i === nextIdx) {
        if (goingBack) {
          s.classList.add('from-left');
          void s.offsetWidth;
        }
        s.classList.add('active');
        s.classList.remove('from-left');
        s.scrollTop = 0;
      } else if (i < nextIdx) {
        s.classList.add('from-left');
      }
    });

    currentIndex = nextIdx;
    const activeSlide = slides[currentIndex];

    slideCounter.innerHTML = `${pad2(currentIndex + 1)} <span>/ ${pad2(total)}</span>`;
    sectionPill.textContent = activeSlide.dataset.section || '';
    progressFill.style.width = `${(((currentIndex + 1) / total) * 100).toFixed(2)}%`;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === total - 1;

    updateNotes(activeSlide, currentIndex);
    animateCounters(activeSlide);

    if (pushHash) history.replaceState(null, '', `#slide-${currentIndex + 1}`);
  }

  prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
  nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

  window.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('open')) {
      if (e.key === 'Escape') closeLightbox();
      return;
    }
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goTo(currentIndex + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goTo(currentIndex - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(total - 1);
    } else if (e.key.toLowerCase() === 's') {
      e.preventDefault();
      toggleNotes();
    } else if (e.key.toLowerCase() === 'f') {
      e.preventDefault();
      toggleFullscreen();
    } else if (e.key === 'Escape' && notesDrawer.classList.contains('open')) {
      toggleNotes(false);
    }
  });

  // Touch swipe navigation
  let touchX = null, touchY = null, insideScrollTable = false;
  viewport.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      touchX = e.touches[0].clientX;
      touchY = e.touches[0].clientY;
      insideScrollTable = Boolean(e.target.closest('.table-scroll'));
    }
  }, { passive: true });

  viewport.addEventListener('touchend', (e) => {
    if (touchX === null || insideScrollTable) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    touchX = null; touchY = null;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goTo(currentIndex + 1);
      else goTo(currentIndex - 1);
    }
  }, { passive: true });

  // Speaker Notes Drawer
  function toggleNotes(force) {
    const willOpen = typeof force === 'boolean' ? force : !notesDrawer.classList.contains('open');
    notesDrawer.classList.toggle('open', willOpen);
    notesBtn.setAttribute('aria-expanded', String(willOpen));
  }
  notesBtn.addEventListener('click', () => toggleNotes());
  notesClose.addEventListener('click', () => toggleNotes(false));

  // 15-Minute Countdown Timer
  const TOTAL_SECS = 15 * 60;
  let remaining = TOTAL_SECS;
  let timerId = null;

  function renderTimer() {
    const neg = remaining < 0;
    const abs = Math.abs(remaining);
    timerBtn.textContent = `${neg ? '-' : ''}${pad2(Math.floor(abs / 60))}:${pad2(abs % 60)}`;
    timerBtn.classList.toggle('timer-warn', remaining <= 180 && remaining > 0);
    timerBtn.classList.toggle('timer-over', remaining <= 0);
  }

  timerBtn.addEventListener('click', () => {
    if (timerId) {
      clearInterval(timerId); timerId = null;
      timerBtn.classList.remove('is-active');
    } else {
      timerBtn.classList.add('is-active');
      timerId = setInterval(() => { remaining -= 1; renderTimer(); }, 1000);
    }
  });

  timerBtn.addEventListener('dblclick', () => {
    if (timerId) { clearInterval(timerId); timerId = null; }
    remaining = TOTAL_SECS;
    timerBtn.classList.remove('is-active', 'timer-warn', 'timer-over');
    renderTimer();
  });
  renderTimer();

  // Fullscreen & Print PDF
  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }
  fullscreenBtn.addEventListener('click', toggleFullscreen);
  exportPdfBtn.addEventListener('click', () => window.print());

  // Lightbox Zoom
  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Zoomed visual';
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('open');
  }
  function closeLightbox() { lightbox.classList.remove('open'); }

  document.querySelectorAll('[data-zoom-src]').forEach((el) => {
    el.addEventListener('click', () => openLightbox(el.dataset.zoomSrc, el.dataset.zoomCaption || ''));
  });
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  // Interactive Prototype Tab Switcher
  const protoTabs = Array.from(document.querySelectorAll('.proto-tab'));
  const protoStage = document.getElementById('protoStage');
  const protoImg = document.getElementById('protoImg');
  const protoDesc = document.getElementById('protoDesc');
  const protoBadge = document.getElementById('protoBadge');

  protoTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.classList.contains('active')) return;
      protoTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const nextSrc = tab.dataset.src;
      const nextCaption = tab.dataset.caption;
      const nextBadge = tab.dataset.badge || 'Prototype vN';

      protoStage.classList.add('switching');
      setTimeout(() => {
        protoImg.src = nextSrc;
        protoImg.alt = nextCaption;
        protoDesc.textContent = nextCaption;
        if (protoBadge) protoBadge.textContent = nextBadge;
        protoStage.dataset.zoomSrc = nextSrc;
        protoStage.dataset.zoomCaption = nextCaption;
        protoStage.classList.remove('switching');
      }, 150);
    });
  });

  function syncFromHash() {
    const m = window.location.hash.match(/^#slide-(\d+)$/);
    goTo(m ? parseInt(m[1], 10) - 1 : 0, false);
  }
  window.addEventListener('hashchange', syncFromHash);
  syncFromHash();
})();
