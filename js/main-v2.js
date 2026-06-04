/**
 * IndoPanda AI — Shared JavaScript v2
 * Minimal, performance-conscious. No scroll animations.
 */

(function () {
  'use strict';

  // ── Mobile Navigation Toggle ──────────────────────────
  var navToggle = document.querySelector('.nav__toggle');
  var navLinks = document.querySelector('.nav__links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Close mobile nav when a link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ── FAQ Accordion ─────────────────────────────────────
  document.querySelectorAll('.faq-item__question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement;
      var isOpen = item.classList.contains('open');

      // Close all others in the same list
      var list = item.parentElement;
      if (list) {
        list.querySelectorAll('.faq-item.open').forEach(function (openItem) {
          if (openItem !== item) {
            openItem.classList.remove('open');
            var otherBtn = openItem.querySelector('.faq-item__question');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });
      }

      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
    });
  });

  // ── Active Nav Link Highlighting ──────────────────────
  (function () {
    var path = window.location.pathname.replace(/\/$/, '') || '/';
    var links = document.querySelectorAll('.nav__link');

    links.forEach(function (link) {
      link.classList.remove('active');
      var href = link.getAttribute('href');
      if (!href) return;

      var normalizedHref = href.replace(/\/$/, '');

      if (path === normalizedHref) {
        link.classList.add('active');
      } else if (normalizedHref !== '/' && path.startsWith(normalizedHref + '/')) {
        // e.g., /hsk-1/kosakata highlights /hsk-1/
        link.classList.add('active');
      } else if (normalizedHref !== '/' && path.startsWith(normalizedHref) && path.charAt(normalizedHref.length) !== '/') {
        // For exact sub-path matches like /hsk-1 matching /hsk-1/something
        link.classList.add('active');
      }
    });
  })();

  // ── Smooth scroll for anchor links (respects reduced motion) ──
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced) {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#') return;
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

})();
