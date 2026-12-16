/* ==========================================================================
   AMKOR FMMS — Cinematic Editorial Deck Engine (Offline-Ready Static JS)
   - Smooth 520ms photo/section blends + >>> chevron wipe transitions
   - Subtle mouse parallax for layered cut-outs & overlapping typography
   - Slide Hide/Show Manager [M] (Slide 09 hidden by default, auto-renumbers!)
   - Keyboard (← → Space PgUp PgDn Home End), click, swipe, Agenda jump
   - 15:00 Timer, Speaker Notes [S], Fullscreen [F], Lightbox Zoom
   ========================================================================== */

(function () {
  const allSlides = Array.from(document.querySelectorAll('.slide'));
  const STORAGE_KEY = 'fmms_hidden_slides_v1';

  const progressBar = document.getElementById('progressBar');
  const hudCount = document.getElementById('hudCount');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const chevronWipe = document.getElementById('chevronWipe');

  const notesBtn = document.getElementById('notesBtn');
  const notesPanel = document.getElementById('notesPanel');
  const notesClose = document.getElementById('notesClose');
  const notesTitle = document.getElementById('notesTitle');
  const notesBody = document.getElementById('notesBody');

  const slidesBtn = document.getElementById('slidesBtn');
  const slidesPanel = document.getElementById('slidesPanel');
  const slidesClose = document.getElementById('slidesClose');
  const slidesList = document.getElementById('slidesList');
  const slidesSummary = document.getElementById('slidesSummary');
  const slidesReset = document.getElementById('slidesReset');

  const timerBtn = document.getElementById('timerBtn');
  const fsBtn = document.getElementById('fsBtn');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCap = document.getElementById('lightboxCap');

  const pad2 = (n) => String(n).padStart(2, '0');

  // Assign stable slide IDs
  allSlides.forEach((s, idx) => {
    if (!s.dataset.id) s.dataset.id = `s${idx + 1}`;
  });

  function getDefaultHidden() {
    return new Set(
      allSlides.filter((s) => s.dataset.defaultHidden === 'true').map((s) => s.dataset.id)
    );
  }

  function loadHidden() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch (_) {}
    return getDefaultHidden();
  }

  function saveHidden(set) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
    } catch (_) {}
  }

  let hiddenSet = loadHidden();
  let visibleSlides = [];
  let current = 0;
  let lastTheme = allSlides[0]?.dataset.theme || 'dark';

  function refreshVisibleSlides() {
    visibleSlides = allSlides.filter((s) => !hiddenSet.has(s.dataset.id));
    if (visibleSlides.length === 0) {
      hiddenSet.clear();
      visibleSlides = [...allSlides];
    }
    const total = visibleSlides.length;
    visibleSlides.forEach((s, i) => {
      const footerSpan = s.querySelector('.slide-footer span:last-child');
      if (footerSpan) footerSpan.textContent = `${pad2(i + 1)} / ${pad2(total)}`;
    });
  }

  function playChevronWipe() {
    if (!chevronWipe) return;
    chevronWipe.classList.remove('play');
    void chevronWipe.offsetWidth;
    chevronWipe.classList.add('play');
  }

  function renderSlideManager() {
    if (!slidesList) return;
    const activeEl = visibleSlides[current];
    slidesList.innerHTML = '';
    allSlides.forEach((s) => {
      const isHidden = hiddenSet.has(s.dataset.id);
      const isCurrent = s === activeEl;
      const row = document.createElement('div');
      row.className = `sm-row${isCurrent ? ' current' : ''}${isHidden ? ' is-hidden' : ''}`;

      const jump = document.createElement('button');
      jump.type = 'button';
      jump.className = 'sm-jump';
      jump.textContent = s.dataset.title || s.dataset.id;
      jump.addEventListener('click', () => {
        if (hiddenSet.has(s.dataset.id)) {
          hiddenSet.delete(s.dataset.id);
          saveHidden(hiddenSet);
          refreshVisibleSlides();
        }
        const idx = visibleSlides.indexOf(s);
        if (idx >= 0) goTo(idx);
      });

      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'sm-toggle';
      toggle.textContent = isHidden ? 'Hidden · Show' : 'Visible · Hide';
      toggle.addEventListener('click', () => {
        const currentlyActive = visibleSlides[current];
        if (hiddenSet.has(s.dataset.id)) {
          hiddenSet.delete(s.dataset.id);
        } else {
          if (visibleSlides.length <= 1) return; // keep at least 1 slide visible
          hiddenSet.add(s.dataset.id);
        }
        saveHidden(hiddenSet);
        refreshVisibleSlides();
        const newIdx = visibleSlides.indexOf(currentlyActive);
        goTo(newIdx >= 0 ? newIdx : Math.min(current, visibleSlides.length - 1), true, true);
      });

      row.appendChild(jump);
      row.appendChild(toggle);
      slidesList.appendChild(row);
    });
    if (slidesSummary) {
      slidesSummary.textContent = `Showing ${visibleSlides.length} of ${allSlides.length} slides`;
    }
  }

  function goTo(targetIdx, withHash = true, force = false) {
    const total = visibleSlides.length;
    const next = Math.max(0, Math.min(total - 1, targetIdx));
    const nextSlide = visibleSlides[next];
    if (!force && next === current && nextSlide.classList.contains('active')) return;

    const nextTheme = nextSlide.dataset.theme || 'light';
    if (!force && (nextTheme !== lastTheme || next === 5 || next === 7)) {
      playChevronWipe();
    }
    lastTheme = nextTheme;

    allSlides.forEach((s) => s.classList.toggle('active', s === nextSlide));
    nextSlide.scrollTop = 0;
    current = next;

    hudCount.innerHTML = `${pad2(current + 1)} <span>/ ${pad2(total)}</span>`;
    progressBar.style.width = `${(((current + 1) / total) * 100).toFixed(2)}%`;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;

    notesTitle.textContent = `Speaker Notes · ${nextSlide.dataset.title || pad2(current + 1)}`;
    notesBody.textContent = nextSlide.dataset.notes || '';

    renderSlideManager();

    if (withHash) history.replaceState(null, '', `#slide-${current + 1}`);
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  // Agenda jump rows
  document.querySelectorAll('[data-goto]').forEach((el) => {
    el.addEventListener('click', () => goTo(parseInt(el.dataset.goto, 10) - 1));
  });

  // Slide Manager Drawer [M]
  function toggleSlidesPanel(force) {
    if (!slidesPanel || !slidesBtn) return;
    const open = typeof force === 'boolean' ? force : !slidesPanel.classList.contains('open');
    slidesPanel.classList.toggle('open', open);
    slidesBtn.classList.toggle('active', open);
    if (open) renderSlideManager();
  }
  slidesBtn?.addEventListener('click', () => toggleSlidesPanel());
  slidesClose?.addEventListener('click', () => toggleSlidesPanel(false));
  slidesReset?.addEventListener('click', () => {
    const currentlyActive = visibleSlides[current];
    hiddenSet = getDefaultHidden();
    saveHidden(hiddenSet);
    refreshVisibleSlides();
    const idx = visibleSlides.indexOf(currentlyActive);
    goTo(idx >= 0 ? idx : 0, true, true);
  });

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('open')) {
      if (e.key === 'Escape') closeLightbox();
      return;
    }
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goTo(current + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goTo(current - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(visibleSlides.length - 1);
    } else if (e.key.toLowerCase() === 's') {
      e.preventDefault();
      toggleNotes();
    } else if (e.key.toLowerCase() === 'm') {
      e.preventDefault();
      toggleSlidesPanel();
    } else if (e.key.toLowerCase() === 'f') {
      e.preventDefault();
      toggleFs();
    } else if (e.key === 'Escape') {
      toggleNotes(false);
      toggleSlidesPanel(false);
    }
  });

  // Touch swipe navigation
  let tx = null, ty = null;
  window.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }
  }, { passive: true });
  window.addEventListener('touchend', (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    const dy = e.changedTouches[0].clientY - ty;
    tx = null; ty = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goTo(current + 1);
      else goTo(current - 1);
    }
  }, { passive: true });

  // Gentle scroll-wheel slide navigation (disabled when active slide scrolls vertically on mobile/tablet)
  let wheelLock = false;
  window.addEventListener('wheel', (e) => {
    if (lightbox.classList.contains('open') || slidesPanel?.classList.contains('open') || wheelLock) return;
    const activeSlide = visibleSlides[current];
    if (activeSlide && activeSlide.scrollHeight > activeSlide.clientHeight + 8) return;
    if (Math.abs(e.deltaY) < 28) return;
    wheelLock = true;
    if (e.deltaY > 0) goTo(current + 1);
    else goTo(current - 1);
    setTimeout(() => { wheelLock = false; }, 620);
  }, { passive: true });

  // Subtle Mouse Parallax for Layered Cut-Outs
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion) {
    window.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      document.documentElement.style.setProperty('--px', nx.toFixed(3));
      document.documentElement.style.setProperty('--py', ny.toFixed(3));
    }, { passive: true });
  }

  // Speaker Notes Drawer
  function toggleNotes(force) {
    const open = typeof force === 'boolean' ? force : !notesPanel.classList.contains('open');
    notesPanel.classList.toggle('open', open);
    notesBtn.classList.toggle('active', open);
  }
  notesBtn.addEventListener('click', () => toggleNotes());
  notesClose.addEventListener('click', () => toggleNotes(false));

  // 15-Min Countdown Timer
  let secs = 15 * 60;
  let tId = null;
  function paintTimer() {
    const neg = secs < 0;
    const a = Math.abs(secs);
    timerBtn.textContent = `${neg ? '-' : ''}${pad2(Math.floor(a / 60))}:${pad2(a % 60)}`;
    timerBtn.classList.toggle('warn', secs <= 180 && secs > 0);
    timerBtn.classList.toggle('over', secs <= 0);
  }
  timerBtn.addEventListener('click', () => {
    if (tId) { clearInterval(tId); tId = null; timerBtn.classList.remove('active'); }
    else { timerBtn.classList.add('active'); tId = setInterval(() => { secs -= 1; paintTimer(); }, 1000); }
  });
  timerBtn.addEventListener('dblclick', () => {
    if (tId) { clearInterval(tId); tId = null; }
    secs = 15 * 60;
    timerBtn.classList.remove('active', 'warn', 'over');
    paintTimer();
  });
  paintTimer();

  // Fullscreen
  function toggleFs() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }
  fsBtn.addEventListener('click', toggleFs);

  // Lightbox Zoom
  function openLightbox(src, cap) {
    lightboxImg.src = src;
    lightboxCap.textContent = cap || '';
    lightbox.classList.add('open');
  }
  function closeLightbox() { lightbox.classList.remove('open'); }
  document.querySelectorAll('[data-zoom]').forEach((el) => {
    el.addEventListener('click', () => openLightbox(el.dataset.zoom, el.dataset.cap || ''));
  });
  lightbox.addEventListener('click', closeLightbox);

  // Interactive Module Tabs
  const dTabs = Array.from(document.querySelectorAll('.dash-tab'));
  const dFrame = document.getElementById('dashFrame');
  const dImg = document.getElementById('dashImg');
  dTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (tab.classList.contains('active')) return;
      dTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      dFrame.classList.add('fade');
      setTimeout(() => {
        dImg.src = tab.dataset.src;
        dFrame.dataset.zoom = tab.dataset.src;
        dFrame.dataset.cap = tab.dataset.cap;
        dFrame.classList.remove('fade');
      }, 170);
    });
  });

  // URL hash route sync
  function syncHash() {
    refreshVisibleSlides();
    const m = window.location.hash.match(/^#slide-(\d+)$/);
    const idx = m ? Math.max(0, Math.min(visibleSlides.length - 1, parseInt(m[1], 10) - 1)) : 0;
    goTo(idx, false, true);
  }
  window.addEventListener('hashchange', syncHash);
  syncHash();
})();
