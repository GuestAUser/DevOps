/* ============================================================
   INTERACTIVE.JS — Accordion toggles, phase card toggles,
   tooltip interactions
   ============================================================ */

(function () {
  'use strict';

  // ── Accordion ──
  var accordionTriggers = document.querySelectorAll('.accordion__trigger');

  accordionTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var item = this.closest('.accordion__item');
      var body = item.querySelector('.accordion__body');
      var isOpen = item.classList.contains('open');

      // Close all siblings in same accordion
      var accordion = item.closest('.accordion');
      if (accordion) {
        accordion.querySelectorAll('.accordion__item.open').forEach(function (openItem) {
          if (openItem !== item) {
            openItem.classList.remove('open');
            var openBody = openItem.querySelector('.accordion__body');
            if (openBody) openBody.style.maxHeight = '0';
          }
        });
      }

      // Toggle current
      if (isOpen) {
        item.classList.remove('open');
        body.style.maxHeight = '0';
      } else {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // ── Phase Card Toggle ──
  var phaseHeaders = document.querySelectorAll('.phase-card__header');

  phaseHeaders.forEach(function (header) {
    header.addEventListener('click', function () {
      var card = this.closest('.phase-card');
      var body = card.querySelector('.phase-card__body');
      var isOpen = card.classList.contains('open');

      if (isOpen) {
        card.classList.remove('open');
        body.style.maxHeight = '0';
        body.style.padding = '0 ' + getComputedStyle(body).paddingLeft;
      } else {
        card.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 40 + 'px';
      }
    });
  });

  // ── Tooltip on hover (data-tooltip) ──
  var tooltipElements = document.querySelectorAll('[data-tooltip]');
  var tooltipEl = null;

  function createTooltip() {
    tooltipEl = document.createElement('div');
    tooltipEl.className = 'tooltip';
    tooltipEl.style.cssText = [
      'position: fixed',
      'padding: 6px 12px',
      'background: var(--bg-elevated, #1e2538)',
      'border: 1px solid var(--border-color, #2a3244)',
      'border-radius: 6px',
      'font-family: var(--font-display)',
      'font-size: 0.75rem',
      'color: var(--text-primary, #e2e8f0)',
      'pointer-events: none',
      'opacity: 0',
      'transition: opacity 0.2s ease',
      'z-index: 9999',
      'white-space: nowrap',
      'box-shadow: 0 4px 12px rgba(0,0,0,0.4)'
    ].join(';');
    document.body.appendChild(tooltipEl);
  }

  tooltipElements.forEach(function (el) {
    el.addEventListener('mouseenter', function (e) {
      if (!tooltipEl) createTooltip();
      tooltipEl.textContent = this.getAttribute('data-tooltip');
      tooltipEl.style.opacity = '1';
      positionTooltip(e);
    });

    el.addEventListener('mousemove', function (e) {
      if (tooltipEl) positionTooltip(e);
    });

    el.addEventListener('mouseleave', function () {
      if (tooltipEl) tooltipEl.style.opacity = '0';
    });
  });

  function positionTooltip(e) {
    if (!tooltipEl) return;
    var x = e.clientX + 12;
    var y = e.clientY - 8;
    var rect = tooltipEl.getBoundingClientRect();
    if (x + rect.width > window.innerWidth) {
      x = e.clientX - rect.width - 12;
    }
    if (y - rect.height < 0) {
      y = e.clientY + 20;
    }
    tooltipEl.style.left = x + 'px';
    tooltipEl.style.top = y + 'px';
  }

  // ── Smooth scroll for anchor links within content ──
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

  // ── Auto-open first phase card ──
  var firstPhase = document.querySelector('.phase-card');
  if (firstPhase) {
    firstPhase.classList.add('open');
    var firstBody = firstPhase.querySelector('.phase-card__body');
    if (firstBody) {
      firstBody.style.maxHeight = firstBody.scrollHeight + 40 + 'px';
    }
  }
})();
