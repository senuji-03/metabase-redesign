(function () {
  'use strict';

  window.Router = {
    init: function () {
      document.addEventListener('click', function (e) {
        const link = e.target.closest('a[href^="#"]');
        if (!link) return;
        const hash = link.getAttribute('href');
        if (!hash || hash === '#') return;
        e.preventDefault();
        const target = document.querySelector(hash);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      window.addEventListener('scroll', function () {
        const nav = document.getElementById('nav-mount');
        if (!nav) return;
        nav.classList.toggle('nav--scrolled', window.scrollY > 60);
      });
    },
  };
})();
