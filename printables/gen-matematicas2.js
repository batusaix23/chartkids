'use strict';
// printables/gen-matematicas2.js — more math worksheets so every grade goal in
// printables/grados.js has practice: shapes, hundred chart, place value, word problems,
// telling time, halves/fourths, money, equal groups, area/perimeter, rounding, division
// with remainder, decimals, angles, fractions, volume and the coordinate plane.
// Used by gen-matematicas.js (same collection, same answer-key checks).
// Every sheet: { id, es, en, diff, age, ins, fn(r, answer) → { body, answers } }.

const L = require('./lib');
const { W, BODY_TOP, BODY_BOTTOM, BODY_FONT, EMOJI_FONT, esc } = L;
const ink = '#1e293b', red = '#dc2626', soft = '#94a3b8';
const randInt = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const pick = (r, a) => a[Math.floor(r() * a.length)];
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const simp = (n, d) => { const g = gcd(n, d) || 1; return [n / g, d / g]; };
const fstr = ([n, d]) => (d === 1 ? String(n) : `${n}/${d}`);
// Sheet language: gen-matematicas.js builds every sheet once in Spanish and once in English.
let LANG = 'es';
const T = (es, en) => (LANG === 'en' ? en : es);
const setLang = l => { LANG = l === 'en' ? 'en' : 'es'; };

function txt(x, y, s, { size = 26, anchor = 'start', color = ink, weight = 800, font = BODY_FONT } = {}) {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${color}">${esc(s)}</text>`;
}
const box = (x, y, w, h, r = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#fff" stroke="${ink}" stroke-width="2.5"/>`;
const emo = (x, y, e, size) => `<text x="${x}" y="${y}" font-family="${EMOJI_FONT}" font-size="${size}">${e}</text>`;
function wrap(s, max) {
  const out = []; let line = '';
  for (const w of s.split(' ')) { if ((line + ' ' + w).trim().length > max) { out.push(line.trim()); line = w; } else line += ' ' + w; }
  if (line.trim()) out.push(line.trim());
  return out;
}
// Stacked fraction centered at x; y = fraction bar.
function frac(x, y, n, d, { size = 30, color = ink } = {}) {
  const w = Math.max(String(n).length, String(d).length) * size * 0.62 + 10;
  return txt(x, y - 8, String(n), { size, anchor: 'middle', color }) +
    `<line x1="${x - w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y}" stroke="${color}" stroke-width="3"/>` +
    txt(x, y + size * 0.95, String(d), { size, anchor: 'middle', color });
}
// Blank fraction (two boxes), optionally filled with the answer.
function fracBlank(x, y, ans, answer, size = 28) {
  return box(x - 24, y - size - 10, 48, size + 6, 6) + `<line x1="${x - 30}" y1="${y}" x2="${x + 30}" y2="${y}" stroke="${ink}" stroke-width="3"/>` + box(x - 24, y + 6, 48, size + 6, 6) +
    (answer && ans ? txt(x, y - 10, String(ans[0]), { size, anchor: 'middle', color: red }) + txt(x, y + size + 4, String(ans[1]), { size, anchor: 'middle', color: red }) : '');
}
// Grid of cells (cols × rows) inside the body; cb(i, x, y, w, h) → svg.
function cells(n, cols, cb, top = BODY_TOP + 30) {
  const rows = Math.ceil(n / cols), cw = (W - 80) / cols, ch = (BODY_BOTTOM - top) / rows;
  let s = '';
  for (let i = 0; i < n; i++) s += cb(i, 40 + (i % cols) * cw, top + Math.floor(i / cols) * ch, cw, ch);
  return s;
}

// ── 1. Shapes ────────────────────────────────────────────────────────────────
const SHAPE_COLORS = { circulo: ['#ef4444', 'rojo', 'red'], cuadrado: ['#3b82f6', 'azul', 'blue'], triangulo: ['#facc15', 'amarillo', 'yellow'], rectangulo: ['#22c55e', 'verde', 'green'] };
function shapePath(type, cx, cy, s, fill) {
  const f = fill || '#fff', st = `fill="${f}" stroke="${ink}" stroke-width="4"`;
  if (type === 'circulo') return `<circle cx="${cx}" cy="${cy}" r="${s}" ${st}/>`;
  if (type === 'cuadrado') return `<rect x="${cx - s}" y="${cy - s}" width="${s * 2}" height="${s * 2}" ${st}/>`;
  if (type === 'rectangulo') return `<rect x="${cx - s * 1.4}" y="${cy - s * 0.75}" width="${s * 2.8}" height="${s * 1.5}" ${st}/>`;
  return `<polygon points="${cx},${cy - s * 1.1} ${cx + s * 1.15},${cy + s * 0.9} ${cx - s * 1.15},${cy + s * 0.9}" ${st}/>`;
}
function shapesColor(r, answer, types) {
  const list = Array.from({ length: 12 }, (_, i) => types[i % types.length]);
  const shuffled = L.shuffle(list, r);
  const legend = types.map((t, i) => shapePath(t, 90 + i * 180, BODY_TOP + 42, 16, SHAPE_COLORS[t][0]) + txt(116 + i * 180, BODY_TOP + 50, T(SHAPE_COLORS[t][1], SHAPE_COLORS[t][2]), { size: 22 })).join('');
  const body = cells(12, 4, (i, x, y, w, h) => shapePath(shuffled[i], x + w / 2, y + h / 2, Math.min(w, h) * 0.28, answer ? SHAPE_COLORS[shuffled[i]][0] : null), BODY_TOP + 90);
  return { body: legend + body, answers: shuffled };
}
const SOLIDS = { esfera: ['⚽', '🏀', '🌍', '🍊', '🔮'], cubo: ['🎲', '🧊', '🎁', '📦'], cono: ['🍦', '🥳', '🚧'], cilindro: ['🥫', '🥤', '🕯️', '🔋'] };
const SOLID_NAMES = Object.keys(SOLIDS);
function solidIcon(type, cx, cy) {
  const st = `fill="#fff" stroke="${ink}" stroke-width="3"`;
  if (type === 'esfera') return `<circle cx="${cx}" cy="${cy}" r="26" ${st}/><ellipse cx="${cx}" cy="${cy}" rx="26" ry="8" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="4 3"/>`;
  if (type === 'cubo') return `<polygon points="${cx - 22},${cy - 10} ${cx - 8},${cy - 24} ${cx + 24},${cy - 24} ${cx + 10},${cy - 10}" ${st}/><rect x="${cx - 22}" y="${cy - 10}" width="32" height="32" ${st}/><polygon points="${cx + 10},${cy - 10} ${cx + 24},${cy - 24} ${cx + 24},${cy + 8} ${cx + 10},${cy + 22}" ${st}/>`;
  if (type === 'cono') return `<path d="M${cx},${cy - 28} L${cx + 22},${cy + 18} A22,7 0 0 1 ${cx - 22},${cy + 18} Z" ${st}/>`;
  return `<path d="M${cx - 20},${cy - 18} L${cx - 20},${cy + 18} A20,7 0 0 0 ${cx + 20},${cy + 18} L${cx + 20},${cy - 18}" ${st}/><ellipse cx="${cx}" cy="${cy - 18}" rx="20" ry="7" ${st}/>`;
}
function solidsMatch(r, answer) {
  const n = 6, top = BODY_TOP + 30, h = (BODY_BOTTOM - top) / n, out = [], answers = [];
  const used = new Set();
  for (let i = 0; i < n; i++) {
    let t, e; do { t = pick(r, SOLID_NAMES); e = pick(r, SOLIDS[t]); } while (used.has(e)); used.add(e);
    answers.push(t);
    const y = top + i * h + h / 2;
    let s = `<rect x="40" y="${top + i * h + 6}" width="${W - 80}" height="${h - 12}" rx="14" fill="none" stroke="#e2e8f0" stroke-width="2"/>` + emo(70, y + 26, e, 64);
    SOLID_NAMES.forEach((name, k) => {
      const cx = 260 + k * 135;
      s += solidIcon(name, cx, y - 8) + txt(cx, y + 44, T(name, { esfera: 'sphere', cubo: 'cube', cono: 'cone', cilindro: 'cylinder' }[name]), { size: 18, anchor: 'middle', color: '#475569' });
      if (answer && name === t) s += `<ellipse cx="${cx}" cy="${y + 6}" rx="58" ry="56" fill="none" stroke="${red}" stroke-width="4"/>`;
    });
    out.push(s);
  }
  return { body: out.join(''), answers };
}

// ── 2. Hundred chart ─────────────────────────────────────────────────────────
function hundredChart(r, answer, { start = 1, blanks = 25 }) {
  const cs = 72, x0 = (W - cs * 10) / 2, y0 = BODY_TOP + 20, hide = new Set();
  while (hide.size < blanks) hide.add(randInt(r, 1, 99));
  let s = '';
  const answers = [];
  for (let k = 0; k < 100; k++) {
    const v = start + k, x = x0 + (k % 10) * cs, y = y0 + Math.floor(k / 10) * 76;
    const blank = hide.has(k);
    s += `<rect x="${x}" y="${y}" width="${cs}" height="76" fill="${blank ? '#fff' : (Math.floor(k / 10) % 2 ? '#f8fafc' : '#eef2ff')}" stroke="#94a3b8" stroke-width="1.5"/>`;
    if (blank) { answers.push(v); if (answer) s += txt(x + cs / 2, y + 50, String(v), { size: 28, anchor: 'middle', color: red }); }
    else s += txt(x + cs / 2, y + 50, String(v), { size: 26, anchor: 'middle', weight: 700 });
  }
  return { body: s, answers };
}

// ── 3. Place value ───────────────────────────────────────────────────────────
function baseTen(x, y, n) {
  const h = Math.floor(n / 100), t = Math.floor((n % 100) / 10), o = n % 10;
  let s = '', cx = x;
  for (let k = 0; k < h; k++) { s += `<rect x="${cx}" y="${y}" width="56" height="56" fill="#fde68a" stroke="${ink}" stroke-width="2"/>`; for (let g = 1; g < 10; g++) s += `<line x1="${(cx + g * 5.6).toFixed(1)}" y1="${y}" x2="${(cx + g * 5.6).toFixed(1)}" y2="${y + 56}" stroke="#b45309" stroke-width=".6"/><line x1="${cx}" y1="${(y + g * 5.6).toFixed(1)}" x2="${cx + 56}" y2="${(y + g * 5.6).toFixed(1)}" stroke="#b45309" stroke-width=".6"/>`; cx += 62; }
  for (let k = 0; k < t; k++) { s += `<rect x="${cx}" y="${y}" width="11" height="70" fill="#bfdbfe" stroke="${ink}" stroke-width="2"/>`; for (let g = 1; g < 10; g++) s += `<line x1="${cx}" y1="${y + g * 7}" x2="${cx + 12}" y2="${y + g * 7}" stroke="#1d4ed8" stroke-width=".8"/>`; cx += 14; }
  cx += 8;
  for (let k = 0; k < o; k++) s += `<rect x="${cx + (k % 5) * 15}" y="${y + 40 - Math.floor(k / 5) * 15}" width="12" height="12" fill="#bbf7d0" stroke="${ink}" stroke-width="2"/>`;
  return s;
}
function placeValueBlocks(r, answer, { min, max }) {
  const n = 5, top = BODY_TOP + 20, h = (BODY_BOTTOM - top) / n, out = [], answers = [], used = new Set();
  const hasH = max >= 100;
  for (let i = 0; i < n; i++) {
    let v; do { v = randInt(r, min, max); } while (used.has(v)); used.add(v);
    answers.push(v);
    const y = top + i * h;
    let s = `<rect x="40" y="${y + 6}" width="${W - 80}" height="${h - 12}" rx="14" fill="none" stroke="#e2e8f0" stroke-width="2"/>` + baseTen(60, y + 22, v);
    const labels = hasH ? [[T('centenas', 'hundreds'), Math.floor(v / 100)], [T('decenas', 'tens'), Math.floor(v % 100 / 10)], [T('unidades', 'ones'), v % 10]] : [[T('decenas', 'tens'), Math.floor(v / 10)], [T('unidades', 'ones'), v % 10]];
    labels.forEach(([lab, val], k) => {
      const bx = hasH ? 470 + k * 72 : 470 + k * 90;
      s += box(bx, y + 30, 56, 48) + txt(bx + 28, y + 100, lab, { size: 15, anchor: 'middle', color: '#475569' });
      if (answer) s += txt(bx + 28, y + 66, String(val), { size: 30, anchor: 'middle', color: red });
    });
    s += txt(hasH ? 686 : 666, y + 66, '=', { size: 30 }) + box(hasH ? 706 : 690, y + 30, hasH ? 62 : 70, 48);
    if (answer) s += txt(hasH ? 737 : 725, y + 66, String(v), { size: 24, anchor: 'middle', color: red });
    out.push(s);
  }
  return { body: out.join(''), answers };
}
function expandedForm(r, answer, { min, max }) {
  const n = 10, top = BODY_TOP + 40, h = (BODY_BOTTOM - top) / n, out = [], answers = [], used = new Set();
  for (let i = 0; i < n; i++) {
    let v; do { v = randInt(r, min, max); } while (used.has(v)); used.add(v);
    const parts = String(v).split('').map((d, k, a) => +d * 10 ** (a.length - 1 - k)).filter(Boolean);
    answers.push(parts.join(' + '));
    const y = top + i * h + h * 0.6;
    out.push(txt(60, y, `${i + 1}.`, { size: 20, color: soft }) + txt(110, y, `${v} =`, { size: 34 }) +
      `<line x1="${250}" y1="${y + 6}" x2="${W - 60}" y2="${y + 6}" stroke="${soft}" stroke-width="2"/>` +
      (answer ? txt(262, y, parts.join(' + '), { size: 30, color: red }) : ''));
  }
  return { body: txt(W / 2, BODY_TOP + 26, T('Ejemplo: 347 = 300 + 40 + 7', 'Example: 347 = 300 + 40 + 7'), { size: 22, anchor: 'middle', color: '#64748b' }) + out.join(''), answers };
}

// ── 4. Word problems ─────────────────────────────────────────────────────────
const NAMES = ['Sofía', 'Mateo', 'Valentina', 'Santiago', 'Emma', 'Lucas', 'Camila', 'Diego', 'Isabella', 'Leo', 'Mía', 'Daniel', 'Ana', 'Tomás', 'Lucía', 'Gael'];
// [Spanish, gender, English]
const THINGS = [['canicas', 'f', 'marbles'], ['lápices', 'm', 'pencils'], ['estampas', 'f', 'stickers'], ['galletas', 'f', 'cookies'], ['globos', 'm', 'balloons'], ['libros', 'm', 'books'], ['manzanas', 'f', 'apples'], ['carritos', 'm', 'toy cars'], ['flores', 'f', 'flowers'], ['dulces', 'm', 'candies']];
const cuant = g => (g === 'f' ? 'Cuántas' : 'Cuántos');
// Each template builds the Spanish and English wording from the same numbers.
const ONE_STEP = [
  (r, a, b, n, [t, g, te]) => ({ q: T(`${n} tiene ${a} ${t}. Le regalan ${b} más. ¿${cuant(g)} ${t} tiene ahora?`, `${n} has ${a} ${te}. ${n} gets ${b} more. How many ${te} does ${n} have now?`), ans: a + b }),
  (r, a, b, n, [t, g, te]) => ({ q: T(`${n} tenía ${Math.max(a, b)} ${t} y regaló ${Math.min(a, b)}. ¿${cuant(g)} le quedan?`, `${n} had ${Math.max(a, b)} ${te} and gave away ${Math.min(a, b)}. How many are left?`), ans: Math.max(a, b) - Math.min(a, b) }),
  (r, a, b) => ({ q: T(`En un árbol hay ${Math.max(a, b)} pájaros. Se van volando ${Math.min(a, b)}. ¿Cuántos pájaros quedan?`, `There are ${Math.max(a, b)} birds in a tree. ${Math.min(a, b)} fly away. How many birds are left?`), ans: Math.max(a, b) - Math.min(a, b) }),
  (r, a, b, n) => ({ q: T(`${n} leyó ${a} páginas el lunes y ${b} el martes. ¿Cuántas páginas leyó en total?`, `${n} read ${a} pages on Monday and ${b} on Tuesday. How many pages in all?`), ans: a + b }),
  (r, a, b, n, [t, g, te]) => { const m = pick(r, NAMES.filter(x => x !== n)); return { q: T(`${n} tiene ${Math.max(a, b)} ${t} y ${m} tiene ${Math.min(a, b)}. ¿${cuant(g)} ${t} más tiene ${n}?`, `${n} has ${Math.max(a, b)} ${te} and ${m} has ${Math.min(a, b)}. How many more ${te} does ${n} have?`), ans: Math.max(a, b) - Math.min(a, b) }; },
  (r, a, b) => ({ q: T(`En el salón hay ${a} niñas y ${b} niños. ¿Cuántos alumnos hay en total?`, `A class has ${a} girls and ${b} boys. How many students are there in all?`), ans: a + b }),
];
const TWO_STEP = [
  (r, n, [t, g, te]) => { const a = randInt(r, 3, 9), b = randInt(r, 4, 10), c = randInt(r, 2, a * b - 2); return { q: T(`${n} compró ${a} paquetes con ${b} ${t} cada uno. Regaló ${c}. ¿${cuant(g)} ${t} le quedan?`, `${n} bought ${a} packs with ${b} ${te} each and gave away ${c}. How many ${te} are left?`), ans: a * b - c }; },
  (r) => { const a = randInt(r, 20, 60), b = randInt(r, 5, 30), c = randInt(r, 5, a + b - 5); return { q: T(`En el autobús van ${a} personas. Suben ${b} y luego bajan ${c}. ¿Cuántas personas van ahora?`, `There are ${a} people on a bus. ${b} get on and then ${c} get off. How many people are on the bus now?`), ans: a + b - c }; },
  (r, n) => { const b = randInt(r, 2, 6), c = randInt(r, 3, 12), a = b * c + randInt(r, 0, 30); return { q: T(`${n} tiene $${a}. Compra ${b} libros de $${c} cada uno. ¿Cuánto dinero le queda?`, `${n} has $${a} and buys ${b} books for $${c} each. How much money is left?`), ans: a - b * c }; },
  (r) => { const a = randInt(r, 3, 8), b = randInt(r, 4, 9), c = randInt(r, 2, a * b - 2); return { q: T(`Una caja tiene ${a} filas de ${b} galletas. Se comen ${c}. ¿Cuántas galletas quedan?`, `A box has ${a} rows of ${b} cookies. ${c} cookies are eaten. How many cookies are left?`), ans: a * b - c }; },
  (r, n) => { const a = randInt(r, 5, 15), b = randInt(r, 3, 8), c = randInt(r, 5, a * b - 5); return { q: T(`${n} ahorra $${a} cada semana durante ${b} semanas y luego gasta $${c}. ¿Cuánto le queda?`, `${n} saves $${a} every week for ${b} weeks and then spends $${c}. How much is left?`), ans: a * b - c }; },
  (r) => { const a = randInt(r, 4, 9), b = randInt(r, 3, 8), c = randInt(r, 10, 40); return { q: T(`Hay ${a} mesas con ${b} sillas cada una y ${c} sillas extra. ¿Cuántas sillas hay en total?`, `There are ${a} tables with ${b} chairs each and ${c} extra chairs. How many chairs are there in all?`), ans: a * b + c }; },
];
function wordProblems(r, answer, { two = false, max = 20 }) {
  const n = 5, top = BODY_TOP + 20, h = (BODY_BOTTOM - top) / n, out = [], answers = [];
  const idx = L.shuffle([...Array((two ? TWO_STEP : ONE_STEP).length).keys()], r);
  for (let i = 0; i < n; i++) {
    const name = pick(r, NAMES), thing = pick(r, THINGS);
    let p;
    if (two) p = TWO_STEP[idx[i % idx.length]](r, name, thing);
    else { const a = randInt(r, 2, Math.floor(max * 0.6)), b = randInt(r, 1, max - a); p = ONE_STEP[idx[i % idx.length]](r, a, b, name, thing); }
    answers.push(p.ans);
    const y = top + i * h;
    let s = `<rect x="40" y="${y + 6}" width="${W - 80}" height="${h - 12}" rx="14" fill="none" stroke="#e2e8f0" stroke-width="2"/>` + txt(60, y + 44, `${i + 1}.`, { size: 22, color: soft });
    wrap(p.q, 50).forEach((ln, k) => { s += txt(96, y + 44 + k * 32, ln, { size: 23, weight: 700 }); });
    s += txt(W - 330, y + h - 36, T('Respuesta:', 'Answer:'), { size: 22, color: '#475569' }) + `<line x1="${W - 200}" y1="${y + h - 30}" x2="${W - 64}" y2="${y + h - 30}" stroke="${soft}" stroke-width="2"/>`;
    if (answer) s += txt(W - 132, y + h - 38, String(p.ans), { size: 30, anchor: 'middle', color: red });
    out.push(s);
  }
  return { body: out.join(''), answers };
}

// ── 5. Telling time ──────────────────────────────────────────────────────────
function clockFace(cx, cy, R, h, m) {
  let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff" stroke="${ink}" stroke-width="5"/>`;
  for (let k = 0; k < 60; k++) {
    const a = k * Math.PI / 30, big = k % 5 === 0, r1 = R - (big ? 12 : 6);
    s += `<line x1="${(cx + r1 * Math.sin(a)).toFixed(1)}" y1="${(cy - r1 * Math.cos(a)).toFixed(1)}" x2="${(cx + (R - 2) * Math.sin(a)).toFixed(1)}" y2="${(cy - (R - 2) * Math.cos(a)).toFixed(1)}" stroke="${ink}" stroke-width="${big ? 3 : 1.2}"/>`;
  }
  for (let k = 1; k <= 12; k++) { const a = k * Math.PI / 6; s += txt((cx + (R - 30) * Math.sin(a)).toFixed(1), (cy - (R - 30) * Math.cos(a) + 8).toFixed(1), String(k), { size: R * 0.2, anchor: 'middle' }); }
  const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
  s += `<line x1="${cx}" y1="${cy}" x2="${(cx + R * 0.5 * Math.sin(ha)).toFixed(1)}" y2="${(cy - R * 0.5 * Math.cos(ha)).toFixed(1)}" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>`;
  s += `<line x1="${cx}" y1="${cy}" x2="${(cx + R * 0.78 * Math.sin(ma)).toFixed(1)}" y2="${(cy - R * 0.78 * Math.cos(ma)).toFixed(1)}" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/>`;
  return s + `<circle cx="${cx}" cy="${cy}" r="6" fill="${ink}"/>`;
}
function clocks(r, answer, { step }) {
  const answers = [], used = new Set(), list = [];
  while (list.length < 6) {
    const h = randInt(r, 1, 12), m = step === 60 ? 0 : step === 30 ? pick(r, [0, 30]) : randInt(r, 0, 59 / step) * step;
    const k = `${h}:${m}`; if (used.has(k)) continue; used.add(k); list.push([h, m]);
  }
  const body = cells(6, 2, (i, x, y, w, hh) => {
    const [h, m] = list[i], t = `${h}:${String(m).padStart(2, '0')}`; answers.push(t);
    const R = Math.min(w, hh) * 0.33, cx = x + w / 2, cy = y + R + 14;
    return clockFace(cx, cy, R, h, m) + box(cx - 52, cy + R + 16, 50, 46) + txt(cx, cy + R + 50, ':', { size: 34, anchor: 'middle' }) + box(cx + 2, cy + R + 16, 50, 46) +
      (answer ? txt(cx - 27, cy + R + 50, String(h), { size: 28, anchor: 'middle', color: red }) + txt(cx + 27, cy + R + 50, String(m).padStart(2, '0'), { size: 28, anchor: 'middle', color: red }) : '');
  }, BODY_TOP + 20);
  return { body, answers };
}

// ── 6. Halves and fourths ────────────────────────────────────────────────────
function partsShape(type, cx, cy, s, parts, shaded) {
  let out = '';
  const fill = k => (k < shaded ? '#fde68a' : '#fff');
  if (type === 'circulo') {
    for (let k = 0; k < parts; k++) {
      const a0 = -Math.PI / 2 + k * 2 * Math.PI / parts, a1 = a0 + 2 * Math.PI / parts;
      out += `<path d="M${cx},${cy}L${(cx + s * Math.cos(a0)).toFixed(1)},${(cy + s * Math.sin(a0)).toFixed(1)}A${s},${s} 0 0 1 ${(cx + s * Math.cos(a1)).toFixed(1)},${(cy + s * Math.sin(a1)).toFixed(1)}Z" fill="${fill(k)}" stroke="${ink}" stroke-width="3"/>`;
    }
  } else if (parts === 4 && type === 'cuadrado') {
    for (let k = 0; k < 4; k++) out += `<rect x="${cx - s + (k % 2) * s}" y="${cy - s + Math.floor(k / 2) * s}" width="${s}" height="${s}" fill="${fill(k)}" stroke="${ink}" stroke-width="3"/>`;
  } else {
    const w = s * 2.6 / parts;
    for (let k = 0; k < parts; k++) out += `<rect x="${cx - s * 1.3 + k * w}" y="${cy - s * 0.7}" width="${w}" height="${s * 1.4}" fill="${fill(k)}" stroke="${ink}" stroke-width="3"/>`;
  }
  return out;
}
function halvesFourths(r, answer) {
  const answers = [];
  const body = cells(6, 3, (i, x, y, w, h) => {
    const parts = pick(r, [2, 4, 2, 4, 3]), type = pick(r, ['circulo', 'cuadrado', 'barra']);
    const name = parts === 2 ? 'un medio' : parts === 4 ? 'un cuarto' : 'un tercio';
    answers.push(name);
    const cx = x + w / 2, cy = y + h * 0.36;
    let s = partsShape(type, cx, cy, Math.min(w, h) * 0.24, parts, 1);
    ['un medio', 'un tercio', 'un cuarto'].forEach((opt, k) => {
      const label = T(opt, { 'un medio': 'one half', 'un tercio': 'one third', 'un cuarto': 'one fourth' }[opt]);
      const oy = y + h * 0.7 + k * 30;
      s += `<rect x="${cx - 70}" y="${oy - 18}" width="20" height="20" rx="4" fill="#fff" stroke="${ink}" stroke-width="2"/>` + txt(cx - 40, oy, label, { size: 20, weight: 700 });
      if (answer && opt === name) s += txt(cx - 60, oy, '✓', { size: 22, anchor: 'middle', color: red });
    });
    return s;
  });
  return { body, answers };
}

// ── 7. Money (US coins) ──────────────────────────────────────────────────────
const COIN = { 1: [19, '#e7a36b', '1¢'], 5: [22, '#e2e8f0', '5¢'], 10: [17, '#e2e8f0', '10¢'], 25: [25, '#e2e8f0', '25¢'] };
function coin(x, y, v) { const [rr, f, l] = COIN[v]; return `<circle cx="${x}" cy="${y}" r="${rr}" fill="${f}" stroke="#64748b" stroke-width="2.5"/>` + txt(x, y + 6, l, { size: rr * 0.7, anchor: 'middle', weight: 900, color: '#334155' }); }
function money(r, answer, { max = 99, dollars = false }) {
  const n = 6, top = BODY_TOP + 70, h = (BODY_BOTTOM - top) / n, out = [], answers = [];
  const legend = [1, 5, 10, 25].map((v, k) => coin(90 + k * 170, BODY_TOP + 34, v) + txt(122 + k * 170, BODY_TOP + 42, (LANG === 'en' ? ['1¢ penny', '5¢ nickel', '10¢ dime', '25¢ quarter'] : ['1 centavo', '5 centavos', '10 centavos', '25 centavos'])[k], { size: 18, color: '#475569' })).join('');
  for (let i = 0; i < n; i++) {
    const list = [], target = randInt(r, 10, max);
    let left = target;
    for (const v of [25, 10, 5, 1]) while (left >= v && list.length < 12 && r() < 0.9) { list.push(v); left -= v; }
    while (left > 0 && list.length < 14) { const v = [25, 10, 5, 1].find(c => c <= left); list.push(v); left -= v; }
    const bills = dollars ? randInt(r, 1, 4) : 0;
    const total = list.reduce((a, b) => a + b, 0) + bills * 100;
    answers.push(total);
    const y = top + i * h + h / 2;
    let s = `<rect x="40" y="${top + i * h + 5}" width="${W - 80}" height="${h - 10}" rx="14" fill="none" stroke="#e2e8f0" stroke-width="2"/>`, x = 70;
    for (let k = 0; k < bills; k++) { s += `<rect x="${x}" y="${y - 22}" width="72" height="44" rx="5" fill="#bbf7d0" stroke="#15803d" stroke-width="2.5"/>` + txt(x + 36, y + 8, '$1', { size: 22, anchor: 'middle', color: '#15803d' }); x += 80; }
    L.shuffle(list, r).sort((a, b) => b - a).forEach(v => { s += coin(x + COIN[v][0], y, v); x += COIN[v][0] * 2 + 6; });
    s += box(W - 170, y - 28, 110, 56);
    if (answer) s += txt(W - 115, y + 10, dollars ? `$${(total / 100).toFixed(2)}` : `${total}¢`, { size: 26, anchor: 'middle', color: red });
    out.push(s);
  }
  return { body: legend + out.join(''), answers };
}

// ── 8. Equal groups and arrays ───────────────────────────────────────────────
const DOT = ['🍎', '⭐', '🐟', '🌸', '🍪', '🐞'];
function equalGroups(r, answer) {
  const n = 5, top = BODY_TOP + 20, h = (BODY_BOTTOM - top) / n, out = [], answers = [];
  for (let i = 0; i < n; i++) {
    const g = randInt(r, 2, 5), m = randInt(r, 2, 5), e = pick(r, DOT), arr = i % 2 === 1;
    answers.push(g * m);
    const y = top + i * h;
    let s = `<rect x="40" y="${y + 6}" width="${W - 80}" height="${h - 12}" rx="14" fill="none" stroke="#e2e8f0" stroke-width="2"/>`;
    if (arr) { for (let a = 0; a < g; a++) for (let b = 0; b < m; b++) s += emo(70 + b * 34, y + 40 + a * 26, e, 22); }
    else for (let a = 0; a < g; a++) { const gx = 60 + a * 82; s += `<circle cx="${gx + 34}" cy="${y + h / 2}" r="36" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>`; for (let b = 0; b < m; b++) s += emo(gx + 12 + (b % 3) * 18, y + h / 2 - 4 + Math.floor(b / 3) * 22, e, 18); }
    const bx = 500;
    s += box(bx, y + h / 2 - 24, 46, 44) + txt(bx + 62, y + h / 2 + 10, arr ? T('filas de', 'rows of') : T('grupos de', 'groups of'), { size: 18, color: '#475569' }) + box(bx + 150, y + h / 2 - 24, 46, 44) + txt(bx + 210, y + h / 2 + 10, '=', { size: 26 }) + box(bx + 230, y + h / 2 - 24, 50, 44);
    if (answer) s += txt(bx + 23, y + h / 2 + 10, String(g), { size: 26, anchor: 'middle', color: red }) + txt(bx + 173, y + h / 2 + 10, String(m), { size: 26, anchor: 'middle', color: red }) + txt(bx + 255, y + h / 2 + 10, String(g * m), { size: 26, anchor: 'middle', color: red });
    out.push(s);
  }
  return { body: out.join(''), answers };
}

// ── 9. Area and perimeter ────────────────────────────────────────────────────
function areaPerimeter(r, answer, { grid = true }) {
  const answers = [];
  const body = cells(6, 2, (i, x, y, w, h) => {
    const a = randInt(r, 2, 7), b = randInt(r, 2, 5), u = 24;
    answers.push([a * b, 2 * (a + b)]);
    let s = '';
    const gx = x + 20, gy = y + 16;
    if (grid) {
      for (let c = 0; c <= 9; c++) for (let d = 0; d <= 6; d++) s += `<circle cx="${gx + c * u}" cy="${gy + d * u}" r="1.6" fill="#94a3b8"/>`;
      s += `<rect x="${gx + u}" y="${gy + u}" width="${a * u}" height="${b * u}" fill="#dbeafe" stroke="${ink}" stroke-width="3"/>`;
      for (let c = 1; c < a; c++) s += `<line x1="${gx + u + c * u}" y1="${gy + u}" x2="${gx + u + c * u}" y2="${gy + u + b * u}" stroke="#60a5fa" stroke-width="1"/>`;
      for (let d = 1; d < b; d++) s += `<line x1="${gx + u}" y1="${gy + u + d * u}" x2="${gx + u + a * u}" y2="${gy + u + d * u}" stroke="#60a5fa" stroke-width="1"/>`;
    } else {
      s += `<rect x="${gx + 20}" y="${gy + 20}" width="${a * 22}" height="${b * 22}" fill="#dbeafe" stroke="${ink}" stroke-width="3"/>` +
        txt(gx + 20 + a * 11, gy + 12, `${a} cm`, { size: 18, anchor: 'middle', color: '#475569' }) + txt(gx + 28 + a * 22, gy + 26 + b * 11, `${b} cm`, { size: 18, color: '#475569' });
    }
    const ty = y + h - 66;
    s += txt(x + 20, ty, T('Área:', 'Area:'), { size: 20 }) + box(x + 90, ty - 30, 60, 40) + txt(x + 158, ty, grid ? T('cuadritos', 'squares') : 'cm²', { size: 16, color: '#475569' }) +
      txt(x + 20, ty + 48, T('Perímetro:', 'Perimeter:'), { size: 20 }) + box(x + 130, ty + 18, 60, 40) + txt(x + 198, ty + 48, grid ? T('unidades', 'units') : 'cm', { size: 16, color: '#475569' });
    if (answer) s += txt(x + 120, ty, String(a * b), { size: 24, anchor: 'middle', color: red }) + txt(x + 160, ty + 48, String(2 * (a + b)), { size: 24, anchor: 'middle', color: red });
    return s;
  });
  return { body, answers };
}

// ── 10. Rounding ─────────────────────────────────────────────────────────────
function rounding(r, answer) {
  const n = 10, top = BODY_TOP + 70, h = (BODY_BOTTOM - top) / n, answers = [];
  let s = txt(150, BODY_TOP + 44, T('Número', 'Number'), { size: 22, anchor: 'middle', color: '#475569' }) + txt(420, BODY_TOP + 44, T('A la decena', 'Nearest ten'), { size: 22, anchor: 'middle', color: '#475569' }) + txt(650, BODY_TOP + 44, T('A la centena', 'Nearest hundred'), { size: 22, anchor: 'middle', color: '#475569' });
  for (let i = 0; i < n; i++) {
    const v = randInt(r, 101, 989), t = Math.round(v / 10) * 10, c = Math.round(v / 100) * 100;
    answers.push([t, c]);
    const y = top + i * h + h * 0.62;
    s += txt(150, y, String(v), { size: 34, anchor: 'middle' }) + box(360, y - 36, 120, 48) + box(590, y - 36, 120, 48);
    if (answer) s += txt(420, y, String(t), { size: 28, anchor: 'middle', color: red }) + txt(650, y, String(c), { size: 28, anchor: 'middle', color: red });
  }
  return { body: s, answers };
}

// ── 11. Division with remainder ──────────────────────────────────────────────
function divisionRemainder(r, answer) {
  const n = 12, answers = [];
  const body = cells(n, 2, (i, x, y, w, h) => {
    const b = randInt(r, 3, 9), q = randInt(r, 4, 12), rem = randInt(r, 1, b - 1), a = b * q + rem;
    answers.push([q, rem]);
    const yy = y + h * 0.6;
    return txt(x + 10, yy, `${i + 1}.`, { size: 18, color: soft }) + txt(x + 44, yy, `${a} ÷ ${b} =`, { size: 28 }) + box(x + 180, yy - 34, 54, 46) + txt(x + 244, yy, 'r', { size: 24, color: '#475569' }) + box(x + 262, yy - 34, 54, 46) +
      (answer ? txt(x + 207, yy, String(q), { size: 26, anchor: 'middle', color: red }) + txt(x + 289, yy, String(rem), { size: 26, anchor: 'middle', color: red }) : '');
  });
  return { body, answers };
}

// ── 12. Decimals ─────────────────────────────────────────────────────────────
function decimalModels(r, answer) {
  const answers = [];
  const body = cells(6, 3, (i, x, y, w, h) => {
    const hund = i % 2 === 1, cx = x + w / 2;
    let s = '', v;
    if (hund) {
      const k = randInt(r, 5, 95); v = (k / 100).toFixed(2); const u = 16, x0 = cx - 80, y0 = y + 18;
      for (let c = 0; c < 100; c++) s += `<rect x="${x0 + (c % 10) * u}" y="${y0 + Math.floor(c / 10) * u}" width="${u}" height="${u}" fill="${c < k ? '#bfdbfe' : '#fff'}" stroke="#64748b" stroke-width="1"/>`;
    } else {
      const k = randInt(r, 1, 9); v = (k / 10).toFixed(1); const u = 16, x0 = cx - 80, y0 = y + 18;
      for (let c = 0; c < 10; c++) s += `<rect x="${x0 + c * u}" y="${y0}" width="${u}" height="160" fill="${c < k ? '#fde68a' : '#fff'}" stroke="#64748b" stroke-width="1.5"/>`;
    }
    answers.push(v);
    s += box(cx - 60, y + 196, 120, 48);
    if (answer) s += txt(cx, y + 230, v, { size: 28, anchor: 'middle', color: red });
    return s;
  });
  return { body, answers };
}
function decimalCompare(r, answer) {
  const n = 8, top = BODY_TOP + 60, h = (BODY_BOTTOM - top) / n, answers = [];
  let s = txt(W / 2, BODY_TOP + 36, T('Escribe  >   <   o   =  en cada círculo', 'Write  >   <   or   =  in each circle'), { size: 22, anchor: 'middle', color: '#64748b' });
  for (let i = 0; i < n; i++) {
    const a = randInt(r, 1, 99) / 100, b = r() < 0.15 ? a : randInt(r, 1, 99) / 100;
    const sa = r() < 0.5 && Math.round(a * 100) % 10 === 0 ? a.toFixed(1) : a.toFixed(2), sb = b.toFixed(2);
    const sign = a > b ? '>' : a < b ? '<' : '=';
    answers.push(sign);
    const y = top + i * h + h * 0.62;
    s += txt(W / 2 - 130, y, sa, { size: 46, anchor: 'middle' }) + `<circle cx="${W / 2}" cy="${y - 16}" r="32" fill="#fff" stroke="${ink}" stroke-width="3"/>` + txt(W / 2 + 130, y, sb, { size: 46, anchor: 'middle' }) +
      (answer ? txt(W / 2, y - 2, sign, { size: 44, anchor: 'middle', color: red }) : '');
  }
  return { body: s, answers };
}
function decimalOps(r, answer, { mult = false }) {
  const n = 12, cols = 4, answers = [];
  const body = cells(n, cols, (i, x, y, w, h) => {
    let a, b, op, ans;
    if (mult && i % 2 === 1) { a = randInt(r, 11, 99) / 10; b = randInt(r, 2, 9); op = '×'; ans = Math.round(a * b * 10) / 10; a = a.toFixed(1); b = String(b); ans = ans.toFixed(1); }
    else { const x1 = randInt(r, 100, 9999) / 100, x2 = randInt(r, 100, 9999) / 100; op = i % 2 === 0 ? '+' : '-'; const [p, q] = op === '-' && x2 > x1 ? [x2, x1] : [x1, x2]; a = p.toFixed(2); b = q.toFixed(2); ans = (Math.round((op === '+' ? p + q : p - q) * 100) / 100).toFixed(2); }
    answers.push(ans);
    const mono = "'Courier New',monospace", cx = x + w * 0.75, yy = y + 46, size = 30;
    return txt(x + 6, yy, `${i + 1}.`, { size: 16, color: soft }) + txt(cx, yy, a, { size, anchor: 'end', font: mono, weight: 700 }) + txt(cx - 120, yy + 36, op, { size, font: mono, weight: 700 }) +
      txt(cx, yy + 36, b, { size, anchor: 'end', font: mono, weight: 700 }) + `<line x1="${cx - 120}" y1="${yy + 48}" x2="${cx + 4}" y2="${yy + 48}" stroke="${ink}" stroke-width="3"/>` +
      (answer ? txt(cx, yy + 86, ans, { size, anchor: 'end', font: mono, weight: 700, color: red }) : '');
  });
  return { body, answers };
}

// ── 13. Angles (with a printed protractor) ──────────────────────────────────
function angles(r, answer) {
  const answers = [];
  const body = cells(6, 2, (i, x, y, w, h) => {
    const deg = pick(r, [20, 30, 40, 45, 50, 60, 70, 90, 100, 110, 120, 135, 140, 150, 160]);
    const kind = deg < 90 ? 'agudo' : deg === 90 ? 'recto' : 'obtuso';
    answers.push([deg, kind]);
    const cx = x + w / 2, cy = y + 150, R = 120;
    let s = `<path d="M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy} Z" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>`;
    for (let d = 0; d <= 180; d += 10) {
      const a = d * Math.PI / 180, r1 = d % 30 === 0 ? R - 16 : R - 9;
      s += `<line x1="${(cx + r1 * Math.cos(a)).toFixed(1)}" y1="${(cy - r1 * Math.sin(a)).toFixed(1)}" x2="${(cx + R * Math.cos(a)).toFixed(1)}" y2="${(cy - R * Math.sin(a)).toFixed(1)}" stroke="#64748b" stroke-width="1.4"/>`;
      if (d % 30 === 0) s += txt((cx + (R - 30) * Math.cos(a)).toFixed(1), (cy - (R - 30) * Math.sin(a) + 5).toFixed(1), String(d), { size: 12, anchor: 'middle', color: '#64748b', weight: 700 });
    }
    const a = deg * Math.PI / 180;
    s += `<line x1="${cx}" y1="${cy}" x2="${cx + R + 10}" y2="${cy}" stroke="${ink}" stroke-width="4"/><line x1="${cx}" y1="${cy}" x2="${(cx + (R + 10) * Math.cos(a)).toFixed(1)}" y2="${(cy - (R + 10) * Math.sin(a)).toFixed(1)}" stroke="${ink}" stroke-width="4"/>` +
      `<path d="M${cx + 30},${cy} A30,30 0 0 0 ${(cx + 30 * Math.cos(a)).toFixed(1)},${(cy - 30 * Math.sin(a)).toFixed(1)}" fill="none" stroke="#2563eb" stroke-width="3"/>`;
    const ty = cy + 50;
    s += box(cx - 120, ty - 32, 70, 44) + txt(cx - 44, ty, '°', { size: 26 });
    ['agudo', 'recto', 'obtuso'].forEach((o, k) => { const ox = cx - 10 + k * 66; s += txt(ox + 22, ty, T(o, { agudo: 'acute', recto: 'right', obtuso: 'obtuse' }[o]), { size: 16, anchor: 'middle', weight: 700 }); if (answer && o === kind) s += `<ellipse cx="${ox + 22}" cy="${ty - 6}" rx="32" ry="16" fill="none" stroke="${red}" stroke-width="3"/>`; });
    if (answer) s += txt(cx - 85, ty, String(deg), { size: 24, anchor: 'middle', color: red });
    return s;
  });
  return { body, answers };
}

// ── 14. Fractions ────────────────────────────────────────────────────────────
function fracBar(x, y, w, h, d, k, color) {
  let s = '';
  for (let j = 0; j < d; j++) s += `<rect x="${(x + j * w / d).toFixed(1)}" y="${y}" width="${(w / d).toFixed(1)}" height="${h}" fill="${j < k ? color : '#fff'}" stroke="${ink}" stroke-width="2"/>`;
  return s;
}
function equivalentFractions(r, answer) {
  const n = 6, top = BODY_TOP + 20, h = (BODY_BOTTOM - top) / n, answers = [], used = new Set();
  let s = '';
  for (let i = 0; i < n; i++) {
    let d, k, m; do { d = pick(r, [2, 3, 4, 5]); k = randInt(r, 1, d - 1); m = pick(r, [2, 3, 4]); } while (used.has(`${k}/${d}x${m}`)); used.add(`${k}/${d}x${m}`);
    answers.push(k * m);
    const y = top + i * h;
    s += fracBar(60, y + 18, 360, 32, d, k, '#fde68a') + fracBar(60, y + 60, 360, 32, d * m, k * m, '#bfdbfe') +
      frac(510, y + 56, k, d) + txt(565, y + 66, '=', { size: 32 }) + box(608, y + 14, 50, 40, 6) + `<line x1="602" y1="${y + 58}" x2="664" y2="${y + 58}" stroke="${ink}" stroke-width="3"/>` + txt(633, y + 92, String(d * m), { size: 30, anchor: 'middle' }) +
      (answer ? txt(633, y + 46, String(k * m), { size: 28, anchor: 'middle', color: red }) : '');
  }
  return { body: s, answers };
}
function fractionOps(r, answer, { mode }) {
  const n = 10, answers = [];
  const body = cells(n, 2, (i, x, y, w, h) => {
    for (let tries = 0; tries < 50; tries++) { const out = one(i, x, y, w, h); if (out) return out; }
    throw new Error('fractionOps: no valid problem');
  });
  function one(i, x, y, w, h) {
    let a, b, c, d, op, res;
    if (mode === 'same') { d = pick(r, [4, 5, 6, 8, 10, 12]); a = randInt(r, 1, d - 2); c = randInt(r, 1, d - a - 1); b = d; op = i % 3 === 2 ? '-' : '+'; if (op === '-' && c > a) [a, c] = [c, a]; res = [op === '+' ? a + c : a - c, d]; }
    else if (mode === 'unlike') { b = pick(r, [2, 3, 4, 5, 6]); d = pick(r, [3, 4, 6, 8, 10, 12].filter(v => v !== b)); a = randInt(r, 1, b - 1); c = randInt(r, 1, d - 1); op = i % 3 === 2 ? '-' : '+'; if (op === '-' && a / b < c / d) [a, b, c, d] = [c, d, a, b]; res = simp(op === '+' ? a * d + c * b : a * d - c * b, b * d); }
    else { b = pick(r, [2, 3, 4, 5, 6, 8]); d = pick(r, [2, 3, 4, 5, 6]); a = randInt(r, 1, b - 1); c = randInt(r, 1, d - 1); op = '×'; if (i % 4 === 3) { a = randInt(r, 2, 6); b = 1; } res = simp(a * c, b * d); }
    if (res[0] === 0 || res[1] === 1) return null;
    answers.push(fstr(res));
    const yy = y + h * 0.5, x0 = x + 50;
    return txt(x + 8, yy + 10, `${i + 1}.`, { size: 18, color: soft }) + (b === 1 ? txt(x0, yy + 14, String(a), { size: 30, anchor: 'middle' }) : frac(x0, yy, a, b)) + txt(x0 + 44, yy + 12, op, { size: 30, anchor: 'middle' }) + frac(x0 + 90, yy, c, d) + txt(x0 + 134, yy + 12, '=', { size: 30, anchor: 'middle' }) +
      fracBlank(x0 + 190, yy, res, answer);
  }
  const note = mode === 'same' ? '' : txt(W / 2, BODY_TOP + 22, T('Simplifica el resultado cuando se pueda.', 'Simplify the answer when you can.'), { size: 20, anchor: 'middle', color: '#64748b' });
  return { body: note + body, answers };
}

// ── 15. Volume ───────────────────────────────────────────────────────────────
function isoBox(cx, cy, l, w, h, u, unitCubes) {
  const dx = u * 0.5, dy = u * 0.3, P = (i, j, k) => [cx + i * u + j * dx, cy - k * u - j * dy];   // depth recedes up-right
  const p = (i, j, k) => P(i, j, k).map(v => v.toFixed(1)).join(',');
  let s = '';
  if (unitCubes) {
    for (let k = 0; k < h; k++) for (let j = w - 1; j >= 0; j--) for (let i = 0; i < l; i++) {
      s += `<polygon points="${p(i, j, k)} ${p(i + 1, j, k)} ${p(i + 1, j, k + 1)} ${p(i, j, k + 1)}" fill="#bfdbfe" stroke="${ink}" stroke-width="1.5"/>` +
        `<polygon points="${p(i, j, k + 1)} ${p(i + 1, j, k + 1)} ${p(i + 1, j + 1, k + 1)} ${p(i, j + 1, k + 1)}" fill="#dbeafe" stroke="${ink}" stroke-width="1.5"/>` +
        `<polygon points="${p(i + 1, j, k)} ${p(i + 1, j + 1, k)} ${p(i + 1, j + 1, k + 1)} ${p(i + 1, j, k + 1)}" fill="#93c5fd" stroke="${ink}" stroke-width="1.5"/>`;
    }
    return s;
  }
  return `<polygon points="${p(0, 0, 0)} ${p(l, 0, 0)} ${p(l, 0, h)} ${p(0, 0, h)}" fill="#bfdbfe" stroke="${ink}" stroke-width="3"/>` +
    `<polygon points="${p(0, 0, h)} ${p(l, 0, h)} ${p(l, w, h)} ${p(0, w, h)}" fill="#dbeafe" stroke="${ink}" stroke-width="3"/>` +
    `<polygon points="${p(l, 0, 0)} ${p(l, w, 0)} ${p(l, w, h)} ${p(l, 0, h)}" fill="#93c5fd" stroke="${ink}" stroke-width="3"/>`;
}
function volume(r, answer, { cubes }) {
  const answers = [];
  const body = cells(6, 2, (i, x, y, w, hh) => {
    const l = randInt(r, 2, cubes ? 4 : 9), d = randInt(r, 1, cubes ? 3 : 6), h = randInt(r, 1, cubes ? 3 : 8);
    answers.push(l * d * h);
    const u = cubes ? 30 : Math.min(18, 150 / (h + d * 0.3 + 1.5), 220 / (l + d * 0.5)), cx = x + w / 2 - (l * u + d * u * 0.5) / 2, cy = y + 40 + h * u + d * u * 0.3 + 10;
    let s = isoBox(cx, cy, l, d, h, u, cubes);
    if (!cubes) s += txt(cx + l * u / 2, cy + 26, `${l} cm`, { size: 16, anchor: 'middle', color: '#475569' }) + txt(cx - 8, cy - h * u / 2, `${h} cm`, { size: 16, anchor: 'end', color: '#475569' }) + txt(cx + l * u + d * u * 0.25 + 8, cy - d * u * 0.15 + 4, `${d} cm`, { size: 16, color: '#475569' });
    const ty = y + hh - 30;
    s += txt(x + 30, ty, T('Volumen:', 'Volume:'), { size: 20 }) + box(x + 128, ty - 32, 70, 44) + txt(x + 206, ty, cubes ? T('cubos', 'cubes') : 'cm³', { size: 18, color: '#475569' });
    if (answer) s += txt(x + 163, ty, String(l * d * h), { size: 26, anchor: 'middle', color: red });
    return s;
  });
  return { body, answers };
}

// ── 16. Coordinate plane ─────────────────────────────────────────────────────
function coordinatePlane(r, answer, { plot }) {
  const u = 56, x0 = 120, y0 = BODY_TOP + 40 + u * 10, answers = [], used = new Set(), pts = [];
  while (pts.length < 6) { const p = [randInt(r, 0, 10), randInt(r, 0, 10)]; if (!used.has(p + '')) { used.add(p + ''); pts.push(p); } }
  let s = '';
  for (let k = 0; k <= 10; k++) {
    s += `<line x1="${x0 + k * u}" y1="${y0}" x2="${x0 + k * u}" y2="${y0 - 10 * u}" stroke="#cbd5e1" stroke-width="1.2"/><line x1="${x0}" y1="${y0 - k * u}" x2="${x0 + 10 * u}" y2="${y0 - k * u}" stroke="#cbd5e1" stroke-width="1.2"/>` +
      txt(x0 + k * u, y0 + 26, String(k), { size: 16, anchor: 'middle', color: '#475569' }) + txt(x0 - 14, y0 - k * u + 6, String(k), { size: 16, anchor: 'end', color: '#475569' });
  }
  s += `<line x1="${x0}" y1="${y0}" x2="${x0 + 10 * u + 10}" y2="${y0}" stroke="${ink}" stroke-width="3"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - 10 * u - 10}" stroke="${ink}" stroke-width="3"/>` + txt(x0 + 10 * u + 22, y0 + 6, 'x', { size: 20 }) + txt(x0 - 4, y0 - 10 * u - 18, 'y', { size: 20 });
  const letters = 'ABCDEF';
  pts.forEach(([px, py], k) => {
    answers.push(`${letters[k]}(${px},${py})`);
    const show = !plot || answer;
    if (show) s += `<circle cx="${x0 + px * u}" cy="${y0 - py * u}" r="8" fill="${plot ? red : '#2563eb'}"/>` + txt(x0 + px * u + 12, y0 - py * u - 10, letters[k], { size: 20, color: plot ? red : '#2563eb' });
  });
  const ly = y0 + 70;
  pts.forEach(([px, py], k) => {
    const lx = 60 + (k % 3) * 240, yy = ly + Math.floor(k / 3) * 54;
    if (plot) s += txt(lx, yy, `${letters[k]} = (${px}, ${py})`, { size: 24 });
    else { s += txt(lx, yy, `${letters[k]} = (`, { size: 24 }) + box(lx + 60, yy - 30, 44, 40, 6) + txt(lx + 110, yy, ',', { size: 24 }) + box(lx + 122, yy - 30, 44, 40, 6) + txt(lx + 172, yy, ')', { size: 24 });
      if (answer) s += txt(lx + 82, yy, String(px), { size: 22, anchor: 'middle', color: red }) + txt(lx + 144, yy, String(py), { size: 22, anchor: 'middle', color: red }); }
  });
  return { body: s, answers };
}

// ── the sheets ───────────────────────────────────────────────────────────────
const TYPES = [];
const add = (n, def) => { for (let i = 1; i <= n; i++) TYPES.push({ ...def, sheetNo: i, of: n }); };
add(8, { id: 'figuras-planas', es: 'Figuras: colorea', en: 'Shapes: Color', diff: 'facil', age: '3-5', ins: 'Colorea cada figura con su color', fn: (r, a) => shapesColor(r, a, ['circulo', 'cuadrado', 'triangulo']) });
add(7, { id: 'figuras-planas-4', es: 'Figuras: colorea 4 formas', en: 'Shapes: Color 4 Kinds', diff: 'facil', age: '4-6', ins: 'Colorea cada figura con su color', fn: (r, a) => shapesColor(r, a, ['circulo', 'cuadrado', 'triangulo', 'rectangulo']) });
add(8, { id: 'figuras-solidas', es: 'Cuerpos geométricos', en: '3D Shapes', diff: 'facil', age: '4-6', ins: '¿Qué forma tiene? Encierra la correcta', fn: solidsMatch });
add(13, { id: 'tabla-del-100', es: 'Tabla del 100', en: 'Hundred Chart', diff: 'facil', age: '4-6', ins: 'Escribe los números que faltan', fn: (r, a) => hundredChart(r, a, { start: 1, blanks: 25 }) });
add(2, { id: 'tabla-del-100-reto', es: 'Tabla del 100: reto', en: 'Hundred Chart Challenge', diff: 'medio', age: '6-8', ins: 'Escribe los números que faltan', fn: (r, a) => hundredChart(r, a, { start: 21, blanks: 45 }) });
add(13, { id: 'decenas-unidades', es: 'Decenas y unidades', en: 'Tens and Ones', diff: 'medio', age: '6-8', ins: 'Cuenta los bloques: decenas, unidades y el número', fn: (r, a) => placeValueBlocks(r, a, { min: 11, max: 99 }) });
add(7, { id: 'centenas', es: 'Centenas, decenas y unidades', en: 'Hundreds, Tens and Ones', diff: 'medio', age: '6-8', ins: 'Cuenta los bloques y escribe el número', fn: (r, a) => placeValueBlocks(r, a, { min: 101, max: 399 }) });
add(3, { id: 'forma-desarrollada', es: 'Forma desarrollada', en: 'Expanded Form', diff: 'medio', age: '6-8', ins: 'Escribe cada número en forma desarrollada', fn: (r, a) => expandedForm(r, a, { min: 101, max: 999 }) });
add(15, { id: 'problemas-hasta-20', es: 'Problemas hasta 20', en: 'Word Problems to 20', diff: 'medio', age: '6-8', ins: 'Lee, piensa y resuelve', fn: (r, a) => wordProblems(r, a, { max: 20 }) });
add(4, { id: 'problemas-hasta-100', es: 'Problemas hasta 100', en: 'Word Problems to 100', diff: 'medio', age: '6-8', ins: 'Lee, piensa y resuelve', fn: (r, a) => wordProblems(r, a, { max: 100 }) });
add(15, { id: 'problemas-dos-pasos', es: 'Problemas de dos pasos', en: 'Two-Step Word Problems', diff: 'dificil', age: '8-12', ins: 'Resuelve en dos pasos', fn: (r, a) => wordProblems(r, a, { two: true }) });
add(15, { id: 'hora-en-punto', es: 'La hora: en punto y media', en: 'Time: Hour and Half Hour', diff: 'medio', age: '6-8', ins: '¿Qué hora es? La manecilla corta marca la hora', fn: (r, a) => clocks(r, a, { step: 30 }) });
add(15, { id: 'hora-5-minutos', es: 'La hora: de 5 en 5 minutos', en: 'Time to 5 Minutes', diff: 'medio', age: '6-8', ins: '¿Qué hora es? Cuenta los minutos de 5 en 5', fn: (r, a) => clocks(r, a, { step: 5 }) });
add(3, { id: 'hora-al-minuto', es: 'La hora exacta', en: 'Time to the Minute', diff: 'dificil', age: '8-12', ins: '¿Qué hora es exactamente?', fn: (r, a) => clocks(r, a, { step: 1 }) });
add(15, { id: 'mitades-cuartos', es: 'Mitades, tercios y cuartos', en: 'Halves, Thirds and Fourths', diff: 'medio', age: '6-8', ins: '¿Qué parte está coloreada? Marca la respuesta', fn: halvesFourths });
add(9, { id: 'dinero-monedas', es: 'Cuenta las monedas', en: 'Count the Coins', diff: 'medio', age: '6-8', ins: 'Suma las monedas y escribe cuántos centavos hay', fn: (r, a) => money(r, a, { max: 99 }) });
add(6, { id: 'dinero-dolares', es: 'Dólares y centavos', en: 'Dollars and Cents', diff: 'medio', age: '6-8', ins: 'Cuenta billetes y monedas. Escribe el total en dólares', fn: (r, a) => money(r, a, { max: 99, dollars: true }) });
add(15, { id: 'grupos-iguales', es: 'Grupos iguales', en: 'Equal Groups', diff: 'medio', age: '6-8', ins: 'Cuenta los grupos y cuántos hay en cada uno', fn: equalGroups });
add(8, { id: 'area-perimetro', es: 'Área y perímetro', en: 'Area and Perimeter', diff: 'dificil', age: '8-12', ins: 'Cuenta los cuadritos (área) y los lados (perímetro)', fn: (r, a) => areaPerimeter(r, a, { grid: true }) });
add(7, { id: 'area-perimetro-cm', es: 'Área y perímetro en cm', en: 'Area and Perimeter in cm', diff: 'dificil', age: '8-12', ins: 'Área = largo × ancho · Perímetro = suma de los lados', fn: (r, a) => areaPerimeter(r, a, { grid: false }) });
add(15, { id: 'redondear', es: 'Redondear', en: 'Rounding', diff: 'dificil', age: '8-12', ins: 'Redondea cada número a la decena y a la centena', fn: rounding });
add(15, { id: 'division-residuo', es: 'División con residuo', en: 'Division with Remainders', diff: 'dificil', age: '8-12', ins: 'Divide y escribe el cociente y el residuo (r)', fn: divisionRemainder });
add(6, { id: 'decimales', es: 'Décimas y centésimas', en: 'Tenths and Hundredths', diff: 'dificil', age: '8-12', ins: '¿Qué parte está coloreada? Escríbela como decimal', fn: decimalModels });
add(2, { id: 'decimales-comparar', es: 'Compara decimales', en: 'Compare Decimals', diff: 'dificil', age: '8-12', ins: '¿Qué número es mayor?', fn: decimalCompare });
add(15, { id: 'angulos', es: 'Mide los ángulos', en: 'Measure Angles', diff: 'dificil', age: '8-12', ins: 'Lee el transportador, escribe los grados y marca el tipo de ángulo', fn: angles });
add(8, { id: 'fracciones-equivalentes', es: 'Fracciones equivalentes', en: 'Equivalent Fractions', diff: 'dificil', age: '8-12', ins: 'Las dos barras muestran lo mismo. Completa la fracción', fn: equivalentFractions });
add(7, { id: 'fracciones-sumar', es: 'Suma y resta de fracciones', en: 'Adding and Subtracting Fractions', diff: 'dificil', age: '8-12', ins: 'Mismo denominador: suma o resta los numeradores', fn: (r, a) => fractionOps(r, a, { mode: 'same' }) });
add(15, { id: 'fracciones-distinto', es: 'Fracciones con distinto denominador', en: 'Unlike Denominators', diff: 'dificil', age: '9-12', ins: 'Busca un denominador común, resuelve y simplifica', fn: (r, a) => fractionOps(r, a, { mode: 'unlike' }) });
add(15, { id: 'fracciones-multiplicar', es: 'Multiplica fracciones', en: 'Multiplying Fractions', diff: 'dificil', age: '9-12', ins: 'Numerador por numerador y denominador por denominador', fn: (r, a) => fractionOps(r, a, { mode: 'mult' }) });
add(8, { id: 'decimales-operaciones', es: 'Suma y resta con decimales', en: 'Adding and Subtracting Decimals', diff: 'dificil', age: '9-12', ins: 'Alinea el punto decimal y resuelve', fn: (r, a) => decimalOps(r, a, { mult: false }) });
add(7, { id: 'decimales-multiplicar', es: 'Operaciones con decimales', en: 'Decimal Operations', diff: 'dificil', age: '9-12', ins: 'Resuelve. En las multiplicaciones cuenta los decimales', fn: (r, a) => decimalOps(r, a, { mult: true }) });
add(6, { id: 'volumen-cubos', es: 'Volumen con cubos', en: 'Volume with Cubes', diff: 'dificil', age: '9-12', ins: 'Cuenta los cubos (incluye los que no se ven)', fn: (r, a) => volume(r, a, { cubes: true }) });
add(9, { id: 'volumen', es: 'Volumen de prismas', en: 'Volume of Prisms', diff: 'dificil', age: '9-12', ins: 'Volumen = largo × ancho × alto', fn: (r, a) => volume(r, a, { cubes: false }) });
add(9, { id: 'plano-cartesiano', es: 'Plano cartesiano: lee', en: 'Coordinate Plane: Read', diff: 'dificil', age: '9-12', ins: 'Escribe las coordenadas (x, y) de cada punto', fn: (r, a) => coordinatePlane(r, a, { plot: false }) });
add(6, { id: 'plano-cartesiano-ubica', es: 'Plano cartesiano: ubica', en: 'Coordinate Plane: Plot', diff: 'dificil', age: '9-12', ins: 'Dibuja cada punto en el plano', fn: (r, a) => coordinatePlane(r, a, { plot: true }) });

// English instructions for each sheet type.
const INS_EN = {
  'figuras-planas': 'Color each shape with its color', 'figuras-planas-4': 'Color each shape with its color', 'figuras-solidas': 'What shape is it? Circle the right one',
  'tabla-del-100': 'Write the missing numbers', 'tabla-del-100-reto': 'Write the missing numbers', 'decenas-unidades': 'Count the blocks: tens, ones and the number',
  centenas: 'Count the blocks and write the number', 'forma-desarrollada': 'Write each number in expanded form', 'problemas-hasta-20': 'Read, think and solve',
  'problemas-hasta-100': 'Read, think and solve', 'problemas-dos-pasos': 'Solve in two steps', 'hora-en-punto': 'What time is it? The short hand shows the hour',
  'hora-5-minutos': 'What time is it? Count the minutes by 5s', 'hora-al-minuto': 'What time is it exactly?', 'mitades-cuartos': 'What part is colored? Mark the answer',
  'dinero-monedas': 'Add the coins and write how many cents', 'dinero-dolares': 'Count the bills and coins. Write the total in dollars', 'grupos-iguales': 'Count the groups and how many are in each',
  'area-perimetro': 'Count the squares (area) and the sides (perimeter)', 'area-perimetro-cm': 'Area = length × width · Perimeter = add all sides', redondear: 'Round each number to the nearest ten and hundred',
  'division-residuo': 'Divide and write the quotient and the remainder (r)', decimales: 'What part is colored? Write it as a decimal', 'decimales-comparar': 'Which number is greater?',
  angulos: 'Read the protractor, write the degrees and mark the kind of angle', 'fracciones-equivalentes': 'Both bars show the same amount. Complete the fraction',
  'fracciones-sumar': 'Same denominator: add or subtract the numerators', 'fracciones-distinto': 'Find a common denominator, solve and simplify', 'fracciones-multiplicar': 'Multiply top by top and bottom by bottom',
  'decimales-operaciones': 'Line up the decimal points and solve', 'decimales-multiplicar': 'Solve. When multiplying, count the decimal places', 'volumen-cubos': 'Count the cubes (including the hidden ones)',
  volumen: 'Volume = length × width × height', 'plano-cartesiano': 'Write the (x, y) coordinates of each point', 'plano-cartesiano-ubica': 'Plot each point on the grid',
};
TYPES.forEach(t => { t.ins_en = INS_EN[t.id]; if (!t.ins_en) throw new Error('no English instruction for ' + t.id); });

module.exports = { TYPES, setLang };
