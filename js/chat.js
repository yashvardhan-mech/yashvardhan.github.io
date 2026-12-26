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

  // a race driver, visor up, waving
  var drivers = 0;
  function driver() {
    var id = 'drv' + (++drivers), INK = '#17191C', RED = '#C4183A', line = ' stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
    return '<svg class="driver" viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="' + id + '"><circle cx="50" cy="50" r="46"/></clipPath></defs>'
      + '<circle cx="50" cy="50" r="46" fill="#E4E6E7"/><g clip-path="url(#' + id + ')">'
      + '<path d="M12 104C12 84 30 77 52 77S92 84 92 104Z" fill="' + RED + '"' + line + '/><path d="M46 78h12v24H46z" fill="#fff"/></g>'
      + '<circle cx="50" cy="50" r="46" fill="none"' + line + '/>'
      + '<path d="M28 48C28 29 39 18 53 18S78 29 78 47V61C78 71 71 78 61 78H44C34 78 28 70 28 60Z" fill="#fff"' + line + '/>'
      + '<path d="M46.5 20C51 18.5 56 18.5 60.5 20V33H46.5Z" fill="' + RED + '"/>'
      + '<rect x="33" y="38" width="41" height="22" rx="10" fill="#B9825F"' + line + '/>'
      + '<path d="M32 38C38 30 68 30 75 38" fill="none" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>'
      + '<g class="drv-eyes" fill="' + INK + '"><circle cx="46" cy="49" r="3.6"/><circle cx="62" cy="49" r="3.6"/></g>'
      + '<path d="M47 68H60" fill="none"' + line + '/>'
      + '<g class="drv-arm"><path d="M22 88L10 58" fill="none" stroke="' + INK + '" stroke-width="19" stroke-linecap="round"/><path d="M22 88L10 58" fill="none" stroke="' + RED + '" stroke-width="13" stroke-linecap="round"/>'
      + '<path d="M1 53C-3 47-7 41-9 36C-10 32-5 30-3 34L0 39L-1 27C-1 22 5 22 6 27L7 37L10 26C11 22 17 23 16 28L14 39L19 33C22 30 26 33 24 37L17 53C14 59 4 59 1 53Z" fill="#fff"' + line + '/></g></svg>';
  }
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function build() {
    var open = el('button', 'chat-open'); open.type = 'button';
    open.innerHTML = driver(); open.appendChild(el('span', '', 'Ask Yashvardhan'));
    open.setAttribute('aria-expanded', 'false'); open.setAttribute('aria-controls', 'chat-box');
    var box = el('section', 'chat-box'); box.id = 'chat-box'; box.hidden = true; box.setAttribute('aria-label', 'Ask Yashvardhan a question');
    var head = el('div', 'chat-head'), title = el('div'), close = el('button', 'chat-close', '×');
    head.innerHTML = driver(); title.className = 'chat-title';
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
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
