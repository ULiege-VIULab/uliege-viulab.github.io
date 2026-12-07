/* Interactive MaxSim routing demo. Reads window.MAXSIM_DATA (static/js/maxsim-data.js) and renders into #maxsim-demo.
   The routing is NOT scripted: for every subcaption the token with the highest cosine similarity (argmax over the 8 frame tokens and the
   2 registers) is drawn as the target, exactly the MaxSim rule of the subcaption loss. */
(function () {
  'use strict';
  var D = window.MAXSIM_DATA;
  var root = document.getElementById('maxsim-demo');
  if (!D || !root) return;

  var NF = D.numFrames, NR = D.numRegisters, NT = NF + NR;
  var SVGNS = 'http://www.w3.org/2000/svg';
  var state = { v: 0, s: 0 };
  var refs = {};

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function argmax(a) { var b = 0; for (var i = 1; i < a.length; i++) if (a[i] > a[b]) b = i; return b; }
  function isReg(t) { return t >= NF; }
  function sym(t) { return isReg(t) ? 'r<sub>' + (t - NF + 1) + '</sub>' : 'f<sub>' + (t + 1) + '</sub>'; }
  function symText(t) { return isReg(t) ? 'r' + (t - NF + 1) : 'f' + (t + 1); }
  function f2(x) { return x.toFixed(2); }
  function video() { return D.videos[state.v]; }
  function sub() { return video().subcaptions[state.s]; }
  function positives(v) { return v.subcaptions.filter(function (s) { return s.kind !== 'negative'; }); }
  // menu labels: s1..sN for the positives (same video), n1..nM for the negatives (other videos)
  function labelHTML(i) {
    var v = video(), np = positives(v).length;
    return v.subcaptions[i].kind === 'negative' ? 'n<sub>' + (i - np + 1) + '</sub>' : 's<sub>' + (i + 1) + '</sub>';
  }
  function labelText(i) { return labelHTML(i).replace(/<\/?sub>/g, ''); }

  /* ---------- build ---------- */
  function build() {
    root.innerHTML = '';
    root.classList.add('msd', 'has-sel');
    root.appendChild(el('p', 'msd-hint', 'Pick a video and a subcaption. The arrow goes to the token with the highest cosine similarity (the number in each token).'));

    var vbar = el('div', 'msd-videos');
    vbar.setAttribute('role', 'group');
    vbar.setAttribute('aria-label', 'Example video');
    refs.vbtns = D.videos.map(function (v, i) {
      var b = el('button', 'msd-video');
      b.type = 'button';
      b.innerHTML = '<img alt="" loading="lazy" src="' + esc(v.thumb || v.frames[Math.floor(NF / 2)]) + '">' +
        '<span class="msd-video-title">' + esc(v.title) + '</span>';
      b.addEventListener('click', function () { selectVideo(i); });
      vbar.appendChild(b);
      return b;
    });
    root.appendChild(vbar);

    refs.main = el('div', 'msd-main');   // left: subcaption menu, right: tokens + selected subcaption
    refs.menu = el('div', 'msd-menu');
    refs.main.appendChild(refs.menu);
    root.appendChild(refs.main);

    refs.stage = el('div', 'msd-stage');
    refs.board = el('div', 'msd-board');
    refs.framePanel = el('div', 'msd-panel msd-panel-frames');
    refs.framePanel.appendChild(el('h4', 'msd-panel-title', 'Video frames and frame tokens'));
    refs.frameCells = el('div', 'msd-cells');
    refs.framePanel.appendChild(refs.frameCells);
    refs.regPanel = el('div', 'msd-panel msd-panel-regs');
    refs.regPanel.appendChild(el('h4', 'msd-panel-title', 'Register tokens'));
    refs.regCells = el('div', 'msd-cells');
    refs.regPanel.appendChild(refs.regCells);
    refs.board.appendChild(refs.framePanel);
    refs.board.appendChild(refs.regPanel);

    refs.card = el('div', 'msd-card');
    refs.card.setAttribute('aria-live', 'polite');
    refs.badge = el('div', 'msd-badge');
    refs.text = el('p', 'msd-card-text');
    refs.note = el('p', 'msd-card-note');
    refs.card.appendChild(refs.badge);
    refs.card.appendChild(refs.text);
    refs.card.appendChild(refs.note);

    refs.svg = document.createElementNS(SVGNS, 'svg');
    refs.svg.setAttribute('class', 'msd-wire');
    refs.svg.setAttribute('aria-hidden', 'true');
    refs.line = document.createElementNS(SVGNS, 'path');
    refs.line.setAttribute('class', 'line');
    refs.line.setAttribute('pathLength', '1');
    refs.head = document.createElementNS(SVGNS, 'path');
    refs.head.setAttribute('class', 'head');
    refs.svg.appendChild(refs.line);
    refs.svg.appendChild(refs.head);

    refs.stage.appendChild(refs.board);
    refs.stage.appendChild(refs.card);
    refs.stage.appendChild(refs.svg);
    refs.main.appendChild(refs.stage);

    refs.cells = [];
    for (var t = 0; t < NT; t++) {
      var cell = el('div', 'msd-cell ' + (isReg(t) ? 'msd-cell-reg' : 'msd-cell-frame'));
      if (!isReg(t)) {
        var th = el('div', 'msd-thumb');
        var im = el('img');
        im.alt = 'Frame ' + (t + 1);
        im.loading = 'lazy';
        th.appendChild(im);
        cell.appendChild(th);
        cell.appendChild(el('div', 'msd-arrow'));
        cell.thumb = im;
      }
      var tok = el('div', 'msd-tok');
      tok.innerHTML = '<span class="msd-tok-sym">' + sym(t) + '</span><span class="msd-tok-cos"></span><span class="msd-tok-bar"></span>';
      cell.appendChild(tok);
      cell.tok = tok;
      (isReg(t) ? refs.regCells : refs.frameCells).appendChild(cell);
      refs.cells.push(cell);
    }

    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(function () { drawWire(false); }).observe(refs.stage);
    window.addEventListener('resize', function () { drawWire(false); });
    root.addEventListener('keydown', onKey);
  }

  /* ---------- per-video content ---------- */
  function renderVideo() {
    var v = video();
    refs.vbtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === state.v ? 'true' : 'false'); });
    for (var t = 0; t < NF; t++) refs.cells[t].thumb.src = v.frames[t];

    // compact menu: one chip per subcaption, the text is shown in the card below the tokens
    refs.menu.innerHTML = '';
    refs.items = [];
    [['pos', 'Positives', 'same video', function (s) { return s.kind !== 'negative'; }],
     ['neg', 'Negatives', 'other video', function (s) { return s.kind === 'negative'; }]].forEach(function (g) {
      var group = el('div', 'msd-group ' + g[0]);
      group.setAttribute('role', 'group');
      group.setAttribute('aria-label', g[1] + ' (' + g[2] + ')');
      group.appendChild(el('span', 'msd-group-title', g[1] + ' <small>(' + g[2] + ')</small>'));
      v.subcaptions.forEach(function (s, i) {
        if (!g[3](s)) return;
        var b = el('button', 'msd-chip');
        b.type = 'button';
        b.innerHTML = labelHTML(i);
        b.setAttribute('aria-label', 'Subcaption ' + labelText(i));
        b.addEventListener('click', function () { selectSub(i); });
        group.appendChild(b);
        refs.items[i] = b;
      });
      refs.menu.appendChild(group);
    });
  }

  /* ---------- selected subcaption ---------- */
  function renderSub(animate) {
    var v = video(), s = sub(), win = argmax(s.sims);
    var lo = Math.min.apply(null, s.sims), hi = Math.max.apply(null, s.sims);

    refs.items.forEach(function (b, i) { if (b) b.setAttribute('aria-pressed', i === state.s ? 'true' : 'false'); });
    refs.cells.forEach(function (c, t) {
      c.classList.toggle('is-win', t === win);
      c.tok.querySelector('.msd-tok-cos').textContent = f2(s.sims[t]);
      c.tok.querySelector('.msd-tok-bar').style.width = (hi > lo ? ((s.sims[t] - lo) / (hi - lo)) * 100 : 0) + '%';
    });

    var neg = s.kind === 'negative';
    refs.card.classList.toggle('is-neg', neg);
    refs.badge.innerHTML = labelHTML(state.s);
    refs.text.textContent = s.text;

    // same short captions as the paper figure; the arrow itself shows the target token
    var note, cls;
    if (neg) { cls = isReg(win) ? 'is-reg' : 'is-neg'; note = 'Comes from another video: not relevant to any frame'; }
    else if (isReg(win)) { cls = 'is-reg'; note = 'Spans several moments: not assignable to a single frame token'; }
    else { cls = 'is-frame'; note = 'Matches frame ' + (win + 1) + ' only'; }
    refs.note.className = 'msd-card-note ' + cls;
    refs.note.textContent = note;

    refs.svg.setAttribute('class', 'msd-wire ' + (isReg(win) ? 'is-reg' : 'is-frame'));
    drawWire(animate);
  }

  function drawWire(animate) {
    if (!refs.stage || !refs.cells) return;
    var s = sub(), win = argmax(s.sims);
    var sr = refs.stage.getBoundingClientRect();
    if (!sr.width) return;  // hidden tab: redrawn by the ResizeObserver when it becomes visible
    var tr = refs.cells[win].tok.getBoundingClientRect(), br = refs.badge.getBoundingClientRect();
    var xt = tr.left + tr.width / 2 - sr.left, yt = tr.bottom - sr.top + 7;
    var xs = br.left + br.width / 2 - sr.left, ys = br.top - sr.top;
    var ym = yt + Math.max(14, (ys - yt) * 0.5);
    var dx = xt - xs, d;
    if (Math.abs(dx) < 3) {
      d = 'M' + xs + ' ' + ys + ' V' + yt;
    } else {
      var r = Math.min(12, Math.abs(dx) / 2, ys - ym), sg = dx > 0 ? 1 : -1;
      d = 'M' + xs + ' ' + ys + ' V' + (ym + r) + ' Q' + xs + ' ' + ym + ' ' + (xs + sg * r) + ' ' + ym +
        ' H' + (xt - sg * r) + ' Q' + xt + ' ' + ym + ' ' + xt + ' ' + (ym - r) + ' V' + yt;
    }
    refs.svg.setAttribute('viewBox', '0 0 ' + sr.width + ' ' + sr.height);
    refs.line.setAttribute('d', d);
    refs.head.setAttribute('d', 'M' + (xt - 6) + ' ' + (yt + 9) + ' L' + xt + ' ' + (yt - 1) + ' L' + (xt + 6) + ' ' + (yt + 9) + ' Z');
    refs.svg.classList.remove('is-anim');
    if (animate) { void refs.svg.getBoundingClientRect(); refs.svg.classList.add('is-anim'); }
  }

  /* ---------- interaction ---------- */
  function selectVideo(i) {
    state.v = i; state.s = 0;
    renderVideo(); renderSub(true);
  }
  function selectSub(i, focus) {
    state.s = i;
    renderSub(true);
    if (focus && refs.items[i]) refs.items[i].focus();
  }
  function onKey(e) {
    if (!e.target.classList || !e.target.classList.contains('msd-chip')) return;
    var n = video().subcaptions.length, i = state.s;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') i = (i + 1) % n;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') i = (i - 1 + n) % n;
    else return;
    e.preventDefault();
    selectSub(i, true);
  }

  build();
  renderVideo();
  renderSub(false);
  // first paint of the wire happens once fonts/images have settled the layout
  window.addEventListener('load', function () { drawWire(false); });
})();
