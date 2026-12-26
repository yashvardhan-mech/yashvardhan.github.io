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

  function build() {
    var open = el('button', 'chat-open', 'Ask me'); open.type = 'button';
    open.setAttribute('aria-expanded', 'false'); open.setAttribute('aria-controls', 'chat-box');
    var box = el('section', 'chat-box'); box.id = 'chat-box'; box.hidden = true; box.setAttribute('aria-label', 'Ask Yashvardhan a question');
    var head = el('div', 'chat-head'), title = el('div'), close = el('button', 'chat-close', '×');
    title.appendChild(el('strong', '', 'Ask me a question'));
    title.appendChild(el('span', '', 'Automatic answers, written by me'));
    close.type = 'button'; close.setAttribute('aria-label', 'Close chat');
    head.appendChild(title); head.appendChild(close);
    var log = el('div', 'chat-log'); log.setAttribute('role', 'log'); log.tabIndex = 0; log.setAttribute('aria-label', 'Conversation');
    var form = el('form', 'chat-form'), input = el('input'), send = el('button', '', 'Ask');
    input.type = 'text'; input.maxLength = 300; input.autocomplete = 'off'; input.placeholder = 'Type a question'; input.setAttribute('aria-label', 'Your question');
    send.type = 'submit'; form.appendChild(input); form.appendChild(send);
    box.appendChild(head); box.appendChild(log); box.appendChild(form);
    document.body.appendChild(box); document.body.appendChild(open);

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
      reply(answer(text));
      log.scrollTop = mine.offsetTop - 12; // start at the question, so a long answer reads from the top
    }
    function toggle(on) {
      box.hidden = !on; open.setAttribute('aria-expanded', String(on));
      document.body.classList.toggle('chat-on', on);
      if (on) input.focus({ preventScroll: true }); else open.focus({ preventScroll: true });
    }
    open.addEventListener('click', function () { toggle(true); });
    close.addEventListener('click', function () { toggle(false); });
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
    form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); input.value = ''; });
    reply({ a: 'Hi, I\'m Yashvardhan. What would you like to know?', next: DB.start });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
