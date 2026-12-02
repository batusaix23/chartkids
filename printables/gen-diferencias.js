'use strict';
// printables/gen-diferencias.js — printable "Busca las diferencias" sheets: two pictures
// made of simple colored shapes (circle, square, triangle, star, heart); the bottom one
// has N changes (a different color, a missing shape or a different shape). The answer
// key circles every change. No AI; fixed seeds, so re-running changes nothing.
//   facil 8 shapes, 3 changes · medio 12 shapes, 5 changes · dificil 16 shapes, 7 changes
// Run: node printables/gen-diferencias.js [--write]   then build-hubs.js and build-og.js

const L = require('./lib');
const { W, BODY_TOP, BODY_FONT } = L;

function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const LEVELS = ['facil', 'medio', 'dificil'];
const CFG = { facil: { items: 8, diffs: 3, r: 34 }, medio: { items: 12, diffs: 5, r: 29 }, dificil: { items: 16, diffs: 7, r: 25 } };
const AGE = { facil: '4-6', medio: '6-8', dificil: '8-12' };
const COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#f97316', '#ec4899', '#06b6d4'];
const SHAPES = ['circle', 'square', 'triangle', 'star', 'heart'];
const PW = 600, PH = 340;                       // each picture
const pad = n => String(n).padStart(2, '0');

function shapeSvg({ x, y, s, c }, r) {
  const st = `fill="${c}" stroke="#1f2937" stroke-width="3" stroke-linejoin="round"`;
  if (s === 'circle') return `<circle cx="${x}" cy="${y}" r="${r}" ${st}/>`;
  if (s === 'square') return `<rect x="${x - r * 0.85}" y="${y - r * 0.85}" width="${r * 1.7}" height="${r * 1.7}" rx="6" ${st}/>`;
  if (s === 'triangle') return `<polygon points="${x},${y - r} ${x + r * 0.95},${y + r * 0.75} ${x - r * 0.95},${y + r * 0.75}" ${st}/>`;
  if (s === 'star') {
    const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; p.push(`${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`); }
    return `<polygon points="${p.join(' ')}" ${st}/>`;
  }
  // heart
  const k = r / 30;
  return `<path d="M ${x} ${y + 24 * k} C ${x - 40 * k} ${y - 4 * k} ${x - 26 * k} ${y - 34 * k} ${x} ${y - 14 * k} C ${x + 26 * k} ${y - 34 * k} ${x + 40 * k} ${y - 4 * k} ${x} ${y + 24 * k} Z" ${st}/>`;
}

function makeScene(cfg, r) {
  const rnd = m => Math.floor(r() * m);
  const items = [], R = cfg.r;
  for (let tries = 0; items.length < cfg.items && tries < 5000; tries++) {
    const x = R + 14 + rnd(PW - 2 * R - 28), y = R + 14 + rnd(PH - 2 * R - 28);
    if (items.some(o => Math.hypot(o.x - x, o.y - y) < R * 2.5)) continue;
    items.push({ x, y, s: SHAPES[rnd(SHAPES.length)], c: COLORS[rnd(COLORS.length)] });
  }
  if (items.length < cfg.items) throw new Error('scene too full');
  // changes on distinct shapes: 0 color, 1 missing, 2 other shape
  const picks = []; while (picks.length < cfg.diffs) { const i = rnd(items.length); if (!picks.includes(i)) picks.push(i); }
  const changed = items.map(o => ({ ...o }));
  picks.forEach((i, k) => {
    const kind = k === 0 ? 1 : rnd(3);   // always at least one missing shape
    if (kind === 0) { let c; do c = COLORS[rnd(COLORS.length)]; while (c === items[i].c); changed[i].c = c; }
    else if (kind === 1) changed[i].gone = true;
    else { let s; do s = SHAPES[rnd(SHAPES.length)]; while (s === items[i].s); changed[i].s = s; }
  });
  return { items, changed, picks };
}

function body(cfg, sc, answer, lang = 'es') {
  const en = lang === 'en';
  const ox = (W - PW) / 2, y1 = BODY_TOP + 40, y2 = y1 + PH + 70;
  const panel = (y, list, mark) => `<g transform="translate(${ox},${y})"><rect width="${PW}" height="${PH}" rx="18" fill="#fffaf3" stroke="#4c1d95" stroke-width="4"/>` +
    list.filter(o => !o.gone).map(o => shapeSvg(o, cfg.r)).join('') +
    (mark ? sc.picks.map(i => `<circle cx="${sc.items[i].x}" cy="${sc.items[i].y}" r="${cfg.r * 1.55}" fill="none" stroke="#dc2626" stroke-width="5"/>`).join('') : '') + '</g>';
  return panel(y1, sc.items, false) +
    `<text x="${W / 2}" y="${y1 + PH + 44}" text-anchor="middle" font-family="${BODY_FONT}" font-size="20" font-weight="900" fill="#4c1d95">⬇ ${cfg.diffs} ${en ? (answer ? 'differences marked' : 'differences: find them and circle them!') : (answer ? 'diferencias marcadas' : 'diferencias: ¡encuéntralas y enciérralas!')} ⬇</text>` +
    panel(y2, sc.changed, answer);
}

function diferencias() {
  const items = [];
  for (const lv of LEVELS) for (let k = 1; k <= 20; k++) {
    const cfg = CFG[lv], sc = makeScene(cfg, rng(18000 + LEVELS.indexOf(lv) * 100 + k));
    const title_es = `Busca las diferencias #${k}`, title_en = `Spot the differences #${k}`;
    items.push({
      slug: `busca-las-diferencias-${lv}-${pad(k)}`, title_es, title_en, diff: lv, age: AGE[lv],
      desc_es: `Ficha "Busca las ${cfg.diffs} diferencias" para imprimir gratis: compara los dos dibujos y encierra lo que cambió (color, forma o una figura que falta). Nivel ${L.DIFF[lv].es.toLowerCase()}, con solución.`,
      desc_en: `Free printable "Spot the ${cfg.diffs} differences" sheet: compare both pictures and circle what changed (color, shape or a missing one). ${L.DIFF[lv].en} level, with answer key.`,
      tip_es: 'Revisa por partes: primero la fila de arriba, luego la del medio y al final la de abajo.',
      tip_en: 'Check part by part: first the top row, then the middle, then the bottom.',
      sheet: L.sheet({ cat: 'diferencias', title: title_es, diff: lv, instruction: `Encuentra las ${cfg.diffs} diferencias entre los dos dibujos`, body: body(cfg, sc, false) }),
      answer: L.sheet({ cat: 'diferencias', title: title_es, diff: lv, instruction: 'Solución', body: body(cfg, sc, true), answer: true }),
      sheet_en: L.sheet({ cat: 'diferencias', title: title_en, diff: lv, lang: 'en', instruction: `Find the ${cfg.diffs} differences between the two pictures`, body: body(cfg, sc, false, 'en') }),
      answer_en: L.sheet({ cat: 'diferencias', title: title_en, diff: lv, lang: 'en', instruction: 'Answer key', body: body(cfg, sc, true, 'en'), answer: true }),
    });
  }
  return items;
}

const build = () => ({ diferencias: diferencias() });
module.exports = { build, _t: { makeScene, CFG, rng } };
if (require.main === module) {
  const all = build();
  for (const [cat, items] of Object.entries(all)) {
    console.log(`${cat}: ${items.length} fichas`);
    if (process.argv.includes('--write')) L.writeCategory(cat, items);
  }
}
