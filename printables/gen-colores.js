'use strict';
// printables/gen-colores.js — printable "Une los colores" (number-link) sheets, the paper
// version of the game in juegos.html. Each pair of dots has the same color AND the same
// number (so it also works printed in black and white): join each pair with a line,
// lines don't cross, and every square must be used. Every puzzle is checked to have
// exactly ONE solution. No AI; fixed seeds, so re-running changes nothing.
//   facil   5×5, 4 pairs, 2 boards per sheet · medio 6×6, 5 pairs, 2 per sheet
//   dificil 7×7, 8 pairs, 1 board per sheet     (20 sheets each, with answer key)
// Run: node printables/gen-colores.js [--write]   then build-hubs.js and build-og.js

const L = require('./lib');
const { W, BODY_TOP, BODY_FONT } = L;

function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const LEVELS = ['facil', 'medio', 'dificil'];
const CFG = { facil: { n: 5, k: 4, per: 2 }, medio: { n: 6, k: 5, per: 2 }, dificil: { n: 7, k: 8, per: 1 } };
const AGE = { facil: '4-6', medio: '6-8', dificil: '8-12' };
const COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#f97316', '#ec4899', '#06b6d4'];
const pad = n => String(n).padStart(2, '0');

const neighbours = n => i => { const r = Math.floor(i / n), c = i % n, o = []; if (r) o.push(i - n); if (r < n - 1) o.push(i + n); if (c) o.push(i - 1); if (c < n - 1) o.push(i + 1); return o; };

// Same idea as the game: a random path through every cell ("backbite" moves), cut into
// k pieces of 3+ cells; the ends of each piece are the two dots.
function candidate(n, k, r) {
  const rnd = m => Math.floor(r() * m), nb = neighbours(n);
  let p = [];
  for (let row = 0; row < n; row++) for (let c = 0; c < n; c++) p.push(row * n + (row % 2 ? n - 1 - c : c));
  for (let s = 0; s < n * n * 40; s++) {
    if (r() < 0.5) p.reverse();
    const end = p[p.length - 1], cand = nb(end).filter(x => x !== p[p.length - 2]);
    const j = p.indexOf(cand[rnd(cand.length)]);
    p = p.slice(0, j + 1).concat(p.slice(j + 1).reverse());
  }
  const sizes = Array(k).fill(3);
  for (let left = n * n - 3 * k; left > 0; left--) sizes[rnd(k)]++;
  const segs = []; let at = 0;
  for (const s of sizes) { segs.push(p.slice(at, at + s)); at += s; }
  if (segs.some(s => nb(s[0]).includes(s[s.length - 1]))) return null;
  return segs;
}

// Counts solutions (stops at 2, or gives up after `budget` steps → treated as "not unique").
// Routes pair by pair; prunes when an empty cell is boxed in.
function countSolutions(n, ends, budget = 400000) {
  const nb = neighbours(n), N = n * n, grid = Array(N).fill(-1);
  ends.forEach(([a, b], c) => { grid[a] = c; grid[b] = c; });
  let steps = 0, found = 0;
  // After pairs 0..c-1 are routed, can pairs c.. still work? Each remaining pair's two ends
  // must touch the same empty area (or each other), and every empty area must be touched
  // by both ends of some remaining pair (otherwise it can never be filled).
  const feasible = c => {
    const comp = Array(N).fill(-1); let nc = 0;
    for (let i = 0; i < N; i++) if (grid[i] === -1 && comp[i] < 0) {
      const st = [i]; comp[i] = nc;
      while (st.length) { const v = st.pop(); for (const x of nb(v)) if (grid[x] === -1 && comp[x] < 0) { comp[x] = nc; st.push(x); } }
      nc++;
    }
    const used = Array(nc).fill(false);
    for (let p = c; p < ends.length; p++) {
      const [a, b] = ends[p];
      if (nb(a).includes(b)) continue;
      const ca = new Set(nb(a).filter(x => grid[x] === -1).map(x => comp[x]));
      const shared = nb(b).filter(x => grid[x] === -1).map(x => comp[x]).filter(k => ca.has(k));
      if (!shared.length) return false;
      shared.forEach(k => { used[k] = true; });
    }
    return used.every(Boolean);
  };
  const route = c => {
    if (found >= 2 || steps > budget) return;
    if (c === ends.length) { if (grid.every(v => v >= 0)) found++; return; }
    if (c > 0 && !feasible(c)) return;
    const [a, b] = ends[c];
    const walk = cur => {
      if (found >= 2 || ++steps > budget) return;
      for (const x of nb(cur)) {
        if (x === b) { route(c + 1); continue; }
        if (grid[x] !== -1) continue;
        grid[x] = c; walk(x); grid[x] = -1;
        if (found >= 2 || steps > budget) return;
      }
    };
    walk(a);
  };
  route(0);
  return steps > budget ? 2 : found;
}

function makePuzzle(cfg, r) {
  for (let tries = 0; tries < 20000; tries++) {
    const segs = candidate(cfg.n, cfg.k, r);
    if (!segs) continue;
    const ends = segs.map(s => [s[0], s[s.length - 1]]);
    if (countSolutions(cfg.n, ends) === 1) return segs;
  }
  throw new Error('no unique puzzle for ' + JSON.stringify(cfg));
}

function boardSvg(cfg, segs, x, y, size, answer) {
  const { n } = cfg, cell = size / n;
  const cx = i => x + (i % n + 0.5) * cell, cy = i => y + (Math.floor(i / n) + 0.5) * cell;
  let out = `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="14" fill="#fff" stroke="#4c1d95" stroke-width="4"/>`;
  for (let k = 1; k < n; k++) {
    out += `<line x1="${x + k * cell}" y1="${y}" x2="${x + k * cell}" y2="${y + size}" stroke="#d8cdee" stroke-width="2"/>`;
    out += `<line x1="${x}" y1="${y + k * cell}" x2="${x + size}" y2="${y + k * cell}" stroke="#d8cdee" stroke-width="2"/>`;
  }
  if (answer) segs.forEach((s, c) => {
    out += `<polyline points="${s.map(i => `${cx(i).toFixed(1)},${cy(i).toFixed(1)}`).join(' ')}" fill="none" stroke="${COLORS[c]}" stroke-width="${(cell * 0.3).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>`;
  });
  segs.forEach((s, c) => [s[0], s[s.length - 1]].forEach(i => {
    out += `<circle cx="${cx(i).toFixed(1)}" cy="${cy(i).toFixed(1)}" r="${(cell * 0.32).toFixed(1)}" fill="${COLORS[c]}" stroke="#1f2937" stroke-width="2"/>`;
    out += `<text x="${cx(i).toFixed(1)}" y="${(cy(i) + cell * 0.13).toFixed(1)}" text-anchor="middle" font-family="${BODY_FONT}" font-size="${(cell * 0.36).toFixed(0)}" font-weight="900" fill="#fff" stroke="#1f2937" stroke-width="1.2" paint-order="stroke">${c + 1}</text>`;
  }));
  return out;
}

function colores() {
  const items = [];
  for (const lv of LEVELS) for (let k = 1; k <= 20; k++) {
    const cfg = CFG[lv], r = rng(12000 + LEVELS.indexOf(lv) * 100 + k);
    const ps = Array.from({ length: cfg.per }, () => makePuzzle(cfg, r));
    const draw = answer => {
      if (cfg.per === 1) return boardSvg(cfg, ps[0], (W - 620) / 2, BODY_TOP + 80, 620, answer);
      const size = 370, gap = (1000 - BODY_TOP - 2 * size) / 3;
      return ps.map((p, j) => boardSvg(cfg, p, (W - size) / 2, BODY_TOP + gap * (j + 1) + size * j, size, answer)).join('');
    };
    const nm = `${cfg.n}×${cfg.n}`;
    const title_es = `Une los colores ${nm} #${k}`, title_en = `Link the colors ${nm} #${k}`;
    items.push({
      slug: `une-los-colores-${lv}-${pad(k)}`, title_es, title_en, diff: lv, age: AGE[lv],
      desc_es: `Ficha "Une los colores" ${nm} para imprimir gratis: une cada par de puntos del mismo color y número sin cruzar líneas y llena todo el tablero. Nivel ${L.DIFF[lv].es.toLowerCase()}, con solución.`,
      desc_en: `Free printable "Link the colors" ${nm} sheet: join each pair of dots with the same color and number without crossing lines, filling the whole board. ${L.DIFF[lv].en} level, with answer key.`,
      tip_es: 'Empieza por los puntos que están en las orillas o muy cerca uno del otro: suelen tener un solo camino.',
      tip_en: 'Start with the dots on the edges or very close together: they usually have only one way to go.',
      sheet: L.sheet({ cat: 'colores', title: title_es, diff: lv, instruction: 'Une los puntos del mismo número sin cruzar líneas y usa todas las casillas', body: draw(false) }),
      answer: L.sheet({ cat: 'colores', title: title_es, diff: lv, instruction: 'Solución', body: draw(true), answer: true }),
      sheet_en: L.sheet({ cat: 'colores', title: title_en, diff: lv, lang: 'en', instruction: 'Join the dots with the same number without crossing lines and use every square', body: draw(false) }),
      answer_en: L.sheet({ cat: 'colores', title: title_en, diff: lv, lang: 'en', instruction: 'Answer key', body: draw(true), answer: true }),
    });
  }
  return items;
}

const build = () => ({ colores: colores() });
module.exports = { build, _t: { candidate, countSolutions, makePuzzle, rng, CFG } };
if (require.main === module) {
  const t0 = Date.now(), all = build();
  for (const [cat, items] of Object.entries(all)) {
    console.log(`${cat}: ${items.length} fichas (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
    if (process.argv.includes('--write')) L.writeCategory(cat, items);
  }
}
