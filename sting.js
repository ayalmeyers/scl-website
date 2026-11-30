/* Logo sting D: the mark draws itself in the blue-to-teal-to-lime line, the words
   "Coach." "Consult." "Counsel." arrive one at a time and each fills its bar of the
   mark, the inner cube completes it, a light sweep crosses it, and the name rises
   into the last word's place. Navy ground (the site's --paper), EB Garamond and Inter. Plays once per
   session on the homepage, can be skipped with a click or any key, and is not
   created at all under prefers-reduced-motion. The page underneath is fully
   rendered while it plays. Ported from the standalone sting D piece: every frame is
   a pure function of t, so the timing below matches the video (6.8s). */
(function () {
  try {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  } catch (e) {}
  try {
    if (sessionStorage.getItem('scl-sting')) return;
    sessionStorage.setItem('scl-sting', '1');
  } catch (e) {
    return; // storage blocked: skip rather than replay on every page view
  }

  var NS = 'http://www.w3.org/2000/svg';
  var R3 = Math.sqrt(3);
  var DURATION = 6.8;

  var overlay = document.createElement('div');
  overlay.className = 'sting';
  overlay.setAttribute('aria-hidden', 'true');
  document.documentElement.appendChild(overlay);

  var done = false, raf = 0;
  function finish() {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    document.removeEventListener('keydown', finish, true);
    overlay.classList.add('is-out');
    setTimeout(function () { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); }, 550);
  }
  overlay.addEventListener('click', finish);
  document.addEventListener('keydown', finish, true);

  var fontsReady = Promise.race([
    Promise.all([
      document.fonts.load('500 124px "EB Garamond"'),
      document.fonts.load('500 21px "Inter"')
    ]),
    new Promise(function (r) { setTimeout(r, 1500); })
  ]).catch(function () {});

  fontsReady.then(function () {
    if (done) return;
    start();
  });

  function start() {
    var portrait = window.innerHeight > window.innerWidth;
    var W = portrait ? 1080 : 1920, H = portrait ? 1350 : 1080;

    var S = document.createElementNS(NS, 'svg');
    S.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    S.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    overlay.appendChild(S);

    function el(tag, attrs, parent) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      (parent || S).appendChild(e);
      return e;
    }
    var clamp = function (x) { return Math.min(1, Math.max(0, x)); };
    var prog = function (t, a, b) { return clamp((t - a) / (b - a)); };
    var eOutCubic = function (x) { return 1 - Math.pow(1 - x, 3); };
    var eInOutCubic = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    var eOutQuint = function (x) { return 1 - Math.pow(1 - x, 5); };
    var lerp = function (a, b, x) { return a + (b - a) * x; };

    // lattice geometry, unit u = 1: a hexagon of three bent bars around an inner cube
    var BARS = {
      A: [[-2, -2], [2, -2], [3, -1], [2, 0], [1, -1], [-3, -1]],   // Coach (top)
      B: [[3, -1], [4, 0], [2, 2], [0, 2], [-1, 1], [1, 1]],        // Consult (right)
      C: [[-3, -1], [-1, -1], [-2, 0], [0, 2], [-2, 2], [-4, 0]]    // Counsel (left)
    };
    var CUBE = [[[-1, -1], [1, -1], [2, 0], [0, 0]], [[0, 0], [2, 0], [1, 1], [-1, 1]], [[-1, -1], [0, 0], [-1, 1], [-2, 0]]];
    var SEGS = [[-4, 0, -2, -2], [-2, -2, 2, -2], [2, -2, 4, 0], [4, 0, 2, 2], [2, 2, -2, 2], [-2, 2, -4, 0],
      [-3, -1, 1, -1], [1, -1, 2, -2], [2, 0, 3, -1], [1, -1, 2, 0], [1, 1, 2, 0], [1, 1, 2, 2], [-1, 1, 1, 1], [-1, 1, 0, 2],
      [-2, 0, -1, 1], [-4, 0, -2, 0], [-1, -1, -2, 0], [-1, -1, 0, 0], [0, 0, 2, 0], [0, 0, -1, 1]];
    var pt = function (p, u) { return [p[0] * u, p[1] * u * R3]; };
    var poly = function (pts, u) { return pts.map(function (p) { return pt(p, u).join(','); }).join(' '); };

    var C = { navy: '#0f2440', brand: '#3D74D6', teal: '#00B0B9', lime: '#C4D600' };
    var u = portrait ? 52 : 46;

    var defs = el('defs');
    var lg = el('linearGradient', { id: 'sting-grad', gradientUnits: 'userSpaceOnUse', x1: -3 * u, y1: -2 * u * R3, x2: 3 * u, y2: 2 * u * R3 }, defs);
    el('stop', { offset: '0', 'stop-color': C.brand }, lg);
    el('stop', { offset: '.55', 'stop-color': C.teal }, lg);
    el('stop', { offset: '1', 'stop-color': C.lime }, lg);
    var glg = el('linearGradient', { id: 'sting-glint', x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
    el('stop', { offset: '0', 'stop-color': '#fff', 'stop-opacity': 0 }, glg);
    el('stop', { offset: '.5', 'stop-color': '#fff', 'stop-opacity': 0.75 }, glg);
    el('stop', { offset: '1', 'stop-color': '#fff', 'stop-opacity': 0 }, glg);
    var mclip = el('clipPath', { id: 'sting-markclip' }, defs);
    'ABC'.split('').forEach(function (k) { el('polygon', { points: poly(BARS[k], u) }, mclip); });
    CUBE.forEach(function (q) { el('polygon', { points: poly(q, u) }, mclip); });

    var g = el('g');
    var fillG = el('g', {}, g);
    var barFill = {};
    'ABC'.split('').forEach(function (k) {
      barFill[k] = el('polygon', { points: poly(BARS[k], u), fill: 'url(#sting-grad)', stroke: '#fff', 'stroke-width': u * 0.1, 'stroke-linejoin': 'miter', opacity: 0 }, fillG);
    });
    var cubeOp = [0.35, 0.6, 0.82];
    var cubeG = el('g', { opacity: 0 }, fillG);
    CUBE.forEach(function (q) { el('polygon', { points: poly(q, u), fill: 'url(#sting-grad)' }, cubeG); });
    CUBE.forEach(function (q, i) {
      el('polygon', { points: poly(q, u), fill: '#ffffff', 'fill-opacity': cubeOp[i], stroke: '#fff', 'stroke-width': u * 0.1, 'stroke-linejoin': 'miter' }, cubeG);
    });
    var lines = el('g', { fill: 'none', 'stroke-linecap': 'round' }, g);
    var segs = SEGS.map(function (s) {
      var p1 = pt([s[0], s[1]], u), p2 = pt([s[2], s[3]], u);
      var len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      return { len: len, e: el('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: 'url(#sting-grad)', 'stroke-width': u * 0.12, 'stroke-dasharray': len, 'stroke-dashoffset': len }, lines) };
    });
    var sweepG = el('g', { 'clip-path': 'url(#sting-markclip)' }, g);
    var sweep = el('rect', { x: -u, y: -4 * u, width: 2.2 * u, height: 8 * u, fill: 'url(#sting-glint)', opacity: 0 }, sweepG);

    // word stage: navy EB Garamond, each word fills its own bar of the mark
    var wclip = el('clipPath', { id: 'sting-wordclip' }, defs);
    var wclipR = el('rect', {}, wclip);
    var wg = el('g', { 'clip-path': 'url(#sting-wordclip)' });
    var WORDS = [['Coach.', 'A', 1.35], ['Consult.', 'B', 2.15], ['Counsel.', 'C', 2.95]];
    var wsize = portrait ? 112 : 124;
    var words = WORDS.map(function (w) {
      var e = el('text', { fill: '#ffffff', 'font-family': '"EB Garamond", Georgia, serif', 'font-weight': 500, 'font-size': wsize, 'letter-spacing': '-1' }, wg);
      e.textContent = w[0];
      return e;
    });

    // lockup text
    var lclip = el('clipPath', { id: 'sting-lockclip' }, defs);
    var lclipR = el('rect', {}, lclip);
    var lg2 = el('g', { 'clip-path': 'url(#sting-lockclip)' });
    var nm = el('text', { fill: '#ffffff', 'font-family': '"EB Garamond", Georgia, serif', 'font-weight': 500, 'font-size': portrait ? 92 : 88, 'letter-spacing': '-0.5' }, lg2);
    if (portrait) {
      nm.setAttribute('text-anchor', 'middle');
      var a = el('tspan', { x: W / 2 }, nm); a.textContent = 'Strategic';
      var b = el('tspan', { x: W / 2, dy: '1.04em' }, nm); b.textContent = 'Communication Lab';
    } else {
      nm.textContent = 'Strategic Communication Lab';
    }
    var tagG = el('g');
    var tag = el('text', { fill: '#c9d8f2', 'font-family': 'Inter, Arial, sans-serif', 'font-weight': 500, 'font-size': portrait ? 24 : 21, 'letter-spacing': portrait ? '3' : '3.6' }, tagG);
    tag.textContent = 'ALIGNING COMMUNICATION WITH INTENDED RESULTS';
    var rule = el('rect', { fill: C.teal, height: 3, width: 0 }, tagG);

    // layout, measured once
    var maxW = Math.max.apply(null, words.map(function (w) { return w.getBBox().width; }));
    var nb = nm.getBBox(), tb = tag.getBBox();
    var L;
    if (portrait) {
      var my0 = H * 0.372, wY = H * 0.425;
      L = { c: [W / 2, H / 2], w: [W / 2, wY], wx: W / 2, wy: wY + 2 * u * R3 + 170, f: [W / 2, my0], fy: my0 + 2 * u * R3 * 0.92 + 150, tw: tb.width };
      words.forEach(function (w) { w.setAttribute('text-anchor', 'middle'); });
    } else {
      var mw = 8 * u, gap = 96, tw1 = mw + gap + maxW, tw2 = mw + gap + nb.width;
      L = { c: [W / 2, H / 2], w: [W / 2 - tw1 / 2 + mw / 2, H / 2], wx: W / 2 - tw1 / 2 + mw + gap, wy: H / 2 + 42,
            f: [W / 2 - tw2 / 2 + mw / 2, H / 2], fx: W / 2 - tw2 / 2 + mw + gap, fy: H / 2 + 14, tw: tb.width, nbw: nb.width };
    }

    function frame(t) {
      // 1) the outline draws itself
      segs.forEach(function (s, i) {
        var a0 = 0.12 + i * 0.045, p = eInOutCubic(prog(t, a0, a0 + 0.4));
        s.e.setAttribute('stroke-dashoffset', s.len * (1 - p));
      });
      // 2) mark moves aside for the words, then to the final lockup
      var m1 = eInOutCubic(prog(t, 1.05, 1.75)), m2 = eInOutCubic(prog(t, 4.15, 4.95));
      var mx = lerp(lerp(L.c[0], L.w[0], m1), L.f[0], m2), my = lerp(lerp(L.c[1], L.w[1], m1), L.f[1], m2);
      g.setAttribute('transform', 'translate(' + mx + ',' + my + ')');
      // 3) each word lands and fills its bar
      words.forEach(function (w, i) {
        var a0 = WORDS[i][2], inP = eOutQuint(prog(t, a0 - 0.06, a0 + 0.5));
        var outP = i < 2 ? eInOutCubic(prog(t, WORDS[i + 1][2] - 0.28, WORDS[i + 1][2])) : eInOutCubic(prog(t, 3.85, 4.2));
        w.setAttribute('x', L.wx); w.setAttribute('y', L.wy + (1 - inP) * 150 - outP * 150); w.setAttribute('opacity', inP * (1 - outP));
        barFill[WORDS[i][1]].setAttribute('opacity', eOutCubic(prog(t, a0 + 0.08, a0 + 0.6)));
      });
      wclipR.setAttribute('x', 0); wclipR.setAttribute('width', W); wclipR.setAttribute('y', L.wy - wsize * 1.02); wclipR.setAttribute('height', wsize * 1.4);
      // 4) inner cube completes the mark; outline gives way to the solid mark
      cubeG.setAttribute('opacity', eOutCubic(prog(t, 3.5, 3.95)));
      lines.setAttribute('opacity', 1 - eInOutCubic(prog(t, 3.55, 4.0)));
      // 5) light sweep across the solid mark
      var sp = eInOutCubic(prog(t, 3.95, 4.75));
      sweep.setAttribute('transform', 'translate(' + lerp(-6 * u, 6 * u, sp) + ',0) skewX(-22)');
      sweep.setAttribute('opacity', sp > 0 && sp < 1 ? 1 : 0);
      // 6) lockup text rises into the word slot
      var np = eOutQuint(prog(t, 4.55, 5.3));
      if (portrait) {
        nm.setAttribute('y', L.fy + (1 - np) * 200);
        Array.prototype.forEach.call(nm.querySelectorAll('tspan'), function (s) { s.setAttribute('x', W / 2); });
        lclipR.setAttribute('x', 0); lclipR.setAttribute('width', W); lclipR.setAttribute('y', L.fy - 100); lclipR.setAttribute('height', 230);
        var ty = L.fy + 168; tag.setAttribute('x', W / 2 - L.tw / 2); tag.setAttribute('y', ty);
        var rw = 96 * eOutCubic(prog(t, 5.0, 5.5)); rule.setAttribute('x', W / 2 - rw / 2); rule.setAttribute('y', ty + 30); rule.setAttribute('width', rw);
      } else {
        nm.setAttribute('x', L.fx); nm.setAttribute('y', L.fy + (1 - np) * 130);
        lclipR.setAttribute('x', L.fx - 20); lclipR.setAttribute('width', L.nbw + 60); lclipR.setAttribute('y', L.fy - 95); lclipR.setAttribute('height', 125);
        var ty2 = L.fy + 64; tag.setAttribute('x', L.fx + 2); tag.setAttribute('y', ty2);
        var rw2 = 72 * eOutCubic(prog(t, 4.95, 5.45)); rule.setAttribute('x', L.fx + 2); rule.setAttribute('y', L.fy - 122); rule.setAttribute('width', rw2);
      }
      nm.setAttribute('opacity', eOutCubic(prog(t, 4.55, 4.9)));
      var tp = eOutCubic(prog(t, 5.0, 5.6)); tag.setAttribute('opacity', tp); tag.setAttribute('transform', 'translate(0,' + (1 - tp) * 10 + ')');
      var fo = 1 - eInOutCubic(prog(t, 6.3, 6.8));
      g.setAttribute('opacity', fo); wg.setAttribute('opacity', fo); lg2.setAttribute('opacity', fo); tagG.setAttribute('opacity', fo);
    }

    frame(0);
    var t0 = null;
    function tick(now) {
      if (done) return;
      if (t0 === null) t0 = now;
      var t = (now - t0) / 1000;
      if (t >= DURATION) { finish(); return; }
      frame(t);
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    window.__stingFrame = frame; // lets QA step the sting to a given time
  }
})();
