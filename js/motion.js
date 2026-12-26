/* Shift: page animations that aren't part of the gearbox, the track or the pit stop.
   1. Headline lines rise in.            2. Heat spreads cell to cell (case study).
   3. Temperatures count up.             4. Photos unveil, and open full screen from where they sit.
   5. A meshed pair of gears in the contact section turns as you scroll.
   Everything is skipped for visitors who ask for reduced motion (photos still open, without the zoom). */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var GLIDE = 'cubic-bezier(.22,.8,.24,1)';
  function all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function seen(el, amount, fn) { // runs once, when enough of el is on screen
    var io = new IntersectionObserver(function (e) { if (e[e.length - 1].isIntersecting) { io.disconnect(); fn(); } }, { threshold: amount });
    io.observe(el);
  }
  function whenIntroGone(fn) { if (!document.querySelector('.pit-overlay,.tt')) return fn(); setTimeout(function () { whenIntroGone(fn); }, 120); }

  /* ---------- 1. headline ---------- */
  function headline() {
    var h = document.querySelector('.hero-headline'); if (!h) return;
    var first = document.createElement('span'), em = h.querySelector('em');
    first.style.display = 'block';
    while (h.firstChild && h.firstChild !== em) first.appendChild(h.firstChild);
    h.insertBefore(first, em);
    var lines = [first, em].filter(Boolean);
    lines.forEach(function (l) { l.style.opacity = '0'; });
    whenIntroGone(function () {
      lines.forEach(function (l, i) {
        l.style.opacity = '';
        l.animate([{ transform: 'translateY(70%)', clipPath: 'inset(-10% -5% 100% -5%)' }, { transform: 'none', clipPath: 'inset(-10% -5% -30% -5%)' }],
          { duration: 1100, delay: i * 130, easing: GLIDE, fill: 'backwards' });
      });
    });
  }

  /* ---------- 2. heat spreading ---------- */
  function heat() {
    all('[data-heat]').forEach(function (row) {
      var parts = Array.prototype.slice.call(row.children), chain = row.getAttribute('data-heat') === 'chain';
      if (chain) parts.forEach(function (p) { p.dataset.o = getComputedStyle(p).opacity; p.style.opacity = '.07'; });
      seen(row, 0.6, function () {
        if (chain) {
          parts.forEach(function (p, i) {
            var end = p.dataset.o; p.style.opacity = end;
            p.animate([{ opacity: .07, transform: i % 2 ? 'translateX(-10px)' : 'none' }, { opacity: 1, transform: 'none', offset: .55 }, { opacity: end, transform: 'none' }],
              { duration: 900, delay: i * 230, easing: 'ease-out', fill: 'backwards' });
          });
        } else {
          parts[0].animate([{ opacity: .15 }, { opacity: 1 }], { duration: 900, easing: 'ease-out' });
          // the first barrier takes the heat; everything after it stays cool
          parts[1].animate([{ transform: 'none' }, { transform: 'scale(1.7,1.06)' }, { transform: 'none' }], { duration: 900, delay: 750, easing: 'ease-in-out' });
        }
      });
    });
  }

  /* ---------- 3. count the temperatures up ---------- */
  function counts() {
    all('[data-count]').forEach(function (el) {
      var end = parseFloat(el.textContent), unit = el.textContent.replace(/^[\d.]+/, ''), dp = (String(end).split('.')[1] || '').length, full = el.textContent;
      el.style.fontVariantNumeric = 'tabular-nums';
      seen(el, 1, function () {
        var t0 = performance.now(), T = 1900;
        (function step(now) {
          var t = Math.min(1, Math.max(0, (now - t0) / T)), k = 1 - Math.pow(1 - t, 4);
          el.textContent = t < 1 ? (end * k).toFixed(dp) + unit : full;
          if (t < 1) requestAnimationFrame(step);
        })(t0);
      });
    });
  }

  /* ---------- 4. photos ---------- */
  function unveil() {
    all('#photos figure').forEach(function (f) {
      var a = f.querySelector('a'), img = f.querySelector('img'); if (!a || !img) return;
      seen(f, 0.15, function () {
        a.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 1100, easing: GLIDE });
        img.animate([{ transform: 'scale(1.25)' }, { transform: 'none' }], { duration: 1500, easing: GLIDE });
      });
    });
  }
  function viewer() {
    var links = all('#photos figure a'); if (!links.length || !window.HTMLDialogElement) return;
    var d = document.createElement('dialog'); d.className = 'viewer'; d.setAttribute('aria-label', 'Photo viewer');
    d.innerHTML = '<img alt=""><p></p><button type="button" class="v-prev" aria-label="Previous photo">‹</button><button type="button" class="v-next" aria-label="Next photo">›</button><button type="button" class="v-close" aria-label="Close photo">×</button>';
    document.body.appendChild(d);
    var img = d.querySelector('img'), cap = d.querySelector('p'), at = 0, closing = false;
    function put(i) {
      at = (i + links.length) % links.length;
      var t = links[at].querySelector('img'), c = links[at].parentNode.querySelector('figcaption');
      img.src = links[at].href; img.alt = t.alt; cap.textContent = c ? c.textContent : '';
    }
    // where the big photo has to sit to cover its thumbnail
    function onThumb() {
      var a = links[at].getBoundingClientRect(), b = img.getBoundingClientRect();
      if (!b.width || a.bottom < 0 || a.top > innerHeight) return 'scale(.94)';
      return 'translate(' + (a.left + a.width / 2 - b.left - b.width / 2) + 'px,' + (a.top + a.height / 2 - b.top - b.height / 2) + 'px) scale(' + Math.max(a.width / b.width, a.height / b.height) + ')';
    }
    function open(i) {
      put(i);
      var go = function () {
        if (!d.open) d.showModal();
        if (reduce) return;
        img.animate([{ transform: onThumb() }, { transform: 'none' }], { duration: 560, easing: GLIDE });
        d.animate([{ backgroundColor: 'rgba(10,11,12,0)' }, { backgroundColor: 'rgba(10,11,12,.95)' }], { duration: 400 });
      };
      img.decode ? img.decode().then(go, go) : go();
    }
    function close() {
      if (closing || !d.open) return;
      if (reduce) { d.close(); return; }
      closing = true;
      d.animate([{ backgroundColor: 'rgba(10,11,12,.95)' }, { backgroundColor: 'rgba(10,11,12,0)' }], { duration: 340, fill: 'forwards' });
      img.animate([{ transform: 'none', opacity: 1 }, { opacity: 1, offset: .7 }, { transform: onThumb(), opacity: 0 }], { duration: 340, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).onfinish = function () {
        d.close(); closing = false; d.getAnimations({ subtree: true }).forEach(function (a) { a.cancel(); });
      };
    }
    function move(by) {
      if (closing) return;
      put(at + by);
      if (!reduce) img.animate([{ transform: 'translateX(' + by * 60 + 'px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: GLIDE });
    }
    links.forEach(function (a, i) {
      a.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); open(i); });
    });
    d.querySelector('.v-prev').addEventListener('click', function () { move(-1); });
    d.querySelector('.v-next').addEventListener('click', function () { move(1); });
    d.addEventListener('click', function (e) { if (!e.target.closest('.v-prev,.v-next')) close(); });
    d.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1); });
  }

  /* ---------- 5. contact gears: my 4th gear pair, turned by the scroll ---------- */
  function contactGears() {
    var sec = document.getElementById('contact'), G = window.SHIFT_GEARS, path = window.SHIFT_GEAR_PATH; if (!sec || !G || !path) return;
    var A = G['4'].drive, B = G['4'].output, ax = 150, ay = 300, bx = ax + 5 * (A + B), by = ay;
    var off = B % 2 === 0 ? 180 / B : 0;
    function gear(n, x, y, o) { return '<g><path fill-rule="evenodd" d="' + path(n, x, y, o).d + ' M' + (x - 22) + ' ' + y + 'a22 22 0 1 0 44 0a22 22 0 1 0 -44 0Z"/></g>'; }
    var w = document.createElement('div'); w.className = 'contact-gears'; w.setAttribute('aria-hidden', 'true');
    w.innerHTML = '<svg viewBox="0 150 450 300">' + gear(A, ax, ay, 0) + gear(B, bx, by, off) + '</svg>';
    sec.insertBefore(w, sec.firstChild);
    if (reduce) return;
    var g = w.querySelectorAll('g'), pos = 0, goal = 0, busy = false, last = 0, vis = false;
    function read() { goal = (innerHeight - sec.getBoundingClientRect().top) * 0.22; }
    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      pos += (goal - pos) * (1 - Math.exp(-dt * 5));
      if (Math.abs(goal - pos) < 0.02) pos = goal;
      g[0].setAttribute('transform', 'rotate(' + pos.toFixed(3) + ' ' + ax + ' ' + ay + ')');
      g[1].setAttribute('transform', 'rotate(' + (-pos * A / B).toFixed(3) + ' ' + bx + ' ' + by + ')');
      if (pos !== goal && vis) requestAnimationFrame(frame); else busy = false;
    }
    function wake() { if (!vis) return; read(); if (!busy) { busy = true; last = performance.now(); requestAnimationFrame(frame); } }
    new IntersectionObserver(function (e) { vis = e[e.length - 1].isIntersecting; wake(); }).observe(sec);
    addEventListener('scroll', wake, { passive: true });
  }

  /* ---------- 6. the rig demo: start both recorded runs together, loop when both have finished ---------- */
  function rigDemo() {
    var box = document.querySelector('.rig-demo'); if (!box) return;
    var frames = all('iframe', box), ready = 0, done = 0, vis = false, playing = false;
    function tell(m) { frames.forEach(function (f) { f.contentWindow.postMessage({ rig: m }, '*'); }); }
    function play() {
      if (playing || !vis || ready < frames.length) return;
      if (reduce) { tell('peak'); return; }
      playing = true; done = 0; tell('play');
    }
    addEventListener('message', function (e) {
      if (!e.data || !frames.some(function (f) { return f.contentWindow === e.source; })) return;
      if (e.data.rig === 'ready') { ready++; play(); }
      if (e.data.rig === 'done' && ++done === frames.length) setTimeout(function () { playing = false; play(); }, 4000);
    });
    // frames that loaded before this script ran have already said they are ready
    frames.forEach(function (f) { try { if (f.contentDocument && f.contentDocument.readyState === 'complete' && f.contentWindow.__feed) ready++; } catch (x) {} });
    new IntersectionObserver(function (e) { vis = e[e.length - 1].isIntersecting; play(); }, { threshold: 0.35 }).observe(box.querySelector('.rig-pair'));
  }

  function start() {
    viewer(); contactGears(); rigDemo();
    if (reduce || !('IntersectionObserver' in window) || !document.body.animate) return;
    headline(); heat(); counts(); unveil();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
