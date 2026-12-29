/* ==========================================================================
   BETTER BODY FITNESS INC. — Interactive Site Script
   Smooth scroll progress telemetry, header surface transitions, mobile nav,
   4-stage evaluation radar interpolation, reveal observer, and contact form.
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Scroll Progress Bar, Header Surface & Subtle Hero Parallax
     ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById('scrollProgress');
  const siteHeader = document.getElementById('siteHeader');
  const heroParallaxImg = document.getElementById('heroParallaxImg');

  let ticking = false;
  const updateScrollUI = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 36);
    }
    if (heroParallaxImg && !prefersReducedMotion && scrollY < window.innerHeight * 1.2) {
      const offset = scrollY * 0.12;
      heroParallaxImg.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.03)`;
    }
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollUI);
      ticking = true;
    }
  }, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  const closeMobileMenu = () => {
    if (!navToggle || !mobileMenu) return;
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.classList.toggle('is-open', isOpen);
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  /* ------------------------------------------------------------------------
     3. Scroll Reveal Observer & Active Navigation Spy
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    revealItems.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        revealObserver.observe(el);
      }
    });
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  const navLinks = document.querySelectorAll('.nav-link');
  const spySections = ['about', 'methodology', 'why-us', 'stories', 'team', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && spySections.length) {
    const navSpy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-38% 0px -54% 0px', threshold: 0 }
    );
    spySections.forEach((sec) => navSpy.observe(sec));
  }

  /* ------------------------------------------------------------------------
     4. Individual Assessment — Interactive 5-Axis Radar Interpolation
     ------------------------------------------------------------------------ */
  const radarCenter = { x: 170, y: 150, maxR: 110 };
  const radarAngles = [-90, -18, 54, 126, 198].map((deg) => (deg * Math.PI) / 180);

  const toPolygonPoints = (values) =>
    values
      .map((val, i) => {
        const r = radarCenter.maxR * Math.min(Math.max(val, 0.1), 1);
        const x = radarCenter.x + r * Math.cos(radarAngles[i]);
        const y = radarCenter.y + r * Math.sin(radarAngles[i]);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  const evalStages = [
    {
      title: 'Assessment // Stage 01',
      badge: 'Baseline Screen',
      baseline: [0.46, 0.54, 0.50, 0.48, 0.46],
      target: [0.88, 0.80, 0.76, 0.86, 0.82],
      summary:
        'Stage 01 evaluates current fitness level, joint mobility, and posture so your sessions stimulate progress safely from day one.',
    },
    {
      title: 'Assessment // Stage 02',
      badge: 'Tailored Model',
      baseline: [0.54, 0.44, 0.48, 0.52, 0.54],
      target: [0.78, 0.92, 0.86, 0.84, 0.80],
      summary:
        'Stage 02 builds a customized plan for beginners starting fresh or experienced athletes elevating to the next level of performance.',
    },
    {
      title: 'Assessment // Stage 03',
      badge: 'Technique & Form',
      baseline: [0.58, 0.54, 0.46, 0.50, 0.42],
      target: [0.82, 0.84, 0.82, 0.88, 0.90],
      summary:
        'Stage 03 reinforces proper exercise mechanics—working within any physician or physical therapist parameters when needed.',
    },
    {
      title: 'Assessment // Stage 04',
      badge: 'Weekly Cadence',
      baseline: [0.52, 0.52, 0.50, 0.52, 0.50],
      target: [0.88, 0.90, 0.88, 0.88, 0.88],
      summary:
        'Stage 04 schedules weekly one-hour personal training, group, or virtual sessions around your availability and preferred location.',
    },
  ];

  const evalButtons = document.querySelectorAll('.eval-step');
  const radarBaseline = document.getElementById('radarBaseline');
  const radarTarget = document.getElementById('radarTarget');
  const radarStageTitle = document.getElementById('radarStageTitle');
  const radarStageBadge = document.getElementById('radarStageBadge');
  const radarSummary = document.getElementById('radarSummary');

  const applyRadarStage = (idx) => {
    const stage = evalStages[idx];
    if (!stage) return;
    if (radarBaseline) radarBaseline.setAttribute('points', toPolygonPoints(stage.baseline));
    if (radarTarget) radarTarget.setAttribute('points', toPolygonPoints(stage.target));
    if (radarStageTitle) radarStageTitle.textContent = stage.title;
    if (radarStageBadge) radarStageBadge.textContent = stage.badge;
    if (radarSummary) radarSummary.textContent = stage.summary;
  };

  evalButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-stage'));
      evalButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      applyRadarStage(idx);
    });
  });

  applyRadarStage(0);

  /* ------------------------------------------------------------------------
     5. Contact / Inquiry Form — Option Chips, Validation & Receipt
     ------------------------------------------------------------------------ */
  const bookingState = {
    service: 'Personal Training (1-on-1)',
    slot: 'Weekday Midday',
  };

  document.querySelectorAll('[data-choice-group]').forEach((group) => {
    const key = group.getAttribute('data-choice-group');
    const chips = group.querySelectorAll('button');
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('is-selected'));
        chip.classList.add('is-selected');
        bookingState[key] = chip.getAttribute('data-value') || chip.textContent.trim();
      });
    });
  });

  const bookingForm = document.getElementById('bookingForm');
  const bookingReceipt = document.getElementById('bookingReceipt');
  const resetBookingBtn = document.getElementById('resetBookingBtn');
  const nameInput = document.getElementById('clientName');
  const emailInput = document.getElementById('clientEmail');
  const nameField = document.getElementById('nameField');
  const emailField = document.getElementById('emailField');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');

  const clearError = (field, errEl) => {
    if (field) field.classList.remove('has-error');
    if (errEl) errEl.textContent = '';
  };

  if (nameInput) nameInput.addEventListener('input', () => clearError(nameField, nameError));
  if (emailInput) emailInput.addEventListener('input', () => clearError(emailField, emailError));

  if (bookingForm && bookingReceipt) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const nameVal = (nameInput?.value || '').trim();
      const emailVal = (emailInput?.value || '').trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

      if (nameVal.length < 2) {
        nameField?.classList.add('has-error');
        if (nameError) nameError.textContent = 'Please enter your full name.';
        valid = false;
      }
      if (!emailOk) {
        emailField?.classList.add('has-error');
        if (emailError) emailError.textContent = 'Please enter a valid email address.';
        valid = false;
      }

      if (!valid) return;

      const refNum = `BBF-${Math.floor(1000 + Math.random() * 9000)}`;
      document.getElementById('receiptRef').textContent = refNum;
      document.getElementById('receiptName').textContent = nameVal;
      document.getElementById('receiptEmail').textContent = emailVal;
      document.getElementById('receiptService').textContent = bookingState.service;
      document.getElementById('receiptSlot').textContent = bookingState.slot;

      bookingForm.style.display = 'none';
      bookingReceipt.classList.add('is-visible');
    });
  }

  if (resetBookingBtn && bookingForm && bookingReceipt) {
    resetBookingBtn.addEventListener('click', () => {
      bookingReceipt.classList.remove('is-visible');
      bookingForm.style.display = '';
      bookingForm.reset();
    });
  }
})();
