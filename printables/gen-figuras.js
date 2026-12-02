'use strict';
// printables/gen-figuras.js — printable "Arma la figura" sheets, the paper version of the
// polyomino game in juegos.html: an empty abstract shape at the top and colored pieces at
// the bottom, drawn at the SAME scale so they can be cut out and placed on the shape.
// The answer key shows the shape filled. The shape is cut into the pieces, so it always
// has a solution. No AI; fixed seeds, so re-running changes nothing.
//   facil   12 squares, 4 pieces · medio 18 squares, 5 pieces · dificil 26 squares, 7 pieces
// Run: node printables/gen-figuras.js [--write]   then build-hubs.js and build-og.js

const L = require('./lib');
const { W, BODY_TOP, BODY_FONT } = L;

function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const LEVELS = ['facil', 'medio', 'dificil'];
const CFG = { facil: { size: 5, cells: 12, pieces: 4, cell: 70 }, medio: { size: 6, cells: 18, pieces: 5, cell: 58 }, dificil: { size: 7, cells: 26, pieces: 7, cell: 48 } };
const AGE = { facil: '4-6', medio: '6-8', dificil: '8-12' };
const COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#f97316', '#ec4899', '#06b6d4'];
const pad = n => String(n).padStart(2, '0');

// Same as the game: a random blob cut into connected pieces of 2-5 squares.
function shapePuzzle({ size, cells, pieces }, r) {
  const rnd = m => Math.floor(r() * m);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nb = i => { const y = Math.floor(i / size), x = i % size, o = []; if (y) o.push(i - size); if (y < size - 1) o.push(i + size); if (x) o.push(i - 1); if (x < size - 1) o.push(i + 1); return o; };
  for (let tries = 0; tries < 2000; tries++) {
    const region = new Set([rnd(size * size)]);
    while (region.size < cells) { const from = [...region][rnd(region.size)]; const n = nb(from); region.add(n[rnd(n.length)]); }
    const label = new Map(), seeds = shuffle([...region]).slice(0, pieces);
    seeds.forEach((s, p) => label.set(s, p));
    let grew = true;
    while (grew) {
      grew = false;
      for (const p of shuffle([...Array(pieces).keys()])) {
        const mine = [...label].filter(([, q]) => q === p).map(([c]) => c);
        if (mine.length >= 5) continue;
        const free = shuffle(mine.flatMap(nb).filter(c => region.has(c) && !label.has(c)));
        if (free.length) { label.set(free[0], p); grew = true; }
      }
    }
    if (label.size !== region.size) continue;
    const groups = Array.from({ length: pieces }, (_, p) => [...label].filter(([, q]) => q === p).map(([c]) => [c % size, Math.floor(c / size)]));
    if (groups.some(g => g.length < 2)) continue;
    return { region, groups, rot: groups.map(() => rnd(4)) };
  }
  throw new Error('no shape');
}
const norm = cs => { const mx = Math.min(...cs.map(c => c[0])), my = Math.min(...cs.map(c => c[1])); return cs.map(([x, y]) => [x - mx, y - my]); };
const rot = cs => norm(cs.map(([x, y]) => [-y, x]));

function sheetBody(cfg, pz, answer, lang = 'es') {
  const { size, cell } = cfg;
  const xs = [...pz.region].map(i => i % size), ys = [...pz.region].map(i => Math.floor(i / size));
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const bw = (maxX - minX + 1) * cell, bh = (maxY - minY + 1) * cell;
  const ox = (W - bw) / 2, oy = BODY_TOP + 30;
  let out = '';
  const owner = new Map(); pz.groups.forEach((g, p) => g.forEach(([x, y]) => owner.set(y * size + x, p)));
  for (const i of pz.region) {
    const x = ox + (i % size - minX) * cell, y = oy + (Math.floor(i / size) - minY) * cell;
    out += answer
      ? `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="${COLORS[owner.get(i) % COLORS.length]}" stroke="#1f2937" stroke-width="2"/>`
      : `<rect x="${x + 2}" y="${y + 2}" width="${cell - 4}" height="${cell - 4}" rx="4" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2" stroke-dasharray="7 5"/>`;
  }
  if (answer) return out;
  // Pieces to cut out, same scale, randomly turned; simple shelf packing below the shape.
  const top = oy + bh + 46, gap = 26;
  out += `<text x="${W / 2}" y="${top - 14}" text-anchor="middle" font-family="${BODY_FONT}" font-size="16" font-weight="800" fill="#6b7280">✂️ ${lang === 'en' ? 'Cut out the pieces along the edge' : 'Recorta las piezas por la orilla'}</text>`;
  // Rows of pieces, each row centered on the page.
  const rows = [[]]; let rowW = 0;
  pz.groups.forEach((g, p) => {
    let cs = norm(g); for (let k = 0; k < pz.rot[p]; k++) cs = rot(cs);
    const w = (Math.max(...cs.map(c => c[0])) + 1) * cell, h = (Math.max(...cs.map(c => c[1])) + 1) * cell;
    if (rows[rows.length - 1].length && rowW + gap + w > W - 100) { rows.push([]); rowW = 0; }
    rowW += (rows[rows.length - 1].length ? gap : 0) + w;
    rows[rows.length - 1].push({ p, cs, w, h });
  });
  let y = top + 6;
  for (const row of rows) {
    const total = row.reduce((s, it) => s + it.w, 0) + gap * (row.length - 1);
    let x = (W - total) / 2;
    for (const { p, cs, w } of row) {
      cs.forEach(([cx, cy]) => { out += `<rect x="${x + cx * cell}" y="${y + cy * cell}" width="${cell}" height="${cell}" fill="${COLORS[p % COLORS.length]}" stroke="#1f2937" stroke-width="2.5"/>`; });
      x += w + gap;
    }
    y += Math.max(...row.map(it => it.h)) + gap;
  }
  if (y - gap > 1000) throw new Error('pieces do not fit on the page');
  return out;
}

function figuras() {
  const items = [];
  for (const lv of LEVELS) for (let k = 1; k <= 20; k++) {
    const cfg = CFG[lv], r = rng(15000 + LEVELS.indexOf(lv) * 100 + k);
    // A shape whose pieces fit below it on the page (try the next one if not).
    let pz;
    for (let t = 0; ; t++) { pz = shapePuzzle(cfg, r); try { sheetBody(cfg, pz, false); break; } catch (e) { if (t > 50) throw e; } }
    const title_es = `Arma la figura #${k}`, title_en = `Build the shape #${k}`;
    items.push({
      slug: `arma-la-figura-${lv}-${pad(k)}`, title_es, title_en, diff: lv, age: AGE[lv],
      desc_es: `Ficha "Arma la figura" para imprimir gratis: recorta ${cfg.pieces} piezas de colores y acomódalas para llenar la figura. Rompecabezas de lógica espacial, nivel ${L.DIFF[lv].es.toLowerCase()}, con solución.`,
      desc_en: `Free printable "Build the shape" sheet: cut out ${cfg.pieces} colored pieces and fit them to fill the shape. A spatial-logic puzzle, ${L.DIFF[lv].en.toLowerCase()} level, with answer key.`,
      tip_es: 'Empieza por la pieza más grande y por las esquinas de la figura. ¡Puedes girar las piezas!',
      tip_en: 'Start with the biggest piece and the corners of the shape. You can turn the pieces!',
      sheet: L.sheet({ cat: 'figuras', title: title_es, diff: lv, instruction: 'Recorta las piezas y acomódalas para llenar la figura (puedes girarlas)', body: sheetBody(cfg, pz, false) }),
      answer: L.sheet({ cat: 'figuras', title: title_es, diff: lv, instruction: 'Solución', body: sheetBody(cfg, pz, true), answer: true }),
      sheet_en: L.sheet({ cat: 'figuras', title: title_en, diff: lv, lang: 'en', instruction: 'Cut out the pieces and fit them to fill the shape (you can turn them)', body: sheetBody(cfg, pz, false, 'en') }),
      answer_en: L.sheet({ cat: 'figuras', title: title_en, diff: lv, lang: 'en', instruction: 'Answer key', body: sheetBody(cfg, pz, true, 'en'), answer: true }),
    });
  }
  return items;
}

const build = () => ({ figuras: figuras() });
module.exports = { build, _t: { shapePuzzle, CFG, rng } };
if (require.main === module) {
  const all = build();
  for (const [cat, items] of Object.entries(all)) {
    console.log(`${cat}: ${items.length} fichas`);
    if (process.argv.includes('--write')) L.writeCategory(cat, items);
  }
}
