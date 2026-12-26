/* Shift — cockpit: gear shifter, spinning gears, readouts, needle, panels.
   Plain script (not a module) so it works when index.html is opened by double-click. */
(function () {
  'use strict';

  /* ---------- data: the real gearbox ---------- */
  var GEARS = {
    N:   { name: 'Neutral', ratio: '—',   teeth: '—',  rpm: 0,   status: 'Neutral. Motor running, output disengaged.' },
    '1': { name: '1st', ratio: '4.00 : 1', teeth: '8 → 32',  rpm: 20,  drive: 8,  output: 32, status: 'Engaged. Output turning at 20 rpm, as measured.' },
    '2': { name: '2nd', ratio: '1.50 : 1', teeth: '16 → 24', rpm: 53,  drive: 16, output: 24, status: 'Engaged. Output turning at 53 rpm, as measured.' },
    '3': { name: '3rd', ratio: '1.00 : 1', teeth: '20 → 20', rpm: 73,  drive: 20, output: 20, status: 'Engaged. Output turning at 73 rpm, as measured.' },
    '4': { name: '4th', ratio: '0.67 : 1', teeth: '24 → 16', rpm: 110, drive: 24, output: 16, status: 'Overdrive. Output turning at 110 rpm, as measured.' }
  };

  window.SHIFT_GEARS = GEARS; // the chat box reads its gearbox numbers from here

  /* ---------- gear geometry ---------- */
  var M = 10, VBW = 520, VBH = 360, CY = 180;
  var C = { drive: '#A5122A', output: '#F4F5F5', line: '#17191C', hole: '#FFFFFF' }; // crimson and white, like the printed gears

  function pt(cx, cy, r, deg) {
    var t = deg * Math.PI / 180;
    return (cx + r * Math.cos(t)).toFixed(2) + ' ' + (cy + r * Math.sin(t)).toFixed(2);
  }

  function gearPath(N, cx, cy, off) {
    var r = M * N / 2, ra = r + 0.9 * M, rf = r - 1.15 * M, p = 360 / N, d = '';
    for (var k = 0; k < N; k++) {
      var c = k * p + off;
      if (k === 0) d += 'M' + pt(cx, cy, rf, c - 0.30 * p) + ' ';
      d += 'L' + pt(cx, cy, ra, c - 0.13 * p) + ' ';
      d += 'A' + ra.toFixed(2) + ' ' + ra.toFixed(2) + ' 0 0 1 ' + pt(cx, cy, ra, c + 0.13 * p) + ' ';
      d += 'L' + pt(cx, cy, rf, c + 0.30 * p) + ' ';
      d += 'A' + rf.toFixed(2) + ' ' + rf.toFixed(2) + ' 0 0 1 ' + pt(cx, cy, rf, (k + 1) * p + off - 0.30 * p) + ' ';
    }
    return { d: d + 'Z', ra: ra, rf: rf };
  }

  window.SHIFT_GEAR_PATH = gearPath; // motion.js draws the contact gears with the same teeth

  function gearGroup(N, cx, cy, off, kind, extra) {
    var g = gearPath(N, cx, cy, off), drive = kind === 'drive';
    var stroke = ' stroke="' + C.line + '" stroke-width="1.5"', hole = '" fill="' + C.hole + '"' + (drive ? '' : stroke) + '/>';
    var s = '<g data-spin="' + kind + '" data-cx="' + cx + '" data-cy="' + cy + '"' + (extra ? ' style="' + extra + '"' : '') + '>';
    s += '<path d="' + g.d + '" fill="' + (drive ? C.drive + '"/>' : C.output + '" stroke="' + C.line + '" stroke-width="2" stroke-linejoin="round"/>');
    if (g.rf > 70) {
      var n = g.rf > 110 ? 6 : 5, hr = g.rf * 0.17, hd = g.rf * 0.58;
      for (var i = 0; i < n; i++) {
        var a = (i * 360 / n + 18) * Math.PI / 180;
        s += '<circle cx="' + (cx + hd * Math.cos(a)).toFixed(2) + '" cy="' + (cy + hd * Math.sin(a)).toFixed(2) + '" r="' + hr.toFixed(2) + hole;
      }
    } else {
      s += '<circle cx="' + (cx + g.rf * 0.62).toFixed(2) + '" cy="' + cy + '" r="' + Math.max(3, g.rf * 0.11).toFixed(2) + hole;
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + Math.max(6, g.rf * 0.26).toFixed(2) + hole;
    return s + '</g>';
  }

  function pairSVG(gear) {
    var data = GEARS[gear], neutral = gear === 'N';
    var A = neutral ? 8 : data.drive, B = neutral ? 32 : data.output, gap = neutral ? 36 : 0;
    var raA = M * A / 2 + 0.9 * M, raB = M * B / 2 + 0.9 * M;
    var a = M * (A + B) / 2 + gap;
    var x0 = (VBW - (raA + a + raB)) / 2, cxA = x0 + raA, cxB = cxA + a;
    var offB = B % 2 === 0 ? 180 / B : 0;
    var label = neutral
      ? 'Neutral: the drive gear turns, the output gear is pulled out of mesh and stopped'
      : data.name + ' gear: a ' + A + '-tooth drive gear turning a ' + B + '-tooth output gear at ' + data.rpm + ' rpm';
    return '<svg viewBox="0 0 ' + VBW + ' ' + VBH + '" role="img" aria-label="' + label + '" style="width:100%;height:auto;display:block;max-height:440px">'
      + '<line x1="' + (x0 - 16) + '" y1="' + CY + '" x2="' + (cxB + raB + 16) + '" y2="' + CY + '" stroke="#C9CDD0" stroke-width="1.5" stroke-dasharray="6 6"/>'
      + gearGroup(A, cxA, CY, 0, 'drive')
      + gearGroup(B, cxB, CY, offB, 'output', neutral ? 'opacity:.45' : '')
      + [cxA, cxB].map(function (cx) {
          return '<path d="M' + (cx - 7) + ' ' + CY + ' H' + (cx + 7) + ' M' + cx + ' ' + (CY - 7) + ' V' + (CY + 7) + '" stroke="#7C838A" stroke-width="1.5"/>';
        }).join('')
      + '</svg>';
  }

  /* ---------- motion ----------
     One simulated output shaft drives everything: the gears, the needle and the rpm
     number all read the same speed, so they rise and settle together. */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MOTOR = 76.5;               // average input speed across the four gears, used in neutral
  var shaft = { rpm: 0, target: 0, out: 0, drive: 0, k: 4, neutral: true }; // k = output teeth / drive teeth
  var spinOut = null, spinDrive = null, visible = true, last = 0, running = false;

  function turn(el, deg) { if (el) el.setAttribute('transform', 'rotate(' + (deg % 360).toFixed(3) + ' ' + el.getAttribute('data-cx') + ' ' + el.getAttribute('data-cy') + ')'); }
  function gauges() {
    var needle = $('needle');
    if (needle) needle.style.setProperty('--needle', (-90 + shaft.rpm / 120 * 180).toFixed(2) + 'deg');
    var t = String(Math.round(shaft.rpm)), o = $('readout-output');
    if (o && o.textContent !== t) o.textContent = t;
  }
  function frame(now) {
    if (!visible) { running = false; return; }
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (shaft.rpm !== shaft.target) {
      shaft.rpm += (shaft.target - shaft.rpm) * (1 - Math.exp(-dt * 4));
      if (Math.abs(shaft.target - shaft.rpm) < 0.05) shaft.rpm = shaft.target;
      gauges();
    }
    shaft.out -= shaft.rpm * 6 * dt;                                    // rpm to degrees per second
    if (shaft.neutral) shaft.drive += MOTOR * 6 * dt;
    else shaft.drive = -shaft.out * shaft.k;                            // locked in mesh
    turn(spinOut, shaft.out); turn(spinDrive, shaft.drive);
    requestAnimationFrame(frame);
  }
  function run() { if (reduce || running || !visible) return; running = true; last = performance.now(); requestAnimationFrame(frame); }

  function showPair(g, animate) {
    var viz = $('viz'); if (!viz) return;
    var d = GEARS[g], old = viz.lastElementChild;
    viz.style.position = 'relative';
    viz.insertAdjacentHTML('beforeend', pairSVG(g));
    var svg = viz.lastElementChild;
    spinOut = svg.querySelector('[data-spin="output"]'); spinDrive = svg.querySelector('[data-spin="drive"]');
    shaft.neutral = g === 'N'; shaft.k = d.drive ? d.output / d.drive : 4; shaft.target = d.rpm; shaft.out = 0; shaft.drive = 0;
    while (viz.children.length > 2) viz.firstElementChild.remove();
    if (old && old.parentNode) {
      if (!animate || reduce || !old.animate) old.remove();
      else {
        old.style.position = 'absolute'; old.style.inset = '0';
        old.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.97)' }], { duration: 260, easing: 'ease-out', fill: 'forwards' }).onfinish = function () { old.remove(); };
        svg.animate([{ opacity: 0, transform: 'scale(1.03)' }, { opacity: 1, transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.22,.8,.24,1)' });
      }
    }
    if (reduce) { shaft.rpm = shaft.target; gauges(); } else run();
  }

  /* ---------- state ---------- */
  function $(id) { return document.getElementById(id); }
  function setText(id, v) { var el = $(id); if (el) el.textContent = v; }

  function setGear(g, announce) {
    if (!GEARS[g]) g = 'N';
    var d = GEARS[g];

    document.querySelectorAll('.knob[data-gear]').forEach(function (k) {
      k.setAttribute('aria-pressed', k.getAttribute('data-gear') === g ? 'true' : 'false');
    });
    setText('gear-badge', g);
    setText('readout-gear', g);
    setText('readout-name', d.name);
    setText('readout-ratio', d.ratio);
    setText('readout-teeth', d.teeth);
    setText('status-line', d.status);

    showPair(g, announce);

    var heading = '', oldPanel = null, newPanel = null;
    document.querySelectorAll('.panel[data-gear]').forEach(function (p) {
      var on = p.getAttribute('data-gear') === g;
      if (!p.hidden && !on) oldPanel = p;
      if (on) { newPanel = p; var h = p.querySelector('h2'); if (h) heading = h.textContent; }
    });
    if (window.PitStop) window.PitStop.cancel(); // a quick second shift replaces the first
    if (announce && window.PitStop && oldPanel) {
      window.PitStop.swap(oldPanel, newPanel); // tyre off, tyre on
    } else {
      document.querySelectorAll('.panel[data-gear]').forEach(function (p) { p.hidden = p !== newPanel; });
    }
    if (announce && heading) setText('live-region', heading);
  }

  function init() {
    var viz = $('viz');
    if (viz && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[e.length - 1].isIntersecting; run(); }).observe(viz.closest('#cockpit') || viz);
    document.addEventListener('click', function (e) {
      var el = e.target.closest('[data-gear].knob, [data-shift-to]');
      if (!el) return;
      var g = el.classList.contains('knob') ? el.getAttribute('data-gear') : el.getAttribute('data-shift-to');
      setGear(g, true);
    });
    setGear('N', false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();