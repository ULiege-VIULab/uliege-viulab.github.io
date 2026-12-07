/* Interactive radar plot (same design as the paper figure). Hover/tap a legend item or a polygon to highlight a model; ViFCLIP softly glows. */
(function () {
  var root = document.getElementById('radar-demo');
  if (!root) return;
  var NS = 'http://www.w3.org/2000/svg';
  var AX = [
    ['MSRVTT (R@1)', 'c'], ['DiDeMo (R@1)', 'c'], ['MSVD (R@1)', 'c'], ['LSMDC (R@1)', 'c'], ['CRB-G (R@1)', 'c'],
    ['CRB-S (R@1)', 's'], ['VDC-O (R@1)', 's'], ['CRB-T (R@1)', 't'], ['CMRB (R@10)', 't'],
    ['DREAM-E (R@1)', 'p'], ['LoVR-TH (R@10)', 'p'], ['PEV-K (R@1)', 'p']
  ];
  var G = {
    c: { arc: '#2457b0', txt: '#1d3f80', name: 'Coarse-grained' },
    s: { arc: '#1f7a4a', txt: '#17583a', name: 'Fine-grained: Spatial' },
    t: { arc: '#9b4fb0', txt: '#5b2a7a', name: 'Fine-grained: Temporal' },
    p: { arc: '#b5651d', txt: '#7a3e12', name: 'Fine-grained: Partially Relevant' }
  };
  var M = [
    { id: 'CLIP4Clip', label: 'CLIP4Clip', col: '#7f7f7f' },
    { id: 'ViCLIP-L', label: 'ViCLIP-L', col: '#e377c2' },
    { id: 'VideoCLIP-XL', label: 'VideoCLIP-XL', col: '#8c564b' },
    { id: 'UMT-L', label: 'UMT-L', col: '#9467bd' },
    { id: 'LanguageBind', label: 'LanguageBind', col: '#d62728' },
    { id: 'InternVideo2-1B', label: 'InternVideo2-1B', col: '#2ca02c' },
    { id: 'LongViCLIP-L', label: 'LongViCLIP', col: '#ff7f0e' },
    { id: 'ViFCLIP-L', label: 'ViFCLIP', col: '#1f77b4' }
  ];
  var DATA = {"CLIP4Clip": [32.8, 29.7, 40.3, 16.7, 50.7, 49.6, 62.3, 30.4, 27.6, 19.8, 34.8, 17.9], "ViCLIP-L": [38.4, 32.8, 51.0, 19.1, 45.0, 44.3, 54.0, 35.6, 23.4, 24.1, 21.3, 7.7], "VideoCLIP-XL": [43.9, 40.4, 53.5, 20.7, 82.9, 84.0, 72.9, 48.7, 27.3, 26.7, 43.7, 22.7], "UMT-L": [32.9, 31.3, 46.0, 17.8, 44.8, 44.1, 57.2, 34.0, 32.6, 21.4, 23.3, 4.0], "LanguageBind": [47.8, 40.1, 55.0, 20.4, 71.5, 71.3, 76.8, 46.2, 30.2, 28.8, 42.6, 30.3], "InternVideo2-1B": [45.1, 42.8, 58.2, 24.2, 58.7, 57.4, 64.2, 46.7, 36.0, 24.3, 30.6, 2.7], "LongViCLIP-L": [46.9, 52.5, 57.2, 24.3, 88.1, 87.8, 82.3, 60.8, 32.4, 34.1, 48.9, 20.8], "ViFCLIP-L": [48.8, 56.3, 58.1, 25.7, 91.5, 90.9, 83.1, 62.1, 34.2, 38.7, 60.7, 8.4]};
  var CX = 505, CY = 440, R = 215, SC = 0.96, N = AX.length;
  var SERIF = '"LM Roman","Latin Modern Roman","CMU Serif",Georgia,"Times New Roman",serif';

  function mk(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function pt(i, r) { var a = i * 2 * Math.PI / N; return [CX + r * Math.sin(a), CY - r * Math.cos(a)]; }
  // Same per-benchmark range as the paper script (benchmark_ranges): base = floor(min) - 1, upper = ceil(max), lower = base - 0.5 * (upper - base).
  var RNG = AX.map(function (_, i) {
    var v = M.map(function (m) { return DATA[m.id][i]; });
    var base = Math.floor(Math.min.apply(null, v)) - 1, up = Math.ceil(Math.max.apply(null, v));
    return [base - 0.5 * (up - base), up];
  });
  function rad(mid, i) { return R * (DATA[mid][i] - RNG[i][0]) / (RNG[i][1] - RNG[i][0]); }

  root.classList.add('rdr');
  var legend = document.createElement('div'); legend.className = 'rdr-legend'; root.appendChild(legend);
  var wrap = document.createElement('div'); wrap.className = 'rdr-wrap'; root.appendChild(wrap);
  var svg = mk('svg', { viewBox: '0 65 1010 770', role: 'img', 'aria-label': 'Radar chart of zero-shot retrieval results across 12 benchmarks' }, wrap);
  var tip = document.createElement('div'); tip.className = 'rdr-tip'; wrap.appendChild(tip);

  var defs = mk('defs', {}, svg);
  var f = mk('filter', { id: 'rdr-glow', x: '-20%', y: '-20%', width: '140%', height: '140%' }, defs);
  mk('feGaussianBlur', { stdDeviation: '5' }, f);

  // grid
  var grid = mk('g', {}, svg);
  [0.25, 0.5, 0.75].forEach(function (k) { mk('circle', { cx: CX, cy: CY, r: R * k, fill: 'none', stroke: '#c8ccd2', 'stroke-width': 1 }, grid); });
  mk('circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: '#8a8f98', 'stroke-width': 1.2 }, grid);
  for (var i = 0; i < N; i++) { var p = pt(i, R); mk('line', { x1: CX, y1: CY, x2: p[0], y2: p[1], stroke: '#d3d6db', 'stroke-width': 1 }, grid); }

  // polygons
  var layers = {};
  M.forEach(function (m, mi) {
    var g = mk('g', { 'class': 'rdr-m', 'data-id': m.id }, svg);
    layers[m.id] = g;
    var pts = AX.map(function (_, i) { var p = pt(i, rad(m.id, i)); return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
    if (m.id === 'ViFCLIP-L') mk('polygon', { points: pts, fill: 'none', stroke: m.col, 'stroke-width': 6, 'stroke-linejoin': 'round', filter: 'url(#rdr-glow)', 'class': 'rdr-glow' }, g);
    mk('polygon', { points: pts, fill: m.col, 'fill-opacity': 0.15, stroke: m.col, 'stroke-width': 1.7, 'stroke-linejoin': 'round', 'class': 'rdr-poly', pathLength: 1 }, g);
    AX.forEach(function (a, i) {
      var p = pt(i, rad(m.id, i));
      var c = mk('circle', { cx: p[0], cy: p[1], r: 2.6, fill: m.col, 'class': 'rdr-dot' }, g);
      var h = mk('circle', { cx: p[0], cy: p[1], r: 9, fill: 'transparent', 'class': 'rdr-hit' }, g);
      h.addEventListener('mouseenter', function (e) { showTip(m, i, p); setHL(m.id); });
      h.addEventListener('mouseleave', function () { tip.style.opacity = 0; setHL(null); });
    });
  });

  // group arcs, axis labels, group titles
  var deco = mk('g', {}, svg);
  var groups = { c: [0, 4], s: [5, 6], t: [7, 8], p: [9, 11] };
  Object.keys(groups).forEach(function (g) {
    var a0 = (groups[g][0] * 30 - 13.5) * Math.PI / 180, a1 = (groups[g][1] * 30 + 13.5) * Math.PI / 180, r = R * 1.025;
    var x0 = CX + r * Math.sin(a0), y0 = CY - r * Math.cos(a0), x1 = CX + r * Math.sin(a1), y1 = CY - r * Math.cos(a1);
    var large = (a1 - a0) > Math.PI ? 1 : 0;
    mk('path', { d: 'M' + x0 + ' ' + y0 + ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1 + ' ' + y1, fill: 'none', stroke: G[g].arc, 'stroke-width': 4.5 }, deco);
  });
  AX.forEach(function (a, i) {
    var th = i * 30, p = pt(i, R * 1.10), left = th > 180;
    var t = mk('text', { x: p[0], y: p[1], fill: G[a[1]].txt, 'font-size': 19.5, 'font-weight': 400, 'font-family': SERIF, 'dominant-baseline': 'central',
      'text-anchor': left ? 'end' : 'start', transform: 'rotate(' + (left ? th + 90 : th - 90) + ' ' + p[0] + ' ' + p[1] + ')' }, deco);
    t.textContent = a[0];
  });
  [['p', 4, 118, 'start', 'Fine-grained:'], ['p', 4, 146, 'start', 'Partially Relevant'], ['c', 772, 160, 'start'], ['t', 8, 700, 'start'], ['s', 655, 810, 'start']].forEach(function (g) {
    var t = mk('text', { x: g[1], y: g[2], fill: G[g[0]].txt, 'font-size': 25, 'font-weight': 700, 'font-family': SERIF, 'text-anchor': g[3] }, deco);
    t.textContent = g[4] || G[g[0]].name;
  });

  // legend
  M.forEach(function (m) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'rdr-item'; b.setAttribute('data-id', m.id);
    b.innerHTML = '<i style="background:' + m.col + '"></i>' + m.label;
    b.addEventListener('mouseenter', function () { setHL(m.id); }); b.addEventListener('mouseleave', function () { setHL(pinned); });
    b.addEventListener('focus', function () { setHL(m.id); }); b.addEventListener('blur', function () { setHL(pinned); });
    b.addEventListener('click', function () { pinned = pinned === m.id ? null : m.id; setHL(pinned); });
    legend.appendChild(b);
  });
  var pinned = null;
  function setHL(id) {
    wrap.classList.toggle('has-hl', !!id);
    legend.classList.toggle('has-hl', !!id);
    M.forEach(function (m) { layers[m.id].classList.toggle('hl', m.id === id); });
    [].forEach.call(legend.children, function (b) { b.classList.toggle('hl', b.getAttribute('data-id') === id); });
  }
  function showTip(m, i, p) {
    var box = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal, s = box.width / vb.width;
    tip.innerHTML = '<b style="color:' + m.col + '">' + m.label + '</b> &middot; ' + AX[i][0].replace(/ \(.*/, '') + '<br><span>' + DATA[m.id][i].toFixed(1) + ' ' + (AX[i][0].indexOf('R@10)') > -1 ? 'R@10' : 'R@1') + '</span>';
    tip.style.left = (p[0] * s) + 'px'; tip.style.top = ((p[1] - vb.y) * s - 10) + 'px'; tip.style.opacity = 1;
  }

  // draw-in once when scrolled into view
  var polys = svg.querySelectorAll('.rdr-poly');
  function play() { svg.classList.add('rdr-in'); }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { play(); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(svg);
  } else play();
})();
