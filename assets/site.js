/* ==========================================================================
   AGORA CONSEIL — comportements communs
   Aucun glyphe décoratif : toutes les flèches et puces sont en SVG ou CSS.
   ========================================================================== */
(function () {
  'use strict';

  /* ---- Header : fond opaque au scroll ---------------------------------- */
  var hdr = document.querySelector('.hdr');
  if (hdr) {
    var solid = function () { hdr.classList.toggle('solid', window.scrollY > 32); };
    solid();
    addEventListener('scroll', solid, { passive: true });
  }

  /* ---- Menu mobile ----------------------------------------------------- */
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    // sous-menus dépliables en mobile uniquement
    nav.querySelectorAll('button.lnk').forEach(function (b) {
      b.addEventListener('click', function () {
        if (window.matchMedia('(min-width:861px)').matches) return;
        var d = b.nextElementSibling;
        var open = d.classList.toggle('open');
        b.setAttribute('aria-expanded', String(open));
      });
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- Onglets --------------------------------------------------------- */
  document.querySelectorAll('[data-tabs]').forEach(function (grp) {
    var tabs = grp.querySelectorAll('.tab');
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        tabs.forEach(function (x) {
          x.setAttribute('aria-selected', 'false');
          var p = document.getElementById(x.dataset.panel);
          if (p) p.hidden = true;
        });
        t.setAttribute('aria-selected', 'true');
        var p = document.getElementById(t.dataset.panel);
        if (p) p.hidden = false;
      });
    });
  });

  /* ---- Accordéons ------------------------------------------------------ */
  document.querySelectorAll('.q > button').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = b.parentElement;
      var a = q.querySelector('.a');
      var wasOpen = q.hasAttribute('data-open');
      q.closest('.faq, .acc').querySelectorAll('.q[data-open]').forEach(function (o) {
        o.removeAttribute('data-open');
        o.querySelector('.a').style.maxHeight = '0px';
        o.querySelector('button').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        q.setAttribute('data-open', '');
        a.style.maxHeight = a.scrollHeight + 'px';
        b.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---- Apparition au scroll ------------------------------------------- */
  var rvs = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px' });
    rvs.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 65 + 'ms';
      io.observe(el);
    });
  } else {
    rvs.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---- Compteurs (« 1 600 », « 200 », « 100 % »…) --------------------- */
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var target = parseFloat(el.dataset.count);
    var pre = el.dataset.pre || '';
    var suf = el.dataset.suf || '';
    var fmt = function (n) { return n.toLocaleString('fr-FR').replace(/ | /g, ' '); };
    el.textContent = pre + fmt(0) + suf;
    var run = function () {
      var t0 = performance.now(), dur = 1000;
      var tick = function (now) {
        var p = Math.min((now - t0) / dur, 1);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + fmt(Math.round(target * e)) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if ('IntersectionObserver' in window) {
      var o = new IntersectionObserver(function (es, obs) {
        es.forEach(function (x) { if (x.isIntersecting) { run(); obs.disconnect(); } });
      }, { threshold: 0.5 });
      o.observe(el);
    } else { el.textContent = pre + fmt(target) + suf; }
  });

  /* ---- Sommaire latéral : lien actif selon la section visible --------- */
  var toc = document.querySelector('.toc');
  if (toc && 'IntersectionObserver' in window) {
    var links = Array.prototype.slice.call(toc.querySelectorAll('a'));
    var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove('act'); });
        var m = toc.querySelector('a[href="#' + e.target.id + '"]');
        if (m) m.classList.add('act');
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    targets.forEach(function (t) { so.observe(t); });
  }

  /* ---- Formulaire de contact (démo, aucun envoi réel) ----------------- */
  document.querySelectorAll('form[data-demo]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var ok = f.querySelector('.form-ok');
      if (ok) ok.classList.add('on');
      f.reset();
    });
  });

  /* ---- Année courante dans le pied de page ---------------------------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
