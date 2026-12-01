'use strict';
// printables/layouts.js — reusable worksheet layouts (used by gen-ciencias.js and
// gen-emociones.js). Every layout returns { body, answers } and draws the answer key
// in red when `answer` is true. Text is Spanish (sheets are printed in Spanish).

const L = require('./lib');
const { W, BODY_TOP, BODY_BOTTOM, BODY_FONT, EMOJI_FONT, esc } = L;
const ink = '#1e293b', red = '#dc2626', soft = '#94a3b8';

function txt(x, y, s, { size = 22, anchor = 'start', color = ink, weight = 700 } = {}) {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${BODY_FONT}" font-size="${size}" font-weight="${weight}" fill="${color}">${esc(s)}</text>`;
}
const emo = (x, y, e, size, anchor = 'start') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${EMOJI_FONT}" font-size="${size}">${e}</text>`;
function wrap(s, max) {
  const out = []; let line = '';
  for (const w of String(s).split(' ')) { if ((line + ' ' + w).trim().length > max) { out.push(line.trim()); line = w; } else line += ' ' + w; }
  if (line.trim()) out.push(line.trim());
  return out;
}
const lineAt = (x1, x2, y) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${soft}" stroke-width="1.6"/>`;

// A shuffled order 0…n-1 that leaves at most one item in place (so matching and
// ordering sheets are never already solved).
function mixed(n, r) {
  let o = L.shuffle([...Array(n).keys()], r);
  for (let k = 0; k < 30 && o.filter((v, i) => v === i).length > 1; k++) o = L.shuffle(o, r);
  return o;
}

// Match left to right with a line. pairs: [[emojiL, labelL, emojiR, labelR], …]
function matchLines(pairs, r, answer) {
  const n = pairs.length, right = mixed(n, r);
  const top = BODY_TOP + 30, h = (BODY_BOTTOM - top) / n;
  let s = '';
  pairs.forEach((p, i) => {
    const y = top + i * h + h / 2, q = pairs[right[i]];
    s += emo(70, y + 22, p[0], 54) + txt(140, y + 10, p[1], { size: 24, weight: 800 }) + `<circle cx="345" cy="${y}" r="9" fill="${ink}"/>`;
    s += `<circle cx="470" cy="${y}" r="9" fill="${ink}"/>` + emo(500, y + 22, q[2], 54) + txt(570, y + 10, q[3], { size: 24, weight: 800 });
  });
  if (answer) pairs.forEach((p, i) => { const j = right.indexOf(i); s += `<line x1="345" y1="${top + i * h + h / 2}" x2="470" y2="${top + j * h + h / 2}" stroke="${red}" stroke-width="5"/>`; });
  return { body: s, answers: pairs.map(p => `${p[1]}=${p[3]}`) };
}

// Sort numbered items into columns. cols: [[emoji, name], …]; items: [[emoji, label, colIndex], …]
function sortTable(cols, items, r, answer, { note } = {}) {
  const list = L.shuffle(items, r);
  const perRow = 4, cw = (W - 80) / perRow, ih = 92, top = BODY_TOP + (note ? 46 : 20);
  let s = note ? txt(W / 2, BODY_TOP + 30, note, { size: 18, anchor: 'middle', color: '#64748b' }) : '';
  list.forEach((it, i) => {
    const x = 40 + (i % perRow) * cw, y = top + Math.floor(i / perRow) * ih;
    s += `<rect x="${x + 4}" y="${y}" width="${cw - 8}" height="${ih - 10}" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>` +
      txt(x + 16, y + 24, String(i + 1), { size: 18, color: '#64748b', weight: 900 }) + emo(x + cw / 2, y + 52, it[0], 38, 'middle') + txt(x + cw / 2, y + 74, it[1], { size: 15, anchor: 'middle' });
  });
  const tTop = top + Math.ceil(list.length / perRow) * ih + 16, tw = (W - 80) / cols.length, th = BODY_BOTTOM - tTop;
  cols.forEach(([e, name], k) => {
    const x = 40 + k * tw;
    s += `<rect x="${x + 4}" y="${tTop}" width="${tw - 8}" height="${th}" rx="14" fill="#fff" stroke="${ink}" stroke-width="2.5"/>` + emo(x + tw / 2, tTop + 44, e, 34, 'middle') + txt(x + tw / 2, tTop + 74, name, { size: 20, anchor: 'middle', weight: 900 }) +
      `<line x1="${x + 16}" y1="${tTop + 88}" x2="${x + tw - 16}" y2="${tTop + 88}" stroke="#cbd5e1" stroke-width="2"/>`;
    if (answer) list.map((it, i) => [it, i]).filter(([it]) => it[2] === k).forEach(([, i], j) => { s += txt(x + tw / 2, tTop + 122 + j * 34, `${i + 1}`, { size: 26, anchor: 'middle', color: red, weight: 900 }); });
  });
  return { body: s, answers: list.map(it => it[2]) };
}

// One row per item: prompt on the left, options to circle on the right.
// rows: [{ emoji?, text, opts: [labels], ans: index }]
function circleRows(rows, answer, { optSize = 20 } = {}) {
  const top = BODY_TOP + 20, h = (BODY_BOTTOM - top) / rows.length;
  let s = '';
  rows.forEach((row, i) => {
    const y = top + i * h, cy = y + h / 2;
    s += `<rect x="40" y="${y + 5}" width="${W - 80}" height="${h - 10}" rx="14" fill="none" stroke="#e2e8f0" stroke-width="2"/>`;
    let tx = 60;
    if (row.emoji) { s += emo(60, cy + 20, row.emoji, 50); tx = 130; }
    const lines = wrap(row.text, row.emoji ? 30 : 36);
    lines.forEach((ln, k) => { s += txt(tx, cy + 8 - (lines.length - 1) * 12 + k * 24, ln, { size: 19, weight: 800 }); });
    const ow = 300 / row.opts.length;
    row.opts.forEach((o, k) => {
      const ox = 430 + k * ow + ow / 2;
      const isEmoji = /\p{Extended_Pictographic}/u.test(o) && o.length <= 4;
      s += isEmoji ? emo(ox, cy + 16, o, 44, 'middle') : txt(ox, cy + 7, o, { size: optSize, anchor: 'middle', weight: 800 });
      if (answer && k === row.ans) s += `<ellipse cx="${ox}" cy="${cy}" rx="${Math.min(ow / 2 - 4, 60)}" ry="30" fill="none" stroke="${red}" stroke-width="4"/>`;
    });
  });
  return { body: s, answers: rows.map(r => r.ans) };
}

// Put steps in order: each sequence is shown scrambled; write 1…n in the boxes.
// seqs: [{ title, steps: [[emoji, label], …] }]  (steps in the correct order)
function orderBoxes(seqs, r, answer) {
  const top = BODY_TOP + 20, h = (BODY_BOTTOM - top) / seqs.length;
  let s = '';
  const answers = [];
  seqs.forEach((q, i) => {
    const y = top + i * h, n = q.steps.length, order = mixed(q.steps.length, r), bw = (W - 100) / n;
    answers.push(order.map(k => k + 1));
    s += txt(50, y + 30, q.title, { size: 21, weight: 900 });
    order.forEach((k, j) => {
      const x = 50 + j * bw;
      s += `<rect x="${x + 4}" y="${y + 44}" width="${bw - 8}" height="${h - 64}" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>` +
        emo(x + bw / 2, y + 44 + (h - 64) * 0.5, q.steps[k][0], 46, 'middle') + txt(x + bw / 2, y + 44 + (h - 64) * 0.5 + 34, q.steps[k][1], { size: 16, anchor: 'middle' }) +
        `<rect x="${x + bw / 2 - 20}" y="${y + h - 62}" width="40" height="36" rx="8" fill="#fff" stroke="${ink}" stroke-width="2.5"/>`;
      if (answer) s += txt(x + bw / 2, y + h - 35, String(k + 1), { size: 24, anchor: 'middle', color: red, weight: 900 });
    });
  });
  return { body: s, answers };
}

// Open questions about a situation: text + writing lines (answer key: example answer).
// rows: [{ emoji, text, q, ans }]
function situations(rows, answer) {
  const top = BODY_TOP + 16, h = (BODY_BOTTOM - top) / rows.length;
  let s = '';
  rows.forEach((row, i) => {
    const y = top + i * h;
    s += `<rect x="40" y="${y + 4}" width="${W - 80}" height="${h - 8}" rx="14" fill="#fff" stroke="#e2e8f0" stroke-width="2"/>` + emo(56, y + 58, row.emoji, 44);
    let ty = y + 34;
    wrap(row.text, 56).forEach(ln => { s += txt(120, ty, ln, { size: 19, weight: 700 }); ty += 24; });
    s += txt(120, ty + 4, row.q, { size: 18, weight: 900, color: '#2563eb' });
    const nLines = Math.max(1, Math.floor((y + h - 16 - (ty + 34)) / 30));
    for (let k = 0; k < nLines; k++) s += lineAt(120, W - 60, ty + 36 + k * 30);
    if (answer) wrap(row.ans, 66).slice(0, nLines).forEach((ln, k) => { s += txt(124, ty + 30 + k * 30, ln, { size: 17, color: red }); });
  });
  return { body: s, answers: rows.map(r => r.ans) };
}

module.exports = { txt, emo, wrap, lineAt, matchLines, sortTable, circleRows, orderBoxes, situations, ink, red };
