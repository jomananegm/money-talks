/* ==========================================================================
   MONEY TALKS® — V6 CLIENT
   Language · 3D stage · autoplay · scroll engine · 16 weeks · teams ·
   fit check · courses · cost · chat · overlays · forms
   Brand rule: no hype, no false urgency, no stacked messages.
   ========================================================================== */
(function () {
  'use strict';
  var html = document.documentElement, body = document.body;
  var $ = function (id) { return document.getElementById(id); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DATA = { mcs: [], fit: [] };
  try { DATA = Object.assign(DATA, JSON.parse($('mt-data').textContent)); } catch (e) {}
  var MC = DATA.mcs, bySlug = {};
  MC.forEach(function (m) { bySlug[m.slug] = m; });

  /* Where each reservation goes. First Move has its own form; the rest use the waitlist form. */
  var LINKS = {
    waitlist: 'https://forms.gle/fgGZQDT1LAP6cayv5',
    firstMove: 'https://forms.gle/Bps4wL1LkUTuBHzAA',
    telegram: 'https://t.me/MoneyTalksClub1',
    firstMoveTelegram: 'https://t.me/MoneyTalksClub1/5'
  };

  function lang() { return html.getAttribute('data-lang') || 'ar'; }
  function L(ar, en) { return lang() === 'ar' ? ar : en; }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  function record(name, payload) {
    try {
      var b = JSON.stringify({ name: name, payload: payload || {} });
      if (navigator.sendBeacon) navigator.sendBeacon('/api/event', new Blob([b], { type: 'application/json' }));
    } catch (e) {}
  }
  function toast(msg) {
    var box = $('toast'); if (!box) return;
    $('toast-msg').textContent = msg; box.setAttribute('data-show', 'true');
    clearTimeout(toast.t); toast.t = setTimeout(function () { box.setAttribute('data-show', 'false'); }, 4200);
  }

  /* ---------------- language ---------------- */
  var onLang = [];
  function setLang(l) {
    html.setAttribute('data-lang', l); html.setAttribute('lang', l);
    html.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr');
    $$('[data-lang-btn]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-btn') === l)); });
    store.set('mt.lang', l);
    onLang.forEach(function (f) { f(); });
  }
  $$('[data-lang-btn]').forEach(function (b) {
    b.addEventListener('click', function () {
      /* keep the reader on the same section when text lengths change */
      var sec = currentSection(), top = sec ? sec.getBoundingClientRect().top : 0;
      setLang(b.getAttribute('data-lang-btn'));
      if (sec) scrollTo({ top: scrollY + sec.getBoundingClientRect().top - top, behavior: 'instant' });
    });
  });

  /* ---------------- 3D stage ---------------- */
  var stage = null, labels = $('labels'), canvas = $('stage');
  function hasGL() { try { var c = document.createElement('canvas'); return !!(window.WebGL2RenderingContext && c.getContext('webgl2')); } catch (e) { return false; } }
  function noGL() { html.classList.add('no-gl'); flat = makeFlat(); land(); }
  function startStage() {
    try {
      stage = window.MTStage.create(canvas, {
        reduced: reduced, onLand: function () { land(); },
        onLabels: function (p) {
          $('lab-a').style.transform = 'translate(' + p.a.x.toFixed(1) + 'px,' + p.a.y.toFixed(1) + 'px)';
          $('lab-b').style.transform = 'translate(' + p.b.x.toFixed(1) + 'px,' + p.b.y.toFixed(1) + 'px)';
        }
      });
    } catch (e) { stage = null; noGL(); return; }
    layoutStage(); mode = ''; schedule();
    canvas.classList.add('ready');
    labels.classList.add('on');
    if (scrollY > vh * 0.5 || reduced) { stage.skip(); land(); } else stage.start();
  }
  var opening = $('top');
  function land() {
    if (!opening || opening.classList.contains('landed')) return;
    opening.classList.add('landed');
    if (!reduced && !touched && scrollY < 40) setTimeout(function () { if (!touched && scrollY < 40 && !anyOpen()) auto(true); }, 3600);
  }
  $$('.v-open__h .l').forEach(function (l, i) { l.style.setProperty('--i', i); l.style.setProperty('--a', (i % 2 ? 20 : -24) + 'deg'); });
  setTimeout(land, 9000); /* never leave the headline hidden */
  if (canvas) {
    if (hasGL()) {
      var s = document.createElement('script');
      s.src = 'static/stage.js?v=6'; s.async = true; s.onload = startStage; s.onerror = noGL;
      body.appendChild(s);
    } else setTimeout(noGL, 0);
  }

  /* flat fallback: same position, same two moves */
  var flat = null;
  function makeFlat() {
    var hero = $('play'); if (!hero) return null;
    var b = document.createElement('div'); b.className = 'v-flat'; b.setAttribute('aria-hidden', 'true');
    var h = '';
    for (var r = 8; r >= 1; r--) for (var f = 1; f <= 8; f++) {
      var sq = 'abcdefgh'[f - 1] + r;
      h += '<i class="' + ((f + r) % 2 ? 'l' : '') + (sq === 'b3' || sq === 'e8' ? ' t' : '') + '"></i>';
    }
    b.innerHTML = h;
    var P = {};
    function at(el, sq) { el.style.left = 'abcdefgh'.indexOf(sq[0]) * 12.5 + '%'; el.style.top = (8 - sq[1]) * 12.5 + '%'; }
    [['rook', 'e3', 0], ['king', 'g1', 0], ['pawn', 'f2', 0], ['pawn', 'g2', 0], ['pawn', 'h2', 0], ['queen', 'b3', 1], ['king', 'g8', 1], ['pawn', 'f7', 1], ['pawn', 'g7', 1], ['pawn', 'h7', 1]].forEach(function (x) {
      var i = new Image(); i.src = 'static/media/pieces/' + x[0] + '.svg'; i.alt = ''; if (x[2]) i.className = 'k';
      at(i, x[1]); b.appendChild(i); P[x[0] + x[1]] = i;
    });
    hero.insertBefore(b, hero.firstChild);
    return {
      play: function (c) {
        at(P.rooke3, c === 'a' ? 'b3' : 'e8');
        if (c === 'a') P.queenb3.style.opacity = 0; else P.kingg8.style.rotate = '90deg';
        return new Promise(function (r) { setTimeout(r, reduced ? 0 : 900); });
      },
      reset: function () { at(P.rooke3, 'e3'); P.queenb3.style.opacity = 1; P.kingg8.style.rotate = '0deg'; }
    };
  }

  /* ---------------- opening move ---------------- */
  var puzzle = $('puzzle');
  function play(c) {
    if (!puzzle || puzzle.getAttribute('data-state') !== 'ask') return;
    puzzle.setAttribute('data-state', 'play'); labels.classList.remove('on');
    var p = stage ? stage.play(c) : flat ? flat.play(c) : Promise.resolve();
    p.then(function () { puzzle.setAttribute('data-state', c); });
    record('opening_move', { choice: c });
  }
  $$('[data-play]').forEach(function (b) {
    var c = b.getAttribute('data-play');
    b.addEventListener('click', function () { play(c); });
    ['pointerenter', 'focus'].forEach(function (e) { b.addEventListener(e, function () { if (stage) stage.setHint(c); }); });
    ['pointerleave', 'blur'].forEach(function (e) { b.addEventListener(e, function () { if (stage) stage.setHint(null); }); });
  });
  if ($('replay')) $('replay').addEventListener('click', function () {
    if (stage) stage.reset(); if (flat) flat.reset();
    puzzle.setAttribute('data-state', 'ask'); labels.classList.add('on');
    var f = puzzle.querySelector('.v-choice'); if (f) f.focus({ preventScroll: true });
  });

  /* ---------------- scroll engine ---------------- */
  var header = document.querySelector('.mt-header'), rail = $('rail'), bar = $('sticky-bar');
  var railIds = $$('[data-rail]').map(function (a) { return a.getAttribute('data-rail'); });
  var secs = $$('main > section'), stages = $$('[data-stage]'), hero = $('play');
  var tension = document.querySelector('[data-pin="tension"]'), path = document.querySelector('[data-pin="path"]');
  var teams = document.querySelector('[data-pin="teams"]'), frames = $$('[data-frame]'), stops = $$('[data-stop]'), goto = $$('[data-goto]'), grows = $$('[data-grow]');
  var steps = $$('[data-steps]:is(ol)');
  var wipe = document.querySelector('.v-open__wipe');
  var mode = '', stop = -1, vh = innerHeight, ticking = false, barOff = store.get('mt.bar.dismissed') === '1';

  function currentSection() {
    var c = null; secs.forEach(function (m) { if (m.getBoundingClientRect().top <= vh * 0.5) c = m; }); return c;
  }
  function progress(el) { var r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - vh), 0, 1); }

  /* phones: centre the board in the space between the headline and the choices */
  function heroGap() {
    var c = document.querySelector('.v-hero__copy').getBoundingClientRect(), q = puzzle.getBoundingClientRect(), t = hero.getBoundingClientRect().top;
    return ((c.bottom + q.top) / 2 - t) / (canvas.clientHeight || vh) - 0.5;
  }
  function layoutStage() {
    if (!stage) return;
    var wide = innerWidth > 900, d = lang() === 'ar' ? -1 : 1;
    layoutStage.v = {
      intro: wide ? [0, -0.17] : [0, -0.2],
      play: wide ? [(d < 0 ? -0.225 : 0.2), 0.02] : [0, heroGap()],
      path: wide ? [0.21 * d, 0.02] : [0, -0.17],
      end: wide ? [0.2 * d, 0.03] : [0, -0.17]
    };
    stage.setDir(d);
    var k = mode || 'intro'; stage.setShift(layoutStage.v[k][0], layoutStage.v[k][1]);
  }
  onLang.push(layoutStage);

  /* 0 → 7. Each square holds, then the piece travels to the next one. */
  function pathAt() { return progress(path) * (stops.length - 0.001) ; }

  function tick() {
    ticking = false;
    var y = scrollY;
    if (header) header.setAttribute('data-solid', String(y > 30));

    /* which scene owns the canvas */
    if (stage) {
      var m = '', el = null;
      stages.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.bottom > 0 && r.top < vh) { m = s.getAttribute('data-stage'); el = s; } });
      if (m) {
        if (m !== mode) { mode = m; stage.setMode(m); layoutStage(); }
        var er = el.getBoundingClientRect(), off = m === 'play' ? er.top : 0;
        canvas.style.transform = off ? 'translateY(' + off.toFixed(1) + 'px)' : '';
        if (m === 'intro') { var op = progress(el); stage.setDive(op / 0.8); wipe.style.clipPath = 'inset(' + (100 - clamp((op - 0.62) / 0.36, 0, 1) * 100).toFixed(2) + '% 0 0 0)'; }
      }
      stage.setActive(!!m);
    }

    /* B2: the questions light up word by word */
    if (tension) {
      var tp = progress(tension) * frames.length, ti = Math.min(frames.length - 1, Math.floor(tp));
      frames.forEach(function (f, i) {
        var on = i === ti; f.classList.toggle('on', on);
        if (!on) return;
        var ws = $$('.i18n-' + lang() + ' .w', f), q = i === frames.length - 1 ? 1 : clamp((tp - i) / 0.62 + 0.12, 0, 1);
        ws.forEach(function (w, k) { w.classList.toggle('lit', k < Math.ceil(q * ws.length)); });
      });
    }

    grows.forEach(function (g) { g.style.setProperty('--g', clamp(1 - g.getBoundingClientRect().top / vh, 0, 1).toFixed(3)); });
    if (teams) placeTeams();
    steps.forEach(function (o) { $$('li', o).forEach(function (li) { li.classList.toggle('in', li.getBoundingClientRect().top < vh * 0.72); }); });

    /* E5: the path */
    if (path) {
      var pp = pathAt(), n = stops.length, base = Math.floor(pp), f = pp - base;
      /* hold on the square for the first part of its scroll, then travel */
      var travel = base >= n - 1 ? base : base + clamp((f - 0.5) / 0.5, 0, 1);
      if (stage) stage.setPath(travel);
      var now = Math.min(n - 1, Math.round(travel));
      if (now !== stop) {
        stop = now;
        stops.forEach(function (s, i) { s.classList.toggle('on', i === now); });
        goto.forEach(function (b, i) { b.setAttribute('aria-current', String(i === now)); b.classList.toggle('past', i < now); });
      }
    }

    /* scoresheet + phone bar */
    var cur = currentSection(), at = -1;
    if (cur) for (var q = 0, si = secs.indexOf(cur); q <= si; q++) { var ri = railIds.indexOf(secs[q].id); if (ri > -1) at = ri; }
    if (rail) {
      rail.setAttribute('data-show', String(y > vh));
      $$('a', rail).forEach(function (a, i) { a.classList.toggle('on', i === at); a.classList.toggle('done', i < at); if (i === at) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    }
    if (bar) bar.setAttribute('data-show', String(!barOff && !auto.on && !!cur && ['top', 'teams', 'weeks', 'fit', 'game', 'courses', 'play', 'move', 'brief', 'start'].indexOf(cur.id) < 0));
  }
  function schedule() { if (!ticking) { ticking = true; requestAnimationFrame(tick); } }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', function () { vh = innerHeight; layoutStage(); schedule(); });
  onLang.push(schedule);

  function goTo(el, offset) {
    scrollTo({ top: el.getBoundingClientRect().top + scrollY + (offset || 0), behavior: reduced ? 'instant' : 'smooth' });
  }
  function goStop(i) {
    var r = path.getBoundingClientRect(), span = r.height - vh;
    scrollTo({ top: r.top + scrollY + ((i + 0.18) / stops.length) * span, behavior: reduced ? 'instant' : 'smooth' });
  }
  goto.forEach(function (b, i) { b.addEventListener('click', function () { goStop(i); }); });

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"],a[href^="/#"]'); if (!a) return;
    var id = a.getAttribute('href').replace(/^\/?#/, ''), t = $(id);
    if (!t) return;
    e.preventDefault(); goTo(t, t.classList.contains('v-pin') ? 2 : 0);
    try { history.replaceState(null, '', '#' + id); } catch (x) {}
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
    t.focus({ preventScroll: true });
  });

  /* one-time reveals */
  var once = $$('[data-cut],[data-strike],.fall');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target); en.target.classList.add('in');
        $$(':scope > .fall', en.target).forEach(function (f) { f.classList.add('in'); });
      });
    }, { rootMargin: '0px 0px -22% 0px' });
    /* falling items start above the screen, so their parent is what we watch */
    once.forEach(function (el) { io.observe(el.classList.contains('fall') ? el.parentNode : el); });
  } else once.forEach(function (el) { el.classList.add('in'); });

  /* ---------------- C3: cost of standing still ---------------- */
  var cost = $('cost-form');
  if (cost) {
    var tiles = $$('#cost-board i'), amount = $('k-amount');
    var calc = function () {
      var a = Number(amount.value.replace(/[^\d]/g, '')) || 0, y = +$('k-years').value, r = +$('k-rate').value;
      var left = 1 / Math.pow(1 + r / 100, y), lit = Math.round(left * 64);
      $('k-years-o').textContent = L(y === 1 ? 'سنة' : y === 2 ? 'سنتين' : y < 11 ? y + ' سنين' : y + ' سنة', y + (y === 1 ? ' year' : ' years'));
      $('k-rate-o').textContent = r + '%';
      $('k-left').textContent = fmt(a * left);
      $('k-lost').textContent = L(fmt(a - a * left) + ' جنيه', fmt(a - a * left) + ' EGP');
      tiles.forEach(function (t, i) {
        /* squares go dark from h8 back towards a1 */
        t.style.setProperty('--k', i); t.style.setProperty('--r', ((i * 47) % 260 - 130) + 'deg');
        t.classList.toggle('off', i < 64 - lit);
      });
    };
    amount.addEventListener('input', function () {
      var d = amount.value.replace(/[٠-٩]/g, function (c) { return c.charCodeAt(0) - 1632; }).replace(/[^\d]/g, '').slice(0, 10);
      amount.value = d ? fmt(+d) : ''; calc();
    });
    $('k-years').addEventListener('input', calc); $('k-rate').addEventListener('input', calc);
    onLang.push(calc); calc();
  }

  /* ---------------- autoplay: the site scrolls itself, like a film ---------------- */
  var touched = false, autoBtn = $('auto');
  function auto(on) {
    auto.on = on; if (!autoBtn) return;
    autoBtn.setAttribute('data-on', String(on)); schedule();
    if (!on) return;
    if (!auto.told) { auto.told = true; toast(L('الموقع ماشي لوحده. حرّك الصفحة وقت ما تحب تاخد الكنترول.', 'The site is playing. Scroll any time to take over.')); }
    auto.y = scrollY; auto.v = 0; auto.hold = 0; auto.t = performance.now(); auto.seen = null;
    requestAnimationFrame(roll);
  }
  function dwellAt(s) {
    var r = s.getBoundingClientRect(), top = r.top + scrollY;
    return r.height > vh * 1.12 && !s.classList.contains('v-cine') ? top : top + Math.max(0, Math.min(r.height - vh, vh * 0.12));
  }
  function roll(now) {
    if (!auto.on) return;
    var dt = Math.min(0.05, (now - auto.t) / 1000); auto.t = now;
    if (anyOpen() || document.hidden) return void requestAnimationFrame(roll);
    var end = document.documentElement.scrollHeight - vh;
    if (Math.abs(scrollY - auto.y) > 60) auto.y = scrollY;
    if (auto.hold > 0) {
      auto.hold -= dt; auto.v = 0;
      if (auto.seen && auto.seen.id === 'play' && auto.hold < 5.5) play('a');
    } else {
      var next = null, dist = 1e9;
      $$('[data-dwell]').forEach(function (s) { var d = dwellAt(s) - auto.y; if (d > 3 && d < dist && s !== auto.seen) { dist = d; next = s; } });
      var cruise = vh * 0.52, want = Math.min(cruise, Math.max(vh * 0.03, dist * 1.9));
      auto.v += (want - auto.v) * Math.min(1, dt * 3.2);
      var step = Math.min(auto.v * dt, dist); auto.y += step;
      if (next && dist - step < 3) { auto.seen = next; auto.hold = +next.getAttribute('data-dwell'); }
      scrollTo({ top: auto.y, behavior: 'instant' });
      if (auto.y >= end - 2) return auto(false);
    }
    requestAnimationFrame(roll);
  }
  function takeover(e) {
    if (e.target && e.target.closest && e.target.closest('#auto')) return;
    touched = true; if (auto.on) auto(false);
  }
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (n) { addEventListener(n, takeover, { passive: true, capture: true }); });
  if (autoBtn) autoBtn.addEventListener('click', function () { touched = true; auto(!auto.on); });

  /* ---------------- 16 weeks: plays by itself, tap to jump ---------------- */
  var wb = $('weekboard');
  if (wb) {
    var wq = $$('[data-week]', wb), wc = $$('[data-card]', wb), wm = $$('[data-month]', wb), wv = $$('[data-vis]', wb), wk = -1, wOn = !reduced, wSeen = false, wT = 0;
    var week = function (i) {
      wk = (i + 16) % 16; var mo = Math.floor(wk / 4);
      wq.forEach(function (b, k) { b.classList.toggle('done', k < wk); b.classList.toggle('now', k === wk); if (k === wk) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      wc.forEach(function (c, k) { c.classList.toggle('on', k === wk); });
      wm.forEach(function (b, k) { b.parentNode.classList.toggle('on', k === mo); });
      wv.forEach(function (v, k) { v.classList.toggle('on', k === mo); });
    };
    var weekPlay = function (on) { wOn = on; $('week-play').setAttribute('data-on', String(on)); clearInterval(wT); if (on && wSeen) wT = setInterval(function () { week(wk + 1); }, auto.on ? 1000 : 4500); };
    week(0);
    wq.forEach(function (b, i) { b.addEventListener('click', function () { week(i); weekPlay(false); }); });
    wm.forEach(function (b, i) { b.addEventListener('click', function () { week(i * 4); weekPlay(false); }); });
    $('week-play').addEventListener('click', function () { weekPlay(!wOn); });
    if (reduced) weekPlay(false);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { wSeen = es[0].isIntersecting; if (wOn) weekPlay(true); }, { threshold: 0.3 }).observe(wb);
  }

  /* ---------------- 32 people → 4 teams → 1 winner, driven by scroll ---------------- */
  var pawns = $$('#pawns img'), heads = $$('[data-th]'), seed = 11;
  function rnd() { seed = seed * 16807 % 2147483647; return seed / 2147483647; }
  pawns.forEach(function (p) { p._r = [rnd(), rnd(), rnd(), rnd(), rnd()]; });
  function ez(t) { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function placeTeams() {
    var r = teams.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
    var p = progress(teams), W = innerWidth, wide = W > 760, s = wide ? Math.min(W * 0.036, vh * 0.075) : Math.min(W * 0.085, vh * 0.05), h = s * 1.1;
    var inn = clamp((vh - r.top) / vh * 0.55 + p * 3.2, 0, 1.6), join = ez((p - 0.3) / 0.28), win = ez((p - 0.7) / 0.16);
    teams.style.setProperty('--pw', s.toFixed(1) + 'px');
    pawns.forEach(function (el, i) {
      var t = i >> 3, k = i % 8, q = el._r, f = clamp(inn - q[4] * 0.6, 0, 1), b = f < 0.62 ? Math.pow(f / 0.62, 2) : 1 - Math.sin((f - 0.62) / 0.38 * Math.PI) * 0.06;
      var sx = W * (0.05 + 0.86 * q[0]), sy = vh * (0.32 + 0.48 * q[1]), cx = wide ? W * (0.14 + 0.24 * t) : W * (t % 2 ? 0.74 : 0.26), cy = wide ? vh * 0.56 : vh * (t > 1 ? 0.68 : 0.42);
      var tx = cx + (k % 4 - 1.5) * s * 1.18 - s / 2, ty = cy + ((k >> 2) - 0.5) * h * 1.3 - h / 2, w = t === 1;
      var x = sx + (tx - sx) * join, y = (-h * 2 + (sy + h * 2) * b) * (1 - join) + ty * join, rot = (q[2] * 720 - 360) * (1 - b) + (q[3] * 200 - 100) * (1 - join);
      el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + (y - (w ? win * vh * 0.035 : 0)).toFixed(1) + 'px) rotate(' + (rot + (w ? 0 : win * (q[2] > 0.5 ? 88 : -88))).toFixed(1) + 'deg) scale(' + (1 + (w ? win * 0.28 : 0)).toFixed(3) + ')';
      el.style.opacity = w ? 1 : (1 - win * 0.7).toFixed(2);
    });
    var hi = p < 0.32 ? 0 : p < 0.7 ? 1 : 2; heads.forEach(function (h2, i) { h2.classList.toggle('on', i === hi); });
  }

  /* ---------------- is it for you ---------------- */
  var fit = $('fit-test');
  if (fit) {
    var fi = 0, fEnd = null, fp = $$('.v-fit__piece img', fit), fb = $$('.v-fit__bar i', fit), later = 0;
    var rank = function (n, lost) { fp.forEach(function (g, k) { g.classList.toggle('on', k === n && !lost); g.classList.toggle('lost', k === n && !!lost); }); fb.forEach(function (b, k) { b.classList.toggle('on', k < fi); }); };
    var fshow = function () { $$('[data-q]', fit).forEach(function (q, k) { q.hidden = k !== fi; }); };
    var result = function () {
      if (!fEnd) return; var f = DATA.fit[fEnd.at];
      $('fit-h').textContent = fEnd.ok ? L('مكانك معانا.', 'You belong here.') : L('مش دلوقتي.', 'Not right now.');
      $('fit-p').textContent = fEnd.ok ? L('جاوبت على كل حاجة محتاجينها. قدّم، والخطوة اللي بعدها اختبار أو إنترفيو.', 'You have what the program needs. Apply, and next comes an assessment or interview.') : L(f.noAr, f.noEn);
      $('fit-apply').hidden = !fEnd.ok; $('fit-other').hidden = fEnd.ok; if (!fEnd.ok) $('fit-other').setAttribute('href', '#' + f.to);
    };
    var finish = function (ok, at) { fEnd = { ok: ok, at: at }; fit.setAttribute('data-state', 'done'); rank(ok ? 4 : Math.min(at, 4), !ok); result(); record('fit', { ok: ok, at: at }); };
    $$('[data-answer]', fit).forEach(function (b) {
      b.addEventListener('click', function () {
        if (later) return; var yes = b.getAttribute('data-answer') === 'yes', f = DATA.fit[fi], at = fi;
        if (!yes && !f.ok) return finish(false, at);
        fi++; rank(Math.min(fi, 4));
        var go = function () { later = 0; $('fit-note').textContent = ''; if (fi >= DATA.fit.length) finish(true, at); else fshow(); };
        if (yes) go(); else { $('fit-note').textContent = L(f.noAr, f.noEn); later = setTimeout(go, 2600); }
      });
    });
    $('fit-again').addEventListener('click', function () { fi = 0; fEnd = null; fit.setAttribute('data-state', 'ask'); rank(0); fshow(); });
    onLang.push(result);
  }

  /* ---------------- questions as a chat ---------------- */
  var chat = $('chat');
  if (chat) {
    var ask = function (i) {
      var p = chat.querySelector('[data-chat="' + i + '"]'); chat.appendChild(p); p.classList.add('on', 'typing');
      document.querySelector('[data-ask="' + i + '"]').classList.add('used');
      setTimeout(function () { p.classList.remove('typing'); }, reduced ? 0 : 850);
    };
    $$('[data-ask]').forEach(function (b) { b.addEventListener('click', function () { ask(+b.getAttribute('data-ask')); record('faq', { q: +b.getAttribute('data-ask') }); }); });
    if ('IntersectionObserver' in window) { var co = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { co.disconnect(); ask(0); } }, { threshold: 0.4 }); co.observe(chat); } else ask(0);
  }

  /* ---------------- overlays ---------------- */
  var lastFocus = null;
  function open(id) {
    var el = $(id); if (!el) return;
    $$('.mt-overlay[data-open="true"]').forEach(function (o) { o.setAttribute('data-open', 'false'); });
    lastFocus = lastFocus || document.activeElement;
    el.setAttribute('data-open', 'true'); body.classList.add('mt-lock');
    var f = el.querySelector('input:checked,input:not([type=radio]),button:not(.mt-modal__x),a[href]');
    setTimeout(function () { if (f) f.focus({ preventScroll: true }); }, 80);
    record('open', { panel: id });
  }
  function close(el, keep) {
    if (!el || el.getAttribute('data-open') !== 'true') return;
    el.setAttribute('data-open', 'false'); body.classList.remove('mt-lock');
    if (el.id === 'drawer') $('burger').setAttribute('aria-expanded', 'false');
    if (!keep && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    lastFocus = null;
  }
  function anyOpen() { return document.querySelector('.mt-overlay[data-open="true"],.mt-drawer[data-open="true"]'); }
  document.addEventListener('click', function (e) {
    var t = e.target, dl = t.closest('[data-drawer-close]');
    if (dl) close($('drawer'), true);
    var o = t.closest('button[data-open]');
    if (o) { var k = o.getAttribute('data-open'); if (k === 'claim') pick(o.getAttribute('data-tier')); open('ov-' + k); return; }
    var c = t.closest('[data-mc]');
    if (c) { detail(c.getAttribute('data-mc')); open('ov-mc'); return; }
    if (t.closest('[data-close-go]')) { close(t.closest('.mt-overlay'), true); return; }
    if (t.closest('[data-close]')) { close(t.closest('.mt-overlay')); return; }
    if (t.classList && t.classList.contains('mt-overlay')) close(t);
  }, true);
  document.addEventListener('keydown', function (e) {
    var o = anyOpen(); if (!o) return;
    if (e.key === 'Escape') return close(o);
    if (e.key !== 'Tab') return;
    var f = $$('a[href],button,input', o).filter(function (x) { return x.offsetParent !== null && !x.disabled; });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  if ($('burger')) $('burger').addEventListener('click', function () {
    lastFocus = $('burger'); $('drawer').setAttribute('data-open', 'true'); $('burger').setAttribute('aria-expanded', 'true');
    body.classList.add('mt-lock'); $('drawer-close').focus();
  });
  if ($('drawer-close')) $('drawer-close').addEventListener('click', function () { close($('drawer')); });

  /* masterclass detail */
  var shown = null;
  function detail(slug) {
    var m = bySlug[slug]; if (!m) return; shown = slug;
    var set = function (id, v) { $(id).textContent = v; };
    set('mc-coord', L('كورس', 'Course') + ' ' + (MC.indexOf(m) + 1)); set('mc-title', L(m.ar, m.name)); set('mc-tagline', L(m.taglineAr, m.taglineEn));
    set('mc-summary', L(m.summaryAr, m.summaryEn)); set('mc-audience', L(m.audienceAr, m.audienceEn));
    set('mc-outcome', L(m.outcomeAr, m.outcomeEn));
    var ol = $('mc-modules'); ol.textContent = '';
    m.modules.forEach(function (x) {
      var li = document.createElement('li'), b = document.createElement('b');
      b.textContent = L(x.titleAr, x.titleEn); li.appendChild(b); li.appendChild(document.createTextNode(L(x.detailAr, x.detailEn))); ol.appendChild(li);
    });
    $('mc-telegram').href = slug === 'first-move' ? LINKS.firstMoveTelegram : LINKS.telegram;
  }
  if ($('mc-cta')) $('mc-cta').addEventListener('click', function () { pick(shown); open('ov-claim'); });

  /* claim: choose once, continue to the right form */
  var claim = $('claim-form');
  function chosen() { var c = claim.querySelector('input:checked'); return c ? c.value : 'first-move'; }
  function noteFor() {
    var v = chosen(), seat = v === 'first-move';
    $('claim-submit').setAttribute('data-kind', seat ? 'seat' : 'wait'); $('claim-submit').href = seat ? LINKS.firstMove : LINKS.waitlist;
    $('claim-note').textContent = seat
      ? L('التقديم مفتوح. بعد النموذج فيه اختبار أو إنترفيو.', 'Applications are open. After the form comes an assessment or interview.')
      : v === 'checkmate-1-1' ? L('سجّل وهنكلمك أول ما يفضى ميعاد.', 'Sign up and we will contact you when a slot opens.')
      : L('لسه ما فتحش. سجّل وهنبلّغك أول ما التسجيل يبدأ.', 'Not open yet. Sign up and we will tell you when it is.');
  }
  function pick(slug) {
    if (!claim) return;
    var r = claim.querySelector('input[value="' + (slug || 'first-move') + '"]') || claim.querySelector('input[value="first-move"]');
    r.checked = true; noteFor();
  }
  if (claim) {
    claim.addEventListener('change', noteFor); onLang.push(noteFor); noteFor();
    $('claim-submit').addEventListener('click', function () {
      record('external_reservation', { masterclass: chosen(), destination: this.href });
      setTimeout(function () { close($('ov-claim')); toast(L('النموذج اتفتح في صفحة جديدة.', 'The form opened in a new tab.')); }, 60);
    });
    claim.addEventListener('submit', function (e) { e.preventDefault(); });
  }

  /* brief forms */
  function briefForm(form, input, err, source) {
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { err.textContent = L('الإيميل ناقص. اكتبه بالشكل ده: name@mail.com', 'That email is incomplete. Use the form name@mail.com'); input.focus(); return; }
      err.textContent = '';
      var btn = form.querySelector('[type=submit]'); btn.disabled = true;
      fetch('/api/brief', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email, locale: lang(), source: source }) })
        .then(function (r) { if (!r.ok) throw 0; form.reset(); close($('ov-brief')); toast(L('تم. أول موجز هيوصلك يوم الحد 7:00 الصبح.', 'Done. Your first brief arrives Sunday at 07:00.')); record('brief', { source: source }); })
        .catch(function () { err.textContent = L('الاتصال وقع. جرّب تاني.', 'The connection dropped. Try again.'); })
        .finally(function () { btn.disabled = false; });
    });
  }
  briefForm($('brief-form'), $('brief-email'), $('brief-error'), 'inline');
  briefForm($('brief-modal-form'), $('bm-email'), $('brief-modal-error'), 'modal');

  /* ---------------- video: plays while on screen, stays paused if the visitor paused it ---------------- */
  $$('video[data-autoplay]').forEach(function (v) {
    var b = v.parentNode.querySelector('[data-video-toggle]') || { setAttribute: function () {}, addEventListener: function () {} }, held = reduced;
    var go = function () { v.muted = true; v.defaultMuted = true; var p = v.play(); if (p && p.catch) p.catch(function () {}); setTimeout(rescue, 6000); };
    /* Safari refuses a video when the host does not send byte ranges: load the whole file and play that */
    var saved = false, rescue = function () {
      if (saved || v.readyState > 1) return; saved = true;
      var pick = $$('source', v).filter(function (x) { return !x.media || matchMedia(x.media).matches; })[0];
      if (pick) fetch(pick.src).then(function (r) { return r.blob(); }).then(function (f) { v.src = URL.createObjectURL(f); if (!held) go(); }).catch(function () {});
    };
    $$('source', v).forEach(function (x) { x.addEventListener('error', rescue); }); v.addEventListener('error', rescue);
    v.addEventListener('play', function () { b.setAttribute('data-playing', 'true'); });
    v.addEventListener('pause', function () { b.setAttribute('data-playing', 'false'); });
    b.addEventListener('click', function () { held = !v.paused; if (v.paused) go(); else v.pause(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { if (!held) go(); } else v.pause();
    }, { threshold: 0.35 }).observe(v);
  });

  /* ---------------- phone bar + exit question ---------------- */
  if ($('sticky-x')) $('sticky-x').addEventListener('click', function () { barOff = true; store.set('mt.bar.dismissed', '1'); schedule(); });
  if ($('ov-exit') && store.get('mt.exit.seen') !== '1') {
    document.addEventListener('mouseout', function (e) {
      if (e.relatedTarget || e.clientY > 6 || anyOpen() || auto.on || store.get('mt.exit.seen') === '1') return;
      store.set('mt.exit.seen', '1'); open('ov-exit');
    });
  }

  setLang(store.get('mt.lang') || 'ar');
  schedule();
})();
