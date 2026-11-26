(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  (function initSlider() {
    var root = document.querySelector('[data-hero-slider]');
    if (!root) return;

    var slides = Array.prototype.slice.call(root.querySelectorAll('[data-hero-slide]'));
    var prevButton = root.querySelector('[data-hero-control="prev"]');
    var nextButton = root.querySelector('[data-hero-control="next"]');

    if (slides.length < 2 || !prevButton || !nextButton) return;

    var current = 0;
    var timerId = null;

    function show(index) {
      current = index;
      slides.forEach(function (slide, i) {
        slide.classList.toggle('is-active', i === current);
      });
    }

    function next() {
      show((current + 1) % slides.length);
    }

    function prev() {
      show((current - 1 + slides.length) % slides.length);
    }

    function startAutoplay() {
      if (!reduceMotion) {
        timerId = window.setInterval(next, 3000);
      }
    }

    function resetAutoplay() {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
      startAutoplay();
    }

    prevButton.addEventListener('click', function () {
      prev();
      resetAutoplay();
    });

    nextButton.addEventListener('click', function () {
      next();
      resetAutoplay();
    });

    show(0);
    startAutoplay();
  })();

  (function initScrollTop() {
    var button = document.querySelector('[data-scroll-top]');
    if (!button) return;

    function update() {
      var offset = window.pageYOffset || document.documentElement.scrollTop || 0;
      button.classList.toggle('is-visible', offset > 400);
    }

    button.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });

    window.addEventListener('scroll', update, { passive: true });
    update();
  })();
})();
