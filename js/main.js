/* ==========================================================================
   Capparel Corporate Wear — main site behavior
   Nav drawer open/close (mobile + tablet hamburger menu)
   ========================================================================== */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var toggleBtn = document.getElementById('cw-nav-toggle');
    var drawer = document.getElementById('cw-nav-drawer');
    if (!toggleBtn || !drawer) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      document.body.classList.add('nav-drawer-open');
      toggleBtn.setAttribute('aria-expanded', 'true');
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      document.body.classList.remove('nav-drawer-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }

    toggleBtn.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    Array.prototype.forEach.call(
      drawer.querySelectorAll('[data-nav-drawer-close]'),
      function (el) { el.addEventListener('click', closeDrawer); }
    );

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
    });
  });
})();
