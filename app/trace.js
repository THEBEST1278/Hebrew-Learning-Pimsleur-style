// Tracing: a square to write in, which checks each stroke as it is drawn. It knows nothing about any
// language, lesson or schedule; it is given strokes and says how the writing went.
//
//   const pad = TRACE.mount(el, options)      puts a pad in el (which sets its width)
//     medians   – one per stroke, in writing order: the line the brush follows, [[x, y], …]
//     strokes   – optional, one per stroke: its outline as an SVG path. Without it the median is drawn thick.
//     box       – the coordinates: { w, h, top, up }. `up`: y grows upwards and `top` is the y of the top
//                 edge; otherwise y grows downwards from `top`. Default: Make Me a Hanzi / Hanzi Writer data.
//     width     – how thick a stroke without an outline is drawn
//     only      – the strokes to write, as indexes (one part of a character); all of them when left out
//     done      – strokes already there, drawn as finished ink
//     guide     – 'full' (the shape to trace), 'faint' (barely visible) or 'none' (from memory)
//     hintAfter – misses on one stroke before it is shown
//     grid      – false for no centre lines
//     accept(points, index)                a last say on a stroke found right, given what was drawn (in a
//                                          1024-wide box, y down): false makes it a miss (look-alike letters)
//     onStroke({ index, left })            a stroke was right
//     onMiss({ index, misses })            a stroke was wrong (misses: on this stroke)
//     onDone({ misses, hints, strokes })   all written. hints: how many strokes had to be shown
//   pad.demo()     plays the strokes in order, then clears them (a promise). Drawing stops it.
//   pad.hint()     shows the next stroke; it counts in `hints`
//   pad.destroy()  removes the pad
//
// Letters with no stroke order to teach use the other pad, which looks at the finished shape:
//
//   const pad = TRACE.shape(el, options)
//     d         – the letter's outline, an SVG path in a 1000 x 1000 box
//     k         – its middle line: one list of x, y, x, y … per part, in a 100 x 100 box
//     w         – how thick the letter is
//     guide     – 'full' or 'none', as above
//     same      – other shapes that count as right too
//     others    – [{ t, k }]: the other letters, to notice when one of them was written instead
//     onLift(r) a line was drawn. Tracing: r = { ok, spill }; from memory: nothing is judged until check()
//   pad.check()   judges what was written from memory: { ok, like }
//   pad.clear() · pad.compare() lays the right shape under the ink · pad.empty() · pad.destroy()
//
// The tracing pad is from Learn Thai by Ear, Copyright (c) 2026 NewhopeLaw, CC BY-SA 4.0
// (https://github.com/newhopelaw/learn-thai); the shape pad was added in this course.
// Styles: .trace in app/style.css. Checked by tools/check_write.js.
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const HANZI = { w: 1024, h: 1024, top: 900, up: true };
  const N = 32; // points a line is compared at

  // ---------- geometry (all in a 1024-wide box, y down) ----------
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const lengthOf = pts => pts.reduce((n, p, i) => (i ? n + dist(p, pts[i - 1]) : 0), 0);
  // The same line as n points, evenly spaced along it.
  function resample(pts, n = N) {
    const total = lengthOf(pts);
    if (!total) return Array.from({ length: n }, () => pts[0]);
    const out = [pts[0]];
    let i = 1, from = pts[0], gone = 0;
    for (let k = 1; k < n - 1; k++) {
      const want = (total * k) / (n - 1);
      while (i < pts.length - 1 && gone + dist(from, pts[i]) < want) { gone += dist(from, pts[i]); from = pts[i++]; }
      const d = dist(from, pts[i]) || 1, t = Math.min(1, (want - gone) / d);
      from = [from[0] + (pts[i][0] - from[0]) * t, from[1] + (pts[i][1] - from[1]) * t];
      gone = want;
      out.push(from);
    }
    out.push(pts[pts.length - 1]);
    return out;
  }
  // Without the shake of a hand, which makes a line longer than it is.
  const steady = pts => { const out = [pts[0]]; for (const p of pts) if (dist(p, out[out.length - 1]) > 28) out.push(p); if (out.length < 2) out.push(pts[pts.length - 1]); return out; };
  const centre = pts => [0, 1].map(k => pts.reduce((n, p) => n + p[k], 0) / pts.length);
  function extent(pts) {
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    return Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  }
  // Mean distance between two lines walked in order from start to end. A little slack along the way
  // (one may linger where the other doesn't), but never enough to match a line drawn backwards.
  function walk(a, b, slack = 4) {
    let prev = new Array(N).fill(Infinity), steps = new Array(N).fill(0);
    for (let i = 0; i < N; i++) {
      const cur = new Array(N).fill(Infinity), st = new Array(N).fill(0);
      for (let j = Math.max(0, i - slack); j <= Math.min(N - 1, i + slack); j++) {
        const d = dist(a[i], b[j]);
        if (!i && !j) { cur[j] = d; st[j] = 1; continue; }
        const from = [[prev[j], steps[j]], [j ? cur[j - 1] : Infinity, j ? st[j - 1] : 0], [j ? prev[j - 1] : Infinity, j ? steps[j - 1] : 0]];
        const best = from.reduce((x, y) => (y[0] < x[0] ? y : x));
        cur[j] = best[0] + d; st[j] = best[1] + 1;
      }
      prev = cur; steps = st;
    }
    return prev[N - 1] / steps[N - 1];
  }
  // How a drawn line compares with a stroke: { ok, off } (off: how far away it is, for telling strokes apart).
  function compare(drawn, median, loose) {
    const long = lengthOf(median), size = extent(median), got = lengthOf(steady(drawn));
    const a = resample(drawn), b = resample(median);
    const off = walk(a, b);
    const place = loose ? 190 : 130; // from memory there is nothing to line it up with
    if (long < 260 && got < 60) return { ok: dist(centre(a), centre(b)) < place, off }; // a dot, tapped
    if (off > place) return { ok: false, off };
    if (got < long * 0.45 - 20 || got > long * 1.8 + 110) return { ok: false, off };
    // The shape by itself, wherever it was put.
    const ca = centre(a), cb = centre(b), move = (p, c) => [p[0] - c[0], p[1] - c[1]];
    const shape = walk(a.map(p => move(p, ca)), b.map(p => move(p, cb)));
    if (shape > Math.max(50, size * 0.2)) return { ok: false, off };
    // From start to end it must head the same way (a loop, which ends where it began, has no such heading).
    const u = move(a[N - 1], a[0]), v = move(b[N - 1], b[0]), lu = Math.hypot(...u), lv = Math.hypot(...v);
    if (lv > size * 0.5 && (lu < 1 || (u[0] * v[0] + u[1] * v[1]) / (lu * lv) < (long < 260 ? 0.35 : 0.72))) return { ok: false, off };
    return { ok: true, off };
  }
  // Is `drawn` the stroke `next` of those still to write? Not when it fits a later one clearly better.
  function judge(drawn, medians, todo, loose) {
    const r = compare(drawn, medians[todo[0]], loose);
    if (!r.ok) return false;
    return !todo.slice(1).some(k => { const o = compare(drawn, medians[k], loose); return o.ok && o.off < r.off * 0.55 && r.off > 45; });
  }

  // ---------- the pad ----------
  let uid = 0;
  const make = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    parent?.appendChild(e);
    return e;
  };
  const line = pts => 'M' + pts.map(p => p.map(n => Math.round(n * 10) / 10).join(' ')).join('L');

  function mount(el, opt) {
    const box = { ...HANZI, ...(opt.box || {}) };
    const k = 1024 / box.w, H = box.h * k;
    const flat = ([x, y]) => [x * k, (box.up ? box.top - y : y - box.top) * k];
    const medians = opt.medians.map(m => m.map(flat));
    const outline = opt.strokes;
    const place = `scale(${k} ${box.up ? -k : k}) translate(0 ${-box.top})`;
    const only = opt.only || medians.map((_, i) => i);
    const todo = only.slice(), inked = new Set(opt.done || []);
    const guide = opt.guide || 'full', width = (opt.width || 70) * k;
    const id = `trace${++uid}`;
    let missed = 0, misses = 0, hints = 0, hinted = false, dead = false, play = 0, timers = new Set();

    const svg = make('svg', { viewBox: `0 0 1024 ${H}`, class: 'trace', role: 'img', 'aria-label': 'Write here with a finger, pen or mouse' });
    const defs = make('defs', {}, svg);
    if (opt.grid !== false) make('path', { class: 'trace-grid', d: `M512 0V${H}M0 ${H / 2}H1024` }, svg);
    const under = make('g', {}, svg), ink = make('g', {}, svg), show = make('g', {}, svg), pen = make('g', {}, svg);

    // One stroke's shape: its outline, or its median drawn thick.
    const shape = (i, cls, parent) => (outline
      ? make('path', { d: outline[i], transform: place, class: `trace-fill ${cls}` }, parent)
      : make('path', { d: line(medians[i]), class: `trace-line ${cls}`, 'stroke-width': width }, parent));
    if (guide !== 'none') medians.forEach((_, i) => {
      if (!inked.has(i)) shape(i, todo.includes(i) ? `guide ${guide}` : 'rest', under);
    });
    for (const i of inked) shape(i, 'ink', ink);
    el.appendChild(svg);

    const later = ms => new Promise(r => { const t = setTimeout(() => { timers.delete(t); r(); }, ms); timers.add(t); });
    const stopShow = () => { play++; show.replaceChildren(); defs.replaceChildren(); };
    // Draws stroke i as a brush would, along its median.
    async function brush(i, mine) {
      const long = Math.max(60, lengthOf(medians[i])), ms = 200 + long * 0.75;
      const a = { d: line(medians[i]), class: 'trace-line show', 'stroke-width': width };
      if (outline) {
        const c = make('clipPath', { id: `${id}-${mine}-${i}` }, defs);
        make('path', { d: outline[i], transform: place }, c);
        a['clip-path'] = `url(#${id}-${mine}-${i})`;
        a['stroke-width'] = 210; // wide enough to fill the outline it is cut to
      }
      const p = make('path', a, show);
      // The round end of the brush sticks out before it has moved: hold it back by that much.
      p.style.strokeDasharray = `${long + 1} ${long + 500}`;
      p.animate([{ strokeDashoffset: long + 1 }, { strokeDashoffset: 0 }], { duration: ms, easing: 'ease-in-out', fill: 'both' });
      await later(ms + 40);
      if (mine === play && outline) { p.remove(); shape(i, 'show', show); }
    }
    async function demo() {
      stopShow();
      const mine = play;
      for (const i of only) { await brush(i, mine); if (mine !== play || dead) return; await later(120); if (mine !== play || dead) return; }
      await later(450);
      if (mine === play) stopShow();
    }
    async function reveal() {
      if (!todo.length || dead) return;
      stopShow();
      const mine = play;
      await brush(todo[0], mine);
      if (mine !== play || dead) return;
      await later(350);
      if (mine === play) stopShow();
    }
    function hint() {
      if (!hinted) { hinted = true; hints++; }
      return reveal();
    }

    // ---------- drawing ----------
    let points = null, trail = null, pointer = null;
    const at = e => {
      const r = svg.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * 1024, ((e.clientY - r.top) / r.height) * H];
    };
    svg.addEventListener('pointerdown', e => {
      if (dead || !todo.length || pointer != null || (e.pointerType === 'mouse' && e.button)) return;
      e.preventDefault();
      stopShow();
      pointer = e.pointerId;
      try { svg.setPointerCapture(pointer); } catch {}
      points = [at(e)];
      trail = make('path', { class: 'trace-pen', d: line([points[0], points[0]]) }, pen);
    });
    svg.addEventListener('pointermove', e => {
      if (e.pointerId !== pointer) return;
      for (const m of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) {
        const p = at(m);
        if (dist(p, points[points.length - 1]) > 5) points.push(p);
      }
      trail.setAttribute('d', line(points.length > 1 ? points : [points[0], points[0]]));
    });
    const lift = e => {
      if (e.pointerId !== pointer) return;
      pointer = null;
      const drawn = points, mark = trail;
      points = trail = null;
      if (e.type === 'pointercancel') return mark.remove();
      const i = todo[0];
      if (judge(drawn, medians, todo, guide === 'none') && opt.accept?.(drawn, i) !== false) {
        mark.remove();
        todo.shift();
        inked.add(i);
        shape(i, 'ink new', ink);
        missed = 0; hinted = false;
        opt.onStroke?.({ index: i, left: todo.length });
        if (!todo.length) { svg.classList.add('done'); opt.onDone?.({ misses, hints, strokes: only.length }); }
        return;
      }
      misses++; missed++;
      mark.classList.add('wrong');
      later(350).then(() => mark.remove());
      opt.onMiss?.({ index: i, misses: missed });
      if (missed >= (opt.hintAfter || 2)) hint();
    };
    svg.addEventListener('pointerup', lift);
    svg.addEventListener('pointercancel', lift);

    return {
      demo, hint,
      destroy() { dead = true; stopShow(); for (const t of timers) clearTimeout(t); timers.clear(); svg.remove(); },
    };
  }

  // ---------- letters without a stroke order: the finished shape is compared, not the strokes ----------
  // A shape is a list of parts (body, dots …), each the points of its middle line, in a 100 x 100 box.
  const pairs = a => { const out = []; for (let i = 0; i < a.length; i += 2) out.push([a[i], a[i + 1]]); return out; };
  // The drawn lines as points about 1.5 apart, in the same box.
  function inkPoints(lines) {
    const out = [];
    for (const l of lines) l.forEach((p, i) => {
      const q = i ? l[i - 1] : p, n = Math.max(1, Math.ceil(dist(p, q) / 1.5));
      for (let j = i ? 1 : n; j <= n; j++) out.push([q[0] + ((p[0] - q[0]) * j) / n, q[1] + ((p[1] - q[1]) * j) / n]);
    });
    return out;
  }
  const near = (p, pts) => { let m = Infinity; for (const q of pts) { const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; if (d < m) m = d; } return Math.sqrt(m); };
  const mean = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
  function bounds(pts) {
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 };
  }
  // The ink moved and sized to lie over the shape: from memory it can be anywhere in the box, any size.
  function fit(ink, all) {
    const a = bounds(ink), b = bounds(all), big = Math.max(b.w, b.h) / Math.max(a.w, a.h, 4), k = Math.min(2.6, Math.max(0.5, big));
    const side = (x, y) => (Math.max(x, y) < 12 ? 1 : Math.min(1.3, Math.max(0.77, y / Math.max(1, x * k)))); // a little too wide or too tall is fine
    const kx = k * side(a.w * k, b.w), ky = k * side(a.h * k, b.h);
    return ink.map(p => [b.x + (p[0] - a.x) * kx, b.y + (p[1] - a.y) * ky]);
  }
  // How well ink covers a shape: { ok, off, spill } (off: the mean distance both ways; spill: ink outside).
  function matchShape(lines, shape, memory, wide = 8) {
    const parts = shape.map(pairs), all = parts.flat();
    let ink = inkPoints(lines);
    if (!ink.length) return { ok: false, off: Infinity, spill: false, covered: false };
    if (memory) ink = fit(ink, all);
    const reach = memory ? 11 : Math.max(6, wide * 0.75), out = memory ? 13 : Math.max(8, wide * 0.8);
    const gaps = parts.map(p => p.map(q => near(q, ink))), away = ink.map(p => near(p, all));
    const got = g => g.filter(d => d <= reach).length / g.length;
    const covered = got(gaps.flat()) >= (memory ? 0.86 : 0.9) && gaps.every(g => got(g) >= (memory ? 0.5 : 0.6));
    const spill = away.filter(d => d > out).length / away.length > (memory ? 0.16 : 0.14) || ink.length * 1.5 > all.length * 2.7 * (memory ? 2.4 : 3) + 60;
    return { ok: covered && !spill, covered, spill, off: (mean(gaps.flat()) + mean(away)) / 2 };
  }
  const TURN = 11; // how much a line running the wrong way counts, against being out of place
  // Each point with the way the line runs there (none for a dot or a crossing).
  function headed(pts) {
    return pts.map(p => {
      const by = pts.map(q => [q[0] - p[0], q[1] - p[1]]).filter(v => Math.hypot(...v) < 5.5);
      let xx = 0, yy = 0, xy = 0;
      for (const [x, y] of by) { xx += x * x; yy += y * y; xy += x * y; }
      const line = Math.hypot(xx - yy, 2 * xy) / (xx + yy || 1);
      const way = Math.atan2(2 * xy, xx - yy) / 2;
      return by.length > 1 && line > 0.6 ? [p[0], p[1], TURN * Math.cos(way), TURN * Math.sin(way)] : [p[0], p[1], null, null];
    });
  }
  const known = new WeakMap(); // shapes do not change: work out their directions once
  function partsOf(shape) {
    if (!known.has(shape)) known.set(shape, shape.map(a => headed(pairs(a))));
    return known.get(shape);
  }
  const gap2 = (p, q) => {
    const x = p[0] - q[0], y = p[1] - q[1], d = x * x + y * y;
    if (p[2] === null || q[2] === null) return d + 14.5;
    const turn = (p[2] * q[3] - p[3] * q[2]) / TURN;
    return d + turn * turn;
  };
  function nearest(p, pts) { let m = Infinity, at = null; for (const q of pts) { const d = gap2(p, q); if (d < m) { m = d; at = q; } } return [Math.sqrt(m), at]; }
  // How far ink written from memory is from a shape, once it lies over it as well as it can.
  function memoryGap(ink, shape, nudges = 3) {
    const parts = partsOf(shape), all = parts.flat();
    let own = fit(ink, all).map((p, i) => [p[0], p[1], ink[i][2], ink[i][3]]);
    for (let turn = 0; turn < nudges; turn++) { // nudge it into place: shift, and a little stretch, each way
      const to = all.map(p => [p, nearest(p, own)[1]]).concat(own.map(p => [nearest(p, all)[1], p]));
      const move = [0, 1].map(k => {
        const a = mean(to.map(([, q]) => q[k])), b = mean(to.map(([p]) => p[k]));
        let up = 0, low = 0;
        for (const [p, q] of to) { up += (q[k] - a) * (p[k] - b); low += (q[k] - a) ** 2; }
        const s = low / to.length < 9 ? 1 : Math.min(1.12, Math.max(0.9, up / low));
        return v => b + (v - a) * s;
      });
      own = own.map(p => [move[0](p[0]), move[1](p[1]), p[2], p[3]]);
    }
    const capped = d => Math.min(d, 16);
    const miss = parts.map(p => mean(p.map(q => capped(nearest(q, own)[0]))));
    const cover = mean(all.map(q => capped(nearest(q, own)[0]))), extra = mean(own.map(p => capped(nearest(p, all)[0])));
    return Math.max(cover, extra) * 0.6 + (cover + extra) * 0.2 + miss.filter(d => d > 9).length * 2.5; // a missing dot costs extra
  }
  // Two letters that only differ in size or a tiny mark cannot be told apart in a box of their own.
  const twins = (a, b) => memoryGap(partsOf(a).flat(), b) < 1.8 && memoryGap(partsOf(b).flat(), a) < 1.8;
  // From memory: right if it fits, unless it fits another letter clearly better (`others`: their shapes).
  function judgeShape(lines, shape, others = []) {
    let last = null;
    const ink = headed(inkPoints(lines)).filter(p => { if (last && dist(p, last) < 2.4) return false; last = p; return true; });
    if (!ink.length) return { ok: false, like: null, off: Infinity };
    const off = memoryGap(ink, shape);
    // A rough look at all of them, then a careful one at the closest few.
    const few = others.map(o => ({ ...o, off: memoryGap(ink.filter((_, i) => i % 2 === 0), o.k, 0) })).sort((a, b) => a.off - b.off).slice(0, 6);
    let best = null;
    for (const o of few) { const d = memoryGap(ink, o.k); if (!best || d < best.off) best = { ...o, off: d }; }
    if (best && best.off < off * 0.9 && best.off < 5.5 && !twins(shape, best.k)) return { ok: false, like: best, off };
    return { ok: off < 5.8, like: null, off };
  }

  function shapePad(el, opt) {
    const memory = opt.guide === 'none', wide = opt.w || 80;
    const svg = make('svg', { viewBox: '0 0 1000 1000', class: 'trace', role: 'img', 'aria-label': 'Write here with a finger, pen or mouse' });
    make('path', { class: 'trace-grid', d: 'M500 0V1000M0 500H1000' }, svg);
    const under = make('g', {}, svg), pen = make('g', {}, svg);
    if (!memory) make('path', { d: opt.d, class: 'trace-fill guide full' }, under);
    el.appendChild(svg);
    let lines = [], pointer = null, trail = null, off = false;
    const at = e => { const r = svg.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100]; };
    const path = l => line((l.length > 1 ? l : [l[0], [l[0][0] + 0.1, l[0][1]]]).map(p => [p[0] * 10, p[1] * 10]));
    svg.addEventListener('pointerdown', e => {
      if (off || pointer != null || (e.pointerType === 'mouse' && e.button)) return;
      e.preventDefault();
      pointer = e.pointerId;
      try { svg.setPointerCapture(pointer); } catch {}
      lines.push([at(e)]);
      trail = make('path', { class: 'trace-pen', d: path(lines[lines.length - 1]) }, pen);
    });
    svg.addEventListener('pointermove', e => {
      if (e.pointerId !== pointer) return;
      const l = lines[lines.length - 1];
      for (const m of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const p = at(m); if (dist(p, l[l.length - 1]) > 0.6) l.push(p); }
      trail.setAttribute('d', path(l));
    });
    const lift = e => {
      if (e.pointerId !== pointer) return;
      pointer = null;
      if (e.type === 'pointercancel') { lines.pop(); trail.remove(); return; }
      if (memory) return opt.onLift?.(null);
      const r = matchShape(lines, opt.k, false, wide / 10);
      if (r.ok) { off = true; svg.classList.add('done'); }
      opt.onLift?.(r);
    };
    svg.addEventListener('pointerup', lift);
    svg.addEventListener('pointercancel', lift);
    return {
      empty: () => !lines.length,
      clear() { if (!off) { lines = []; pen.replaceChildren(); } },
      check() { let r = judgeShape(lines, opt.k, opt.others); for (const k of opt.same || []) if (!r.ok) { const x = judgeShape(lines, k, opt.others); if (x.ok) r = x; } off = true; if (r.ok) svg.classList.add('done'); return r; },
      // The right shape behind the ink, moved to where it was written.
      compare() {
        off = true;
        const ink = lines.flat(), p = make('path', { d: opt.d, class: 'trace-fill show' }, under);
        if (!ink.length) return;
        const a = bounds(ink), b = bounds(opt.k.flatMap(pairs)), k = Math.min(1.4, Math.max(0.35, Math.max(a.w, a.h, 4) / Math.max(b.w, b.h, 4)));
        p.setAttribute('transform', `translate(${a.x * 10} ${a.y * 10}) scale(${k}) translate(${-b.x * 10} ${-b.y * 10})`);
      },
      destroy() { off = true; svg.remove(); },
    };
  }

  window.TRACE = { mount, shape: shapePad, compare, judge, resample, matchShape, judgeShape };
})();
