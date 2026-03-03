/**
 * main.js — Munchies Café interactive behaviours
 *
 * Sections:
 *  1. Loading screen
 *  2. Navbar scroll behaviour
 *  3. Smooth scroll + mobile menu
 *  4. Intersection Observer — reveal animations
 *  5. Menu tab filtering
 *  6. Testimonial carousel
 *  7. Counter animations
 *  8. Contact form — floating labels + submit
 *  9. Back-to-top button
 */

'use strict';

/* ── 1. Loading Screen ──────────────────────────────────────── */
(function initLoadingScreen() {
  const screen = document.getElementById('loading-screen');
  if (!screen) return;

  // Hide loader after 1.5 s with a fade-out transition
  setTimeout(() => {
    screen.classList.add('hidden');
    // Remove from DOM after transition completes so it doesn't block events
    screen.addEventListener('transitionend', () => screen.remove(), { once: true });
  }, 1500);
})();

/* ── 2. Navbar Scroll Behaviour ─────────────────────────────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const SCROLL_THRESHOLD = 60;

  function onScroll() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load in case page is already scrolled
})();

/* ── 3. Smooth Scroll + Mobile Menu ────────────────────────── */
(function initNavInteractions() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const allNavLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

  // Toggle mobile menu
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      // Prevent body scroll when menu is open
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  // Smooth scroll to target section + close mobile menu
  allNavLinks.forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;

      // Close mobile menu if open
      if (mobileMenu && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        if (hamburger) hamburger.classList.remove('open');
        document.body.style.overflow = '';
      }

      // Offset for fixed navbar height
      const navbarHeight = document.getElementById('navbar')?.offsetHeight || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ── 4. Intersection Observer — Reveal on Scroll ───────────── */
(function initRevealAnimations() {
  const revealSelectors = '.reveal, .reveal-left, .reveal-right, .reveal-scale';
  const elements = document.querySelectorAll(revealSelectors);
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // animate only once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  });

  elements.forEach(el => observer.observe(el));
})();

/* ── 5. Menu Tab Filtering ──────────────────────────────────── */
(function initMenuTabs() {
  const tabBtns   = document.querySelectorAll('.tab-btn');
  const menuCards = document.querySelectorAll('.menu-card');
  if (!tabBtns.length || !menuCards.length) return;

  function filterMenu(category) {
    menuCards.forEach((card, i) => {
      const matches = category === 'all' || card.dataset.category === category;

      if (matches) {
        card.classList.remove('hidden');
        // Stagger entrance animation (cap at 8 to keep delays short on any screen size)
        card.style.animationDelay = `${(i % 8) * 0.07}s`;
        card.classList.remove('card-enter');
        // Force reflow to restart animation
        void card.offsetWidth;
        card.classList.add('card-enter');
      } else {
        card.classList.add('hidden');
      }
    });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active tab
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      filterMenu(btn.dataset.category);
    });
  });

  // Initialise with the first tab active
  const firstTab = document.querySelector('.tab-btn.active');
  if (firstTab) filterMenu(firstTab.dataset.category);
})();

/* ── 6. Testimonial Carousel ────────────────────────────────── */
(function initTestimonialCarousel() {
  const slides  = document.querySelectorAll('.testimonial-slide');
  const dots    = document.querySelectorAll('.t-dot');
  const prevBtn = document.getElementById('t-prev');
  const nextBtn = document.getElementById('t-next');
  if (!slides.length) return;

  let current  = 0;
  let autoplayTimer = null;
  const AUTOPLAY_DELAY = 5000;

  function goTo(index) {
    // Wrap around
    const next = (index + slides.length) % slides.length;

    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');

    current = next;

    slides[current].classList.add('active', 'testimonial-active');
    if (dots[current]) dots[current].classList.add('active');

    // Remove animation class after it finishes so it can re-trigger
    slides[current].addEventListener('animationend', () => {
      slides[current].classList.remove('testimonial-active');
    }, { once: true });
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => goTo(current + 1), AUTOPLAY_DELAY);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  // Initialise first slide
  slides[0].classList.add('active');
  if (dots[0]) dots[0].classList.add('active');

  // Previous / Next buttons
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goTo(current - 1);
      stopAutoplay();
      startAutoplay(); // reset timer on manual nav
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goTo(current + 1);
      stopAutoplay();
      startAutoplay();
    });
  }

  // Dot navigation
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goTo(i);
      stopAutoplay();
      startAutoplay();
    });
  });

  // Pause on hover
  const wrapper = document.querySelector('.testimonial-wrapper');
  if (wrapper) {
    wrapper.addEventListener('mouseenter', stopAutoplay);
    wrapper.addEventListener('mouseleave', startAutoplay);
  }

  startAutoplay();
})();

/* ── 7. Counter Animations ──────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('[data-target]');
  if (!counters.length) return;

  let hasRun = false; // only animate once

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animateCounter(el) {
    const target     = parseFloat(el.dataset.target);
    const suffix     = el.dataset.suffix || '';
    const prefix     = el.dataset.prefix || '';
    const isDecimal  = el.dataset.decimal === 'true';
    const duration   = 1800; // ms
    const startTime  = performance.now();

    function tick(now) {
      const elapsed  = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value    = easeOut(progress) * target;

      el.textContent = prefix + (isDecimal ? value.toFixed(1) : Math.floor(value)) + suffix;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = prefix + (isDecimal ? target.toFixed(1) : target) + suffix;
      }
    }

    requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasRun) {
        hasRun = true;
        counters.forEach(el => animateCounter(el));
        observer.disconnect();
      }
    });
  }, { threshold: 0.4 });

  // Observe the stats container
  const statsGrid = document.querySelector('.stats-grid');
  if (statsGrid) observer.observe(statsGrid);
})();

/* ── 8. Contact Form — Floating Labels + Submit ─────────────── */
(function initContactForm() {
  // Floating label behaviour
  const inputs = document.querySelectorAll('.form-group input, .form-group textarea');

  inputs.forEach(input => {
    function checkValue() {
      if (input.value.trim() !== '') {
        input.classList.add('has-value');
      } else {
        input.classList.remove('has-value');
      }
    }

    input.addEventListener('input', checkValue);
    input.addEventListener('blur',  checkValue);
    input.addEventListener('focus', checkValue);
    // Initialise on load (e.g. autofill)
    checkValue();
  });

  // Form submission
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
    }

    // Simulate async submission (replace with real fetch if needed)
    setTimeout(() => {
      form.reset();
      inputs.forEach(input => input.classList.remove('has-value'));

      if (success) success.classList.add('visible');

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      }

      // Hide success message after 5 s
      setTimeout(() => {
        if (success) success.classList.remove('visible');
      }, 5000);
    }, 900);
  });
})();

/* ── 9. Back-to-Top Button ──────────────────────────────────── */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  const SHOW_THRESHOLD = 400;

  window.addEventListener('scroll', () => {
    if (window.scrollY > SHOW_THRESHOLD) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
