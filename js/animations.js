/* ============================================================
   ANIMATIONS.JS — Intersection Observer scroll animations,
   counter animations, typing effects
   ============================================================ */

(function () {
  'use strict';

  // ── Scroll Reveal with Intersection Observer ──
  var revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Don't unobserve — keep it simple, one-shot reveal
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: show all
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ── Counter Animation ──
  var counters = document.querySelectorAll('[data-count]');

  function animateCounter(el) {
    var target = el.getAttribute('data-count');
    var suffix = el.getAttribute('data-suffix') || '';
    var prefix = el.getAttribute('data-prefix') || '';
    var duration = 2000;
    var isDecimal = target.indexOf('.') !== -1;
    var targetNum = parseFloat(target);
    var start = 0;
    var startTime = null;

    el.classList.add('counting');

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = start + (targetNum - start) * eased;

      if (isDecimal) {
        el.textContent = prefix + current.toFixed(1) + suffix;
      } else {
        el.textContent = prefix + Math.floor(current).toLocaleString('pt-BR') + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        if (isDecimal) {
          el.textContent = prefix + targetNum.toFixed(1) + suffix;
        } else {
          el.textContent = prefix + targetNum.toLocaleString('pt-BR') + suffix;
        }
      }
    }

    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window && counters.length > 0) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.5
    });

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  }

  // ── Typing Effect ──
  var typingElements = document.querySelectorAll('[data-typing]');

  function typeText(el) {
    var text = el.getAttribute('data-typing');
    var speed = parseInt(el.getAttribute('data-typing-speed')) || 50;
    el.textContent = '';
    el.classList.add('typing-text');
    var index = 0;

    function type() {
      if (index < text.length) {
        el.textContent += text.charAt(index);
        index++;
        setTimeout(type, speed);
      } else {
        // Remove cursor after finishing
        setTimeout(function () {
          el.classList.remove('typing-text');
        }, 1500);
      }
    }

    type();
  }

  if ('IntersectionObserver' in window && typingElements.length > 0) {
    var typingObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          typeText(entry.target);
          typingObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.5
    });

    typingElements.forEach(function (el) {
      typingObserver.observe(el);
    });
  }

  // ── Pipeline Stage Sequential Animation ──
  var pipelineStages = document.querySelectorAll('.pipeline__stage');

  if ('IntersectionObserver' in window && pipelineStages.length > 0) {
    var pipelineObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var stages = entry.target.closest('.pipeline').querySelectorAll('.pipeline__stage');
          stages.forEach(function (stage, i) {
            setTimeout(function () {
              stage.classList.add('active');
            }, i * 300);
          });
          pipelineObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.3
    });

    if (pipelineStages.length > 0) {
      pipelineObserver.observe(pipelineStages[0]);
    }
  }

  // ── Staggered Children Animation ──
  var staggerContainers = document.querySelectorAll('[data-stagger]');

  if ('IntersectionObserver' in window && staggerContainers.length > 0) {
    var staggerObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var children = entry.target.children;
          Array.prototype.forEach.call(children, function (child, i) {
            child.style.opacity = '0';
            child.style.transform = 'translateY(20px)';
            child.style.transition = 'opacity 0.5s var(--ease-out), transform 0.5s var(--ease-out)';
            child.style.transitionDelay = (i * 0.08) + 's';
            requestAnimationFrame(function () {
              child.style.opacity = '1';
              child.style.transform = 'translateY(0)';
            });
          });
          staggerObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });

    staggerContainers.forEach(function (container) {
      staggerObserver.observe(container);
    });
  }
})();
