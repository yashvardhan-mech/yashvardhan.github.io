/* Shift: "Ask me" chat box. Answers come from chat-data.js and are matched in the
   visitor's browser; nothing they type is sent or stored. */
(function () {
  'use strict';
  var DB = window.SHIFT_CHAT; if (!DB) return;
  var EMAIL = 'yashvardhansonegara2009@gmail.com';
  var byId = {}; DB.faq.forEach(function (f) { byId[f.id] = f; });

  /* ---------- matching ---------- */
  function words(s) {
    return s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean)
      .map(function (w) { return w.length > 3 && !/ss$/.test(w) ? w.replace(/s$/, '') : w; });
  }
  // one typo allowed in longer words: a changed, missing, extra or swapped letter
  function near(a, b) {
    if (a === b) return true;
    if (Math.min(a.length, b.length) < 6 || Math.abs(a.length - b.length) > 1) return false;
    var i = 0; while (i < a.length && a[i] === b[i]) i++;
    return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i)
      || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  }
  function has(q, key) {
    for (var i = 0; i + key.length <= q.length; i++) {
      if (key.every(function (k, j) { return near(q[i + j], k); })) return true;
    }
    return false;
  }
  DB.faq.forEach(function (f) { f._keys = f.keys.map(words); f._q = words(f.q).join(' '); });

  function find(text) {
    var q = words(text), best = null, top = 0;
    DB.faq.forEach(function (f) {
      var s = f._q === q.join(' ') ? 100 : 0;
      f._keys.forEach(function (k) { if (has(q, k)) s += k.length * 2 - 1; });
      if (f.id === 'hello' || f.id === 'thanks') s = Math.min(s, 0.5); // "hi, what's the ratio?" is about the ratio
      if (s > top) { top = s; best = f; }
    });
    return best;
  }
  var ORD = { '1': '1|1st|first', '2': '2|2nd|second', '3': '3|3rd|third', '4': '4|4th|fourth' };
  function whichGear(text) {
    for (var g in ORD) if (new RegExp('\\b(' + ORD[g] + ')\\s+gear\\b|\\bgear\\s+(' + ORD[g] + ')\\b', 'i').test(text)) return g;
    return null;
  }
  function fill(s) {
    return s.replace(/\{(\w)\.(\w+)\}/g, function (m, g, k) { var d = (window.SHIFT_GEARS || {})[g]; return d ? d[k] : '?'; });
  }
  function answer(text) {
    var g = whichGear(text);
    if (g) return { a: fill('In {' + g + '.name} gear the ratio is {' + g + '.ratio}, with {' + g + '.teeth} teeth. I measured the output at {' + g + '.rpm} rpm.'), link: ['Drive it in the cockpit', '#cockpit'], next: ['ratios', 'rpm'] };
    var f = find(text);
    if (f) return { a: fill(f.a), link: f.link, next: f.next };
    return {
      a: 'I don\'t have an answer saved for that one. You can email me the question, or try one of these.',
      link: ['Email this question', 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Question from your website') + '&body=' + encodeURIComponent(text)],
      next: DB.start
    };
  }

  /* ---------- interface ---------- */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }

  // the yellow gear from the real gearbox, with a face: the body turns, the eyes stay level
  function face() {
    var d = '', n = 10, i, k, R = [[-.32, 20], [-.17, 26], [.17, 26], [.32, 20]];
    for (i = 0; i < n; i++) for (k = 0; k < 4; k++) { var a = (i + R[k][0]) * 2 * Math.PI / n; d += (d ? 'L' : 'M') + (R[k][1] * Math.cos(a)).toFixed(2) + ' ' + (R[k][1] * Math.sin(a)).toFixed(2); }
    return '<svg class="gear-face" viewBox="-30 -30 60 60" aria-hidden="true"><path class="gf-body" d="' + d + 'Z" fill="#F2B705" stroke="#17191C" stroke-width="2.5" stroke-linejoin="round"/>'
      + '<g class="gf-eyes"><circle cx="-7" cy="-3" r="6" fill="#fff" stroke="#17191C" stroke-width="1.8"/><circle cx="7" cy="-3" r="6" fill="#fff" stroke="#17191C" stroke-width="1.8"/>'
      + '<g class="gf-pupils"><circle cx="-7" cy="-3" r="2.7" fill="#17191C"/><circle cx="7" cy="-3" r="2.7" fill="#17191C"/></g></g>'
      + '<path d="M-6 8Q0 13 6 8" fill="none" stroke="#17191C" stroke-width="2.4" stroke-linecap="round"/></svg>';
  }
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function build() {
    var open = el('button', 'chat-open'); open.type = 'button';
    open.innerHTML = face(); open.appendChild(el('span', '', 'Ask Yashvardhan'));
    open.setAttribute('aria-expanded', 'false'); open.setAttribute('aria-controls', 'chat-box');
    var box = el('section', 'chat-box'); box.id = 'chat-box'; box.hidden = true; box.setAttribute('aria-label', 'Ask Yashvardhan a question');
    var head = el('div', 'chat-head'), title = el('div'), close = el('button', 'chat-close', '×');
    head.innerHTML = face(); title.className = 'chat-title';
    title.appendChild(el('strong', '', 'Ask Yashvardhan'));
    title.appendChild(el('span', '', 'Automatic answers, written by me'));
    close.type = 'button'; close.setAttribute('aria-label', 'Close chat');
    head.appendChild(title); head.appendChild(close);
    var log = el('div', 'chat-log'); log.setAttribute('role', 'log'); log.tabIndex = 0; log.setAttribute('aria-label', 'Conversation');
    var form = el('form', 'chat-form'), input = el('input'), send = el('button', '', 'Ask');
    input.type = 'text'; input.maxLength = 300; input.autocomplete = 'off'; input.placeholder = 'Type a question'; input.setAttribute('aria-label', 'Your question');
    send.type = 'submit'; form.appendChild(input); form.appendChild(send);
    box.appendChild(head); box.appendChild(log); box.appendChild(form);
    document.body.appendChild(box); document.body.appendChild(open);

    var wait = 0;
    function chips(ids) {
      var old = log.querySelector('.chat-chips'); if (old) old.remove();
      var wrap = el('div', 'chat-chips');
      (ids || []).forEach(function (id) {
        if (!byId[id]) return;
        var b = el('button', '', byId[id].q); b.type = 'button';
        b.addEventListener('click', function () { ask(byId[id].q); input.focus({ preventScroll: true }); });
        wrap.appendChild(b);
      });
      log.appendChild(wrap);
    }
    function reply(r) {
      var m = el('div', 'chat-msg', r.a);
      if (r.link) {
        var a = el('a', '', r.link[0] + ' →'); a.href = r.link[1];
        a.addEventListener('click', function () { if (r.link[1][0] === '#') toggle(false); });
        m.appendChild(a);
      }
      log.appendChild(m); chips(r.next); return m;
    }
    function ask(text) {
      text = text.trim(); if (!text) return;
      var mine = el('div', 'chat-msg me', text); log.appendChild(mine);
      var old = log.querySelector('.chat-chips'); if (old) old.remove();
      clearTimeout(wait); var dots = log.querySelector('.chat-dots'); if (dots) dots.remove();
      function say() { if (dots) dots.remove(); reply(answer(text)); log.scrollTop = mine.offsetTop - 12; } // start at the question, so a long answer reads from the top
      if (still) { dots = null; say(); return; }
      dots = el('div', 'chat-msg chat-dots'); dots.innerHTML = '<i></i><i></i><i></i>'; dots.setAttribute('aria-hidden', 'true');
      log.appendChild(dots); log.scrollTop = log.scrollHeight;
      wait = setTimeout(say, 550);
    }
    function toggle(on) {
      box.hidden = !on; open.setAttribute('aria-expanded', String(on));
      document.body.classList.toggle('chat-on', on);
      if (on) { hush(); input.focus({ preventScroll: true }); } else open.focus({ preventScroll: true });
    }
    open.addEventListener('click', function () { toggle(true); });
    close.addEventListener('click', function () { toggle(false); });
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
    form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); input.value = ''; });
    reply({ a: 'Hi, I\'m Yashvardhan. What would you like to know?', next: DB.start });

    /* a small speech bubble now and then, until the chat has been opened or the bubble closed */
    var tip = el('div', 'chat-tip'), tipText = el('span'), tipX = el('button', '', '×'), turn = 0, tipTimer = 0, quiet = false;
    tipX.type = 'button'; tipX.setAttribute('aria-label', 'Hide suggestions'); tip.appendChild(tipText); tip.appendChild(tipX); document.body.appendChild(tip);
    try { quiet = sessionStorage.getItem('chat-quiet') === '1'; } catch (e) {}
    function hush() { quiet = true; clearTimeout(tipTimer); tip.classList.remove('on'); try { sessionStorage.setItem('chat-quiet', '1'); } catch (e) {} }
    tipX.addEventListener('click', hush);
    tipText.addEventListener('click', function () { toggle(true); });
    function nudge() {
      if (quiet || turn >= DB.nudges.length) return;
      if (document.querySelector('.pit-overlay,.tt') || document.hidden) { tipTimer = setTimeout(nudge, 3000); return; }
      tipText.textContent = DB.nudges[turn++]; tip.classList.add('on');
      tipTimer = setTimeout(function () { tip.classList.remove('on'); tipTimer = setTimeout(nudge, 14000); }, 6000);
    }
    tipTimer = setTimeout(nudge, 5000);

    /* the eyes follow the pointer */
    if (!still) {
      var queued = false, mx = 0, my = 0;
      addEventListener('pointermove', function (e) {
        mx = e.clientX; my = e.clientY; if (queued) return; queued = true;
        requestAnimationFrame(function () {
          queued = false;
          document.querySelectorAll('.gear-face').forEach(function (s) {
            var r = s.getBoundingClientRect(); if (!r.width) return;
            var a = Math.atan2(my - r.top - r.height / 2, mx - r.left - r.width / 2);
            s.querySelector('.gf-pupils').style.transform = 'translate(' + (2.6 * Math.cos(a)).toFixed(2) + 'px,' + (2.6 * Math.sin(a)).toFixed(2) + 'px)';
          });
        });
      }, { passive: true });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
