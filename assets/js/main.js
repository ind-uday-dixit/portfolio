/**
 * Uday Dixit — Personal Portfolio Interactions
 * Lightweight vanilla JS with reduced-motion accessibility support.
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Sticky Header Compact State & Scroll Progress Bar
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const scrollProgress = document.getElementById('scroll-progress');

  function handleScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 32);
    }

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      scrollProgress.style.width = `${progress}%`;
    }
  }

  window.addEventListener('scroll', handleScrollUI, { passive: true });
  handleScrollUI();

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');

  function setMobileMenu(open) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileMenuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');

    if (open) {
      mobileDrawer.hidden = false;
      requestAnimationFrame(() => {
        mobileDrawer.classList.add('is-open');
      });
    } else {
      mobileDrawer.classList.remove('is-open');
      const delay = prefersReducedMotion ? 0 : 220;
      window.setTimeout(() => {
        if (!mobileDrawer.classList.contains('is-open')) {
          mobileDrawer.hidden = true;
        }
      }, delay);
    }
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isExpanded);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileMenuBtn.getAttribute('aria-expanded') === 'true') {
        setMobileMenu(false);
        mobileMenuBtn.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        mobileMenuBtn.getAttribute('aria-expanded') === 'true' &&
        !mobileDrawer.contains(event.target) &&
        !mobileMenuBtn.contains(event.target)
      ) {
        setMobileMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Active Section Navigation Highlight (Scrollspy)
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const trackedSections = Array.from(document.querySelectorAll('main section[id]')).filter((sec) =>
    ['home', 'about', 'education', 'skills', 'projects', 'experience', 'credentials', 'contact'].includes(sec.id)
  );

  function setActiveNav(sectionId) {
    navLinks.forEach((link) => {
      const target = link.getAttribute('data-section');
      link.classList.toggle('is-active', target === sectionId);
    });
  }

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            // Keep header nav highlighted cleanly for sections inside nav
            if (['home', 'about', 'education', 'skills', 'projects', 'experience'].includes(id)) {
              setActiveNav(id);
            } else if (id === 'credentials') {
              setActiveNav('experience');
            } else {
              setActiveNav(id);
            }
          }
        });
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0
      }
    );

    trackedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     5. Staggered Reveal Animations & Achievement Counter Animation
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');

  function animateCounter(el) {
    if (el.dataset.counted === 'true') return;
    el.dataset.counted = 'true';

    const target = Number(el.dataset.counter);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';

    if (prefersReducedMotion || Number.isNaN(target)) {
      el.textContent = `${prefix}${target}${suffix}`;
      return;
    }

    const duration = 550;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.max(1, Math.round(eased * target));
      el.textContent = `${prefix}${current}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${prefix}${target}${suffix}`;
      }
    }

    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');

          const counterEl = entry.target.querySelector('[data-counter]');
          if (counterEl) {
            animateCounter(counterEl);
          }

          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -30px 0px'
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => {
      el.classList.add('is-visible');
      const counterEl = el.querySelector('[data-counter]');
      if (counterEl) animateCounter(counterEl);
    });
  }

  /* ------------------------------------------------------------------------
     6. Expandable Credential Accordions
     ------------------------------------------------------------------------ */
  const accordionTriggers = document.querySelectorAll('.accordion-trigger');

  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      if (!item) return;
      const isCurrentlyOpen = trigger.getAttribute('aria-expanded') === 'true';

      // Collapse other items for a compact, clean experience
      accordionTriggers.forEach((otherTrigger) => {
        if (otherTrigger !== trigger) {
          otherTrigger.setAttribute('aria-expanded', 'false');
          const otherItem = otherTrigger.closest('.accordion-item');
          if (otherItem) otherItem.classList.remove('is-open');
        }
      });

      trigger.setAttribute('aria-expanded', String(!isCurrentlyOpen));
      item.classList.toggle('is-open', !isCurrentlyOpen);
    });
  });

  /* ------------------------------------------------------------------------
     7. Dynamic Copyright Year & Back-to-Top Button
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('copyright-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }
})();
