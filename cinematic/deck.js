/* ==========================================================================
   AMKOR FMMS — Cinematic Editorial Deck Engine (Offline-Ready Static JS)
   - Smooth 520ms photo/section blends + >>> chevron wipe transitions
   - Subtle mouse parallax for layered cut-outs & overlapping typography
   - Keyboard (← → Space PgUp PgDn Home End), click, swipe, Agenda jump
   - 15:00 Timer, Speaker Notes [S], Fullscreen [F], Lightbox Zoom
   ========================================================================== */

(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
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

  const timerBtn = document.getElementById('timerBtn');
  const fsBtn = document.getElementById('fsBtn');

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCap = document.getElementById('lightboxCap');

  let current = 0;
  let lastTheme = slides[0]?.dataset.theme || 'dark';
  const pad2 = (n) => String(n).padStart(2, '0');

  function playChevronWipe() {
    if (!chevronWipe) return;
    chevronWipe.classList.remove('play');
    void chevronWipe.offsetWidth;
    chevronWipe.classList.add('play');
  }

  function goTo(targetIdx, withHash = true) {
    const next = Math.max(0, Math.min(total - 1, targetIdx));
    if (next === current && slides[current].classList.contains('active')) return;

    const nextTheme = slides[next].dataset.theme || 'light';
    // Trigger >>> chevron wipe when crossing Light <-> Dark/Blue sections or jumping into Methodology/Dashboard
    if (nextTheme !== lastTheme || next === 6 || next === 7) {
      playChevronWipe();
    }
    lastTheme = nextTheme;

    slides.forEach((s, i) => s.classList.toggle('active', i === next));
    current = next;

    hudCount.innerHTML = `${pad2(current + 1)} <span>/ ${pad2(total)}</span>`;
    progressBar.style.width = `${(((current + 1) / total) * 100).toFixed(2)}%`;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;

    const activeSlide = slides[current];
    notesTitle.textContent = `Speaker Notes · ${activeSlide.dataset.title || pad2(current + 1)}`;
    notesBody.textContent = activeSlide.dataset.notes || '';

    if (withHash) history.replaceState(null, '', `#slide-${current + 1}`);
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  // Agenda jump rows
  document.querySelectorAll('[data-goto]').forEach((el) => {
    el.addEventListener('click', () => goTo(parseInt(el.dataset.goto, 10) - 1));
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
      goTo(total - 1);
    } else if (e.key.toLowerCase() === 's') {
      e.preventDefault();
      toggleNotes();
    } else if (e.key.toLowerCase() === 'f') {
      e.preventDefault();
      toggleFs();
    } else if (e.key === 'Escape') {
      toggleNotes(false);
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

  // Gentle scroll-wheel slide navigation (debounced so trackpads feel smooth)
  let wheelLock = false;
  window.addEventListener('wheel', (e) => {
    if (lightbox.classList.contains('open') || wheelLock) return;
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

  // Slide 08 Interactive Module Tabs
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
    const m = window.location.hash.match(/^#slide-(\d+)$/);
    const idx = m ? parseInt(m[1], 10) - 1 : 0;
    slides.forEach((s, i) => s.classList.toggle('active', i === idx));
    current = idx;
    lastTheme = slides[current]?.dataset.theme || 'dark';
    hudCount.innerHTML = `${pad2(current + 1)} <span>/ ${pad2(total)}</span>`;
    progressBar.style.width = `${(((current + 1) / total) * 100).toFixed(2)}%`;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;
    notesTitle.textContent = `Speaker Notes · ${slides[current]?.dataset.title || pad2(current + 1)}`;
    notesBody.textContent = slides[current]?.dataset.notes || '';
  }
  window.addEventListener('hashchange', syncHash);
  syncHash();
})();
