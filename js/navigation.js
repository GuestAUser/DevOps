/* ============================================================
   NAVIGATION.JS — Sidebar nav, smooth scrolling, active section
   tracking, mobile toggle
   ============================================================ */

(function () {
  'use strict';

  // ── DOM Elements ──
  const sidebar = document.querySelector('.sidebar');
  const hamburger = document.querySelector('.hamburger');
  const overlay = document.querySelector('.sidebar-overlay');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section[id]');

  // ── Mobile Toggle ──
  function toggleSidebar() {
    const isOpen = sidebar.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    overlay.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    hamburger.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', toggleSidebar);
  }

  if (overlay) {
    overlay.addEventListener('click', closeSidebar);
  }

  // ── Smooth Scroll on Nav Click ──
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var targetId = this.getAttribute('href');
      var target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile sidebar
        closeSidebar();
      }
    });
  });

  // ── Active Section Tracking ──
  var currentActive = null;

  function updateActiveSection() {
    var scrollPos = window.scrollY + window.innerHeight / 3;

    var activeSection = null;

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        activeSection = section.id;
      }
    });

    // Hero check
    if (window.scrollY < window.innerHeight * 0.5) {
      activeSection = 'hero';
    }

    if (activeSection !== currentActive) {
      currentActive = activeSection;
      navLinks.forEach(function (link) {
        var href = link.getAttribute('href');
        if (href === '#' + activeSection) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  }

  // Throttled scroll listener
  var scrollTicking = false;
  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      requestAnimationFrame(function () {
        updateActiveSection();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  });

  // Initial check
  updateActiveSection();

  // ── Keyboard Navigation ──
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeSidebar();
    }
  });

  // ── Handle hero nav items too ──
  document.querySelectorAll('.hero__nav-item').forEach(function (item) {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      var targetId = this.getAttribute('href');
      var target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
