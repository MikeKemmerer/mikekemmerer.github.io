/* ═══════════════════════════════════════════════════════════════
   MIKE KEMMERER — PORTFOLIO BEHAVIOR
   Progress bar, mobile nav, status bar
   No frameworks — vanilla JS
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  var progressBar = document.getElementById('scrollProgress');
  var nav = document.getElementById('nav');
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  var sbPath = document.getElementById('sbPath');
  var sbPos = document.getElementById('sbPos');
  var sbPct = document.getElementById('sbPct');
  var sections = Array.prototype.slice.call(document.querySelectorAll('section[data-path]'));
  var navAnchors = nav.querySelectorAll('a[href^="#"]');

  /* ── MOBILE NAV TOGGLE ── */
  function closeNav() {
    navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
    });
    navAnchors.forEach(function (link) { link.addEventListener('click', closeNav); });
    nav.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        closeNav();
        navToggle.focus();
      }
    });
    document.addEventListener('focusin', function (event) {
      if (!nav.contains(event.target) && navToggle.getAttribute('aria-expanded') === 'true') closeNav();
    });
    nav.classList.add('enhanced');
  }

  /* ── SCROLL-DRIVEN STATE ── */
  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function currentSectionIndex() {
    var marker = Math.max(window.innerHeight * 0.4, nav.offsetHeight + 16);
    var idx = 0;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= marker) idx = i;
    }
    return idx;
  }

  var lastIdx = -1;

  function update() {
    var scrollTop = Math.max(0, window.scrollY);
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    progressBar.style.transform = 'scaleX(' + pct / 100 + ')';
    nav.classList.toggle('scrolled', scrollTop > 60);

    if (sbPct) sbPct.textContent = Math.round(pct) + '%';

    if (!sections.length) return;
    var idx = currentSectionIndex();
    if (idx === lastIdx) return;
    lastIdx = idx;

    var section = sections[idx];
    if (sbPath) sbPath.textContent = section.getAttribute('data-path');
    if (sbPos) sbPos.textContent = pad(idx + 1) + '/' + pad(sections.length);

    var key = section.getAttribute('data-nav') || section.id;
    navAnchors.forEach(function (a) {
      if (a.getAttribute('href') === '#' + key) {
        a.setAttribute('aria-current', 'location');
      } else {
        a.removeAttribute('aria-current');
      }
    });
  }

  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      update();
      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
})();
