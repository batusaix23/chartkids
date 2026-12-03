'use strict';
// printables/build-practica.js — writes data/practica.json for /prueba-nivel.html,
// /practica.html and /progreso-escolar.html (all client-side, no AI and no server):
//   grades   id, slug, names and year goals by subject (from grados.js)
//   guides   how to help at home, per grade (textos/guias.js)
//   ela      reading questions per grade and language, built from the reading banks
//            already used by the printables (textos/lectura-*.js, extras.js):
//            { g: goal index, q, o: [options], a: right index, p?: passage index, e?: emoji }
//   passages per grade and language: [{ t: title, x: text }]
// Math questions are generated in the browser (js/practica-motor.js).
// Run: node printables/build-practica.js

const fs = require('fs');
const path = require('path');
const G = require('./grados');
const GUIDES = require('./textos/guias');
const X = require('./textos/extras');
const ROOT = path.join(__dirname, '..');
const LECTURA = [1, 2, 3, 4, 5].map(n => require(`./textos/lectura-${n}`));

// Deterministic shuffle so the JSON does not change between runs.
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const pick = (a, n, not = []) => shuffle([...new Set(a)].filter(x => !not.includes(x))).slice(0, n);
function mc(q, right, wrong, extra = {}) {
  const o = shuffle([right, ...wrong]);
  return { q, o, a: o.indexOf(right), ...extra };
}
const LETTERS = { es: 'ABCDEFGHIJLMNOPRSTUVZ'.split(''), en: 'ABCDEFGHIJKLMNOPRSTUVWYZ'.split('') };
const first = w => w.normalize('NFD').replace(/[̀-ͯ]/g, '')[0].toUpperCase();

// Picture words (emoji + word) per language, from the rhyme bank.
function picWords(lang) {
  const out = new Map();
  for (const [e1, w1, e2, w2] of X.RHYMES[lang]) { out.set(w1, e1); out.set(w2, e2); }
  return [...out].map(([w, e]) => ({ w, e }));
}

function earlyReading(lang) {
  const T = (es, en) => (lang === 'es' ? es : en);
  const words = picWords(lang);
  const prek = [], k = [];
  // Pre-K goal 0: recognize letters.
  for (const L of LETTERS[lang]) prek.push(mc(T(`¿Cuál es la letra ${L}?`, `Which one is the letter ${L}?`), L, pick(LETTERS[lang], 2, [L]), { g: 0, big: 1 }));
  // Pre-K goal 1: rhymes (wrong options never share the ending).
  for (const [e1, w1, , w2] of X.RHYMES[lang]) {
    const others = X.RHYMES[lang].map(r => r[3]).filter(w => w !== w2 && w.slice(-2) !== w1.slice(-2));
    prek.push(mc(T(`¿Qué palabra rima con ${w1}?`, `Which word rhymes with ${w1}?`), w2, pick(others, 2), { g: 1, e: e1 }));
  }
  // K goal 0: first letter of a picture word; uppercase ↔ lowercase.
  for (const { w, e } of words) {
    const L = first(w);
    if (!LETTERS[lang].includes(L)) continue;
    k.push(mc(T(`¿Con qué letra empieza ${w}?`, `What letter does ${w} start with?`), L, pick(LETTERS[lang], 2, [L]), { g: 0, e, big: 1 }));
  }
  for (const L of LETTERS[lang].slice(0, 16)) k.push(mc(T(`¿Cuál es la minúscula de ${L}?`, `Which is the lowercase ${L}?`), L.toLowerCase(), pick(LETTERS[lang], 2, [L]).map(x => x.toLowerCase()), { g: 0, big: 1 }));
  // K goal 1: read a short word and choose its picture.
  for (const { w, e } of words.filter(x => x.w.length <= 5)) {
    const wrong = pick(words.filter(x => x.e !== e).map(x => x.e), 2);
    k.push(mc(T(`Lee la palabra: ${w.toUpperCase()}. ¿Cuál es el dibujo?`, `Read the word: ${w.toUpperCase()}. Which picture is it?`), e, wrong, { g: 1, big: 1, noSay: 1 }));
  }
  return { prek, k };
}

// Turns a passage's open questions into multiple choice: the wrong options are the
// answers to the other questions about the same passage.
const OPEN = /^(Escribe|Dibuja|Explica|Menciona|Nombra|Write|Draw|Explain|Name|List)\b/i;
function passageItems(passages, lang, goal) {
  const items = [];
  passages.forEach((p, pi) => {
    const L = p[lang];
    const answers = L.q.filter(q => typeof q[1] === 'string').map(q => q[1]);
    for (const q of L.q) {
      if (Array.isArray(q[1])) { items.push({ g: goal, p: pi, q: q[0], o: q[1], a: q[2] }); continue; }
      if (OPEN.test(q[0]) || !/[?:]$/.test(q[0].trim())) continue;
      const wrong = pick(answers, 2, [q[1]]);
      if (wrong.length < 2) continue;
      items.push(mc(q[0], q[1], wrong, { g: goal, p: pi }));
    }
  });
  return items;
}

function blends(lang) {
  const B = X.BLENDS[lang], all = [...new Set(B.words.map(w => w[2]))];
  return B.words.map(([e, w, b]) => mc(lang === 'es' ? `¿Con qué sonido empieza ${w}?` : `What sound does ${w} start with?`, b, pick(all, 2, [b]), { g: 1, e }));
}
function affixes(lang) {
  const A = X.AFFIXES[lang];
  const words = [...A.pre.map(([p, w]) => ({ whole: p + w, base: w, part: p, kind: 'pre' })), ...A.suf.map(([w, s, whole]) => ({ whole, base: w, part: s, kind: 'suf' }))];
  const bases = words.map(x => x.base);
  return words.map(x => {
    const q = lang === 'es'
      ? (x.kind === 'pre' ? `¿Qué palabra tiene el prefijo "${x.part}-"?` : `¿Qué palabra tiene el sufijo "-${x.part}"?`)
      : (x.kind === 'pre' ? `Which word has the prefix "${x.part}-"?` : `Which word has the suffix "-${x.part}"?`);
    return mc(q, x.whole, pick(bases, 2, [x.base]), { g: 3 });
  });
}

function build() {
  const ela = {}, passages = {};
  for (const lang of ['es', 'en']) {
    const early = earlyReading(lang);
    const put = (gid, items, ps) => {
      ela[gid] = ela[gid] || {}; passages[gid] = passages[gid] || {};
      ela[gid][lang] = items; passages[gid][lang] = ps || [];
    };
    const ps = n => LECTURA[n - 1].map(p => ({ t: p[lang].t, x: p[lang].x }));
    put('prek', early.prek);
    put('k', early.k);
    put('g1', [...passageItems(LECTURA[0], lang, 0), ...blends(lang)], ps(1));
    put('g2', [...passageItems(LECTURA[1], lang, 0), ...affixes(lang)], ps(2));
    put('g3', passageItems(LECTURA[2], lang, 1), ps(3));
    put('g4', passageItems(LECTURA[3], lang, 0), ps(4));
    put('g5', passageItems(LECTURA[4], lang, 1), ps(5));
  }
  const grades = G.GRADES.map(g => ({ id: g.id, slug: g.slug, es: g.es, en: g.en, short_es: g.short_es, short_en: g.short_en, ages: g.ages, age: g.age, goals: g.goals }));
  for (const g of grades) for (const lang of ['es', 'en']) {
    const n = ela[g.id][lang].length;
    if (n < 12) throw new Error(`${g.id}/${lang}: only ${n} reading questions`);
    for (const it of ela[g.id][lang]) if (new Set(it.o).size !== it.o.length || it.a < 0 || it.o.length < 3) throw new Error(`${g.id}/${lang}: bad options in "${it.q}"`);
  }
  const out = { v: 1, grades, guides: GUIDES, subjects: G.SUBJECTS, ela, passages };
  fs.writeFileSync(path.join(ROOT, 'data', 'practica.json'), JSON.stringify(out));
  console.log('✓ data/practica.json — lectura:', grades.map(g => `${g.id} ${ela[g.id].es.length}/${ela[g.id].en.length}`).join(' · '));
}

// ── Pages: /prueba-nivel.html, /practica.html, /progreso-escolar.html ─────────
const SITE = 'https://www.chartkids.com';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const T = (es, en, tag = 'span', attrs = '') => `<${tag}${attrs} data-es="${esc(es)}" data-en="${esc(en)}">${esc(es)}</${tag}>`;
const PAGES = [
  { file: 'prueba-nivel.html', mode: 'nivel', script: 'practica.js', icon: '🧭',
    title: 'Prueba de Nivel Gratis de Matemáticas y Lectura (Pre-K a 5.º) | ChartKids',
    desc: 'Prueba de nivel gratis y en línea: en 10 minutos descubre en qué grado está tu hijo en matemáticas y lectura (Pre-K a 5.º, 3 a 10 años), en español o inglés.',
    h1: ['Prueba de nivel', 'Level test'],
    lead: ['En unos 10 minutos descubre en qué grado va tu hijo en matemáticas y lectura, y qué practicar después. Gratis, sin registro.', 'In about 10 minutes, find out your child’s grade level in math and reading and what to practice next. Free, no sign-up.'] },
  { file: 'practica.html', mode: 'practica', script: 'practica.js', icon: '🎯',
    title: 'Práctica de Matemáticas y Lectura en Línea por Grado (Pre-K a 5.º) | ChartKids',
    desc: 'Rondas de 10 preguntas de matemáticas y lectura por grado y por meta escolar (Pre-K a 5.º), con estrellas y progreso. Gratis, en español e inglés.',
    h1: ['Práctica rápida', 'Quick practice'],
    lead: ['Rondas de 10 preguntas por grado y por meta del año. Cada respuesta se suma al progreso de tu hijo.', '10-question rounds by grade and year goal. Every answer adds to your child’s progress.'] },
  { file: 'progreso-escolar.html', mode: 'progreso', script: 'progreso-escolar.js', icon: '📈',
    title: 'Progreso Escolar y Guía para Papás por Grado (Pre-K a 5.º) | ChartKids',
    desc: 'Sigue el progreso de tu hijo en cada meta del año (Pre-K a 5.º), recibe una explicación con IA de cada tema y consejos para ayudarle en casa.',
    h1: ['Progreso y guía para papás', 'Progress & parent guide'],
    lead: ['Las metas del año de cada grado, cómo va tu hijo en cada una, explicaciones con IA y consejos para ayudarle en casa.', 'Each grade’s year goals, how your child is doing on each one, AI explanations and tips to help at home.'] },
];
function page(p) {
  const url = `${SITE}/${p.file}`;
  const ld = [{ '@context': 'https://schema.org', '@type': 'WebApplication', name: p.h1[0] + ' — ChartKids', url, description: p.desc, applicationCategory: 'EducationalApplication', operatingSystem: 'Web', inLanguage: ['es', 'en'], isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, audience: { '@type': 'EducationalAudience', educationalRole: 'parent' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'ChartKids', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'Aprender jugando', item: `${SITE}/aprender.html` }, { '@type': 'ListItem', position: 3, name: p.h1[0], item: url }] }];
  const links = PAGES.filter(x => x !== p).map(x => `<a href="/${x.file}">${x.icon} ${T(x.h1[0], x.h1[1])}</a>`).join(' · ');
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="google-adsense-account" content="ca-pub-3864436143903858">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(p.h1[0])} — ChartKids">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:image" content="${SITE}/img/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/aprender.css">
<link rel="stylesheet" href="/css/practica.css">
<script src="/ck-nav.js" defer></script>
</head>
<body data-mode="${p.mode}">
<div id="ck-nav"></div>
<main class="ap-wrap">
  <nav class="ap-crumbs"><a href="/index.html" data-es="🏠 Inicio" data-en="🏠 Home">🏠 Inicio</a> › <a href="/aprender.html" data-es="Aprender jugando" data-en="Learning through play">Aprender jugando</a> › ${T(p.h1[0], p.h1[1])}</nav>
  <header class="ap-hero"><div class="ap-hero-icon">${p.icon}</div>${T(p.h1[0], p.h1[1], 'h1')}${T(p.lead[0], p.lead[1], 'p', ' class="ap-lead"')}</header>
  <div id="${p.mode === 'progreso' ? 'pgApp' : 'pqApp'}"><noscript>${T('Esta página necesita JavaScript.', 'This page needs JavaScript.')}</noscript></div>
  <p class="pq-note">${links}</p>
</main>
<footer class="ap-foot">
  <p>© 2026 ChartKids · <a href="/aprender.html" data-es="Aprender jugando" data-en="Learning through play">Aprender jugando</a> · <a href="/imprime-y-juega.html" data-es="Imprime y Juega" data-en="Print &amp; Play">Imprime y Juega</a> · <a href="/privacy.html" data-es="Privacidad" data-en="Privacy">Privacidad</a></p>
</footer>
<script src="/js/practica-motor.js" defer></script>
<script src="/js/${p.script}" defer></script>
</body>
</html>
`;
}
function writePages() {
  const smFile = path.join(ROOT, 'sitemap.xml');
  let xml = fs.readFileSync(smFile, 'utf8');
  const today = new Date().toISOString().slice(0, 10);
  for (const p of PAGES) {
    fs.writeFileSync(path.join(ROOT, p.file), page(p));
    const loc = `${SITE}/${p.file}`;
    if (!xml.includes(`<loc>${loc}</loc>`)) xml = xml.replace('</urlset>', `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>\n</urlset>`);
  }
  fs.writeFileSync(smFile, xml);
  console.log('✓ páginas:', PAGES.map(p => p.file).join(', '));
}

build();
writePages();
