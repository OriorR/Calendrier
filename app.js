(function () {
  'use strict';

  var CAL = window.CALENDAR;
  if (!CAL || !CAL.config || !CAL.cards) {
    document.getElementById('content-error').hidden = false;
    return;
  }
  var CFG = CAL.config;

  /* Mode test : ?jour=5 dans l'adresse, ou #jour-5 (utile dans l'aperçu en ligne) */
  var params = new URLSearchParams(location.search);
  var previewDay = null;
  if (params.has('jour')) previewDay = parseInt(params.get('jour'), 10);
  var hashMatch = /jour-?(\d+)/.exec(location.hash);
  if (hashMatch) previewDay = parseInt(hashMatch[1], 10);
  if (previewDay !== null && isNaN(previewDay)) previewDay = null;
  var testMode = previewDay !== null;

  /* Si l'appareil demande moins d'animations, on garde une version douce (fondus) */
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Mémoire des cases ouvertes ---------------- */
  /* En mode test, rien n'est gardé : recharger la page remet tout à zéro. */
  var STORE_KEY = 'avent-' + CFG.year;
  var memory = [];
  function loadOpened() {
    if (testMode) return [];
    try {
      var raw = localStorage.getItem(STORE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return memory.slice(); }
  }
  function saveOpened(list) {
    memory = list.slice();
    if (testMode) return;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) { /* pas grave */ }
  }
  var opened = new Set(loadOpened());

  /* ---------------- Dates : une case s'ouvre à minuit, heure de son appareil ---------------- */
  function now() {
    if (previewDay !== null) return new Date(CFG.year, 11, previewDay, 12, 0, 0);
    return new Date();
  }
  function unlockAt(n) { return new Date(CFG.year, 11, n, 0, 0, 0, 0); }
  function currentDay() {
    var t = now();
    var d = 0;
    for (var n = 1; n <= 24; n++) { if (t >= unlockAt(n)) d = n; }
    return d;
  }
  var fmtDay = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  function dayLabel(n) {
    var s = fmtDay.format(unlockAt(n));
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  /* ---------------- Formes ---------------- */
  var HEART = 'M60 104 C20 74 10 52 10 38 C10 22 22 12 36 12 C46 12 55 18 60 27 C65 18 74 12 84 12 C98 12 110 22 110 38 C110 52 100 74 60 104 Z';
  var STAR = 'M60 8 L74 43 L112 46 L83 70 L92 107 L60 87 L28 107 L37 70 L8 46 L46 43 Z';
  var MOON = 'M59.5 12 A48 48 0 1 0 106.7 71 A38 38 0 1 1 59.5 12 Z';
  var SQUARE = 'M34 14 H86 A20 20 0 0 1 106 34 V86 A20 20 0 0 1 86 106 H34 A20 20 0 0 1 14 86 V34 A20 20 0 0 1 34 14 Z';
  var CIRCLE = 'M12 60 A48 48 0 1 1 108 60 A48 48 0 1 1 12 60 Z';
  var DIAMOND = 'M60 8 L108 60 L60 112 L12 60 Z';
  var BAUBLE = 'M20 68 A40 40 0 1 1 100 68 A40 40 0 1 1 20 68 Z';
  var SPARK = 'M10 0 C11 6 14 9 20 10 C14 11 11 14 10 20 C9 14 6 11 0 10 C6 9 9 6 10 0 Z';
  var FLAME = 'M60 50 C47 44 44 30 52 18 C53 26 57 29 60 26 C59 16 63 8 71 3 C69 14 78 20 76 34 C74 44 67 50 60 50 Z';
  var FLOWER = (function () {
    var R = 38, r = 16.5, k = 8, pts = [];
    for (var i = 0; i <= k; i++) {
      var a = (-90 + i * 360 / k) * Math.PI / 180;
      pts.push((60 + R * Math.cos(a)).toFixed(2) + ' ' + (60 + R * Math.sin(a)).toFixed(2));
    }
    var d = 'M' + pts[0];
    for (var j = 1; j <= k; j++) d += ' A' + r + ' ' + r + ' 0 0 1 ' + pts[j];
    return d + ' Z';
  })();

  function scaleAbout(x, y, s) { return 'translate(' + x + ' ' + y + ') scale(' + s + ') translate(-' + x + ' -' + y + ')'; }

  var SHAPES = {
    heart:   { d: HEART,   tf: scaleAbout(60, 58, 0.8),  nx: 60, ny: 56, fs: 34 },
    star:    { d: STAR,    tf: scaleAbout(60, 62, 0.8),  nx: 60, ny: 72, fs: 30 },
    moon:    { d: MOON,    tf: scaleAbout(48, 60, 0.84), nx: 30, ny: 69, fs: 26 },
    square:  { d: SQUARE,  tf: scaleAbout(60, 60, 0.8),  nx: 60, ny: 71, fs: 34 },
    circle:  { d: CIRCLE,  tf: scaleAbout(60, 60, 0.82), nx: 60, ny: 71, fs: 34 },
    flower:  { d: FLOWER,  tf: scaleAbout(60, 60, 0.74), nx: 60, ny: 71, fs: 32 },
    diamond: { d: DIAMOND, tf: scaleAbout(60, 60, 0.74), nx: 60, ny: 70, fs: 28 },
    bauble:  { d: BAUBLE,  tf: scaleAbout(60, 68, 0.8),  nx: 60, ny: 79, fs: 30,
               under: '<rect class="extra-fill" x="49" y="18" width="22" height="13" rx="3"/><circle class="extra" cx="60" cy="12" r="6" style="stroke-width:3"/>' },
    flameheart: { d: HEART, tf: scaleAbout(60, 58, 0.8), group: 'translate(60 72) scale(0.82) translate(-60 -58)', nx: 60, ny: 76, fs: 28,
               under: '<path class="extra-fill" d="' + FLAME + '"/><path d="M60 47 C55 43 55 36 58 31 C59 35 62 36 63 33 C66 38 66 44 60 47 Z" fill="#F7EBDD" opacity="0.85"/>' }
  };

  /* couleur de fond, couture, numéro */
  var COLORS = {
    cherry:  ['#C8102E', '#F7EBDD', '#F7EBDD'],
    scarlet: ['#CC2B40', '#F7EBDD', '#F7EBDD'],
    carmine: ['#A5162D', '#F7EBDD', '#F7EBDD'],
    gold:    ['#E2B04A', '#3D0A14', '#2A060D'],
    cream:   ['#F7EBDD', '#C8102E', '#A5162D'],
    rose:    ['#F2A7B0', '#A5162D', '#2A060D']
  };

  /* forme, couleur, rotation (degrés), taille relative */
  var STYLE = {
    1:  ['heart', 'cherry', -8, 1.0],
    2:  ['star', 'gold', 10, 0.95],
    3:  ['flower', 'rose', -4, 1.0],
    4:  ['bauble', 'scarlet', 6, 0.95],
    5:  ['moon', 'gold', -12, 0.92],
    6:  ['flameheart', 'cherry', -6, 1.05],
    7:  ['heart', 'scarlet', 12, 0.92],
    8:  ['diamond', 'cherry', 0, 0.92],
    9:  ['star', 'cherry', -6, 1.05],
    10: ['square', 'carmine', 8, 0.92],
    11: ['flower', 'gold', 0, 0.95],
    12: ['heart', 'rose', -10, 0.95],
    13: ['moon', 'carmine', 14, 0.95],
    14: ['bauble', 'gold', -6, 1.0],
    15: ['star', 'scarlet', 12, 0.9],
    16: ['circle', 'carmine', -4, 1.0],
    17: ['circle', 'cream', 0, 0.9],
    18: ['diamond', 'gold', 8, 0.9],
    19: ['flower', 'cherry', 6, 1.0],
    20: ['square', 'cream', -10, 0.92],
    21: ['moon', 'rose', 10, 0.92],
    22: ['heart', 'gold', -14, 0.95],
    23: ['circle', 'scarlet', 4, 0.9]
  };

  /* Emplacements dans le grand cœur, plus large que haut (unités : largeur 6,6, hauteur 6,25), de haut en bas */
  var SLOTS = [
    [0.95, 0.85], [1.85, 0.50], [2.75, 0.80], [3.85, 0.80], [4.75, 0.50], [5.65, 0.85],
    [0.55, 1.75], [1.65, 1.75], [2.75, 1.75], [3.85, 1.75], [4.95, 1.75], [6.05, 1.75],
    [1.10, 2.75], [2.20, 2.75], [3.30, 2.80], [4.40, 2.75], [5.50, 2.75],
    [1.65, 3.75], [2.75, 3.75], [3.85, 3.75], [4.95, 3.75],
    [2.75, 4.70], [3.85, 4.70],
    [3.30, 5.62]
  ];
  /* Le numéro posé sur chaque emplacement : mélangés comme un vrai calendrier, le 24 au centre */
  var SLOT_DAYS = [7, 1, 13, 19, 3, 22, 16, 10, 5, 11, 20, 2, 14, 4, 24, 17, 8, 21, 23, 6, 15, 12, 18, 9];

  function cssVars(n) {
    if (n === 24) return '--fill:#C8102E;--fill2:#CC2B40;--stitch:#F7EBDD;--num:#F7EBDD;--extra:#E2B04A;--rot:0deg;--s:1.18;';
    var st = STYLE[n];
    var c = COLORS[st[1]];
    var extra = st[1] === 'gold' ? '#A5162D' : '#E2B04A';
    return '--fill:' + c[0] + ';--stitch:' + c[1] + ';--num:' + c[2] + ';--extra:' + extra +
      ';--rot:' + st[2] + 'deg;--s:' + st[3] + ';';
  }

  /* Case déjà ouverte : petit sceau bordeaux avec un cœur crème, lisible sur toutes les couleurs */
  var BADGE = '<g class="badge"><circle cx="97" cy="97" r="16"/><path d="' + HEART + '" transform="translate(97 98) scale(0.16) translate(-60 -58)"/></g>';
  function texture(d) { return '<path class="tex" d="' + d + '"/>'; }

  function svgFor(n) {
    if (n === 24) {
      return '<svg class="cherry" viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
        '<path class="extra" d="M40 70 C44 40 62 24 88 16"/>' +
        '<path class="extra" d="M82 72 C84 50 86 34 88 16"/>' +
        '<path class="extra-fill" d="M88 16 C98 8 108 10 112 18 C104 24 94 24 88 16 Z"/>' +
        '<circle class="body" cx="40" cy="86" r="26"/>' +
        '<circle class="body body2" cx="82" cy="88" r="23"/>' +
        '<circle class="tex" cx="40" cy="86" r="26"/>' +
        '<circle class="tex" cx="82" cy="88" r="23"/>' +
        '<circle class="stitch" cx="40" cy="86" r="19"/>' +
        '<circle class="stitch" cx="82" cy="88" r="16"/>' +
        '<text class="num" x="40" y="95" font-size="24">24</text>' + BADGE +
        '</svg>';
    }
    var s = SHAPES[STYLE[n][0]];
    var fs = n >= 10 ? Math.round(s.fs * 0.92) : s.fs;
    var shape = '<path class="body" d="' + s.d + '"/>' + texture(s.d) + '<path class="stitch" d="' + s.d + '" transform="' + s.tf + '"/>';
    if (s.group) shape = '<g transform="' + s.group + '">' + shape + '</g>';
    return '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
      (s.under || '') + shape +
      '<text class="num" x="' + s.nx + '" y="' + s.ny + '" font-size="' + fs + '">' + n + '</text>' + BADGE +
      '</svg>';
  }

  /* ---------------- Grille en cœur ---------------- */
  var grid = document.getElementById('grid');

  function stateOf(n) {
    if (n > currentDay()) return 'locked';
    return opened.has(n) ? 'open' : 'ready';
  }
  function labelOf(n, state) {
    var base = 'Case ' + n + ', ' + dayLabel(n).toLowerCase() + ', ';
    if (state === 'locked') return base + 'verrouillée jusqu\'à minuit';
    if (state === 'open') return base + 'déjà ouverte, toucher pour la relire';
    return base + 'prête à ouvrir';
  }

  function renderGrid() {
    var html = '';
    // ordre du document = ordre des jours, pour le clavier et les lecteurs d'écran
    for (var n = 1; n <= 24; n++) {
      var slot = SLOTS[SLOT_DAYS.indexOf(n)];
      var st = stateOf(n);
      html += '<button type="button" class="cell ' + st + '" data-n="' + n + '" style="--x:' + slot[0] + ';--y:' + slot[1] + ';' +
        cssVars(n) + '" aria-label="' + labelOf(n, st) + '"><span class="stk">' + svgFor(n) + '</span></button>';
    }
    grid.innerHTML = html;
  }

  function refreshCell(n) {
    var btn = grid.querySelector('[data-n="' + n + '"]');
    if (!btn) return;
    var st = stateOf(n);
    btn.className = 'cell ' + st;
    btn.setAttribute('aria-label', labelOf(n, st));
  }

  /* ---------------- Mot mystère ---------------- */
  var mystery = document.getElementById('mystery');
  function cardOf(n) {
    for (var i = 0; i < CAL.cards.length; i++) { if (CAL.cards[i].day === n) return CAL.cards[i]; }
    return { day: n, title: 'Case ' + n, blocks: [] };
  }
  function renderMystery() {
    var word = (CFG.mysteryWord || '').toUpperCase();
    if (!word) { mystery.hidden = true; return; }
    var found = {};
    opened.forEach(function (n) {
      cardOf(n).blocks.forEach(function (b) {
        if (b.type === 'letter' && typeof b.index === 'number') found[b.index] = true;
      });
    });
    var all = true;
    var html = '<span class="mystery-label">Mot<br>mystère</span>';
    for (var i = 0; i < word.length; i++) {
      if (found[i]) html += '<span class="slot found">' + word.charAt(i) + '</span>';
      else { all = false; html += '<span class="slot">?</span>'; }
    }
    mystery.innerHTML = html;
    mystery.classList.toggle('complete', all);
  }

  /* ---------------- Compte à rebours ---------------- */
  var countdown = document.getElementById('countdown');
  function updateCountdown() {
    var d = currentDay();
    if (d >= 24) { countdown.textContent = CFG.finalMessage || ''; return; }
    var diff = unlockAt(d + 1) - now();
    var mins = Math.max(0, Math.floor(diff / 60000));
    var days = Math.floor(mins / 1440);
    var hours = Math.floor((mins % 1440) / 60);
    var m = mins % 60;
    var txt;
    if (days > 0) txt = days + ' j ' + hours + ' h';
    else if (hours > 0) txt = hours + ' h ' + m + ' min';
    else txt = m + ' min';
    countdown.textContent = (d === 0 ? 'La première case s\'ouvre dans ' : 'Prochaine case dans ') + txt;
  }

  /* ---------------- Message temporaire ---------------- */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  /* ---------------- Effets ---------------- */
  var canAnimate = !!document.body.animate;
  var fancy = canAnimate && !reduceMotion;

  function burst(cx, cy, count, reach) {
    if (!fancy) return;
    var kinds = [
      { vb: '0 0 120 120', d: HEART, c: '#C8102E' },
      { vb: '0 0 120 120', d: HEART, c: '#F2A7B0' },
      { vb: '0 0 20 20', d: SPARK, c: '#E2B04A' },
      { vb: '0 0 20 20', d: SPARK, c: '#F7EBDD' },
      { vb: '0 0 120 120', d: HEART, c: '#CC2B40' },
      { vb: '0 0 20 20', d: SPARK, c: '#E2B04A' }
    ];
    for (var i = 0; i < count; i++) {
      var k = kinds[i % kinds.length];
      var size = 10 + Math.random() * 14;
      var p = document.createElement('span');
      p.className = 'spark';
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = (cx - size / 2) + 'px';
      p.style.top = (cy - size / 2) + 'px';
      p.innerHTML = '<svg viewBox="' + k.vb + '"><path d="' + k.d + '" fill="' + k.c + '"/></svg>';
      document.body.appendChild(p);
      var angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      var dist = reach * (0.55 + Math.random() * 0.6);
      var dx = Math.cos(angle) * dist;
      var dy = Math.sin(angle) * dist;
      var rot = (Math.random() - 0.5) * 540;
      var anim = p.animate([
        { transform: 'translate(0,0) scale(0.3) rotate(0deg)', opacity: 1 },
        { offset: 0.55, transform: 'translate(' + dx + 'px,' + dy + 'px) scale(1) rotate(' + (rot * 0.6) + 'deg)', opacity: 1 },
        { transform: 'translate(' + (dx * 1.12) + 'px,' + (dy + 90) + 'px) scale(0.5) rotate(' + rot + 'deg)', opacity: 0 }
      ], { duration: 1100 + Math.random() * 500, easing: 'cubic-bezier(.12,.75,.35,1)' });
      anim.onfinish = (function (node) { return function () { node.remove(); }; })(p);
    }
  }

  function wave(cx, cy) {
    if (!fancy) return;
    var w = document.createElement('div');
    w.className = 'wave';
    w.style.left = cx + 'px';
    w.style.top = cy + 'px';
    document.body.appendChild(w);
    var a = w.animate([{ transform: 'scale(0.2)', opacity: 0.9 }, { transform: 'scale(7)', opacity: 0 }],
      { duration: 750, easing: 'cubic-bezier(.2,.7,.3,1)' });
    a.onfinish = function () { w.remove(); };
  }

  /* L'autocollant se décolle, tourbillonne et vole vers le centre */
  function peel(btn, n) {
    var r = btn.getBoundingClientRect();
    var ghost = document.createElement('div');
    ghost.className = 'ghost';
    ghost.style.cssText = cssVars(n) + 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;';
    ghost.innerHTML = svgFor(n);
    document.body.appendChild(ghost);
    btn.style.visibility = 'hidden';
    var rot = parseFloat(STYLE[n] ? STYLE[n][2] : 0);
    var dx = window.innerWidth / 2 - (r.left + r.width / 2);
    var dy = window.innerHeight / 2 - (r.top + r.height / 2);
    var a = ghost.animate([
      { transform: 'translate(0,0) scale(1) rotate(' + rot + 'deg)' },
      { offset: 0.22, transform: 'translate(0,-12px) scale(1.35) rotate(' + (rot - 16) + 'deg)' },
      { offset: 0.38, transform: 'translate(0,-12px) scale(1.35) rotate(' + (rot + 12) + 'deg)' },
      { offset: 0.8, transform: 'translate(' + dx + 'px,' + dy + 'px) scale(2.4) rotate(' + (rot + 360) + 'deg)', opacity: 1 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(3) rotate(' + (rot + 380) + 'deg)', opacity: 0 }
    ], { duration: 900, easing: 'cubic-bezier(.45,0,.25,1)' });
    a.onfinish = function () { ghost.remove(); btn.style.visibility = ''; };
  }

  /* ---------------- Blocs de contenu ---------------- */
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function safeUrl(u) {
    return typeof u === 'string' && /^(https?:\/\/|mailto:|tel:|assets\/|\.\/assets\/)/i.test(u);
  }
  function missing(src) { return el('div', 'missing', 'Média à ajouter : ' + src); }

  function buildBlock(b) {
    var wrap = el('div', 'block');
    switch (b.type) {
      case 'title': wrap.appendChild(el('h3', 'b-title', b.text || '')); break;
      case 'text': wrap.appendChild(el('p', 'b-text', b.text || '')); break;
      case 'emoji':
        var em = el('div', 'b-emoji', b.emoji || '');
        em.setAttribute('aria-hidden', 'true');
        wrap.appendChild(em);
        break;
      case 'quote': wrap.appendChild(el('p', 'b-quote', b.text || '')); break;
      case 'note': wrap.appendChild(el('p', 'b-note', b.text || '')); break;
      case 'divider': wrap.appendChild(el('hr', 'b-divider')); break;
      case 'image':
        var fig = el('figure', 'b-figure' + (b.tilt ? ' tilt' : ''));
        var img = document.createElement('img');
        img.alt = b.alt || b.caption || '';
        img.loading = 'lazy';
        img.src = b.src || '';
        img.onerror = function () { img.replaceWith(missing(b.src)); };
        fig.appendChild(img);
        if (b.caption) fig.appendChild(el('figcaption', '', b.caption));
        wrap.appendChild(fig);
        break;
      case 'video':
        var vf = el('figure', 'b-figure');
        var v = document.createElement('video');
        v.controls = true;
        v.playsInline = true;
        v.preload = 'metadata';
        if (b.poster) v.poster = b.poster;
        v.src = b.src || '';
        v.onerror = function () { v.replaceWith(missing(b.src)); };
        vf.appendChild(v);
        if (b.caption) vf.appendChild(el('figcaption', '', b.caption));
        wrap.appendChild(vf);
        break;
      case 'audio':
        var au = el('div', 'b-audio');
        if (b.label) au.appendChild(el('span', '', b.label));
        var a = document.createElement('audio');
        a.controls = true;
        a.preload = 'none';
        a.src = b.src || '';
        au.appendChild(a);
        wrap.appendChild(au);
        break;
      case 'link':
        var row = el('div', 'b-actions');
        var link = el('a', 'btn', b.label || 'Ouvrir');
        if (safeUrl(b.url)) {
          link.href = b.url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }
        row.appendChild(link);
        wrap.appendChild(row);
        break;
      case 'qr':
        var qw = el('div', 'b-qr');
        try {
          var qr = qrcode(0, 'M');
          qr.addData(b.url || '');
          qr.make();
          var qi = document.createElement('img');
          qi.alt = 'QR code' + (b.label ? ' : ' + b.label : '');
          qi.src = qr.createDataURL(6, 0);
          qw.appendChild(qi);
        } catch (e) { qw.appendChild(missing('QR code')); }
        if (b.label) qw.appendChild(el('span', '', b.label));
        wrap.appendChild(qw);
        break;
      case 'list':
        var ol = el('ol', 'b-list');
        (b.items || []).forEach(function (it) { ol.appendChild(el('li', '', it)); });
        wrap.appendChild(ol);
        break;
      case 'letter':
        var lt = el('div', 'b-letter');
        lt.appendChild(el('div', 'stamp', b.letter || '?'));
        lt.appendChild(el('span', 'cap', 'Lettre du mot mystère'));
        wrap.appendChild(lt);
        break;
      case 'quiz':
        wrap.appendChild(buildQuiz(b));
        break;
      case 'envelopes':
        wrap.appendChild(buildEnvelopes(b));
        break;
      case 'hogwarts':
        wrap.appendChild(buildHogwarts(b));
        break;
      case 'ticket':
        wrap.appendChild(buildTicket(b));
        break;
      case 'program':
        wrap.appendChild(buildProgram(b));
        break;
      case 'envelope':
        wrap.appendChild(buildEnvelope(b));
        break;
      case 'playlist':
        wrap.appendChild(buildPlaylist(b));
        break;
      case 'teaser':
        wrap.appendChild(buildTeaser(b));
        break;
      case 'stories':
        wrap.appendChild(buildStories(b));
        break;
      case 'countdown':
        wrap.appendChild(buildCountdown(b));
        break;
      default: return null;
    }
    return wrap;
  }

  /* Quiz à choix multiples : une question à la fois, score à la fin, prix au-dessus du seuil */
  function buildQuiz(b) {
    var qs = b.questions || [];
    var box = el('div', 'b-quiz');
    var i = 0, score = 0;
    function shuffled(n) {
      var a = [];
      for (var k = 0; k < n; k++) a.push(k);
      for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; }
      return a;
    }
    function render() {
      box.innerHTML = '';
      if (i < qs.length) {
        var q = qs[i];
        box.appendChild(el('p', 'quiz-step', 'Question ' + (i + 1) + ' sur ' + qs.length));
        box.appendChild(el('p', 'quiz-q', q.q || ''));
        var opts = el('div', 'quiz-opts');
        var done = false;
        var buttons = [];
        shuffled((q.options || []).length).forEach(function (k) {
          var bt = el('button', 'quiz-opt', q.options[k]);
          bt.type = 'button';
          buttons[k] = bt;
          bt.addEventListener('click', function () {
            if (done) return;
            done = true;
            var ok = k === q.answer;
            if (ok) score++;
            bt.classList.add(ok ? 'good' : 'bad');
            if (!ok && buttons[q.answer]) buttons[q.answer].classList.add('good');
            setTimeout(function () { i++; render(); }, 1000);
          });
          opts.appendChild(bt);
        });
        box.appendChild(opts);
      } else {
        var win = score >= (b.threshold || Math.ceil(qs.length * 0.7));
        box.appendChild(el('p', 'quiz-score', score + ' / ' + qs.length));
        box.appendChild(el('p', 'b-text', win ? (b.win || 'Bravo !') : (b.lose || 'Presque ! Tu peux rejouer.')));
        if (win && b.prize) box.appendChild(el('p', 'quiz-prize', b.prize));
        var row = el('div', 'b-actions');
        var again = el('button', 'btn btn-soft', 'Rejouer');
        again.type = 'button';
        again.addEventListener('click', function () { i = 0; score = 0; render(); });
        row.appendChild(again);
        box.appendChild(row);
        if (win) {
          var r = box.getBoundingClientRect();
          burst(r.left + r.width / 2, r.top + 40, 18, 140);
        }
      }
    }
    render();
    return box;
  }

  /* ==========================================================================
     Nouveaux blocs : ticket, programme, enveloppes « Ouvre quand », lettre de Poudlard
     ========================================================================== */
  var INK = '#2A060D';
  var BROWN = '#6B3A16';
  function svgWrap(vb, inner, cls) {
    return '<svg class="' + (cls || '') + '" viewBox="' + vb + '" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }
  function st(c, w) { return ' stroke="' + (c || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"'; }
  function sparkAt(x, y, s, c) {
    return '<path d="' + SPARK + '" fill="' + c + '" transform="translate(' + (x - 10 * s) + ' ' + (y - 10 * s) + ') scale(' + s + ')"/>';
  }
  function heartAt(x, y, s, c, rot, stroke) {
    return '<path d="' + HEART + '" fill="' + c + '"' + (stroke === false ? '' : st(INK, (3 / s).toFixed(1))) +
      ' transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + s + ') translate(-60 -58)"/>';
  }

  /* Petits dessins pour les lettres (viewBox 0 0 120 100) */
  var ART = {
    star: function () {
      return '<path d="M60 12 L70 37 L97 39 L76 56 L83 83 L60 68 L37 83 L44 56 L23 39 L50 37 Z" fill="#F6CF62"' + st() + '/>' +
        '<circle cx="53" cy="50" r="2.8" fill="' + INK + '"/><circle cx="67" cy="50" r="2.8" fill="' + INK + '"/>' +
        '<path d="M53 59 Q60 65 67 59" fill="none"' + st() + '/>' +
        '<circle cx="46" cy="57" r="3.6" fill="#F2A7B0"/><circle cx="74" cy="57" r="3.6" fill="#F2A7B0"/>' +
        sparkAt(100, 16, 0.9, '#E2B04A') + sparkAt(16, 70, 0.7, '#C8102E') + sparkAt(104, 74, 0.55, '#F2A7B0');
    },
    smile: function () {
      return '<circle cx="60" cy="52" r="34" fill="#F6CF62"' + st() + '/>' +
        '<path d="M43 45 Q48.5 38 54 45 M66 45 Q71.5 38 77 45" fill="none"' + st() + '/>' +
        '<path d="M41 56 Q60 86 79 56 Z" fill="#C8102E"' + st() + '/>' +
        '<ellipse cx="60" cy="68" rx="9" ry="4.5" fill="#F2A7B0"/>' +
        '<path d="M21 38 Q15 47 21 51 Q27 47 21 38 Z" fill="#A9D8F2"' + st(INK, 2.5) + '/>' +
        '<path d="M99 38 Q93 47 99 51 Q105 47 99 38 Z" fill="#A9D8F2"' + st(INK, 2.5) + '/>' +
        sparkAt(104, 14, 0.7, '#E2B04A') + sparkAt(14, 16, 0.55, '#C8102E');
    },
    moon: function () {
      return '<path d="M62 14 A36 36 0 1 0 98 62 A28 28 0 0 1 62 14 Z" fill="#F6CF62"' + st() + '/>' +
        '<path d="M46 52 Q51 57 56 52" fill="none"' + st() + '/>' +
        '<circle cx="44" cy="61" r="3.6" fill="#F2A7B0"/>' +
        '<text x="82" y="30" font-family="Caveat, cursive" font-weight="700" font-size="20" fill="#C8102E">z</text>' +
        '<text x="94" y="18" font-family="Caveat, cursive" font-weight="700" font-size="15" fill="#C8102E">z</text>' +
        '<path d="M64 90 Q62 80 72 79 Q75 70 86 72 Q96 68 100 78 Q110 79 108 90 Z" fill="#FFFFFF"' + st() + '/>' +
        sparkAt(18, 18, 0.7, '#E2B04A') + sparkAt(106, 46, 0.55, '#E2B04A') + sparkAt(14, 84, 0.5, '#F2A7B0');
    },
    hearts: function () {
      return '<path d="M10 84 Q22 70 30 78 Q38 86 44 74" fill="none" stroke="#C8102E" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 7"/>' +
        heartAt(50, 52, 0.42, '#C8102E', -12) + heartAt(80, 44, 0.32, '#F2A7B0', 14) +
        sparkAt(104, 16, 0.8, '#E2B04A') + sparkAt(22, 22, 0.6, '#E2B04A') + sparkAt(106, 80, 0.5, '#C8102E');
    },
    medal: function () {
      return '<path d="M42 8 L55 44 L65 44 L52 8 Z" fill="#C8102E"' + st() + '/>' +
        '<path d="M78 8 L65 44 L55 44 L68 8 Z" fill="#A5162D"' + st() + '/>' +
        '<circle cx="60" cy="64" r="25" fill="#F6CF62"' + st() + '/>' +
        '<circle cx="60" cy="64" r="16" fill="none" stroke="#C99A2E" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round"/>' +
        heartAt(60, 65, 0.15, '#C8102E', 0, false) +
        sparkAt(20, 30, 0.8, '#E2B04A') + sparkAt(100, 34, 0.7, '#F2A7B0') + sparkAt(98, 88, 0.5, '#E2B04A');
    },
    cup: function () {
      return '<path d="M46 32 Q40 24 46 18 Q52 12 46 6 M60 32 Q54 24 60 18 Q66 12 60 6 M74 32 Q68 24 74 18 Q80 12 74 6" fill="none" stroke="#E2B04A" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M84 50 Q100 50 98 63 Q96 76 84 74" fill="none"' + st() + '/>' +
        '<path d="M32 42 H86 V70 Q86 90 66 90 H52 Q32 90 32 70 Z" fill="#F2A7B0"' + st() + '/>' +
        heartAt(59, 64, 0.17, '#C8102E', 0, false) + sparkAt(16, 50, 0.6, '#E2B04A') + sparkAt(106, 26, 0.55, '#C8102E');
    },
    flower: function () {
      var p = '';
      for (var k = 0; k < 5; k++) p += '<ellipse cx="60" cy="22" rx="10" ry="15" fill="#E8394F"' + st() + ' transform="rotate(' + (k * 72) + ' 60 38)"/>';
      return '<path d="M60 50 Q55 74 60 96" fill="none" stroke="#3F7D4E" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path d="M58 78 Q42 66 34 76 Q46 88 58 81 Z" fill="#8CC79A" stroke="#3F7D4E" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M61 70 Q76 58 86 66 Q76 79 61 73 Z" fill="#8CC79A" stroke="#3F7D4E" stroke-width="2.5" stroke-linejoin="round"/>' +
        p + '<circle cx="60" cy="38" r="8" fill="#F6CF62"' + st() + '/>' +
        sparkAt(102, 18, 0.7, '#E2B04A') + sparkAt(18, 26, 0.55, '#F2A7B0');
    },
    lycoris: function () {
      var petals = '', stamens = '';
      [-78, -48, -18, 18, 48, 78].forEach(function (a) {
        petals += '<path d="M60 48 C64 40 70 34 67 25 C66 22 63 22 63 25 C60 31 57 38 60 48 Z" fill="#D7182F"' + st('#7A0A1C', 2) + ' transform="rotate(' + a + ' 60 48)"/>';
      });
      [-66, -40, -14, 12, 38, 64].forEach(function (a) {
        stamens += '<path d="M60 48 Q64 28 57 10" fill="none" stroke="#C8102E" stroke-width="1.6" stroke-linecap="round" transform="rotate(' + a + ' 60 48)"/>' +
          '<circle cx="57" cy="10" r="2.2" fill="#E2B04A" transform="rotate(' + a + ' 60 48)"/>';
      });
      return '<path d="M60 52 Q58 76 60 98" fill="none" stroke="#3F7D4E" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M58 98 Q44 84 40 68 M62 98 Q78 86 82 72" fill="none" stroke="#5E9B6A" stroke-width="2.6" stroke-linecap="round"/>' +
        stamens + petals + '<circle cx="60" cy="48" r="4" fill="#A5162D"/>' +
        sparkAt(104, 84, 0.6, '#E2B04A') + sparkAt(14, 86, 0.5, '#F2A7B0');
    },
    flame: function () {
      return '<path d="M60 44 C47 38 44 24 52 12 C53 20 57 23 60 20 C59 10 63 2 71 -3 C69 8 78 14 76 28 C74 38 67 44 60 44 Z" fill="#F6CF62"' + st() + ' transform="translate(0 8)"/>' +
        heartAt(60, 62, 0.4, '#C8102E', 0) +
        sparkAt(18, 24, 0.7, '#E2B04A') + sparkAt(102, 30, 0.6, '#F2A7B0') + sparkAt(100, 84, 0.5, '#E2B04A');
    },
    gift: function () {
      return '<rect x="30" y="44" width="60" height="44" rx="4" fill="#C8102E"' + st() + '/>' +
        '<rect x="25" y="34" width="70" height="14" rx="3" fill="#E8394F"' + st() + '/>' +
        '<path d="M60 34 V88" stroke="#F6CF62" stroke-width="7"/>' +
        '<path d="M60 34 Q44 14 38 26 Q36 34 60 34 Q76 14 82 26 Q84 34 60 34" fill="#F6CF62"' + st() + '/>' +
        sparkAt(16, 20, 0.7, '#E2B04A') + sparkAt(104, 60, 0.6, '#F2A7B0');
    }
  };
  var ART_ORDER = ['star', 'smile', 'moon', 'hearts', 'medal', 'cup', 'flower', 'gift'];
  function artSvg(name, cls) {
    var f = ART[name] || ART.hearts;
    return svgWrap('0 0 120 100', f(), cls);
  }

  /* Couleurs de papier des enveloppes */
  var PAPERS = {
    rose:   { paper: '#F8CDD3', dark: '#EDB1BA', ink: '#2A060D' },
    beurre: { paper: '#F6DE9E', dark: '#E9C978', ink: '#2A060D' },
    blanc:  { paper: '#FFFDF8', dark: '#EFE3D3', ink: '#2A060D' },
    rouge:  { paper: '#C8102E', dark: '#A5162D', ink: '#F7EBDD' },
    creme:  { paper: '#F3E1C7', dark: '#E3CBA8', ink: '#2A060D' }
  };
  var PAPER_ORDER = ['rose', 'beurre', 'blanc', 'rouge', 'creme'];
  function paperVars(name) {
    var p = PAPERS[name] || PAPERS.rose;
    return '--paper:' + p.paper + ';--paper-dark:' + p.dark + ';--ink:' + p.ink + ';';
  }

  /* ---------- Ticket de cinéma ---------- */
  function buildTicket(b) {
    var rows = b.rows || [
      ['Film', 'Celui que tu choisis'],
      ['Séance', 'Pendant notre séjour'],
      ['Places', 'Côte à côte'],
      ['Pop-corn', 'Un grand, à partager']
    ];
    var wrap = el('div', 'tk-wrap');
    var t = el('div', 'ticket');
    var main = el('div', 'tk-main');
    var hearts = el('div', 'tk-hearts');
    hearts.innerHTML = svgWrap('0 0 120 20',
      heartAt(20, 10, 0.1, '#E2B04A', 0, false) + heartAt(40, 10, 0.1, '#E2B04A', 0, false) + heartAt(60, 10, 0.13, '#F7EBDD', 0, false) +
      heartAt(80, 10, 0.1, '#E2B04A', 0, false) + heartAt(100, 10, 0.1, '#E2B04A', 0, false));
    main.appendChild(hearts);
    main.appendChild(el('p', 'tk-kicker', b.kicker || 'Entrée pour deux'));
    main.appendChild(el('p', 'tk-title', b.title || 'Cinéma'));
    var dl = el('dl', 'tk-info');
    rows.forEach(function (r) {
      var row = el('div', 'tk-row');
      row.appendChild(el('dt', '', r[0]));
      row.appendChild(el('dd', '', r[1]));
      dl.appendChild(row);
    });
    main.appendChild(dl);
    if (b.names) main.appendChild(el('p', 'tk-names', b.names));
    t.appendChild(main);
    var stub = el('div', 'tk-stub');
    stub.appendChild(el('span', 'tk-num', b.number || 'N° 1912'));
    stub.appendChild(el('span', 'tk-admit', b.stub || 'Admis à deux'));
    t.appendChild(stub);
    var shadow = el('div', 'tk-shadow');
    shadow.appendChild(t);
    wrap.appendChild(shadow);
    if (b.note) wrap.appendChild(el('p', 'tk-note', b.note));
    return wrap;
  }

  /* ---------- Programme du séjour ---------- */
  function buildProgram(b) {
    var box = el('div', 'b-program');
    (b.days || []).forEach(function (d) {
      var day = el('div', 'pg-day');
      var head = el('div', 'pg-head');
      head.appendChild(el('span', 'pg-date', d.day || ''));
      if (d.emoji) { var em = el('span', 'pg-emoji', d.emoji); em.setAttribute('aria-hidden', 'true'); head.appendChild(em); }
      day.appendChild(head);
      if (d.name) day.appendChild(el('p', 'pg-name', d.name));
      var ul = el('ul', 'pg-items');
      (d.items || []).forEach(function (it) { ul.appendChild(el('li', '', it)); });
      day.appendChild(ul);
      box.appendChild(day);
    });
    return box;
  }

  /* ---------- Feuille en grand (enveloppe qui s'ouvre, puis la lettre) ---------- */
  var sheet = null;
  var sheetBusy = false;
  var cardDay = 0;

  /* Enveloppes déjà ouvertes : la grande animation ne se joue qu'à la première ouverture */
  var SEEN_KEY = STORE_KEY + '-lettres';
  var seen = (function () {
    if (testMode) return {};
    try { return JSON.parse(localStorage.getItem(SEEN_KEY)) || {}; } catch (e) { return {}; }
  })();
  function markSeen(k) {
    if (seen[k]) return;
    seen[k] = 1;
    if (testMode) return;
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(seen)); } catch (e) { /* pas grave */ }
  }
  function markTileOpened(tile) {
    if (tile.classList.contains('opened')) return;
    tile.classList.add('opened');
    var r = el('span', 'ev-read', 'Déjà lue');
    r.setAttribute('aria-hidden', 'true');
    tile.appendChild(r);
  }

  function sealHTML(kind) {
    if (kind === 'hogwarts') {
      return '<div class="be-seal wax"><span>P</span></div>';
    }
    return '<div class="be-seal">' + svgWrap('0 0 120 120', '<path d="' + HEART + '" fill="#C8102E" stroke="#7A0A1C" stroke-width="6"/>') + '</div>';
  }

  function envelopeFace(kind) {
    // Le dos de l'enveloppe : rabat en triangle et poche
    return '<span class="ev-flap"></span><span class="ev-pocket"></span>' + sealHTML(kind);
  }

  function openSheet(tile, kind, vars, fillPaper, faceHTML, key, replay) {
    if (sheet || sheetBusy) return;
    sheetBusy = true;
    var sh = el('div', 'sheet sheet-' + kind);
    sh.setAttribute('role', 'dialog');
    sh.setAttribute('aria-modal', 'true');
    sh.appendChild(el('div', 'sheet-scrim'));
    var stage = el('div', 'sheet-stage');
    var big = el('div', 'big-env ' + (kind === 'hogwarts' ? 'env-hw' : ''));
    big.setAttribute('style', vars);
    big.innerHTML = '<span class="be-back"></span><span class="be-peek"></span><span class="be-pocket">' + (faceHTML || '') + '</span><span class="be-flap"></span>' + sealHTML(kind);
    var paper = el('article', 'paper paper-' + kind);
    paper.setAttribute('style', vars);
    paper.tabIndex = -1;
    var x = el('button', 'paper-x');
    x.type = 'button';
    x.setAttribute('aria-label', 'Refermer la lettre');
    x.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6 L18 18 M18 6 L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
    paper.appendChild(x);
    fillPaper(paper);
    var foot = el('div', 'paper-actions');
    var again = el('button', 'btn', kind === 'hogwarts' ? 'Ranger la lettre' : 'Refermer l\'enveloppe');
    again.type = 'button';
    foot.appendChild(again);
    paper.appendChild(foot);
    stage.appendChild(big);
    stage.appendChild(paper);
    sh.appendChild(stage);
    document.body.appendChild(sh);
    sheet = { node: sh, tile: tile, paper: paper, big: big };
    x.addEventListener('click', closeSheet);
    again.addEventListener('click', closeSheet);
    sh.querySelector('.sheet-scrim').addEventListener('click', closeSheet);

    void sh.offsetWidth;
    sh.classList.add('show');

    function reveal() {
      big.style.display = 'none';
      paper.style.visibility = 'visible';
      sheetBusy = false;
      x.focus({ preventScroll: true });
    }

    var full = fancy && (replay || !seen[key]);
    markSeen(key);
    markTileOpened(tile);

    if (!full) {
      // Réouverture (ou animations réduites) : la lettre apparaît directement, en douceur
      big.style.display = 'none';
      paper.style.visibility = 'visible';
      if (fancy) {
        paper.animate([
          { transform: 'translateY(24px) scale(0.9)', opacity: 0 },
          { transform: 'none', opacity: 1 }
        ], { duration: 320, easing: 'cubic-bezier(.2,.9,.3,1)' });
      } else if (canAnimate) {
        paper.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
      }
      sheetBusy = false;
      x.focus({ preventScroll: true });
      return;
    }
    sh.classList.add('full');

    paper.style.visibility = 'hidden';
    var tr = tile.getBoundingClientRect();
    var br = big.getBoundingClientRect();
    var s = tr.width / br.width;
    var dx = (tr.left + tr.width / 2) - (br.left + br.width / 2);
    var dy = (tr.top + tr.height / 2) - (br.top + br.height / 2);
    var tilt = parseFloat(getComputedStyle(tile).getPropertyValue('--tilt')) || 0;
    tile.style.visibility = 'hidden';

    // 1. L'enveloppe quitte la carte et vient au centre
    big.animate([
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ') rotate(' + tilt + 'deg)' },
      { offset: 0.75, transform: 'translate(0,-6px) scale(1.04) rotate(-1deg)' },
      { transform: 'none' }
    ], { duration: 520, easing: 'cubic-bezier(.2,.9,.3,1)' });

    var flap = big.querySelector('.be-flap');
    var seal = big.querySelector('.be-seal');
    var peek = big.querySelector('.be-peek');
    setTimeout(function () {
      // 2. Le sceau saute, le rabat s'ouvre
      seal.animate([
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
        { offset: 0.4, transform: 'translate(-50%,-50%) scale(1.3) rotate(-10deg)', opacity: 1 },
        { transform: 'translate(-50%,-140%) scale(0.2) rotate(40deg)', opacity: 0 }
      ], { duration: 360, easing: 'ease-in', fill: 'forwards' });
      var r = big.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height * 0.5, 10, 70);
      flap.animate([{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }],
        { duration: 460, delay: 120, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
      setTimeout(function () { flap.style.zIndex = '1'; }, 350);
    }, 560);
    setTimeout(function () {
      // 3. La lettre sort de l'enveloppe
      peek.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-62%)' }],
        { duration: 420, easing: 'cubic-bezier(.3,.8,.3,1)', fill: 'forwards' });
    }, 1150);
    setTimeout(function () {
      // 4. L'enveloppe s'efface, la lettre se déplie en grand
      big.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(50px) scale(0.92)' }],
        { duration: 300, easing: 'ease-in', fill: 'forwards' });
      paper.style.visibility = 'visible';
      paper.animate([
        { transform: 'translateY(40px) scale(0.55) rotate(-3deg)', opacity: 0 },
        { offset: 0.7, transform: 'translateY(-4px) scale(1.02) rotate(0.5deg)', opacity: 1 },
        { transform: 'none', opacity: 1 }
      ], { duration: 520, easing: 'cubic-bezier(.2,.9,.3,1)' });
      setTimeout(reveal, 320);
    }, 1580);
  }

  function closeSheet() {
    if (!sheet || sheetBusy) return false;
    var s = sheet;
    sheet = null;
    var done = function () {
      s.node.remove();
      s.tile.style.visibility = '';
      s.tile.focus({ preventScroll: true });
    };
    s.node.classList.remove('show');
    if (canAnimate) {
      var a = s.paper.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(30px) scale(0.92)' }],
        { duration: 240, easing: 'ease-in', fill: 'forwards' });
      a.onfinish = done;
    } else {
      done();
    }
    return true;
  }

  function paperDecor(seed) {
    var d = el('div', 'paper-decor');
    d.setAttribute('aria-hidden', 'true');
    var bits = [
      ['tl', heartAt(12, 12, 0.14, '#F2A7B0', -14, false) + sparkAt(30, 28, 0.6, '#E2B04A')],
      ['tr', sparkAt(22, 12, 0.7, '#E2B04A') + heartAt(10, 28, 0.1, '#C8102E', 16, false)],
      ['bl', sparkAt(12, 24, 0.55, '#C8102E') + heartAt(28, 12, 0.11, '#E2B04A', 10, false)],
      ['br', heartAt(24, 22, 0.15, '#F2A7B0', 12, false) + sparkAt(8, 8, 0.5, '#E2B04A')]
    ];
    bits.forEach(function (b2, k) {
      var s = el('span', 'pd pd-' + b2[0]);
      s.innerHTML = svgWrap('0 0 40 40', b2[1]);
      s.style.transform = 'rotate(' + (((seed + k) % 3) - 1) * 8 + 'deg)';
      d.appendChild(s);
    });
    return d;
  }

  function splitLabel(label) {
    var l = (label || '').trim();
    var m = l.match(/^ouvre(-la)?\s+quand\s*(…|\.\.\.)?\s*/i);
    return m ? l.slice(m[0].length) : l;
  }

  /* ---------- Enveloppes « Ouvre quand… » ---------- */
  function buildEnvelopes(b) {
    var box = el('div', 'b-envs');
    (b.items || []).forEach(function (it, k) {
      var art = it.art || ART_ORDER[k % ART_ORDER.length];
      var vars = paperVars(it.color || PAPER_ORDER[k % PAPER_ORDER.length]);
      var tilt = [-1.6, 1.2, -0.8, 1.6, -1.2][k % 5];
      var kicker = it.kicker || 'Ouvre quand…';
      var rest = it.kicker ? (it.label || '') : splitLabel(it.label);
      var hand = it.hand !== undefined ? it.hand : !!b.single;
      var tile = el('button', 'envt');
      tile.type = 'button';
      tile.setAttribute('style', vars + '--tilt:' + tilt + 'deg;');
      tile.setAttribute('aria-label', 'Ouvrir l\'enveloppe : ' + kicker.replace('…', '') + ' ' + rest);
      tile.innerHTML = envelopeFace('env') +
        '<span class="ev-art">' + artSvg(art) + '</span>' +
        '<span class="ev-text"><span class="ev-kicker"></span><span class="ev-label"></span></span>';
      tile.querySelector('.ev-kicker').textContent = kicker;
      tile.querySelector('.ev-label').textContent = rest;
      var key = cardDay + '-' + (b.single ? 'env' : k);
      if (seen[key]) markTileOpened(tile);
      tile.addEventListener('click', function () {
        openSheet(tile, 'env', vars, function (paper) {
          paper.appendChild(paperDecor(k));
          var a = el('div', 'pp-art');
          a.innerHTML = artSvg(art);
          paper.appendChild(a);
          paper.appendChild(el('p', 'pp-kicker', kicker));
          paper.appendChild(el('h3', 'pp-title', rest));
          if (it.image) {
            var fig = el('figure', 'pp-photo');
            var img = document.createElement('img');
            img.alt = it.caption || '';
            img.src = it.image;
            img.onerror = function () { img.replaceWith(missing(it.image)); };
            fig.appendChild(img);
            if (it.caption) fig.appendChild(el('figcaption', '', it.caption));
            paper.appendChild(fig);
          }
          paper.appendChild(el('p', 'pp-text' + (hand ? ' hand' : ''), it.text || ''));
          var sign = it.signature !== undefined ? it.signature : CFG.signature;
          if (sign) paper.appendChild(el('p', 'pp-sign', sign));
        }, tile.querySelector('.ev-art').outerHTML + tile.querySelector('.ev-text').outerHTML, key, b.replay);
      });
      box.appendChild(tile);
    });
    box.appendChild(el('p', 'envs-hint', b.hint || (b.single
      ? 'Touche l\'enveloppe pour l\'ouvrir.'
      : 'Touche une enveloppe pour l\'ouvrir. Elles restent là, tu peux les rouvrir quand tu veux.')));
    return box;
  }

  /* Une seule enveloppe : une lettre, avec une écriture manuscrite */
  function buildEnvelope(b) {
    var it = {};
    for (var k in b) it[k] = b[k];
    if (!it.kicker) it.kicker = 'Pour toi';
    if (!it.color) it.color = 'rouge';
    if (!it.art) it.art = 'lycoris';
    return buildEnvelopes({ single: true, items: [it], hint: b.hint, replay: b.replay });
  }

  /* ---------- Playlist ---------- */
  function buildPlaylist(b) {
    var box = el('div', 'b-playlist');
    var head = el('div', 'pl-head');
    var disc = el('span', 'pl-disc');
    disc.setAttribute('aria-hidden', 'true');
    disc.innerHTML = svgWrap('0 0 100 100',
      '<circle cx="50" cy="50" r="48" fill="#1A0408"/>' +
      '<circle cx="50" cy="50" r="40" fill="none" stroke="#3A1018" stroke-width="1.2"/>' +
      '<circle cx="50" cy="50" r="33" fill="none" stroke="#3A1018" stroke-width="1.2"/>' +
      '<circle cx="50" cy="50" r="26" fill="none" stroke="#3A1018" stroke-width="1.2"/>' +
      '<path d="M22 30 A34 34 0 0 1 40 18" fill="none" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="50" cy="50" r="17" fill="#C8102E"/>' + heartAt(50, 50, 0.12, '#E2B04A', 0, false) +
      '<circle cx="50" cy="50" r="2.2" fill="#1A0408"/>');
    head.appendChild(disc);
    var ht = el('div', 'pl-headtext');
    ht.appendChild(el('p', 'pl-side', b.side || 'Face A'));
    ht.appendChild(el('p', 'pl-title', b.title || 'Notre playlist'));
    if (b.subtitle) ht.appendChild(el('p', 'pl-sub', b.subtitle));
    head.appendChild(ht);
    box.appendChild(head);
    var ol = el('ol', 'pl-tracks');
    (b.tracks || []).forEach(function (t, k) {
      var li = el('li', 'pl-track' + (t.dance ? ' dance' : ''));
      var inner = t.url ? document.createElement('a') : el('div', '');
      inner.className = 'pl-row';
      if (t.url) { inner.href = t.url; inner.target = '_blank'; inner.rel = 'noopener'; }
      inner.appendChild(el('span', 'pl-num', String(k + 1).padStart(2, '0')));
      var body = el('div', 'pl-body');
      body.appendChild(el('p', 'pl-name', t.title || ''));
      if (t.artist) body.appendChild(el('p', 'pl-artist', t.artist));
      if (t.note) body.appendChild(el('p', 'pl-note', t.note));
      if (t.dance) body.appendChild(el('span', 'pl-tag', t.tag || 'Celle qu\'on dansera'));
      inner.appendChild(body);
      li.appendChild(inner);
      ol.appendChild(li);
    });
    box.appendChild(ol);
    return box;
  }

  /* ---------- Stories : une journée en photos et petits clips, sans montage ---------- */
  function isVideo(src) { return /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(src || ''); }
  var story = null;

  function buildStories(b) {
    var items = b.items || [];
    var box = el('div', 'b-stories');
    var tile = el('button', 'st-tile');
    tile.type = 'button';
    var ring = el('span', 'st-ring');
    var av = el('span', 'st-avatar');
    var cover = b.cover || (items[0] && !isVideo(items[0].src) ? items[0].src : '');
    if (cover) av.style.backgroundImage = 'url("' + cover + '")';
    else av.textContent = b.emoji || '☀️';
    ring.appendChild(av);
    tile.appendChild(ring);
    var tx = el('span', 'st-tx');
    tx.appendChild(el('span', 'st-name', b.title || 'Une journée avec moi'));
    tx.appendChild(el('span', 'st-meta', items.length + (items.length > 1 ? ' moments' : ' moment') + ' · touche pour regarder'));
    tile.appendChild(tx);
    var play = el('span', 'st-play');
    play.setAttribute('aria-hidden', 'true');
    play.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5 L19 12 L8 19 Z" fill="currentColor"/></svg>';
    tile.appendChild(play);
    tile.setAttribute('aria-label', (b.title || 'Une journée avec moi') + ', ' + items.length + ' moments. Regarder.');
    tile.addEventListener('click', function () { openStories(b, tile); });
    box.appendChild(tile);
    if (b.hint !== '') box.appendChild(el('p', 'envs-hint', b.hint || 'Touche à droite pour avancer, à gauche pour revenir. Reste appuyée pour mettre en pause.'));
    return box;
  }

  function openStories(b, tile) {
    var items = b.items || [];
    if (!items.length || sheet || story) return;
    var v = el('div', 'story');
    v.setAttribute('role', 'dialog');
    v.setAttribute('aria-modal', 'true');
    v.setAttribute('aria-label', b.title || 'Une journée avec moi');
    var frame = el('div', 'story-frame');
    var media = el('div', 'story-media');
    var shade = el('div', 'story-shade');
    var bars = el('div', 'story-bars');
    var fills = items.map(function () {
      var s = el('span', 'sb');
      var i = el('i', '');
      s.appendChild(i);
      bars.appendChild(s);
      return i;
    });
    var top = el('div', 'story-top');
    var who = el('span', 'story-who', b.title || 'Une journée avec moi');
    var time = el('span', 'story-time', '');
    top.appendChild(who);
    top.appendChild(time);
    var x = el('button', 'story-x');
    x.type = 'button';
    x.setAttribute('aria-label', 'Fermer');
    x.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6 L18 18 M18 6 L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
    var cap = el('p', 'story-cap', '');
    var endCard = el('div', 'story-end');
    endCard.hidden = true;
    frame.appendChild(media);
    frame.appendChild(shade);
    frame.appendChild(bars);
    frame.appendChild(top);
    frame.appendChild(x);
    frame.appendChild(cap);
    frame.appendChild(endCard);
    v.appendChild(frame);
    document.body.appendChild(v);

    var st = { idx: -1, start: 0, elapsed: 0, dur: 5000, paused: false, raf: 0, video: null, ended: false };
    story = { node: v, tile: tile, close: close };

    function setFill(i, p) { fills[i].style.transform = 'scaleX(' + Math.max(0, Math.min(1, p)) + ')'; }

    function clearMedia() {
      if (st.video) { st.video.pause(); st.video.removeAttribute('src'); st.video.load(); st.video = null; }
      media.innerHTML = '';
    }

    function show(i) {
      if (i < 0) i = 0;
      if (i >= items.length) { finish(); return; }
      st.idx = i;
      st.ended = false;
      endCard.hidden = true;
      frame.classList.remove('at-end');
      for (var j = 0; j < fills.length; j++) setFill(j, j < i ? 1 : 0);
      clearMedia();
      var it = items[i];
      time.textContent = it.time || '';
      cap.textContent = it.caption || '';
      cap.hidden = !it.caption;
      st.elapsed = 0;
      st.start = performance.now();
      if (isVideo(it.src)) {
        var vid = document.createElement('video');
        vid.src = it.src;
        vid.playsInline = true;
        vid.setAttribute('playsinline', '');
        vid.preload = 'auto';
        if (it.poster) vid.poster = it.poster;
        vid.className = it.fit === 'contain' ? 'fit-contain' : '';
        vid.addEventListener('ended', function () { if (story && st.video === vid) show(st.idx + 1); });
        vid.addEventListener('error', function () { media.innerHTML = ''; media.appendChild(missing(it.src)); st.video = null; st.dur = 3000; st.start = performance.now(); });
        media.appendChild(vid);
        st.video = vid;
        var p = vid.play();
        if (p && p.catch) p.catch(function () { vid.muted = true; vid.play().catch(function () {}); });
      } else {
        var img = document.createElement('img');
        img.alt = it.caption || '';
        img.decoding = 'async';
        img.src = it.src;
        img.className = it.fit === 'contain' ? 'fit-contain' : '';
        img.onerror = function () { img.replaceWith(missing(it.src)); };
        media.appendChild(img);
        st.dur = (it.duration || 5) * 1000;
      }
      var nx = items[i + 1];
      if (nx && !isVideo(nx.src)) { var pre = new Image(); pre.src = nx.src; }
    }

    function tick(t) {
      if (!story) return;
      if (!st.paused && !st.ended) {
        if (st.video) {
          var d = st.video.duration;
          if (d && isFinite(d)) setFill(st.idx, st.video.currentTime / d);
        } else {
          var p = (st.elapsed + (t - st.start)) / st.dur;
          setFill(st.idx, p);
          if (p >= 1) show(st.idx + 1);
        }
      }
      st.raf = requestAnimationFrame(tick);
    }

    function pause() {
      if (st.paused || st.ended) return;
      st.paused = true;
      st.elapsed += performance.now() - st.start;
      if (st.video) st.video.pause();
      frame.classList.add('paused');
    }
    function resume() {
      if (!st.paused) return;
      st.paused = false;
      st.start = performance.now();
      if (st.video) st.video.play().catch(function () {});
      frame.classList.remove('paused');
    }

    function finish() {
      clearMedia();
      st.ended = true;
      for (var j = 0; j < fills.length; j++) setFill(j, 1);
      cap.hidden = true;
      time.textContent = '';
      endCard.innerHTML = '';
      endCard.appendChild(el('p', 'story-end-text', b.end || 'Bientôt, tu verras tout ça en vrai.'));
      var row = el('div', 'story-end-actions');
      var again = el('button', 'btn btn-ghost', 'Revoir');
      again.type = 'button';
      var shut = el('button', 'btn', 'Fermer');
      shut.type = 'button';
      again.addEventListener('click', function (e) { e.stopPropagation(); show(0); });
      shut.addEventListener('click', function (e) { e.stopPropagation(); close(); });
      row.appendChild(again);
      row.appendChild(shut);
      endCard.appendChild(row);
      endCard.hidden = false;
      frame.classList.add('at-end');
      shut.focus({ preventScroll: true });
    }

    // Toucher : court = naviguer, long = pause
    var downAt = 0, holdT = 0, held = false;
    frame.addEventListener('pointerdown', function (e) {
      if (st.ended || e.target.closest('button')) return;
      downAt = performance.now();
      held = false;
      holdT = setTimeout(function () { held = true; pause(); }, 220);
    });
    frame.addEventListener('pointerup', function (e) {
      if (st.ended || e.target.closest('button')) return;
      clearTimeout(holdT);
      if (held) { resume(); return; }
      if (!downAt) return;
      downAt = 0;
      var r = frame.getBoundingClientRect();
      if (e.clientX - r.left < r.width * 0.33) show(st.idx - 1);
      else show(st.idx + 1);
    });
    frame.addEventListener('pointercancel', function () { clearTimeout(holdT); if (held) resume(); downAt = 0; });
    frame.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    x.addEventListener('click', function (e) { e.stopPropagation(); close(); });

    function onKey(e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); show(st.idx + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); show(st.idx - 1); }
      else if (e.key === ' ') { e.preventDefault(); if (st.paused) resume(); else pause(); }
    }
    document.addEventListener('keydown', onKey);

    function close() {
      if (!story) return;
      cancelAnimationFrame(st.raf);
      clearTimeout(holdT);
      document.removeEventListener('keydown', onKey);
      clearMedia();
      story = null;
      var done = function () { v.remove(); tile.focus({ preventScroll: true }); };
      if (canAnimate) {
        var a = frame.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.94)' }], { duration: 200, easing: 'ease-in', fill: 'forwards' });
        v.classList.remove('show');
        a.onfinish = done;
      } else done();
    }

    void v.offsetWidth;
    v.classList.add('show');
    if (canAnimate) frame.animate([{ opacity: 0, transform: 'scale(0.92)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.2,.9,.3,1)' });
    x.focus({ preventScroll: true });
    show(0);
    st.raf = requestAnimationFrame(tick);
  }

  /* ---------- Bande-annonce (chiffres qui défilent) ---------- */
  function buildTeaser(b) {
    var box = el('div', 'b-teaser');
    if (b.title) box.appendChild(el('p', 'tz-title', b.title));
    var grid = el('div', 'tz-grid');
    var counters = [];
    (b.items || []).forEach(function (it) {
      var cell = el('div', 'tz-item');
      var num = el('span', 'tz-num', String(it[0]));
      cell.appendChild(num);
      cell.appendChild(el('span', 'tz-label', it[1] || ''));
      grid.appendChild(cell);
      var target = parseInt(it[0], 10);
      if (String(target) === String(it[0]) && target > 1) counters.push({ node: num, to: target });
    });
    box.appendChild(grid);
    if (fancy && counters.length) {
      counters.forEach(function (c) { c.node.textContent = '0'; });
      var startAt = (document.getElementById('card').classList.contains('late') ? 1500 : 500);
      setTimeout(function () {
        var t0 = performance.now();
        (function tick(t) {
          var k = Math.min(1, (t - t0) / 1100);
          var e = 1 - Math.pow(1 - k, 3);
          counters.forEach(function (c) { c.node.textContent = String(Math.round(c.to * e)); });
          if (k < 1) requestAnimationFrame(tick);
        })(t0);
      }, startAt);
    }
    if (b.footer) box.appendChild(el('p', 'tz-foot', b.footer));
    return box;
  }

  /* ---------- Compte à rebours vers un jour de décembre ---------- */
  function buildCountdown(b) {
    var box = el('div', 'b-countdown');
    var t = now();
    var today = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    var target = new Date(CFG.year, 11, b.day || 19);
    var n = Math.round((target - today) / 864e5);
    if (n > 1) {
      box.appendChild(el('span', 'cd-num', String(n)));
      box.appendChild(el('p', 'cd-text', (b.text || 'jours avant de te voir')));
    } else if (n === 1) {
      box.appendChild(el('p', 'cd-text big', b.tomorrow || 'Demain, on se voit.'));
    } else if (n === 0) {
      box.appendChild(el('p', 'cd-text big', b.today || 'C\'est aujourd\'hui.'));
    } else {
      box.appendChild(el('p', 'cd-text big', b.after || 'On s\'est vus.'));
    }
    return box;
  }

  /* ---------- Lettre de Poudlard ---------- */
  var HW_DECOR = {
    owl: '<path d="M14 26 Q14 8 30 8 Q46 8 46 26 L46 50 Q46 64 30 64 Q14 64 14 50 Z" fill="#C89B5C"' + st(BROWN, 2.6) + '/>' +
      '<path d="M17 15 L15 4 L25 10 M43 15 L45 4 L35 10" fill="none"' + st(BROWN, 2.6) + '/>' +
      '<circle cx="23" cy="26" r="7" fill="#FFF6E0"' + st(BROWN, 2.4) + '/><circle cx="37" cy="26" r="7" fill="#FFF6E0"' + st(BROWN, 2.4) + '/>' +
      '<circle cx="23" cy="26" r="3" fill="' + BROWN + '"/><circle cx="37" cy="26" r="3" fill="' + BROWN + '"/>' +
      '<path d="M27 33 L30 39 L33 33 Z" fill="#E2B04A"' + st(BROWN, 1.8) + '/>' +
      '<path d="M22 46 Q26 50 30 46 Q34 50 38 46 M24 54 Q27 57 30 54 Q33 57 36 54" fill="none"' + st(BROWN, 2) + '/>' +
      '<path d="M2 65 H58" fill="none"' + st(BROWN, 3) + '/>',
    quill: '<path d="M32 4 Q6 20 10 62 L14 66 Q40 40 32 4 Z" fill="#FFF6E0"' + st(BROWN, 2.4) + '/>' +
      '<path d="M30 8 Q18 36 12 70 L9 86" fill="none"' + st(BROWN, 2.4) + '/>' +
      '<path d="M20 30 L28 26 M16 42 L26 38 M14 54 L22 50" fill="none"' + st(BROWN, 1.8) + '/>',
    candle: '<path d="M20 4 Q12 14 20 22 Q28 14 20 4 Z" fill="#F6CF62"' + st(BROWN, 2.2) + '/>' +
      '<path d="M20 22 V28" fill="none"' + st(BROWN, 2) + '/>' +
      '<path d="M10 28 H30 V76 H10 Z" fill="#FFF6E0"' + st(BROWN, 2.4) + '/>' +
      '<path d="M14 28 Q14 38 17 36 Q19 34 19 28" fill="#FFF6E0"' + st(BROWN, 2) + '/>' +
      '<path d="M4 76 H36" fill="none"' + st(BROWN, 3) + '/>',
    moon: '<path d="M26 4 A20 20 0 1 0 44 30 A15 15 0 0 1 26 4 Z" fill="#F6CF62"' + st(BROWN, 2.4) + '/>',
    stars: sparkAt(10, 10, 0.7, '#C99A2E') + sparkAt(30, 24, 0.5, '#C99A2E') + sparkAt(14, 38, 0.4, '#A5162D')
  };
  function hwDecor() {
    var d = el('div', 'paper-decor hw-decor');
    d.setAttribute('aria-hidden', 'true');
    [['owl', '0 0 60 70', 'hd-owl'], ['quill', '0 0 40 90', 'hd-quill'], ['candle', '0 0 40 80', 'hd-candle'],
     ['moon', '0 0 50 50', 'hd-moon'], ['stars', '0 0 40 48', 'hd-stars1'], ['stars', '0 0 40 48', 'hd-stars2']].forEach(function (p) {
      var s = el('span', 'hd ' + p[2]);
      s.innerHTML = svgWrap(p[1], HW_DECOR[p[0]]);
      d.appendChild(s);
    });
    return d;
  }
  function norm(s) {
    return (s || '').toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9☀-➿\uD83C-􏰀-\uDFFF]+/g, ' ').trim();
  }

  function buildHogwarts(b) {
    var box = el('div', 'b-hw');
    var vars = paperVars('creme');
    var tile = el('button', 'envt envt-hw');
    tile.type = 'button';
    tile.setAttribute('style', vars + '--tilt:-1.5deg;');
    tile.setAttribute('aria-label', 'Ouvrir la lettre');
    var key = cardDay + '-hw';
    tile.innerHTML = envelopeFace('hogwarts') + '<span class="ev-text hw-address"></span>';
    var addr = tile.querySelector('.hw-address');
    (b.address || ['Mlle Cristale', 'La chambre aux guirlandes rouges', 'Quelque part en France']).forEach(function (line) {
      addr.appendChild(el('span', '', line));
    });
    tile.addEventListener('click', function () {
      openSheet(tile, 'hogwarts', vars, function (paper) {
        paper.appendChild(el('div', 'hw-stripe'));
        paper.appendChild(hwDecor());
        if (b.header) paper.appendChild(el('p', 'hw-head', b.header));
        if (b.greeting) paper.appendChild(el('p', 'hw-greet', b.greeting));
        (b.lines || []).forEach(function (ln) {
          if (typeof ln === 'string') { paper.appendChild(el('p', 'hw-p', ln)); return; }
          if (ln && ln.list) {
            var ul = el('ul', 'hw-list');
            ln.list.forEach(function (it) { ul.appendChild(el('li', '', it)); });
            paper.appendChild(ul);
          }
        });
        if (b.riddle) paper.appendChild(buildRiddle(b.riddle, cardDay + '-riddle'));
        if (b.signature) paper.appendChild(el('p', 'hw-sign', b.signature));
      }, addr.outerHTML, key, b.replay);
    });
    if (seen[key]) markTileOpened(tile);
    box.appendChild(tile);
    box.appendChild(el('p', 'envs-hint', b.hint || 'Un hibou a déposé ceci pour toi. Touche la lettre pour briser le sceau.'));
    return box;
  }

  function buildRiddle(r, solvedKey) {
    var box = el('div', 'hw-riddle');
    box.appendChild(el('p', 'hw-riddle-q', r.question || ''));
    var form = el('form', 'hw-form');
    var input = document.createElement('input');
    input.type = 'text';
    input.className = 'hw-input';
    input.placeholder = r.placeholder || 'Ta réponse';
    input.setAttribute('aria-label', 'Ta réponse à l\'énigme');
    input.autocomplete = 'off';
    var btn = el('button', 'btn btn-hw', 'Vérifier');
    btn.type = 'submit';
    form.appendChild(input);
    form.appendChild(btn);
    box.appendChild(form);
    var out = el('div', 'hw-result');
    out.setAttribute('aria-live', 'polite');
    box.appendChild(out);
    function showWin(celebrate) {
      form.remove();
      out.innerHTML = '';
      out.appendChild(el('p', 'hw-win-title', r.winTitle || '100 points pour Gryffondor !'));
      out.appendChild(el('p', 'hw-win', r.reward || ''));
      out.classList.add('win');
      if (celebrate) {
        var rr = out.getBoundingClientRect();
        burst(rr.left + rr.width / 2, rr.top + 20, 22, 150);
      }
    }
    if (seen[solvedKey]) { showWin(false); return box; }
    var answers = (r.answers || []).map(norm);
    var raw = r.answers || [];
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = norm(input.value);
      var ok = v && (answers.some(function (a) { return a && (v === a || (' ' + v + ' ').indexOf(' ' + a + ' ') !== -1); }) ||
        raw.some(function (a) { return /[^\x00-\x7F]/.test(a) && !/[a-zà-ÿœ]/i.test(a) && input.value.indexOf(a) !== -1; }));
      out.innerHTML = '';
      if (ok) {
        markSeen(solvedKey);
        showWin(true);
      } else {
        out.appendChild(el('p', 'hw-try', r.retry || 'Le Choixpeau fronce les sourcils… Réessaie.'));
        if (canAnimate) form.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(0)' }], { duration: 360 });
      }
    });
    return box;
  }

  /* ---------------- Carte ---------------- */
  var modal = document.getElementById('modal');
  var card = document.getElementById('card');
  var blocksEl = document.getElementById('blocks');
  var lastBtn = null;
  var isOpen = false;
  var busy = false;

  function fillCard(n, late) {
    var data = cardOf(n);
    cardDay = n;
    document.getElementById('card-sticker').innerHTML =
      '<span class="stk" style="' + cssVars(n) + '--rot:0deg">' + svgFor(n) + '</span>';
    document.getElementById('card-date').textContent = dayLabel(n);
    document.getElementById('card-title').textContent = data.title;
    card.classList.toggle('late', !!late);
    blocksEl.innerHTML = '';
    var i = 0;
    (data.blocks || []).forEach(function (b) {
      var node = buildBlock(b);
      if (node) { node.style.setProperty('--i', i++); blocksEl.appendChild(node); }
    });
    if (CFG.signature) {
      var sig = el('p', 'signature', CFG.signature);
      sig.style.setProperty('--i', i);
      blocksEl.appendChild(sig);
    }
    document.getElementById('card-inner').scrollTop = 0;
  }

  function originFor(btn) {
    var r = btn.getBoundingClientRect();
    var c = card.getBoundingClientRect();
    return { x: r.left + r.width / 2 - c.left, y: r.top + r.height / 2 - c.top, cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
  }

  function showModal() {
    modal.hidden = false;
    document.body.classList.add('noscroll');
    void modal.offsetWidth;
    modal.classList.add('show');
  }

  function openCard(n, btn) {
    if (isOpen || busy) return;
    isOpen = true;
    lastBtn = btn;
    var first = !opened.has(n);
    if (first) { opened.add(n); saveOpened(Array.from(opened)); }

    if (first && fancy) {
      // Première ouverture : l'autocollant se décolle, puis la carte éclate au centre
      busy = true;
      fillCard(n, true);
      card.style.opacity = '0';
      showModal();
      peel(btn, n);
      setTimeout(function () {
        card.style.opacity = '';
        card.style.transformOrigin = '50% 50%';
        card.animate([
          { transform: 'scale(0.3) rotate(-8deg)', opacity: 0 },
          { offset: 0.65, transform: 'scale(1.05) rotate(1.5deg)', opacity: 1 },
          { transform: 'scale(1) rotate(0deg)', opacity: 1 }
        ], { duration: 600, easing: 'cubic-bezier(.2,.9,.3,1)' });
        var cx = window.innerWidth / 2, cy = window.innerHeight / 2;
        wave(cx, cy);
        burst(cx, cy, 30, Math.min(window.innerWidth, 420) * 0.55);
        refreshCell(n);
        renderMystery();
        setTimeout(function () { busy = false; }, 500);
      }, 700);
    } else {
      // Réouverture : la carte grandit depuis sa case
      fillCard(n, false);
      showModal();
      if (canAnimate && reduceMotion) {
        card.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
      } else if (canAnimate) {
        var o = originFor(btn);
        card.style.transformOrigin = o.x + 'px ' + o.y + 'px';
        card.animate(
          [{ transform: 'scale(0.12) rotate(-8deg)', opacity: 0 }, { transform: 'scale(1) rotate(0deg)', opacity: 1 }],
          { duration: 480, easing: 'cubic-bezier(.2,1.15,.3,1)' }
        );
      }
      if (first) { refreshCell(n); renderMystery(); }
    }
    document.getElementById('card-x').focus({ preventScroll: true });
  }

  function closeCard() {
    if (!isOpen || busy) return;
    isOpen = false;
    modal.classList.remove('show');
    var done = function () {
      modal.hidden = true;
      blocksEl.innerHTML = '';
      document.body.classList.remove('noscroll');
      card.style.transformOrigin = '';
      if (lastBtn) lastBtn.focus({ preventScroll: true });
    };
    if (canAnimate && reduceMotion) {
      var fade = card.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' });
      fade.onfinish = function () { fade.cancel(); done(); };
    } else if (canAnimate && lastBtn) {
      var o = originFor(lastBtn);
      card.style.transformOrigin = o.x + 'px ' + o.y + 'px';
      var anim = card.animate(
        [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(0.12) rotate(6deg)', opacity: 0 }],
        { duration: 280, easing: 'ease-in', fill: 'forwards' }
      );
      anim.onfinish = function () { anim.cancel(); done(); };
    } else {
      done();
    }
  }

  /* ---------------- Événements ---------------- */
  grid.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.cell') : null;
    if (!btn) return;
    var n = parseInt(btn.dataset.n, 10);
    if (n > currentDay()) {
      btn.classList.remove('shake');
      void btn.offsetWidth;
      btn.classList.add('shake');
      toast('Cette case s\'ouvre le ' + dayLabel(n).toLowerCase() + ', à minuit.');
      if (navigator.vibrate) { try { navigator.vibrate(40); } catch (err) { /* ignoré */ } }
      return;
    }
    openCard(n, btn);
  });
  grid.addEventListener('animationend', function (e) {
    if (e.animationName === 'shake') e.target.classList.remove('shake');
  });

  document.getElementById('card-x').addEventListener('click', closeCard);
  document.getElementById('card-close').addEventListener('click', closeCard);
  document.getElementById('scrim').addEventListener('click', closeCard);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (story) { story.close(); return; }
    if (sheet) { closeSheet(); return; }
    closeCard();
  });

  /* ---------------- Décor du fond ---------------- */
  function buildDecor() {
    var bg = document.getElementById('bg');
    var seed = 11;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    var kinds = [
      { vb: '0 0 20 20', d: SPARK, c: '#E2B04A' },
      { vb: '0 0 20 20', d: SPARK, c: '#F7EBDD' },
      { vb: '0 0 120 120', d: HEART, c: '#C8102E' },
      { vb: '0 0 20 20', d: SPARK, c: '#E2B04A' },
      { vb: '0 0 120 120', d: HEART, c: '#F2A7B0' },
      { vb: '0 0 120 120', d: CIRCLE, c: '#E2B04A' }
    ];
    var i, k, size, holder;
    for (i = 0; i < 26; i++) {
      k = kinds[i % kinds.length];
      size = (k.d === CIRCLE ? 4 : 8) + rnd() * (k.d === CIRCLE ? 4 : 14);
      holder = document.createElement('div');
      holder.className = 'twinkle';
      holder.style.left = (rnd() * 97) + '%';
      holder.style.top = (rnd() * 97) + '%';
      holder.style.width = size + 'px';
      holder.style.height = size + 'px';
      holder.style.animationDelay = (-rnd() * 6) + 's';
      holder.style.animationDuration = (3 + rnd() * 4) + 's';
      holder.innerHTML = '<svg viewBox="' + k.vb + '" width="100%" height="100%"><path d="' + k.d + '" fill="' + k.c + '"/></svg>';
      bg.appendChild(holder);
    }
    // quelques petits cœurs qui montent doucement
    for (i = 0; i < 7; i++) {
      size = 10 + rnd() * 12;
      holder = document.createElement('div');
      holder.className = 'floater';
      holder.style.left = (5 + rnd() * 90) + '%';
      holder.style.width = size + 'px';
      holder.style.height = size + 'px';
      var dur = 18 + rnd() * 12;
      holder.style.animationDuration = dur + 's';
      holder.style.animationDelay = (-rnd() * dur) + 's';
      holder.innerHTML = '<svg viewBox="0 0 120 120" width="100%" height="100%"><path d="' + HEART + '" fill="' + (i % 2 ? '#F2A7B0' : '#C8102E') + '"/></svg>';
      bg.appendChild(holder);
    }
  }

  /* ---------------- Démarrage ---------------- */
  document.getElementById('title-1').textContent = CFG.title || '';
  document.getElementById('title-2').textContent = CFG.subtitle || '';
  buildDecor();
  renderGrid();
  renderMystery();
  updateCountdown();

  var lastDay = currentDay();
  function tick() {
    var d = currentDay();
    if (d !== lastDay) {
      lastDay = d;
      renderGrid();
      toast('Une nouvelle case vient de s\'ouvrir.');
    }
    updateCountdown();
  }
  setInterval(tick, 20000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
})();
