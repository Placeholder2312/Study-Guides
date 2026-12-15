/* Circuit 3D
   Turns the inline SVG of every <figure data-c3d> into a low-poly WebGL model.
   The SVG stays in the page: it is the source of the model, the "Flat view",
   the print version and the fallback when WebGL or this script is unavailable.
   Phone-friendly by design: one shared renderer, one draw call per colour,
   flat-shaded low-poly shapes, rendering only on demand, pixel ratio capped at 2.
   Colours come from the theme variables, so light and dark both work.
   three.js r160 (MIT) is vendored in assets/ so the site needs no CDN or build step. */
import * as THREE from './three.module.min.js';

const U = 10;                 // SVG px per scene unit
const KEY = 'sg-c3d';         // '2' = flat view chosen
const YAW = 38, PITCH = 56;   // yaw limit and default tilt (degrees)
const rad = (d) => d * Math.PI / 180;
const figs = [].slice.call(document.querySelectorAll('figure[data-c3d]'));

let R = null;
const dpr = Math.min(window.devicePixelRatio || 1, 2);
if (figs.length) {
  try {
    R = new THREE.WebGLRenderer({ antialias: dpr < 2, alpha: true, powerPreference: 'low-power' });
    R.setClearColor(0x000000, 0);
    R.setPixelRatio(1);
  } catch (e) { R = null; }
}


/* ---------------------------------------------------------------- SVG -> shapes */
function colName(s) { s = s || ''; return /accent/.test(s) ? 'accent' : /muted/.test(s) ? 'muted' : 'ink'; }

function pathPts(d) {
  const out = []; let cur = null, x = 0, y = 0, sx = 0, sy = 0, m;
  const re = /([MLHVZ])([^MLHVZ]*)/g;
  while ((m = re.exec(d || ''))) {
    const c = m[1], v = (m[2].match(/-?\d*\.?\d+/g) || []).map(Number);
    if (c === 'M') {
      x = v[0]; y = v[1]; sx = x; sy = y; cur = [[x, y]]; out.push(cur);
      for (let i = 2; i + 1 < v.length; i += 2) { x = v[i]; y = v[i + 1]; cur.push([x, y]); }
    } else if (c === 'L') { for (let i = 0; i + 1 < v.length; i += 2) { x = v[i]; y = v[i + 1]; cur.push([x, y]); } }
    else if (c === 'H') { v.forEach((a) => { x = a; cur.push([x, y]); }); }
    else if (c === 'V') { v.forEach((a) => { y = a; cur.push([x, y]); }); }
    else if (c === 'Z') { cur.push([sx, sy]); }
  }
  return out.filter((p) => p.length > 1);
}

function parse(svg) {
  const vb = svg.viewBox.baseVal;
  const P = { W: vb.width || 400, H: vb.height || 250, lines: [], circles: [], texts: [] };
  (function walk(node, ctx) {
    for (const n of node.children) {
      const t = n.localName, g = (a) => n.getAttribute(a);
      if (t === 'g') {
        const c = Object.assign({}, ctx);
        if (g('stroke')) c.stroke = g('stroke');
        if (g('stroke-width')) c.sw = +g('stroke-width');
        if (g('stroke-dasharray')) c.dash = true;
        const tr = /translate\(\s*(-?[\d.]+)[\s,]+(-?[\d.]+)\s*\)/.exec(g('transform') || '');
        if (tr) { c.tx = ctx.tx + +tr[1]; c.ty = ctx.ty + +tr[2]; }
        walk(n, c);
      } else if (t === 'path') {
        const st = g('stroke') || ctx.stroke;
        if (!st || st === 'none') continue;
        const dash = !!g('stroke-dasharray') || ctx.dash;
        pathPts(g('d')).forEach((pl) => P.lines.push({
          pts: pl.map((p) => [p[0] + ctx.tx, p[1] + ctx.ty]), col: colName(st), dash, w: +(g('stroke-width') || ctx.sw || 2)
        }));
      } else if (t === 'circle') {
        const r = +g('r'); if (!(r > 0)) continue;
        const fill = g('fill'), st = g('stroke') || ctx.stroke;
        P.circles.push({ x: +g('cx') + ctx.tx, y: +g('cy') + ctx.ty, r, fill: fill && fill !== 'none' ? colName(fill) : null, stroke: !!(st && st !== 'none') });
      } else if (t === 'text') {
        P.texts.push({ node: n, x: +g('x') + ctx.tx, y: +g('y') + ctx.ty, size: +g('font-size') || 12, anchor: g('text-anchor') || 'start', bold: +g('font-weight') >= 600, col: colName(g('fill')) });
      }
    }
  })(svg, { stroke: null, sw: 2, dash: false, tx: 0, ty: 0 });
  return P;
}

const len2 = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

/* a resistor is a run of >=5 sharp, alternating turns in short segments */
function findZig(Q) {
  const n = Q.length, turn = [];
  for (let k = 1; k < n - 1; k++) {
    const ax = Q[k][0] - Q[k - 1][0], ay = Q[k][1] - Q[k - 1][1], bx = Q[k + 1][0] - Q[k][0], by = Q[k + 1][1] - Q[k][1];
    const cr = ax * by - ay * bx, s = cr / ((Math.hypot(ax, ay) * Math.hypot(bx, by)) || 1);
    turn[k] = Math.abs(s) > 0.3 ? Math.sign(cr) : 0;
  }
  let best = null, k = 1;
  while (k < n - 1) {
    if (!turn[k]) { k++; continue; }
    let j = k;
    while (j + 1 < n - 1 && turn[j + 1] && turn[j + 1] === -turn[j] && len2(Q[j], Q[j + 1]) < 30) j++;
    if (j - k + 1 >= 5 && (!best || j - k > best[1] - best[0])) best = [k, j];
    k = j + 1;
  }
  return best;
}

function splitZig(L, out) {
  const Q = L.pts, z = findZig(Q);
  if (!z) { out.wires.push(L); return; }
  const s = z[0], e = z[1], a = Q[s], b = Q[e], d = len2(a, b) || 1;
  let amp = 0;
  for (let i = s; i <= e; i++) amp = Math.max(amp, Math.abs((b[0] - a[0]) * (a[1] - Q[i][1]) - (a[0] - Q[i][0]) * (b[1] - a[1])) / d);
  out.res.push({ a, b, amp });
  if (s >= 1) out.wires.push({ pts: Q.slice(0, s + 1), col: L.col, dash: L.dash, w: L.w });
  if (e < Q.length - 1) splitZig({ pts: Q.slice(e), col: L.col, dash: L.dash, w: L.w }, out);
}

function analyse(P) {
  const A = { wires: [], res: [], bats: [], src: [], dots: [], terms: [] };
  P.circles.forEach((c) => {
    if (c.r >= 15 && c.stroke) A.src.push({ x: c.x, y: c.y, r: c.r, inside: [] });
    else if (c.fill) A.dots.push({ x: c.x, y: c.y, r: c.r, col: c.fill });
    else A.terms.push({ x: c.x, y: c.y });
  });
  P.lines.forEach((L) => {
    const s = A.src.find((q) => L.pts.every((p) => Math.hypot(p[0] - q.x, p[1] - q.y) <= q.r * 1.02));
    if (s) s.inside.push(L);
    else if (L.col === 'ink' && !L.dash) splitZig(L, A);
    else A.wires.push(L);
  });
  A.src.forEach((s) => {
    const chev = s.inside.find((L) => L.pts.length === 3);
    if (chev) {
      const stem = s.inside.filter((L) => L.pts.length === 2).sort((a, b) => len2(b.pts[0], b.pts[1]) - len2(a.pts[0], a.pts[1]))[0];
      let dx, dy;
      if (stem) { dx = stem.pts[1][0] - stem.pts[0][0]; dy = stem.pts[1][1] - stem.pts[0][1]; }
      else { const c = chev.pts; dx = c[1][0] - (c[0][0] + c[2][0]) / 2; dy = c[1][1] - (c[0][1] + c[2][1]) / 2; }
      const m = Math.hypot(dx, dy) || 1; s.kind = 'I'; s.dir = [dx / m, dy / m];
    } else s.kind = 'V';
  });
  /* battery = two parallel short plates of different length, side by side */
  const cand = A.wires.filter((w) => w.pts.length === 2 && w.col === 'ink' && !w.dash);
  const used = new Set();
  for (let i = 0; i < cand.length; i++) for (let j = i + 1; j < cand.length; j++) {
    if (used.has(cand[i]) || used.has(cand[j])) continue;
    let p = cand[i], q = cand[j];
    const lp = len2(p.pts[0], p.pts[1]), lq = len2(q.pts[0], q.pts[1]);
    if (lp < lq) { const t = p; p = q; q = t; }
    const la = Math.max(lp, lq), lb = Math.min(lp, lq);
    if (la > 50 || lb < 8 || la - lb < 5) continue;
    const ux = (p.pts[1][0] - p.pts[0][0]) / la, uy = (p.pts[1][1] - p.pts[0][1]) / la;
    const qx = (q.pts[1][0] - q.pts[0][0]) / lb, qy = (q.pts[1][1] - q.pts[0][1]) / lb;
    if (Math.abs(ux * qy - uy * qx) > 0.05) continue;
    const mp = [(p.pts[0][0] + p.pts[1][0]) / 2, (p.pts[0][1] + p.pts[1][1]) / 2];
    const mq = [(q.pts[0][0] + q.pts[1][0]) / 2, (q.pts[0][1] + q.pts[1][1]) / 2];
    const along = Math.abs((mq[0] - mp[0]) * ux + (mq[1] - mp[1]) * uy), off = Math.abs((mq[0] - mp[0]) * -uy + (mq[1] - mp[1]) * ux);
    if (along > 3 || off < 4 || off > 20) continue;
    used.add(p); used.add(q);
    A.bats.push({ lp: mp, lq: mq, u: [ux, uy], la, lb });
  }
  A.wires = A.wires.filter((w) => !used.has(w));
  return A;
}

/* ---------------------------------------------------------------- geometry */
const GB = new THREE.BoxGeometry(1, 1, 1).toNonIndexed();
const GC6 = new THREE.CylinderGeometry(1, 1, 1, 6).toNonIndexed();
const GC10 = new THREE.CylinderGeometry(1, 1, 1, 10).toNonIndexed();
const GCONE = new THREE.ConeGeometry(1, 1, 4).toNonIndexed();
const GOCT = new THREE.OctahedronGeometry(1, 0);
const GTOR = new THREE.TorusGeometry(1, 0.3, 4, 8).toNonIndexed();
const UP = new THREE.Vector3(0, 1, 0);
const M4 = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), V3 = new THREE.Vector3(), S3 = new THREE.Vector3();

class Batch {
  constructor() { this.p = []; }
  add(g, pos, q, sc) {
    M4.compose(pos, q, sc);
    const a = g.attributes.position;
    for (let i = 0; i < a.count; i++) { V3.fromBufferAttribute(a, i).applyMatrix4(M4); this.p.push(V3.x, V3.y, V3.z); }
  }
  mesh(mat) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.computeVertexNormals();
    return new THREE.Mesh(g, mat);
  }
}
const QI = new THREE.Quaternion();
const P3 = (x, y, z) => new THREE.Vector3(x, y, z);

function buildScene(P, A) {
  const B = {}, bt = (k) => B[k] || (B[k] = new Batch());
  const X = (x) => (x - P.W / 2) / U, Z = (y) => (y - P.H / 2) / U;
  const box = (k, x, y, z, sx, sy, sz, q) => bt(k).add(GB, P3(x, y, z), q || QI, S3.set(sx, sy, sz).clone());
  const seg = (k, a, b, w, h, y0) => {
    const ax = X(a[0]), az = Z(a[1]), bx = X(b[0]), bz = Z(b[1]), l = Math.hypot(bx - ax, bz - az);
    if (l < 1e-4) return;
    Q4.setFromAxisAngle(UP, -Math.atan2(bz - az, bx - ax));
    bt(k).add(GB, P3((ax + bx) / 2, y0 + h / 2, (az + bz) / 2), Q4.clone(), S3.set(l, h, w).clone());
  };
  const poly = (k, pts, w, h, y0) => {
    for (let i = 0; i < pts.length - 1; i++) seg(k, pts[i], pts[i + 1], w, h, y0);
    pts.forEach((p) => box(k, X(p[0]), y0 + h / 2, Z(p[1]), w, h, w));
  };
  const dashed = (k, pts, w, h, y0) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], l = len2(a, b) / U, n = Math.max(1, Math.round(l / 0.9));
      for (let j = 0; j < n; j++) {
        const t0 = j / n, t1 = (j + 0.58) / n;
        seg(k, [a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0], [a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1], w, h, y0);
      }
    }
  };

  /* board */
  box('surf', 0, -0.25, 0, P.W / U, 0.5, P.H / U);
  box('line', 0, -0.62, 0, P.W / U + 0.7, 0.24, P.H / U + 0.7);

  /* wires, arrows, curves */
  A.wires.forEach((L) => {
    if (L.col === 'ink' && !L.dash) poly('ink', L.pts, 0.55, 0.5, 0);
    else if (L.dash) dashed(L.col, L.pts, 0.32, 0.3, 0.03);
    else poly(L.col, L.pts, L.w > 2 ? 0.46 : 0.38, 0.32, 0.05);
  });

  /* resistors */
  A.res.forEach((r) => {
    const ax = X(r.a[0]), az = Z(r.a[1]), bx = X(r.b[0]), bz = Z(r.b[1]);
    const L = Math.hypot(bx - ax, bz - az), dir = P3(bx - ax, 0, bz - az).normalize();
    const rad_ = Math.min(1, Math.max(0.5, (r.amp / U) * 0.72)), bl = L * 0.74, cx = (ax + bx) / 2, cz = (az + bz) / 2;
    const q = new THREE.Quaternion().setFromUnitVectors(UP, dir);
    seg('ink', r.a, [r.a[0] + (r.b[0] - r.a[0]) * 0.13, r.a[1] + (r.b[1] - r.a[1]) * 0.13], 0.55, 0.5, 0);
    seg('ink', [r.b[0] - (r.b[0] - r.a[0]) * 0.13, r.b[1] - (r.b[1] - r.a[1]) * 0.13], r.b, 0.55, 0.5, 0);
    const yy = rad_ + 0.08;
    bt('soft').add(GC6, P3(cx, yy, cz), q, S3.set(rad_, bl, rad_).clone());
    [-0.28, 0, 0.28].forEach((o) => bt('accent').add(GC6, P3(cx + dir.x * bl * o, yy, cz + dir.z * bl * o), q, S3.set(rad_ * 1.08, 0.3, rad_ * 1.08).clone()));
  });

  /* batteries: two upright plates */
  A.bats.forEach((b) => {
    const nx = -b.u[1], ny = b.u[0], ang = -Math.atan2(b.u[1], b.u[0]);
    const q = new THREE.Quaternion().setFromAxisAngle(UP, ang);
    bt('accent').add(GB, P3(X(b.lp[0]), 1.3, Z(b.lp[1])), q, S3.set(b.la / U, 2.6, 0.34).clone());
    bt('ink').add(GB, P3(X(b.lq[0]), 0.85, Z(b.lq[1])), q, S3.set(b.lb / U, 1.7, 0.34).clone());
    void nx; void ny;
  });

  /* sources: bezel + disc, with arrow (current) or plus (voltage) */
  A.src.forEach((s) => {
    const x = X(s.x), z = Z(s.y), r = s.r / U;
    bt('ink').add(GC10, P3(x, 0.28, z), QI, S3.set(r, 0.56, r).clone());
    bt('soft').add(GC10, P3(x, 0.68, z), QI, S3.set(r * 0.84, 0.25, r * 0.84).clone());
    if (s.kind === 'I') {
      const d = P3(s.dir[0], 0, s.dir[1]), q = new THREE.Quaternion().setFromUnitVectors(UP, d);
      const a = [s.x - s.dir[0] * s.r * 0.5, s.y - s.dir[1] * s.r * 0.5], b = [s.x + s.dir[0] * s.r * 0.1, s.y + s.dir[1] * s.r * 0.1];
      seg('accent', a, b, 0.36, 0.3, 0.8);
      bt('accent').add(GCONE, P3(x + d.x * r * 0.38, 1.05, z + d.z * r * 0.38), q, S3.set(0.6, 0.95, 0.6).clone());
    } else {
      box('accent', x, 0.9, z, r * 0.8, 0.28, 0.3);
      box('accent', x, 0.9, z, 0.3, 0.28, r * 0.8);
    }
  });

  A.dots.forEach((d) => bt(d.col).add(GOCT, P3(X(d.x), 0.55, Z(d.y)), QI, S3.set(0.5, 0.5, 0.5).clone()));
  const flat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2);
  A.terms.forEach((t) => bt('ink').add(GTOR, P3(X(t.x), 0.4, Z(t.y)), flat, S3.set(0.5, 0.5, 0.5).clone()));
  return B;
}


/* ---------------------------------------------------------------- upright transformer */
const GTORF = new THREE.TorusGeometry(1, 0.16, 4, 12).toNonIndexed();
function relPath(d) {
  const out = []; let cur = null, x = 0, y = 0, sx = 0, sy = 0, m;
  const re = /([MLHVZmlhvz])([^MLHVZmlhvz]*)/g;
  while ((m = re.exec(d))) {
    const c = m[1], v = (m[2].match(/-?\d*\.?\d+/g) || []).map(Number), r = c === c.toLowerCase();
    if (c === 'M' || c === 'm') { x = (r && cur ? x : 0) * 1 + v[0]; y = (r && cur ? y : 0) + v[1]; sx = x; sy = y; cur = [[x, y]]; out.push(cur); }
    else if (c === 'L' || c === 'l') { for (let i = 0; i + 1 < v.length; i += 2) { x = r ? x + v[i] : v[i]; y = r ? y + v[i + 1] : v[i + 1]; cur.push([x, y]); } }
    else if (c === 'H' || c === 'h') v.forEach((a) => { x = r ? x + a : a; cur.push([x, y]); });
    else if (c === 'V' || c === 'v') v.forEach((a) => { y = r ? y + a : a; cur.push([x, y]); });
    else cur.push([sx, sy]);
  }
  return out.filter((q) => q.length > 1);
}
function stroke_(n) { for (let e = n; e && e.nodeType === 1; e = e.parentNode) { const s = e.getAttribute && e.getAttribute('stroke'); if (s) return colName(s); } return 'ink'; }

function buildUp(svg, P) {
  const B = {}, bt = (k) => B[k] || (B[k] = new Batch());
  const X = (x) => (x - P.W / 2) / U, Y = (y) => (P.H / 2 - y) / U;
  const box = (k, cx, cy, cz, sx, sy, sz) => bt(k).add(GB, P3(cx, cy, cz), QI, S3.set(sx, sy, sz).clone());
  const arcs = [], rects = [];
  svg.querySelectorAll('rect').forEach((r) => { if (!r.closest('defs')) rects.push({ x: +r.getAttribute('x'), y: +r.getAttribute('y'), w: +r.getAttribute('width'), h: +r.getAttribute('height') }); });
  const lines = [];
  svg.querySelectorAll('path').forEach((n) => {
    if (n.closest('defs') || n.closest('marker')) return;
    const d = n.getAttribute('d') || '', col = stroke_(n);
    if (/a/.test(d)) { let m; const re = /M\s*(-?[\d.]+)[\s,]+(-?[\d.]+)\s*a\s*(-?[\d.]+)[\s,]+(-?[\d.]+)\s+0\s+0\s+1\s+(-?[\d.]+)[\s,]+(-?[\d.]+)/g; while ((m = re.exec(d))) arcs.push({ x: +m[1] + +m[5] / 2, y: +m[2], w: Math.abs(+m[5]) }); }
    else if (!/[csqCSQ]/.test(d) && col !== 'muted') relPath(d).forEach((pl) => lines.push({ pts: pl, col }));
  });
  const lw = (arcs[0] ? arcs[0].w : 50) / U, depth = Math.max(4.2, lw * 0.95), cy0 = 0;
  /* core */
  let minY = 1e9;
  if (rects.length === 1) {
    const r = rects[0], x0 = X(r.x), x1 = X(r.x + r.w), y0 = Y(r.y), y1 = Y(r.y + r.h), yh = lw * 0.6;
    box('muted', x0 + lw / 2, (y0 + y1) / 2, 0, lw, y0 - y1, depth); box('muted', x1 - lw / 2, (y0 + y1) / 2, 0, lw, y0 - y1, depth);
    box('muted', (x0 + x1) / 2, y0 - yh / 2, 0, x1 - x0 - 2 * lw + 0.2, yh, depth); box('muted', (x0 + x1) / 2, y1 + yh / 2, 0, x1 - x0 - 2 * lw + 0.2, yh, depth);
    minY = y1;
  } else rects.forEach((r) => { const y1 = Y(r.y + r.h); minY = Math.min(minY, y1); box('muted', X(r.x + r.w / 2), (Y(r.y) + y1) / 2, 0, r.w / U, r.h / U, depth * (r.w / U > lw * 3 ? 1 : 1)); });
  /* coils */
  const Rr = Math.hypot(lw, depth) / 2 * 1.12;
  arcs.forEach((a) => bt('accent').add(GTORF, P3(X(a.x), Y(a.y), 0), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2), S3.set(Rr, Rr * 1.05, Rr).clone()));
  /* wires, arrows */
  const seg = (k, a, b, w) => {
    const ax = X(a[0]), ay = Y(a[1]), bx = X(b[0]), by = Y(b[1]), l = Math.hypot(bx - ax, by - ay);
    if (l < 1e-4) return;
    bt(k).add(GB, P3((ax + bx) / 2, (ay + by) / 2, 0), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.atan2(by - ay, bx - ax)), S3.set(l, w, w).clone());
  };
  lines.forEach((L) => { for (let i = 0; i < L.pts.length - 1; i++) seg(L.col, L.pts[i], L.pts[i + 1], L.col === 'accent' ? 0.55 : 0.4); L.pts.forEach((q) => box(L.col, X(q[0]), Y(q[1]), 0, L.col === 'accent' ? 0.55 : 0.4, L.col === 'accent' ? 0.55 : 0.4, 0.4)); });
  P.circles.forEach((c) => { if (c.r >= 15) bt('ink').add(GTORF, P3(X(c.x), Y(c.y), 0), QI, S3.set(c.r / U, c.r / U, c.r / U).clone()); });
  /* base */
  box('line', 0, minY - 0.4, 0, P.W / U * 0.9, 0.5, depth + 3);
  P.zFront = depth / 2 + 0.4;
  return B;
}

/* ---------------------------------------------------------------- theme */
const FALLBACK = { ink: '#0a0a0a', accent: '#1d4ed8', muted: '#444444', soft: '#eef2ff', hi: '#f0f0f0', line: '#cccccc' };
function themeColors() {
  const cs = getComputedStyle(document.documentElement), g = (n, f) => cs.getPropertyValue(n).trim() || f;
  return { ink: g('--ink', FALLBACK.ink), accent: g('--accent', FALLBACK.accent), muted: g('--muted', FALLBACK.muted), soft: g('--accent-soft', FALLBACK.soft), surf: g('--surface', '#fafafa'), hi: g('--surface-hi', FALLBACK.hi), line: g('--line', FALLBACK.line) };
}

/* ---------------------------------------------------------------- viewer */
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const state = [];
let flat = false;

function injectCss() {
  const s = el('style');
  s.textContent = [
    '.c3d,.c3d-bar{display:none}',
    'figure.c3d-active .c3d{display:block}','figure.c3d-active{overflow:visible}',
    'figure.c3d-active>svg,figure.c3d-active>.beee-scroll{display:none!important}',
    'figure.c3d-active .c3d-bar{display:flex}','figure.c3d-active figcaption::before,figure.c3d-active .figcap::before{display:none!important}',
    'body.c3d-flat figure.c3d-active .c3d{display:none}',
    'body.c3d-flat figure.c3d-active>svg,body.c3d-flat figure.c3d-active>.beee-scroll{display:block!important}',
    '.c3d{position:relative;width:100%;min-width:0;max-width:100%;box-sizing:border-box;border:1px solid var(--line);background:var(--bg)}',
    '.c3d canvas{position:absolute;left:0;top:0;width:100%;height:100%;touch-action:pan-y pinch-zoom;cursor:grab;-webkit-tap-highlight-color:transparent}',
    '.c3d canvas:active{cursor:grabbing}',
    '.c3d canvas:focus-visible{outline:2px solid var(--ink);outline-offset:-4px}',
    '.c3d-labels{position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden;pointer-events:none}',
    '.c3d-l{position:absolute;left:0;top:0;white-space:nowrap;line-height:1;font-family:var(--font-sans);font-weight:600;color:var(--ink);text-shadow:0 0 3px var(--bg),0 0 3px var(--bg),0 0 5px var(--bg);will-change:transform}',
    '.c3d-l.b{font-weight:700}.c3d-l.a{color:var(--accent)}.c3d-l.m{color:var(--muted);font-weight:500}',
    '.c3d-l sub{font-size:.72em;line-height:0}',
    '.c3d-bar{align-items:center;justify-content:space-between;gap:.5rem;margin-top:.35rem}',
    '.c3d-hint{font-size:.78rem;line-height:1.3;color:var(--muted)}',
    '.c3d-flat{flex:none;font:inherit;font-size:.8rem;font-weight:600;min-height:44px;padding:0 .85rem;color:var(--ink);background:var(--bg);border:1px solid var(--ink);border-radius:0;cursor:pointer}',
    '.c3d-flat:hover{background:var(--surface-hi)}',
    '.c3d-flat:focus-visible{outline:2px solid var(--ink);outline-offset:2px}',
    '@media print{figure.c3d-active .c3d,figure.c3d-active .c3d-bar{display:none!important}figure.c3d-active>svg{display:block!important}}'
  ].join('\n');
  document.head.appendChild(s);
}

function fillLabel(span, node) {
  node.childNodes.forEach((c) => {
    if (c.nodeType === 3) span.appendChild(document.createTextNode(c.nodeValue));
    else if (c.nodeType === 1) {
      const fs = +c.getAttribute('font-size');
      if (fs && fs <= 9) span.appendChild(el('sub', null, c.textContent));
      else span.appendChild(document.createTextNode(c.textContent));
    }
  });
}

function place(cam, yaw, pitch, d) {
  const y = rad(yaw), p = rad(pitch);
  cam.position.set(Math.sin(y) * Math.cos(p) * d, Math.sin(p) * d, Math.cos(y) * Math.cos(p) * d);
  cam.lookAt(0, 0, 0);
}

function fit(f) {
  const cam = f.cam, hw = f.P.W / 2 / U, hd = f.P.H / 2 / U, th = Math.tan(rad(cam.fov) / 2);
  cam.aspect = f.w / f.h; cam.updateProjectionMatrix();
  const pts = [];
  if (f.up) [-1, 1].forEach((sx) => [-1, 1].forEach((sy) => [-1, 1].forEach((sz) => pts.push(P3(sx * hw, sy * hd, sz * 5)))));
  else [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => [-1, 2.8].forEach((y) => pts.push(P3(sx * hw, y, sz * hd)))));
  let d = 80;
  for (let it = 0; it < 4; it++) {
    let need = 0;
    [f.y0 - YAW, f.y0, f.y0 + YAW].forEach((yw) => {
      place(cam, yw, f.p0, d); cam.updateMatrixWorld(); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
      pts.forEach((c) => { const p = c.clone().applyMatrix4(cam.matrixWorldInverse), z = -p.z; need = Math.max(need, Math.abs(p.x / z) / (th * cam.aspect), Math.abs(p.y / z) / th); });
    });
    d = d * need / 0.97;
  }
  f.dist = d;
}

function draw(f) {
  f.raf = 0;
  if (!f.built || !f.w) return;
  const bw = Math.round(f.w * dpr), bh = Math.round(f.h * dpr);
  if (R.__w !== bw || R.__h !== bh) { R.setSize(bw, bh, false); R.__w = bw; R.__h = bh; }
  if (f.cv.width !== bw || f.cv.height !== bh) { f.cv.width = bw; f.cv.height = bh; }
  place(f.cam, f.yaw, f.pitch, f.dist);
  R.render(f.scene, f.cam);
  f.ctx.clearRect(0, 0, bw, bh);
  f.ctx.drawImage(R.domElement, 0, 0);
  const sc = f.w / f.P.W;
  f.cam.updateMatrixWorld();
  f.labels.forEach((l) => {
    V3.set(l.wx, l.wy, l.wz).project(f.cam);
    l.e.style.transform = 'translate(' + ((V3.x * 0.5 + 0.5) * f.w).toFixed(1) + 'px,' + ((-V3.y * 0.5 + 0.5) * f.h).toFixed(1) + 'px) translate(' + l.tx + ',-50%)';
    l.e.style.fontSize = Math.max(9.5, l.size * sc * 0.95).toFixed(1) + 'px';
  });
}
function render(f) { if (!f.raf) f.raf = requestAnimationFrame(() => draw(f)); }

function applyTheme() {
  const tc = themeColors();
  state.forEach((f) => { if (!f.built) return; Object.keys(f.mats).forEach((k) => f.mats[k].color.set(tc[k] || tc.ink)); render(f); });
}

function size(f) {
  const w = f.wrap.clientWidth - 2;
  if (!w) return;
  f.w = w; f.h = Math.round(Math.max(170, Math.min(w * 0.95, w * f.P.H / f.P.W * 1.05 + 40)));
  f.wrap.style.height = f.h + 'px';
  fit(f); render(f);
}

function build(f) {
  try {
    const svg = f.fig.querySelector('svg');
    f.P = parse(svg); f.up = f.fig.getAttribute('data-c3d') === 'transformer';
    f.y0 = f.up ? -18 : 0; f.p0 = f.up ? 12 : PITCH;
    const A = f.up ? null : analyse(f.P), B = f.up ? buildUp(svg, f.P) : buildScene(f.P, A), tc = themeColors();
    f.scene = new THREE.Scene(); f.mats = {};
    Object.keys(B).forEach((k) => { f.mats[k] = new THREE.MeshLambertMaterial({ color: tc[k] || tc.ink, flatShading: true }); f.scene.add(B[k].mesh(f.mats[k])); });
    f.scene.add(new THREE.AmbientLight(0xffffff, 1.9));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(-8, 16, 10); f.scene.add(sun);
    f.cam = new THREE.PerspectiveCamera(28, 1, 1, 400);
    f.yaw = f.y0; f.pitch = f.p0;

    const title = (svg.querySelector('title') || {}).textContent || 'Circuit diagram';
    f.wrap = el('div', 'c3d'); f.cv = el('canvas'); f.cv.tabIndex = 0; f.cv.setAttribute('role', 'img');
    f.cv.setAttribute('aria-label', title + '. 3D model: drag or use the arrow keys to rotate.');
    f.ctx = f.cv.getContext('2d');
    const lab = el('div', 'c3d-labels'); lab.setAttribute('aria-hidden', 'true');
    const T = f.P.texts.slice();
    for (let i = T.length - 1; i > 0; i--) { const a = T[i - 1], b = T[i]; if (a.x === b.x && a.anchor === b.anchor && b.y - a.y > 0 && b.y - a.y <= 16 && !a.merged) { a.lines = (a.lines || [a.node]).concat([b.node]); a.extra = (a.extra || 0) + 1; T.splice(i, 1); } }
    f.labels = T.map((t) => {
      const e = el('span', 'c3d-l' + (t.bold ? ' b' : '') + (t.col === 'accent' ? ' a' : t.col === 'muted' ? ' m' : ''));
      (t.lines || [t.node]).forEach((nd, i) => { if (i) e.appendChild(document.createElement('br')); fillLabel(e, nd); });
      if (t.lines) e.style.lineHeight = '1.15'; else if (t.node.textContent.length > 22) { e.style.whiteSpace = 'normal'; e.style.maxWidth = '12em'; }
      lab.appendChild(e);
      return f.up ? { e, wx: (t.x - f.P.W / 2) / U, wy: (f.P.H / 2 - t.y + t.size * 0.32) / U, wz: f.P.zFront, size: t.size, tx: t.anchor === 'middle' ? '-50%' : t.anchor === 'end' ? '-100%' : '0' } : { e, wx: (t.x - f.P.W / 2) / U, wy: 1.0, wz: (t.y - t.size * 0.32 - f.P.H / 2) / U, size: t.size, tx: t.anchor === 'middle' ? '-50%' : t.anchor === 'end' ? '-100%' : '0' };
    });
    f.wrap.appendChild(f.cv); f.wrap.appendChild(lab);

    const bar = el('div', 'c3d-bar');
    const coarse = window.matchMedia && matchMedia('(pointer:coarse)').matches;
    bar.appendChild(el('span', 'c3d-hint', (coarse ? 'Swipe sideways to rotate' : 'Drag to rotate') + ' · double-tap to reset'));
    f.btn = el('button', 'c3d-flat', flat ? '3D view' : 'Flat view'); f.btn.type = 'button';
    f.btn.addEventListener('click', () => setFlat(!flat));
    bar.appendChild(f.btn);
    const host = svg.closest('.beee-scroll') || svg;
    host.parentNode.insertBefore(f.wrap, host); host.parentNode.insertBefore(bar, host.nextSibling);

    wire(f);
    f.built = true; f.fig.classList.add('c3d-active');
    if (window.ResizeObserver) new ResizeObserver(() => size(f)).observe(f.wrap);
    size(f);
  } catch (e) {
    f.fail = true; f.fig.classList.remove('c3d-active');
    if (f.wrap && f.wrap.parentNode) f.wrap.parentNode.removeChild(f.wrap);
  }
}

function wire(f) {
  const cv = f.cv; let drag = null, lastTap = 0;
  const reset = () => { f.yaw = f.y0; f.pitch = f.p0; render(f); };
  const pmin = () => (f.up ? 2 : 38), pmax = () => (f.up ? 30 : 78);
  cv.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, yaw: f.yaw, pitch: f.pitch, moved: false }; try { cv.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } });
  cv.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
    f.yaw = Math.max(f.y0 - YAW, Math.min(f.y0 + YAW, drag.yaw + dx * 0.35));
    if (e.pointerType !== 'touch') f.pitch = Math.max(pmin(), Math.min(pmax(), drag.pitch + dy * 0.3));
    render(f);
  });
  const up = () => {
    if (drag && !drag.moved) { const n = Date.now(); if (n - lastTap < 380) { reset(); lastTap = 0; } else lastTap = n; }
    drag = null;
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', () => { drag = null; });
  cv.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') f.yaw = Math.max(f.y0 - YAW, f.yaw - 5);
    else if (e.key === 'ArrowRight') f.yaw = Math.min(f.y0 + YAW, f.yaw + 5);
    else if (e.key === 'ArrowUp') f.pitch = Math.min(pmax(), f.pitch + 4);
    else if (e.key === 'ArrowDown') f.pitch = Math.max(pmin(), f.pitch - 4);
    else if (e.key === 'Home') { f.yaw = f.y0; f.pitch = f.p0; } else return;
    e.preventDefault(); render(f);
  });
}

function setFlat(v) {
  flat = v; document.body.classList.toggle('c3d-flat', v);
  try { localStorage.setItem(KEY, v ? '2' : '3'); } catch (e) { /* ignore */ }
  state.forEach((f) => { if (f.btn) f.btn.textContent = v ? '3D view' : 'Flat view'; });
  if (!v) state.forEach((f) => { if (f.built) size(f); });
}

function start() {
  try { flat = localStorage.getItem(KEY) === '2'; } catch (e) { flat = false; }
  injectCss(); document.body.classList.toggle('c3d-flat', flat);
  figs.forEach((fig) => { if (fig.querySelector('svg')) state.push({ fig, built: false, fail: false, raf: 0 }); });
  const lost = () => { state.forEach((f) => { f.fail = true; f.fig.classList.remove('c3d-active'); }); };
  R.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); lost(); });
  const go = (f) => { if (!f.built && !f.fail) build(f); };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { const f = state.find((s) => s.fig === en.target); if (f) go(f); } }), { rootMargin: '400px 0px' });
    state.forEach((f) => io.observe(f.fig));
  } else state.forEach(go);
  new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}
if (R) start();
