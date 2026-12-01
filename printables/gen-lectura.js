'use strict';
// printables/gen-lectura.js — "Lectura", in Spanish and English: reading comprehension
// by grade (original texts in printables/textos/lectura-1…5.js and pares.js), rhymes,
// consonant blends, prefixes/suffixes, picture stories to put in order and writing
// organizers with topic prompts (printables/textos/extras.js).
// Every sheet is built twice (es + en) and checked against its answer key.
// Run: node printables/gen-lectura.js --write

const L = require('./lib');
const { W, BODY_TOP, BODY_BOTTOM, BODY_FONT, EMOJI_FONT, esc } = L;
const X = require('./textos/extras');
const ink = '#1e293b', red = '#dc2626', soft = '#94a3b8', muted = '#475569';

function txt(x, y, s, { size = 22, anchor = 'start', color = ink, weight = 700 } = {}) {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${BODY_FONT}" font-size="${size}" font-weight="${weight}" fill="${color}">${esc(s)}</text>`;
}
function wrap(s, max) {
  const out = []; let line = '';
  for (const w of String(s).split(' ')) { if ((line + ' ' + w).trim().length > max) { out.push(line.trim()); line = w; } else line += ' ' + w; }
  if (line.trim()) out.push(line.trim());
  return out;
}
const lineAt = (x1, x2, y) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${soft}" stroke-width="1.6"/>`;
const emo = (x, y, e, size) => `<text x="${x}" y="${y}" font-family="${EMOJI_FONT}" font-size="${size}">${e}</text>`;

// ── Reading comprehension ────────────────────────────────────────────────────
const LV = {
  1: { grade: ['1.er grado', '1st grade'], age: '6-8', diff: 'facil', size: 23, max: 62 },
  2: { grade: ['2.º grado', '2nd grade'], age: '6-8', diff: 'medio', size: 21, max: 68 },
  3: { grade: ['3.er grado', '3rd grade'], age: '8-12', diff: 'medio', size: 19, max: 72 },
  4: { grade: ['4.º grado', '4th grade'], age: '9-12', diff: 'dificil', size: 18, max: 75 },
  5: { grade: ['5.º grado', '5th grade'], age: '9-12', diff: 'dificil', size: 18, max: 75 },
};
// q: [question, answer] or [question, [options], rightIndex]
function questionsBlock(qs, top, answer, lineSpace) {
  let s = '', y = top;
  qs.forEach((q, i) => {
    wrap(`${i + 1}. ${q[0]}`, 74).forEach(ln => { s += txt(50, y, ln, { size: 19, weight: 800 }); y += 24; });
    if (Array.isArray(q[1])) {
      q[1].forEach((o, k) => {
        s += `<circle cx="70" cy="${y - 6}" r="9" fill="#fff" stroke="${ink}" stroke-width="2"/>` + txt(88, y, `${'abc'[k]}) ${o}`, { size: 18, weight: 600 });
        if (answer && k === q[2]) s += `<circle cx="70" cy="${y - 6}" r="5" fill="${red}"/><circle cx="70" cy="${y - 6}" r="13" fill="none" stroke="${red}" stroke-width="2.5"/>`;
        y += 25;
      });
      y += 8;
    } else {
      const lines = Math.min(3, Math.max(lineSpace, wrap(q[1], 80).length));
      for (let k = 0; k < lines; k++) s += lineAt(60, W - 50, y + 12 + k * 30);
      if (answer) wrap(q[1], 80).slice(0, lines).forEach((ln, k) => { s += txt(64, y + 6 + k * 28, ln, { size: 17, color: red }); });
      y += lines * 30 + 16;
    }
  });
  return { s, y };
}
function renderPassage({ lv, x, q }, answer) {
  const v = LV[lv], lines = wrap(x, v.max), lh = v.size + 7, boxH = lines.length * lh + 28;
  let s = `<rect x="36" y="${BODY_TOP + 6}" width="${W - 72}" height="${boxH}" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>`;
  lines.forEach((ln, k) => { s += txt(56, BODY_TOP + 34 + k * lh, ln, { size: v.size, weight: 600 }); });
  const top = BODY_TOP + boxH + 44;
  let qb;
  for (const ls of [3, 2, 1]) { qb = questionsBlock(q, top, answer, ls); if (qb.y <= BODY_BOTTOM + 10) break; }
  if (qb.y > BODY_BOTTOM + 30) throw new Error(`passage does not fit (${Math.round(qb.y)}): ${x.slice(0, 40)}`);
  return { body: s + qb.s, answers: q.map(z => (Array.isArray(z[1]) ? z[2] : z[1])) };
}
// Older format used by gen-ciencias.js: { lv, text, qs: [{ q, ans, opts? }] }.
function passageSheet(p, answer) {
  return renderPassage({ lv: p.lv, x: p.text, q: p.qs.map(z => (z.opts ? [z.q, z.opts, z.ans] : [z.q, z.ans])) }, answer);
}
function renderPair(d, answer) {
  const colW = (W - 90) / 2, lh = 23;
  let s = '', maxH = 0;
  [d.a, d.b].forEach(([title, text], k) => {
    const x = 36 + k * (colW + 18), lines = wrap(text, 37), h = lines.length * lh + 60;
    maxH = Math.max(maxH, h);
    s += `<rect x="${x}" y="${BODY_TOP + 6}" width="${colW}" height="${h}" rx="14" fill="${k ? '#fef3c7' : '#e0f2fe'}" stroke="#cbd5e1" stroke-width="2"/>` + txt(x + 16, BODY_TOP + 34, title, { size: 18, weight: 900 });
    lines.forEach((ln, j) => { s += txt(x + 16, BODY_TOP + 62 + j * lh, ln, { size: 17, weight: 600 }); });
  });
  const qb = questionsBlock(d.q, BODY_TOP + maxH + 40, answer, 2);
  if (qb.y > BODY_BOTTOM + 30) throw new Error(`pair does not fit: ${d.t}`);
  return { body: s + qb.s, answers: d.q.map(z => z[1]) };
}

// ── Rhymes, blends, affixes, picture stories ─────────────────────────────────
function mixed(n, r) {
  let o = L.shuffle([...Array(n).keys()], r);
  for (let k = 0; k < 30 && o.filter((v, i) => v === i).length > 1; k++) o = L.shuffle(o, r);
  return o;
}
function rhymes(list) {
  return (r, answer) => {
    const set = L.shuffle(list, r).slice(0, 5), right = mixed(5, r);
    const top = BODY_TOP + 40, h = (BODY_BOTTOM - top) / 5;
    let s = '';
    set.forEach((p, i) => {
      const y = top + i * h + h / 2, q = set[right[i]];
      s += emo(90, y + 26, p[0], 64) + txt(180, y + 12, p[1], { size: 30, weight: 800 }) + `<circle cx="330" cy="${y}" r="9" fill="${ink}"/>`;
      s += `<circle cx="480" cy="${y}" r="9" fill="${ink}"/>` + emo(520, y + 26, q[2], 64) + txt(610, y + 12, q[3], { size: 30, weight: 800 });
    });
    if (answer) set.forEach((p, i) => { const j = right.indexOf(i); s += `<line x1="330" y1="${top + i * h + h / 2}" x2="480" y2="${top + j * h + h / 2}" stroke="${red}" stroke-width="5"/>`; });
    return { body: s, answers: set.map(p => `${p[1]}-${p[3]}`) };
  };
}
function blends({ bank, words }) {
  return (r, answer) => {
    const set = L.shuffle(words, r).slice(0, 8), top = BODY_TOP + 80, h = (BODY_BOTTOM - top) / 4;
    let s = txt(W / 2, BODY_TOP + 44, bank, { size: 24, anchor: 'middle', color: '#2563eb', weight: 900 });
    set.forEach((p, i) => {
      const x = 60 + (i % 2) * 360, y = top + Math.floor(i / 2) * h;
      const at = p[1].indexOf(p[2]), before = p[1].slice(0, at), after = p[1].slice(at + 2);
      s += `<rect x="${x - 14}" y="${y + 6}" width="340" height="${h - 14}" rx="14" fill="none" stroke="#e2e8f0" stroke-width="2"/>` + emo(x + 4, y + h / 2 + 24, p[0], 64);
      let tx = x + 100;
      if (before) { s += txt(tx, y + h / 2 + 12, before, { size: 34, weight: 800 }); tx += before.length * 19 + 4; }
      s += `<rect x="${tx}" y="${y + h / 2 - 24}" width="56" height="48" rx="8" fill="#fff" stroke="${ink}" stroke-width="2.5"/>`;
      if (answer) s += txt(tx + 28, y + h / 2 + 12, p[2], { size: 30, anchor: 'middle', color: red, weight: 900 });
      s += txt(tx + 62, y + h / 2 + 12, after, { size: 34, weight: 800 });
    });
    return { body: s, answers: set.map(p => p[1]) };
  };
}
function affixes({ preNote, sufNote, pre, suf }) {
  return (r, answer) => {
    const P = L.shuffle(pre, r).slice(0, 5), S = L.shuffle(suf, r).slice(0, 5);
    const row = (y, a, b, ans) => txt(70, y, `${a} + ${b} =`, { size: 28, weight: 800 }) + lineAt(380, W - 70, y + 6) + (answer ? txt(392, y, ans, { size: 28, color: red, weight: 800 }) : '');
    let s = txt(50, BODY_TOP + 40, preNote, { size: 16, color: muted });
    P.forEach((p, i) => { s += row(BODY_TOP + 90 + i * 62, p[0], p[1], p[0] + p[1]); });
    s += txt(50, BODY_TOP + 430, sufNote, { size: 16, color: muted });
    S.forEach((p, i) => { s += row(BODY_TOP + 480 + i * 62, p[0], p[1], p[2]); });
    return { body: s, answers: P.map(p => p[0] + p[1]).concat(S.map(p => p[2])) };
  };
}
function storyOrder(stories, lang) {
  return (r, answer) => require('./layouts').orderBoxes(stories.map(st => ({ title: st[lang], steps: st.steps.map(z => [z[0], lang === 'en' ? z[2] : z[1]]) })), r, answer);
}

// ── Writing organizers ───────────────────────────────────────────────────────
function boxWithLines(x, y, w, h, label, color, nLines) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${color}" stroke="#94a3b8" stroke-width="2"/>` + txt(x + 16, y + 28, label, { size: 18, weight: 900, color: '#334155' });
  for (let k = 0; k < nLines; k++) s += lineAt(x + 16, x + w - 16, y + 62 + k * 30);
  return s;
}
// blocks: [label, color, weight?]
function stacked(blocks, { top = BODY_TOP + 14 } = {}) {
  const gap = 12, total = BODY_BOTTOM - top, unit = (total - gap * (blocks.length - 1)) / blocks.reduce((n, b) => n + (b[2] || 1), 0);
  let y = top, s = '';
  blocks.forEach(([label, color, weight = 1]) => { const h = unit * weight; s += boxWithLines(40, y, W - 80, h, label, color, Math.max(1, Math.floor((h - 50) / 30))); y += h + gap; });
  return s;
}
function venn(lang) {
  const en = lang === 'en', cy = BODY_TOP + 370, R = 230;
  return txt(50, BODY_TOP + 84, en ? 'Text A: ____________' : 'Texto A: ____________', { size: 20, weight: 900 }) + txt(W - 50, BODY_TOP + 84, en ? 'Text B: ____________' : 'Texto B: ____________', { size: 20, weight: 900, anchor: 'end' }) +
    `<circle cx="${W / 2 - 130}" cy="${cy}" r="${R}" fill="#e0f2fe" fill-opacity=".6" stroke="#0284c7" stroke-width="3"/><circle cx="${W / 2 + 130}" cy="${cy}" r="${R}" fill="#fef3c7" fill-opacity=".6" stroke="#d97706" stroke-width="3"/>` +
    txt(W / 2, cy - R + 50, en ? 'Both' : 'Los dos', { size: 20, anchor: 'middle', weight: 900 }) + txt(160, cy - R + 70, en ? 'Only A' : 'Solo A', { size: 20, weight: 900 }) + txt(W - 160, cy - R + 70, en ? 'Only B' : 'Solo B', { size: 20, weight: 900, anchor: 'end' }) +
    boxWithLines(40, BODY_BOTTOM - 150, W - 80, 140, en ? '🏆 Which did you like more, and why?' : '🏆 ¿Cuál te gustó más y por qué?', '#f1f5f9', 2);
}
function organizer(def, prompt, lang) {
  const en = lang === 'en';
  const head = `<rect x="40" y="${BODY_TOP + 10}" width="${W - 80}" height="46" rx="12" fill="#fff7ed" stroke="#fdba74" stroke-width="2"/>` +
    txt(60, BODY_TOP + 41, `${en ? 'Topic' : 'Tema'}: ${prompt[en ? 1 : 0]}`, { size: 21, weight: 900, color: '#9a3412' });
  if (def.venn) return head + venn(lang);
  return head + stacked(def.boxes.map(b => [b[en ? 1 : 0], b[2], b[3]]), { top: BODY_TOP + 70 });
}

// ── build ────────────────────────────────────────────────────────────────────
const TIP_READ = ['Lean el texto juntos en voz alta antes de contestar. Luego que vuelva al texto a buscar las respuestas.', 'Read the text aloud together before answering. Then have them look back in the text for the answers.'];
function build() {
  const items = [];
  // fn(lang) → (r, answer) → { body, answers }
  const mk = (slug, t, diff, age, ins, fn, { tip = TIP_READ, answer = true } = {}) => {
    const seed = L.seedOf('lectura:' + slug), out = {};
    for (const lang of ['es', 'en']) {
      const f = fn(lang), q = f(L.rng(seed), false), a = answer ? f(L.rng(seed), true) : null;
      if (a && JSON.stringify(q.answers) !== JSON.stringify(a.answers)) throw new Error(`${slug} (${lang}): answer key differs`);
      const i = lang === 'en' ? 1 : 0, common = { cat: 'lectura', title: t[i], diff, lang };
      out[lang] = { sheet: L.sheet({ ...common, instruction: ins[i], body: q.body }),
        answer: a ? L.sheet({ ...common, instruction: i ? 'Answers' : 'Respuestas', body: a.body, answer: true }) : undefined };
    }
    items.push({ slug, title_es: t[0], title_en: t[1], diff, age,
      desc_es: `${t[0]}: ficha de lectura para imprimir gratis, en español e inglés, para niños de ${age} años.${answer ? ' Incluye respuestas.' : ''}`,
      desc_en: `${t[1]}: free printable reading worksheet in English and Spanish for kids aged ${age}.${answer ? ' Answer key included.' : ''}`,
      tip_es: tip[0], tip_en: tip[1], sheet: out.es.sheet, answer: out.es.answer, sheet_en: out.en.sheet, answer_en: out.en.answer });
  };

  for (const lv of [1, 2, 3, 4, 5]) {
    const v = LV[lv];
    for (const p of require(`./textos/lectura-${lv}`)) {
      mk(`lectura-${lv}-${p.slug}`, [p.es.t, p.en.t], v.diff, v.age, [`Comprensión lectora · ${v.grade[0]}`, `Reading comprehension · ${v.grade[1]}`],
        lang => (r, answer) => renderPassage({ lv, x: p[lang].x, q: p[lang].q }, answer));
    }
  }
  for (const p of require('./textos/pares')) mk(p.slug, [p.es.t, p.en.t], 'dificil', '9-12', ['Lee los dos textos y compáralos', 'Read both texts and compare them'],
    lang => (r, answer) => renderPair(p[lang], answer),
    { tip: ['Pídele que subraye con un color lo que se parece y con otro lo que es diferente.', 'Have them underline what is alike in one color and what is different in another.'] });
  for (let i = 1; i <= 15; i++) mk(`rimas-${i}`, [`Rimas · Hoja ${i}`, `Rhymes · Sheet ${i}`], 'facil', '3-5', ['Une con una línea las palabras que riman', 'Draw a line between the words that rhyme'],
    lang => rhymes(X.RHYMES[lang]), { tip: ['Digan las palabras en voz alta y exageren el final: gaTO, paTO.', 'Say the words aloud and stretch the ending: cAT, hAT.'] });
  for (let i = 1; i <= 12; i++) mk(`cuento-secuencia-${i}`, [`Ordena el cuento · Hoja ${i}`, `Put the Story in Order · Sheet ${i}`], 'facil', '3-5', ['Numera del 1 al 4 en el orden correcto', 'Number 1 to 4 in the right order'],
    lang => storyOrder([X.STORIES[(i - 1) % 12], X.STORIES[(i + 4) % 12]], lang), { tip: ['Pídele que te cuente la historia con sus palabras: primero, después, al final.', 'Have them tell you the story using first, next and last.'] });
  for (let i = 1; i <= 15; i++) mk(`trabadas-${i}`, [`Sílabas trabadas · Hoja ${i}`, `Consonant Blends · Sheet ${i}`], 'medio', '6-8', ['Escribe las dos letras que faltan', 'Write the two missing letters'],
    lang => blends(X.BLENDS[lang]), { tip: ['Que diga la palabra despacio y escuche las dos consonantes juntas: t-r-en.', 'Have them say the word slowly and hear both consonants: t-r-ee.'] });
  for (let i = 1; i <= 15; i++) mk(`prefijos-sufijos-${i}`, [`Prefijos y sufijos · Hoja ${i}`, `Prefixes and Suffixes · Sheet ${i}`], 'medio', '6-8', ['Forma palabras nuevas', 'Build new words'],
    lang => affixes(X.AFFIXES[lang]), { tip: ['Después de formar cada palabra, pídele que diga qué significa.', 'After building each word, ask them what it means.'] });
  const ORG_AGE = { 'org-parrafo': ['medio', '6-8'], 'org-cuento-dibujo': ['facil', '4-6'], 'org-opinion': ['medio', '8-12'], 'org-informativo': ['medio', '8-12'], 'org-narrativo': ['medio', '8-12'], 'org-idea-principal': ['medio', '8-12'],
    'org-capitulos': ['medio', '8-12'], 'org-resumen': ['dificil', '9-12'], 'org-ensayo': ['dificil', '9-12'], 'org-investigacion': ['dificil', '9-12'], 'org-venn': ['dificil', '9-12'], 'org-fuentes': ['dificil', '9-12'], 'org-evidencia': ['dificil', '9-12'] };
  for (const [key, def] of Object.entries(X.ORGS)) {
    def.prompts.forEach((pr, k) => mk(`${key}-${k + 1}`, [`${def.t[0]}: ${pr[0]}`, `${def.t[1]}: ${pr[1]}`], ORG_AGE[key][0], ORG_AGE[key][1], def.ins,
      lang => () => ({ body: organizer(def, pr, lang), answers: [] }),
      { answer: false, tip: ['Primero hablen de la idea en voz alta; luego escriban en el organizador y al final pasen el texto en limpio.', 'Talk the idea through out loud first; then fill in the organizer and write the final copy.'] }));
  }
  return items;
}

if (require.main === module) {
  const items = build();
  const d = {}; items.forEach(i => { d[i.diff] = (d[i.diff] || 0) + 1; });
  console.log(`${items.length} fichas de lectura (es + en)`, d);
  if (process.argv.includes('--write')) L.writeCategory('lectura', items);
}
module.exports = { build, passageSheet, stacked, boxWithLines };
