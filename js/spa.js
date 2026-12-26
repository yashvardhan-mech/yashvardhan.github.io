/* Shift: a lap of Spa-Francorchamps.
   1. Hero: the circuit draws itself, a car streaks round, corners labelled.
   2. Lap tracker: mini-map where scroll position = position on the lap.
   3. Sector banners as you pass each corner; chequered flag at the end with your real time on the page.
   Artistic outline of the circuit, not a surveyed map. Plain script; respects reduced motion. */
(function () {
  'use strict';
  var D = 'M168.2 391.9 C166.3 384.8 164.7 377.6 163.2 370.4 C161.7 363.2 160.4 356.0 159.2 348.7 C157.9 341.5 156.7 334.2 155.5 327.0 C154.3 319.7 153.2 312.4 152.1 305.1 C151.0 297.9 150.0 290.6 149.0 283.3 C147.9 276.0 146.9 268.7 145.9 261.4 C144.9 254.1 143.9 246.8 143.0 239.5 C142.0 232.2 141.1 224.9 140.1 217.6 C139.2 210.3 138.3 203.0 137.4 195.7 C136.5 188.4 135.1 181.1 134.8 173.8 C134.5 166.5 134.2 158.8 135.8 151.8 C137.3 144.7 139.6 136.5 144.1 131.5 C148.6 126.5 156.9 121.2 162.8 121.6 C168.8 122.0 176.0 128.4 179.8 134.0 C183.7 139.6 184.4 148.0 185.8 155.1 C187.2 162.3 187.3 169.8 188.2 177.1 C189.2 184.4 190.2 191.7 191.5 198.9 C192.8 206.2 194.5 213.4 196.1 220.5 C197.8 227.7 199.5 234.8 201.4 242.0 C203.3 249.1 205.2 256.2 207.3 263.2 C209.3 270.3 211.5 277.3 213.9 284.3 C216.2 291.3 218.6 298.3 221.3 305.1 C224.1 311.9 226.5 319.1 230.4 325.2 C234.2 331.4 238.7 339.4 244.5 341.9 C250.3 344.4 259.3 343.4 265.2 340.4 C271.0 337.5 274.9 329.5 279.8 324.0 C284.7 318.6 289.1 312.6 294.6 307.8 C300.1 303.0 306.6 299.2 312.7 295.2 C318.9 291.2 325.3 287.5 331.6 283.8 C338.0 280.0 344.4 276.4 350.8 272.7 C357.2 269.1 363.6 265.5 370.1 262.0 C376.5 258.5 383.0 255.0 389.5 251.5 C396.0 248.1 402.6 244.7 409.1 241.4 C415.7 238.1 422.4 235.0 429.0 231.8 C435.6 228.6 442.3 225.6 449.0 222.5 C455.7 219.4 462.4 216.4 469.1 213.4 C475.8 210.3 482.6 207.3 489.3 204.3 C496.0 201.2 502.6 198.1 509.3 195.0 C516.0 191.9 522.6 188.7 529.2 185.5 C535.9 182.3 542.5 179.0 549.1 175.8 C555.7 172.5 562.3 169.2 568.8 166.0 C575.4 162.7 582.0 159.3 588.6 156.0 C595.1 152.7 601.7 149.4 608.2 146.0 C614.8 142.6 621.3 139.1 627.7 135.6 C634.1 132.0 640.2 127.3 646.9 124.6 C653.6 122.0 660.9 120.4 668.1 119.6 C675.3 118.9 683.0 121.6 690.0 120.3 C697.1 119.0 703.4 112.7 710.3 111.8 C717.3 111.0 725.2 112.5 731.8 115.2 C738.4 117.9 744.2 123.1 749.7 128.0 C755.1 132.9 759.8 138.7 764.5 144.4 C769.2 150.0 773.9 155.8 778.0 161.9 C782.0 168.0 786.4 174.2 789.0 181.0 C791.5 187.7 793.8 195.5 793.3 202.4 C792.7 209.4 790.3 218.2 785.6 222.5 C780.9 226.8 771.9 228.7 765.0 228.2 C758.2 227.8 751.5 220.8 744.7 219.9 C737.9 218.9 729.4 219.0 724.3 222.6 C719.1 226.2 716.3 234.9 713.8 241.7 C711.4 248.5 711.0 256.2 709.5 263.4 C708.0 270.6 706.7 277.9 705.0 285.0 C703.3 292.2 701.3 299.2 699.1 306.3 C697.0 313.3 694.7 320.3 692.1 327.2 C689.5 334.1 686.7 340.9 683.6 347.6 C680.5 354.3 677.4 361.0 673.6 367.3 C669.9 373.6 666.0 380.0 661.1 385.4 C656.3 390.9 650.4 395.5 644.5 399.9 C638.7 404.3 631.9 407.6 626.1 412.1 C620.2 416.5 613.9 420.9 609.4 426.4 C604.8 432.0 599.6 438.7 598.7 445.4 C597.7 452.0 600.3 460.3 603.7 466.4 C607.1 472.5 613.2 477.8 619.0 482.0 C624.9 486.3 632.4 488.3 638.9 491.6 C645.4 495.0 654.1 497.3 658.1 502.2 C662.2 507.2 665.7 516.8 663.2 521.5 C660.8 526.2 650.5 528.8 643.6 530.5 C636.6 532.1 628.9 531.5 621.5 531.2 C614.2 530.9 606.9 529.7 599.6 528.5 C592.4 527.4 585.2 525.9 578.0 524.3 C570.8 522.7 563.6 520.9 556.5 518.9 C549.4 517.0 542.4 514.9 535.4 512.6 C528.4 510.4 521.4 508.1 514.4 505.7 C507.5 503.3 500.5 500.9 493.6 498.4 C486.6 495.9 479.7 493.5 472.8 491.0 C465.9 488.4 459.0 485.9 452.1 483.2 C445.2 480.6 438.4 477.8 431.6 475.0 C424.7 472.3 417.9 469.5 411.1 466.9 C404.2 464.3 397.3 461.8 390.3 459.4 C383.3 457.1 376.2 455.0 369.2 453.0 C362.1 451.0 354.9 449.2 347.8 447.6 C340.6 446.0 333.4 444.4 326.1 443.3 C318.8 442.1 311.5 441.1 304.2 440.6 C296.9 440.2 289.5 440.2 282.1 440.6 C274.8 441.1 267.5 442.2 260.2 443.4 C253.0 444.6 245.7 446.0 238.6 447.8 C231.5 449.6 224.5 453.6 217.4 454.1 C210.4 454.6 202.1 454.3 196.4 450.8 C190.7 447.4 186.8 439.7 183.2 433.4 C179.6 427.1 177.2 420.0 174.7 413.0 C172.2 406.1 170.1 399.0 168.2 391.9Z';
  var PTS = [[168, 392], [156, 329], [146, 261], [138, 201], [135, 159], [147, 128], [168, 123], [183, 143], [190, 192], [204, 251], [220, 303], [237, 335], [254, 345], [272, 334], [297, 306], [400, 246], [520, 190], [619, 140], [661, 120], [690, 120], [708, 112], [736, 117], [766, 146], [791, 186], [787, 221], [763, 228], [735, 218], [717, 233], [706, 283], [688, 339], [659, 387], [620, 417], [599, 445], [615, 479], [656, 501], [664, 519], [629, 531], [559, 520], [470, 490], [381, 456], [299, 440], [236, 448], [205, 455], [187, 440]];
  // corners in lap order: [name, point index, sector]
  var CORNERS = [['La Source',5,1],['Eau Rouge',12,1],['Kemmel',16,1],['Les Combes',19,2],['Rivage',26,2],['Pouhon',30,2],['Stavelot',35,3],['Blanchimont',39,3],['Bus Stop',42,3]];
  var SECTOR_INK = { 1: '#7A5A00', 2: '#0B6B35', 3: '#5E35A3' }; // same sectors, dark enough for the pale map
  var SECTOR_COL = { 1: '#FFD12E', 2: '#2BD46A', 3: '#B36BFF' };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MONO = "'Sofia Sans',system-ui,sans-serif";
  var t0 = performance.now();

  var css = ''
    + '#top{position:relative;overflow:hidden}'
    + '#top>.container{position:relative;z-index:1}'
    + '.spa-hero{position:absolute;right:max(16px,calc((100vw - 1240px)/2 - 20px));top:50%;transform:translateY(-44%);width:min(45vw,640px);pointer-events:none;z-index:0}'
    + '.spa-hero svg{display:block;width:100%;height:auto;overflow:visible}'
    + '.spa-hero .base{stroke-dasharray:1;stroke-dashoffset:1}'
    + '.spa-hero.on .base{stroke-dashoffset:0;transition:stroke-dashoffset 2.8s cubic-bezier(.65,0,.2,1)}'
    + '.spa-hero .car{stroke-dasharray:0 1;opacity:0}'
    + '.spa-hero.on .car{opacity:1;transition:opacity .8s 1.9s}'
    + '.spa-hero .lab{opacity:0;transition:opacity .5s}'
    + '.spa-hero.on .lab{opacity:1;transition:opacity 1s 1.6s}'
    + '@media (max-width:900px){.spa-hero{opacity:.28;width:120vw;right:-30vw}.spa-hero .lab{display:none}}'
    + '.spa-map{position:fixed;right:10px;bottom:10px;z-index:900;width:156px;padding:9px 11px 8px;pointer-events:none;border-radius:8px;border:1px solid var(--rule-2);background:var(--panel);color:var(--chalk);font-family:' + MONO + ';box-shadow:0 6px 20px rgba(23,25,28,.12);transition:transform .4s,opacity .6s}'
    + '.spa-map svg{display:block;width:100%;height:auto;overflow:visible}'
    + '.spa-map .row{display:flex;justify-content:space-between;gap:8px;font-size:13px;font-weight:600;line-height:1.4;color:var(--dim)}'
    + '.spa-map .corner{color:var(--chalk);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.spa-map .sec{font-weight:600}'
    + '@media (max-width:600px){.spa-map{width:74px;padding:5px 6px;right:6px;bottom:6px;border-radius:6px}.spa-map .row.top,.spa-map .corner{display:none}}'
    + '.spa-banner{position:fixed;left:20px;top:84px;z-index:950;display:flex;align-items:stretch;min-height:52px;border-radius:6px;overflow:hidden;background:#0C0D0F;border:1px solid #3A3F46;box-shadow:0 12px 30px rgba(0,0,0,.45);font-family:' + MONO + ';transform:translateX(-120%);pointer-events:none}'
    + '.spa-banner .tag{display:flex;align-items:center;justify-content:center;min-width:52px;padding:0 12px;font-family:"Sofia Sans Condensed",sans-serif;font-weight:800;font-size:20px;color:#0C0D0F}'
    + '.spa-banner .txt{display:flex;flex-direction:column;justify-content:center;padding:6px 18px 6px 14px;gap:2px}'
    + '.spa-banner .k{font-size:14px;letter-spacing:.03em;color:#A3A8B0}'
    + '.spa-banner .v{font-family:"Sofia Sans Condensed",sans-serif;font-weight:800;font-size:20px;letter-spacing:-.01em;color:#EEEAE2;white-space:nowrap}'
    + '.spa-flag{position:fixed;left:50%;top:50%;z-index:960;transform:translate(-50%,-50%) scale(.8);opacity:0;pointer-events:none;display:flex;flex-direction:column;align-items:center;gap:10px;padding:26px 34px;border-radius:20px;background:rgba(12,13,15,.94);border:1px solid #3A3F46;box-shadow:0 20px 60px rgba(0,0,0,.5);font-family:' + MONO + ';color:#EEEAE2;text-align:center}'
    + '.spa-flag .chk{width:220px;height:34px;border-radius:4px;background-color:#EEEAE2;background-image:linear-gradient(45deg,#0C0D0F 25%,transparent 25%,transparent 75%,#0C0D0F 75%),linear-gradient(45deg,#0C0D0F 25%,transparent 25%,transparent 75%,#0C0D0F 75%);background-size:17px 17px;background-position:0 0,8.5px 8.5px;animation:spa-wave .6s ease-in-out infinite alternate;transform-origin:left center}'
    + '@keyframes spa-wave{from{transform:skewY(-3deg)}to{transform:skewY(3deg)}}'
    + '.spa-flag .big{font-family:"Sofia Sans Condensed",sans-serif;font-weight:800;font-size:40px;line-height:1;font-variant-numeric:tabular-nums}'
    + '.spa-flag .k{font-size:14px;letter-spacing:.03em;color:#A3A8B0}'
    + '@media (prefers-reduced-motion:reduce){.spa-hero .base{stroke-dashoffset:0}.spa-hero .car{display:none}.spa-flag .chk{animation:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function trackSVG(opts) {
    var s = '<svg viewBox="96 90 730 470" aria-hidden="true">';
    s += '<path d="' + D + '" fill="none" stroke="' + (opts.bed || '#D3D7D9') + '" stroke-width="' + opts.under + '" stroke-linejoin="round" stroke-linecap="round"/>';
    s += '<path class="base" pathLength="1" d="' + D + '" fill="none" stroke="' + opts.col + '" stroke-width="' + opts.w + '" stroke-linejoin="round" stroke-linecap="round"/>';
    if (opts.extra) s += opts.extra;
    return s + '</svg>';
  }
  function fmt(ms) {
    var s = ms / 1000, m = Math.floor(s / 60), r = s - m * 60;
    return m + ':' + (r < 10 ? '0' : '') + r.toFixed(3);
  }
  function sfx(name, opt) { try { if (window.PitStop && window.PitStop.sfx) window.PitStop.sfx.play(name, opt); } catch (e) {} }
  function introGone() { return !document.querySelector('.pit-overlay'); }
  function whenIntroGone(fn) { if (introGone()) return fn(); var iv = setInterval(function () { if (introGone()) { clearInterval(iv); fn(); } }, 150); }

  /* ---------- 1. hero circuit ---------- */
  function hero() {
    var top = document.getElementById('top'); if (!top) return;
    var labs = [['La Source',5,-14,-16,'end'],['Eau Rouge',12,10,26,'start'],['Kemmel Straight',16,-16,-14,'end'],['Les Combes',19,0,-22,'middle'],['Pouhon',30,14,6,'start'],['Stavelot',35,14,22,'start'],['Blanchimont',39,0,30,'middle']];
    var extra = '<path class="car" pathLength="1" d="' + D + '" fill="none" stroke="#A5122A" stroke-width="7" stroke-linecap="round"/>';
    labs.forEach(function (l) {
      var p = PTS[l[1]];
      extra += '<g class="lab"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#17191C"/><text x="' + (p[0] + l[2]) + '" y="' + (p[1] + l[3]) + '" text-anchor="' + l[4] + '" fill="#5B6269" style="font-family:' + MONO + ';font-size:16px;font-weight:600">' + l[0] + '</text></g>';
    });
    var p0 = PTS[0];
    extra += '<g class="lab"><rect x="' + (p0[0] - 16) + '" y="' + (p0[1] - 3) + '" width="32" height="6" fill="#17191C"/><text x="' + (p0[0] - 22) + '" y="' + (p0[1] + 5) + '" text-anchor="end" fill="#17191C" style="font-family:' + MONO + ';font-size:14px;letter-spacing:.03em">Start</text></g>';
    extra += '<text class="lab" x="826" y="580" text-anchor="end" fill="#5B6269" style="font-family:' + MONO + ';font-size:14px;letter-spacing:.03em">Spa-Francorchamps, 7.004 km</text>';
    var wrap = document.createElement('div'); wrap.className = 'spa-hero';
    wrap.innerHTML = trackSVG({ col: '#FFFFFF', w: 3, under: 15, bed: '#C2C7CB', extra: extra });
    top.insertBefore(wrap, top.firstChild);
    var go = function () { requestAnimationFrame(function () { requestAnimationFrame(function () { wrap.classList.add('on'); }); }); };
    if (reduce) { wrap.classList.add('on'); return; }
    whenIntroGone(function () { go(); setTimeout(function () { lap(wrap); }, 1900); });
  }

  /* the car: quick on the straights, slower through the corners */
  function lap(wrap) {
    var path = wrap.querySelector('.car'), L = path.getTotalLength(), n = 400, LAP = 9, i, k;
    var pts = [], slow = [], at = [0];
    for (i = 0; i < n; i++) pts.push(path.getPointAtLength(L * i / n));
    for (i = 0; i < n; i++) { // how much the track bends around this point
      var a = pts[(i - 6 + n) % n], b = pts[i], c = pts[(i + 6) % n];
      var d = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(b.y - a.y, b.x - a.x);
      slow.push(1 + 2.2 * Math.min(1, Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) / 0.9));
    }
    for (i = 0; i < n; i++) { // spread braking and acceleration over a stretch of track
      var sum = 0; for (k = -16; k <= 16; k++) sum += slow[(i + k + n) % n];
      at.push(at[i] + sum / 33);
    }
    function where(t) { // seconds to lap position, 0..1 per lap
      var laps = Math.floor(t / LAP), x = (t / LAP - laps) * at[n], lo = 0, hi = n;
      while (hi - lo > 1) { var m = (lo + hi) >> 1; if (at[m] <= x) lo = m; else hi = m; }
      return laps + (lo + (x - at[lo]) / (at[hi] - at[lo])) / n;
    }
    var t = 0, last = 0, on = false;
    function frame(now) {
      if (!on) return;
      t += Math.min(0.05, (now - last) / 1000); last = now;
      var head = where(t + 1), len = head - where(t + 0.62); // the trail stretches with speed
      path.style.strokeDasharray = len + ' ' + (1 - len);
      path.style.strokeDashoffset = String(-((head - len) % 1));
      requestAnimationFrame(frame);
    }
    new IntersectionObserver(function (e) {
      var now = e[e.length - 1].isIntersecting;
      if (now && !on) { on = true; last = performance.now(); requestAnimationFrame(frame); } else on = now;
    }).observe(wrap);
  }

  /* ---------- 2 + 3. lap tracker, sectors, chequered flag ---------- */
  function tracker() {
    var map = document.createElement('div'); map.className = 'spa-map'; map.setAttribute('aria-hidden', 'true');
    map.innerHTML = '<div class="row top"><span>Lap of Spa</span><span class="pct">0%</span></div>'
      + trackSVG({ col: '#A5122A', w: 11, under: 11, extra: '<circle class="dot" r="17" fill="#F2B705" stroke="#17191C" stroke-width="5"/>' })
      + '<div class="row"><span class="sec">S1</span><span class="corner">La Source</span></div>';
    document.body.appendChild(map);
    var svg = map.querySelector('svg'), base = map.querySelector('.base'), dot = map.querySelector('.dot');
    base.style.strokeDashoffset = '1';
    var real = svg.querySelectorAll('path')[0], L = real.getTotalLength();
    // where each corner sits along the lap (0..1)
    var marks = CORNERS.map(function (c) {
      var p = PTS[c[1]], best = 0, bd = 1e9;
      for (var i = 0; i <= 600; i++) { var q = real.getPointAtLength(L * i / 600), dd = (q.x - p[0]) * (q.x - p[0]) + (q.y - p[1]) * (q.y - p[1]); if (dd < bd) { bd = dd; best = i / 600; } }
      return { name: c[0], f: best, sector: c[2] };
    }).sort(function (a, b) { return a.f - b.f; });

    var banner = document.createElement('div'); banner.className = 'spa-banner'; banner.setAttribute('aria-hidden', 'true');
    banner.innerHTML = '<div class="tag">S1</div><div class="txt"><span class="k">SECTOR 1 · SPA-FRANCORCHAMPS</span><span class="v">La Source</span></div>';
    document.body.appendChild(banner);
    var bTag = banner.querySelector('.tag'), bK = banner.querySelector('.k'), bV = banner.querySelector('.v'), bAnim = null;
    function flash(m) {
      bTag.textContent = 'S' + m.sector; bTag.style.background = SECTOR_COL[m.sector];
      bK.textContent = 'SECTOR ' + m.sector + ' · SPA-FRANCORCHAMPS'; bV.textContent = m.name;
      sfx('beep');
      if (reduce || !banner.animate) return;
      if (bAnim) bAnim.cancel();
      bAnim = banner.animate([{ transform: 'translateX(-120%)', easing: 'cubic-bezier(.22,.8,.24,1)' }, { transform: 'translateX(0)', offset: .25 }, { transform: 'translateX(0)', offset: .78, easing: 'cubic-bezier(.5,0,.8,.4)' }, { transform: 'translateX(-120%)' }],
        { duration: 2600 });
    }

    var flag = document.createElement('div'); flag.className = 'spa-flag'; flag.setAttribute('role', 'status');
    flag.innerHTML = '<div class="chk"></div><span class="k">LAP COMPLETE · YOUR TIME ON THIS SITE</span><span class="big">0:00.000</span><span class="k">THANKS FOR THE LAP. THE CONTACT DETAILS ARE RIGHT HERE.</span>';
    document.body.appendChild(flag);
    var finished = false;
    function chequered() {
      finished = true;
      flag.querySelector('.big').textContent = fmt(performance.now() - t0);
      sfx('beep', true);
      if (reduce || !flag.animate) { flag.style.opacity = 1; flag.style.transform = 'translate(-50%,-50%)'; setTimeout(function () { flag.style.opacity = 0; }, 3500); return; }
      flag.animate([{ opacity: 0, transform: 'translate(-50%,-46%)', easing: 'cubic-bezier(.22,.8,.24,1)' }, { opacity: 1, transform: 'translate(-50%,-50%)', offset: .16 }, { opacity: 1, transform: 'translate(-50%,-50%)', offset: .86, easing: 'ease-in' }, { opacity: 0, transform: 'translate(-50%,-52%)' }],
        { duration: 3800 });
    }

    var last = -1, pctEl = map.querySelector('.pct'), secEl = map.querySelector('.sec'), corEl = map.querySelector('.corner');
    var pos = 0, goal = 0, moving = false, then = 0;
    function read() { var max = document.documentElement.scrollHeight - innerHeight; goal = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0; }
    // the dot eases towards the scroll position every frame, so wheel clicks never make it jump
    function follow(now) {
      var dt = Math.min(0.05, (now - then) / 1000); then = now;
      pos += (goal - pos) * (reduce ? 1 : 1 - Math.exp(-dt * 8));
      if (Math.abs(goal - pos) < 0.0003) pos = goal;
      update();
      if (pos !== goal) requestAnimationFrame(follow); else moving = false;
    }
    function wake() { read(); if (!moving) { moving = true; then = performance.now(); requestAnimationFrame(follow); } }
    function update() {
      var f = pos;
      base.style.strokeDashoffset = String(1 - f);
      var pt = real.getPointAtLength(L * f); dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y);
      pctEl.textContent = Math.round(f * 100) + '%';
      // fade right down while you're reading, unless the screen is wide enough for it to sit beside the content
      var roomy = innerWidth >= 1600;
      map.style.opacity = f > 0.03 ? (idle && !roomy ? '0.12' : '1') : '0'; map.style.transform = f > 0.03 ? 'none' : 'translateY(16px)';
      var cur = marks[0];
      for (var i = 0; i < marks.length; i++) if (f >= marks[i].f) cur = marks[i];
      secEl.textContent = 'S' + cur.sector; secEl.style.color = SECTOR_INK[cur.sector];
      corEl.textContent = cur.name;
      var idx = marks.indexOf(cur);
      if (idx > last && f > 0.01) { last = idx; if (introGone()) flash(cur); }
      if (f < 0.01) last = -1;
      if (f >= 0.985 && !finished && introGone()) chequered();
    }
    var idle = false, idleT;
    addEventListener('scroll', function () {
      idle = false; clearTimeout(idleT);
      idleT = setTimeout(function () { idle = true; update(); }, 1200);
      wake();
    }, { passive: true });
    addEventListener('resize', wake);
    read(); pos = goal; update();
  }

  function start() { hero(); tracker(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
