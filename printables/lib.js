'use strict';
// printables/lib.js — shared building blocks for the "Imprime y Juega" generators.
//
// Every category generator (printables/gen-*.js) produces items shaped like:
//   { slug, title_es, title_en, diff: 'facil'|'medio'|'dificil', age: '3-5'|'6-8'|'9-12',
//     sheet: <svg string>, answer?: <svg string>, tip_es?, tip_en? }
// and calls writeCategory(), which writes:
//   <dir>/<slug>/index.html   — the item page (print, solution, prev/next, related)
//   <dir>/<slug>/sheet.svg    — the printable sheet (also used as thumbnail)
//   <dir>/<slug>/answer.svg   — the solution sheet, when there is one
//   data/printables/<cat>.json — the manifest read by js/printables-category.js
//
// Sheets use a US-Letter viewBox (816×1056 = 8.5×11in at 96dpi) so they print 1:1.

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://www.chartkids.com';
const W = 816, H = 1056;

// AdSense rejected the site as "low value content": thousands of near-identical
// sheet pages. Sheet pages are kept out of Google (noindex,follow — links still
// count) and out of the sitemap; hubs, grade/age pages, guides and blog carry the
// site. Set to true to index sheets again (then re-run gen-*, upgrade-legacy, build-hubs).
const INDEX_ITEMS = false;

const DIFF = {
  facil:   { es: 'Fácil',   en: 'Easy',   level: 1 },
  medio:   { es: 'Medio',   en: 'Medium', level: 2 },
  dificil: { es: 'Difícil', en: 'Hard',   level: 3 },
  todos:   { es: 'Para todos', en: 'All ages', level: 0 },   // certificates, calendars: no level
};

// Category registry: folder, hub page and look. The hub page (e.g. laberintos.html)
// renders the manifest with js/printables-category.js.
const CATS = {
  laberintos:   { dir: 'maze',      page: 'laberintos.html',        color: '#7c3aed', emoji: '🌀', es: 'Laberintos',          en: 'Mazes' },
  puntos:       { dir: 'dots',      page: 'une-los-puntos.html',    color: '#0891b2', emoji: '🔗', es: 'Une los Puntos',      en: 'Connect the Dots' },
  colorear:     { dir: 'coloring',  page: 'colorear.html',          color: '#ec4899', emoji: '🎨', es: 'Colorear',            en: 'Coloring Pages' },
  numeros:      { dir: 'numbers',   page: 'colorear-numeros.html',  color: '#ea580c', emoji: '🔢', es: 'Colorear por Números', en: 'Color by Number' },
  busca:        { dir: 'busca',     page: 'busca-encuentra.html',   color: '#16a34a', emoji: '🔍', es: 'Busca y Encuentra',   en: 'Seek and Find' },
  matematicas:  { dir: 'mate',      page: 'matematicas.html',       color: '#ca8a04', emoji: '➕', es: 'Matemáticas',         en: 'Math' },
  escritura:    { dir: 'escritura', page: 'escritura.html',         color: '#6366f1', emoji: '✏️', es: 'Escritura',           en: 'Writing' },
  stem:         { dir: 'stem',      page: 'stem.html',              color: '#10b981', emoji: '🔬', es: 'STEM',                en: 'STEM' },
  certificados: { dir: 'certificados', page: 'certificados.html',   color: '#f59e0b', emoji: '🏆', es: 'Certificados',        en: 'Certificates' },
  calendarios:  { dir: 'calendarios',  page: 'calendarios.html',    color: '#8b5cf6', emoji: '📅', es: 'Calendarios',         en: 'Calendars' },
  // Printable versions of the brain games (printables/gen-mente.js).
  sudoku:       { dir: 'sudoku',    page: 'sudoku.html',            color: '#7c3aed', emoji: '🧩', es: 'Sudoku',              en: 'Sudoku' },
  secuencias:   { dir: 'que-sigue', page: 'que-sigue.html',         color: '#db2777', emoji: '🔁', es: '¿Qué sigue?',         en: 'What Comes Next?' },
  intruso:      { dir: 'intruso',   page: 'encuentra-el-intruso.html', color: '#16a34a', emoji: '🔍', es: 'Encuentra el Intruso', en: 'Odd One Out' },
  colores:      { dir: 'une-los-colores', page: 'une-los-colores.html', color: '#db2777', emoji: '🎨', es: 'Une los Colores', en: 'Link the Colors' },
  figuras:      { dir: 'arma-la-figura', page: 'arma-la-figura.html', color: '#2563eb', emoji: '🔷', es: 'Arma la Figura', en: 'Build the Shape' },
  diferencias:  { dir: 'busca-las-diferencias', page: 'busca-las-diferencias.html', color: '#e11d48', emoji: '🔎', es: 'Busca las Diferencias', en: 'Spot the Differences' },
  lectura:      { dir: 'lectura',   page: 'lectura.html',           color: '#0ea5e9', emoji: '📖', es: 'Lectura',             en: 'Reading' },
  ciencias:     { dir: 'ciencias',  page: 'ciencias.html',          color: '#059669', emoji: '🌍', es: 'Ciencias',            en: 'Science' },
  emociones:    { dir: 'emociones', page: 'emociones.html',         color: '#f43f5e', emoji: '💛', es: 'Emociones',           en: 'Feelings' },
  // Older collections (own generators, own URLs) shown inside other hubs; hub:false →
  // build-hubs.js does not write a hub page or sitemap section for them.
  trazado:      { dir: 'tracing',    page: 'escritura.html',   color: '#6366f1', emoji: '✏️', es: 'Trazado de palabras', en: 'Word Tracing', hub: false },
  sopas:        { dir: 'wordsearch', page: 'escritura.html',   color: '#0284c7', emoji: '🔤', es: 'Sopa de letras',      en: 'Word Search',  hub: false },
  conteo:       { dir: 'counting',   page: 'matematicas.html', color: '#ca8a04', emoji: '🔢', es: 'Conteo',              en: 'Counting',     hub: false },
  patrones:     { dir: 'patterns',   page: 'matematicas.html', color: '#db2777', emoji: '🔷', es: 'Patrones',            en: 'Patterns',     hub: false },
};

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Deterministic PRNG (mulberry32) so re-running a generator gives identical sheets.
function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function seedOf(str) {
  let h = 2166136261;
  for (const ch of str) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
  return h >>> 0;
}
function shuffle(arr, rand) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const FONT = "'Fredoka One','Nunito',Arial,sans-serif";
const BODY_FONT = "'Nunito',Arial,sans-serif";
const EMOJI_FONT = "'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif";

// Standard sheet: header band (title, instruction, name/date line), body area
// from y=BODY_TOP to y=BODY_BOTTOM, footer. `body` is SVG markup placed as-is.
const BODY_TOP = 196, BODY_BOTTOM = 1000;
// lang: 'es' (default) or 'en' — the header, name/date line and footer follow it.
function sheet({ cat, title, instruction, diff, body, answer = false, lang = 'es' }) {
  const c = CATS[cat];
  const d = DIFF[diff];
  const en = lang === 'en';
  const tag = answer ? (typeof answer === 'string' ? answer : (en ? 'ANSWER KEY' : 'SOLUCIÓN'))
    : `${(en ? c.en : c.es).toUpperCase()}${d && d.level ? (en ? ` · LEVEL ${d.level} OF 3 · ${d.en.toUpperCase()}` : ` · NIVEL ${d.level} DE 3 · ${d.es.toUpperCase()}`) : ''}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<rect width="${W}" height="${H}" fill="#fff"/>
<rect x="24" y="24" width="${W - 48}" height="112" rx="18" fill="${c.color}"/>
<text x="${W / 2}" y="56" text-anchor="middle" font-family="${BODY_FONT}" font-size="14" font-weight="800" fill="#fff" opacity=".9" letter-spacing="1.5">${esc(tag)}</text>
<text x="${W / 2}" y="94" text-anchor="middle" font-family="${FONT}" font-size="34" fill="#fff">${esc(title)}</text>
<text x="${W / 2}" y="122" text-anchor="middle" font-family="${BODY_FONT}" font-size="16" font-weight="700" fill="#fff" opacity=".95">${esc(instruction)}</text>
<text x="40" y="176" font-family="${BODY_FONT}" font-size="16" font-weight="700" fill="#334155">${en ? 'Name' : 'Nombre'}: ______________________________</text>
<text x="${W - 40}" y="176" text-anchor="end" font-family="${BODY_FONT}" font-size="16" font-weight="700" fill="#334155">${en ? 'Date' : 'Fecha'}: ______________</text>
${body}
<text x="${W / 2}" y="${H - 28}" text-anchor="middle" font-family="${BODY_FONT}" font-size="13" fill="#94a3b8">${en ? 'Free printable' : 'Imprimible gratis'} · chartkids.com</text>
</svg>`;
}

// A sheet in Spanish and English: printable-item.js shows the visitor's language.
function bothLangs(es, en) {
  return en ? `<div class="pi-l" data-l="es">${es}</div><div class="pi-l" data-l="en" hidden>${en}</div>` : es;
}

function itemUrl(cat, slug) { return `/${CATS[cat].dir}/${slug}/`; }

// The page for one printable. Light "paper" look inside the site's dark chrome.
function itemPage(cat, item, i, items) {
  const c = CATS[cat];
  const d = DIFF[item.diff];
  const prev = items[(i - 1 + items.length) % items.length];
  const next = items[(i + 1) % items.length];
  const rand = rng(seedOf(item.slug));
  const related = shuffle(items.filter(x => x.slug !== item.slug), rand).slice(0, 4);
  const url = SITE + itemUrl(cat, item.slug);
  const descEs = item.desc_es || `${item.title_es}: ficha imprimible gratis de ${c.es.toLowerCase()} para niños de ${item.age} años, nivel ${d.es.toLowerCase()}.`;
  const descEn = item.desc_en || `${item.title_en}: free printable ${c.en.toLowerCase()} worksheet for kids aged ${item.age}, ${d.en.toLowerCase()} level.`;

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<script>/* Premium = sin anuncios */try{if(localStorage.getItem('chartkids_premium')==='true'){(window.adsbygoogle=window.adsbygoogle||[]).pauseAdRequests=1;document.documentElement.classList.add('ck-premium');}}catch(e){}</script><style>.ck-premium ins.adsbygoogle,.ck-premium .google-auto-placed,.ck-premium .ad-wrap{display:none!important}</style>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3864436143903858" crossorigin="anonymous"></script>
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(item.title_es)} — ${esc(c.es)} para imprimir gratis | ChartKids</title>
<meta name="description" content="${esc(descEs)}">
<link rel="canonical" href="${url}">
${INDEX_ITEMS ? '' : '<meta name="robots" content="noindex,follow">\n'}<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(item.title_es)} — ChartKids">
<meta property="og:description" content="${esc(descEs)}">
<meta property="og:image" content="${url}og.jpg">
<meta property="og:image:width" content="1000">
<meta property="og:image:height" content="525">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify([
  {
    '@context': 'https://schema.org', '@type': 'LearningResource',
    name: item.title_es, description: descEs, url, image: url + 'og.jpg', inLanguage: 'es',
    learningResourceType: 'Worksheet', isAccessibleForFree: true,
    educationalLevel: d.level ? d.es : undefined,
    typicalAgeRange: /^\d+-\d+$/.test(item.age) ? item.age : undefined,
    about: c.es, publisher: { '@type': 'Organization', name: 'ChartKids', url: SITE },
  },
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Imprime y Juega', item: `${SITE}/imprime-y-juega.html` },
      { '@type': 'ListItem', position: 2, name: c.es, item: `${SITE}/${c.page}` },
      { '@type': 'ListItem', position: 3, name: item.title_es, item: url },
    ],
  },
]).replace(/</g, '\\u003c')}</script>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&family=Fredoka+One${item.fonts ? '&family=' + item.fonts : ''}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/printable-item.css">
<style>:root{--cat:${c.color}}</style>
<script src="/ck-nav.js" defer></script>
<script src="/js/printable-item.js" defer></script>
</head>
<body>
<div id="ck-nav"></div>
<main class="pi-wrap">
  <nav class="pi-crumbs">
    <a href="/imprime-y-juega.html" data-es="Imprime y Juega" data-en="Print &amp; Play">Imprime y Juega</a> ›
    <a href="/${c.page}" data-es="${esc(c.es)}" data-en="${esc(c.en)}">${esc(c.es)}</a> ›
    <span data-es="${esc(item.title_es)}" data-en="${esc(item.title_en)}">${esc(item.title_es)}</span>
  </nav>
  <header class="pi-head">
    <h1 data-es="${esc(item.title_es)}" data-en="${esc(item.title_en)}">${esc(item.title_es)}</h1>
    <div class="pi-tags">
      <span class="pi-tag" data-es="${d.es}" data-en="${d.en}">${d.es}</span>
      <span class="pi-tag" data-es="${item.age} años" data-en="Ages ${item.age}">${item.age} años</span>
    </div>
    <p class="pi-desc" data-es="${esc(descEs)}" data-en="${esc(descEn)}">${esc(descEs)}</p>
  </header>
  <div class="pi-actions">
    <button class="pi-btn pi-print" onclick="piPrint()" data-es="🖨️ Imprimir" data-en="🖨️ Print">🖨️ Imprimir</button>
    ${item.answer ? `<button class="pi-btn pi-sol" id="piSolBtn" onclick="piToggleAnswer()" data-es="👀 Ver solución" data-en="👀 Show answer">👀 Ver solución</button>` : ''}
  </div>
  ${item.personalize ? `<label class="pi-name"><span data-es="✏️ Escribe el nombre:" data-en="✏️ Type the name:">✏️ Escribe el nombre:</span> <input id="piName" maxlength="32" autocomplete="off" placeholder="Sofía"></label>` : ''}
  <div class="pi-sheet" id="piSheet">${bothLangs(item.sheet, item.sheet_en)}</div>
  ${item.answer ? `<div class="pi-sheet" id="piAnswer" hidden>${bothLangs(item.answer, item.answer_en)}</div>` : ''}
  ${item.tip_es ? `<p class="pi-tip" data-es="💡 ${esc(item.tip_es)}" data-en="💡 ${esc(item.tip_en || item.tip_es)}">💡 ${esc(item.tip_es)}</p>` : ''}
  ${require('./aprende').learnBox(cat, item.slug, item.age)}
  <div class="pi-nav">
    <a class="pi-btn pi-ghost" href="${itemUrl(cat, prev.slug)}" data-es="← Anterior" data-en="← Previous">← Anterior</a>
    <a class="pi-btn pi-ghost" href="/${c.page}" data-es="Todas las fichas" data-en="All worksheets">Todas las fichas</a>
    <a class="pi-btn pi-ghost" href="${itemUrl(cat, next.slug)}" data-es="Siguiente →" data-en="Next →">Siguiente →</a>
  </div>
  <section class="pi-related">
    <h2 data-es="Más fichas de ${esc(c.es.toLowerCase())}" data-en="More ${esc(c.en.toLowerCase())}">Más fichas de ${esc(c.es.toLowerCase())}</h2>
    <div class="pi-rel-grid">${related.map(r => `
      <a class="pi-rel" href="${itemUrl(cat, r.slug)}"><img src="${itemUrl(cat, r.slug)}sheet.svg"${r.sheet_en ? ` data-src-en="${itemUrl(cat, r.slug)}sheet-en.svg"` : ''} alt="${esc(r.title_es)}" loading="lazy" width="816" height="1056"><span data-es="${esc(r.title_es)}" data-en="${esc(r.title_en)}">${esc(r.title_es)}</span></a>`).join('')}
    </div>
  </section>
</main>
</body>
</html>`;
}

// Google folds pages with the same title and description into one ("Duplicate, Google
// chose different canonical"). Items that share a title get " · Ficha n" / " · Sheet n"
// (n counts within that title, in list order) and lose a shared custom description so
// the default one, built from the now-unique title, is used. Returns new objects.
// When the repeats differ only by level (e.g. "Arma la figura #1" in each level), the
// level is added instead of a number.
const NUM_SUFFIX = / · (Ficha|Sheet) \d+$/;
function distinctTitles(items) {
  const base = items.map(it => it.title_es.replace(NUM_SUFFIX, ''));
  const total = {}, perLevel = {}, descs = {};
  base.forEach((t, i) => {
    total[t] = (total[t] || 0) + 1;
    const k = t + '|' + items[i].diff;
    perLevel[k] = (perLevel[k] || 0) + 1;
  });
  items.forEach(it => { if (it.desc_es) descs[it.desc_es] = (descs[it.desc_es] || 0) + 1; });
  const seen = {};
  return items.map((it, i) => {
    const t = base[i];
    if (total[t] < 2) return it;
    const d = DIFF[it.diff];
    const byLevel = perLevel[t + '|' + it.diff] === 1 && d && d.level;
    const n = seen[t] = (seen[t] || 0) + 1;
    const out = byLevel
      ? { ...it, title_es: `${t} · ${d.es}`, title_en: `${it.title_en} · ${d.en}` }
      : { ...it, title_es: `${t} · Ficha ${n}`, title_en: `${it.title_en.replace(NUM_SUFFIX, '')} · Sheet ${n}` };
    if (it.desc_es && descs[it.desc_es] > 1) { delete out.desc_es; delete out.desc_en; }
    return out;
  });
}

// Write every item page + sheet files + the manifest. Removes item folders in the
// category dir that are no longer produced, so stale pages don't linger.
function writeCategory(cat, rawItems, { keepDirs = [] } = {}) {
  const c = CATS[cat];
  const items = distinctTitles(rawItems);
  const base = path.join(ROOT, c.dir);
  const slugs = new Set(items.map(i => i.slug));
  if (slugs.size !== items.length) throw new Error(`${cat}: duplicate slugs`);
  for (const it of items) {
    for (const k of ['slug', 'title_es', 'title_en', 'diff', 'age', 'sheet']) {
      if (!it[k]) throw new Error(`${cat}/${it.slug}: missing ${k}`);
    }
    if (!DIFF[it.diff]) throw new Error(`${cat}/${it.slug}: bad diff ${it.diff}`);
  }

  fs.mkdirSync(base, { recursive: true });
  let removed = 0;
  for (const e of fs.readdirSync(base, { withFileTypes: true })) {
    if (e.isDirectory() && !slugs.has(e.name) && !keepDirs.includes(e.name)) {
      fs.rmSync(path.join(base, e.name), { recursive: true, force: true });
      removed++;
    }
  }

  // Only touch files whose content changed: keeps git diffs small and lets
  // build-og.js skip share images whose sheet didn't change.
  const writeIfChanged = (file, content) => {
    if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === content) return;
    fs.writeFileSync(file, content);
  };
  items.forEach((it, i) => {
    const dir = path.join(base, it.slug);
    fs.mkdirSync(dir, { recursive: true });
    writeIfChanged(path.join(dir, 'index.html'), itemPage(cat, it, i, items));
    writeIfChanged(path.join(dir, 'sheet.svg'), it.sheet);
    const ans = path.join(dir, 'answer.svg');
    if (it.answer) writeIfChanged(ans, it.answer);
    else if (fs.existsSync(ans)) fs.rmSync(ans);
    // English versions (thumbnails in the hub use sheet-en.svg when the site is in English)
    for (const [f, v] of [['sheet-en.svg', it.sheet_en], ['answer-en.svg', it.answer_en]]) {
      const p = path.join(dir, f);
      if (v) writeIfChanged(p, v); else if (fs.existsSync(p)) fs.rmSync(p);
    }
  });

  // The old per-category index pages are replaced by the hub page (c.page).
  const oldIndex = path.join(base, 'index.html');
  fs.writeFileSync(oldIndex, `<!DOCTYPE html><meta charset="utf-8"><title>${esc(c.es)} | ChartKids</title><link rel="canonical" href="${SITE}/${c.page}"><meta http-equiv="refresh" content="0;url=/${c.page}"><a href="/${c.page}">${esc(c.es)}</a>`);

  const manifest = {
    cat, dir: c.dir, total: items.length,
    items: items.map(it => ({ slug: it.slug, title_es: it.title_es, title_en: it.title_en, diff: it.diff, age: it.age, answer: !!it.answer, ...(it.sheet_en ? { en: true } : {}) })),
  };
  fs.mkdirSync(path.join(ROOT, 'data', 'printables'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'data', 'printables', `${cat}.json`), JSON.stringify(manifest));
  console.log(`✓ ${cat}: ${items.length} fichas en /${c.dir}/ (${removed} carpetas viejas eliminadas)`);
  return manifest;
}

module.exports = {
  itemPage,
  ROOT, SITE, W, H, INDEX_ITEMS, BODY_TOP, BODY_BOTTOM, DIFF, CATS, FONT, BODY_FONT, EMOJI_FONT,
  esc, rng, seedOf, shuffle, sheet, itemUrl, writeCategory, distinctTitles,
};
