'use strict';
// printables/build-grados.js — organizes everything by grade (US, Pre-K–5th) and age.
//   1. adds `grades` to every item in data/printables/*.json (hub ?grado= filter);
//   2. writes /grado/<slug>/  — one page per grade: year goals by subject,
//      printables by subject and topic, games and activities;
//   3. writes /edad/<n>-anos/ — one page per age (3–10): milestones, tips, grade;
//   4. lists them in sitemap.xml.
// Run after build-hubs.js and before build-aprende.js:
//   node printables/build-hubs.js && node printables/build-grados.js && node printables/build-aprende.js

const fs = require('fs');
const path = require('path');
const L = require('./lib');
const A = require('./aprende');
const G = require('./grados');
const GUIDES = require('./textos/guias');
const { esc } = A;

const T = (es, en, tag = 'span', attrs = '') => `<${tag}${attrs} data-es="${esc(es)}" data-en="${esc(en)}">${esc(es)}</${tag}>`;
const P = (pair, tag, attrs) => T(pair[0], pair[1], tag, attrs);

// ── 1. grades in manifests ────────────────────────────────────────────────────
const manifests = {};
for (const cat of Object.keys(L.CATS).filter(k => L.CATS[k].hub !== false)) {
  const f = path.join(L.ROOT, 'data', 'printables', `${cat}.json`);
  if (!fs.existsSync(f)) continue;
  const m = JSON.parse(fs.readFileSync(f, 'utf8'));
  for (const it of m.items) it.grades = G.gradesOf(cat, it);
  fs.writeFileSync(f, JSON.stringify(m));
  manifests[cat] = m;
}
console.log(`✓ grados en ${Object.keys(manifests).length} manifiestos`);

// Resources (a collection or a sub-topic) per grade.
function resourcesFor(gradeId) {
  const out = new Map();
  for (const [cat, m] of Object.entries(manifests)) {
    for (const it of m.items) {
      if (!it.grades.includes(gradeId)) continue;
      const g = A.groupOf(cat, it.slug);
      const key = cat + '|' + (g || '');
      if (!out.has(key)) {
        const c = L.CATS[cat];
        const [n_es, n_en] = g ? A.GROUPS[cat][g] : [c.es, c.en];
        out.set(key, { cat, g, n_es, n_en, emoji: c.emoji, color: c.color, page: c.page, subject: G.subjectOf(cat), items: [] });
      }
      out.get(key).items.push({ href: it.href || L.itemUrl(cat, it.slug), title_es: it.title_es, title_en: it.title_en, en: !!it.en });
    }
  }
  return [...out.values()];
}

// ── 12-week path: what to do each week (2 goals to practice + 3 sheets to print) ──
// Difficulty climbs by block (weeks 1–4 easy, 5–8 medium, 9–12 hard); sheets are picked
// in a fixed order so a week never repeats another's. Progress: localStorage ck_camino.
const PATH_WEEKS = 12;
const PATH_DIFF = w => (w < 4 ? 'facil' : w < 8 ? 'medio' : 'dificil');
function pathSheets(gradeId) {
  const pools = { math: [], ela: [], other: [] };
  for (const [cat, m] of Object.entries(manifests)) {
    const sub = G.subjectOf(cat), key = sub === 'math' || sub === 'ela' ? sub : 'other';
    for (const it of m.items) if (it.grades.includes(gradeId)) pools[key].push({ ...it, cat, href: it.href || L.itemUrl(cat, it.slug) });
  }
  // interleave categories so "other" alternates logic, emotions, art…
  for (const k of Object.keys(pools)) pools[k].sort((a, b) => a.slug.localeCompare(b.slug)).sort((a, b) => (a.cat < b.cat ? -1 : a.cat > b.cat ? 1 : 0));
  const used = new Set();
  const pick = (list, w) => {
    const byDiff = list.filter(it => it.diff === PATH_DIFF(w));
    const src = byDiff.length >= 4 ? byDiff : list;
    if (!src.length) return null;
    const cats = [...new Set(src.map(it => it.cat))];
    const cat = cats[w % cats.length], inCat = src.filter(it => it.cat === cat);
    const start = Math.floor(w / cats.length) % inCat.length;
    for (let k = 0; k < inCat.length; k++) {
      const it = inCat[(start + k) % inCat.length];
      if (!used.has(it.href)) { used.add(it.href); return it; }
    }
    return src.find(it => !used.has(it.href) && used.add(it.href)) || null;
  };
  return Array.from({ length: PATH_WEEKS }, (_, w) => ['math', 'ela', 'other'].map(k => pick(pools[k], w)).filter(Boolean));
}
function pathSection(g) {
  const weeks = pathSheets(g.id), M = g.goals.math, E = g.goals.ela;
  const DIFF_TXT = { facil: ['Fácil', 'Easy'], medio: ['Medio', 'Medium'], dificil: ['Difícil', 'Hard'] };
  const cards = weeks.map((sheets, w) => {
    const mi = w % M.length, ei = w % E.length, d = DIFF_TXT[PATH_DIFF(w)];
    return `<div class="gr-week" data-week="${w + 1}">
      <div class="gr-week-head">${T(`Semana ${w + 1}`, `Week ${w + 1}`, 'b')}${T(d[0], d[1], 'small')}</div>
      <ul>
        <li>${T('🔢 ' + M[mi][0], '🔢 ' + M[mi][1])} ${T('Practicar', 'Practice', 'a', ` href="/practica.html?grado=${g.id}&area=math&meta=${mi}"`)}</li>
        <li>${T('📖 ' + E[ei][0], '📖 ' + E[ei][1])} ${T('Practicar', 'Practice', 'a', ` href="/practica.html?grado=${g.id}&area=ela&meta=${ei}"`)}</li>
        ${sheets.map(it => `<li>🖨️ ${T(it.title_es, it.title_en, 'a', ` href="${it.href}"`)}</li>`).join('')}
      </ul>
      <label class="gr-week-done"><input type="checkbox"> ${T('Semana hecha', 'Week done')}</label>
    </div>`;
  }).join('');
  return `<section class="ap-how gr-path" id="camino" data-grade="${g.id}">
    ${T(`🗓️ Camino de ${PATH_WEEKS} semanas para ${g.es}`, `🗓️ ${PATH_WEEKS}-week path for ${g.en}`, 'h2')}
    ${T('Unos 15 minutos al día: cada semana, dos metas para practicar en línea y tres fichas para imprimir. La dificultad sube poco a poco.', 'About 15 minutes a day: each week, two goals to practice online and three sheets to print. It gets harder little by little.', 'p')}
    <div class="gr-weeks">${cards}</div>
    <script>(function(){var s=document.currentScript.closest('.gr-path'),g=s.dataset.grade,K='ck_camino',all;try{all=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){all={}}var done=all[g]||[];
s.querySelectorAll('.gr-week').forEach(function(c){var n=+c.dataset.week,b=c.querySelector('input');b.checked=done.indexOf(n)>-1;c.classList.toggle('on',b.checked);
b.addEventListener('change',function(){done=done.filter(function(x){return x!==n});if(b.checked)done.push(n);all[g]=done;c.classList.toggle('on',b.checked);try{localStorage.setItem(K,JSON.stringify(all))}catch(e){}});});})();</script>
  </section>`;
}

function resCard(r, gradeId) {
  const href = `/${r.page}?grado=${gradeId}` + (r.g ? `&tema=${r.g}&n=${encodeURIComponent(r.n_es)}&ne=${encodeURIComponent(r.n_en)}` : '');
  return `<a class="ap-res" href="${href}" style="--c:${r.color}"><span class="ap-res-emoji">${r.emoji}</span>${T(r.n_es, r.n_en, 'span', ' class="ap-res-name"')}<span class="ap-res-count"><b>${r.items.length}</b> ${T('fichas', 'worksheets')}</span></a>`;
}
function sampleStrip(list, n = 4) {
  const pools = list.map(r => r.items.filter((_, k) => k % Math.max(1, Math.floor(r.items.length / 3)) === 0));
  const picked = [];
  for (let k = 0; picked.length < n && k < 20; k++) for (const p of pools) if (p[k] && picked.length < n) picked.push(p[k]);
  return `<div class="ap-samples">${picked.map(i => `<a class="ap-sample" href="${i.href}"><img src="${i.href}sheet.svg"${i.en ? ` data-src-en="${i.href}sheet-en.svg"` : ''} alt="${esc(i.title_es)}" loading="lazy" width="816" height="1056">${T(i.title_es, i.title_en)}</a>`).join('')}</div>`;
}

// Online games (juegos.html) by subject; links open the game at the grade's level.
const GAMES = {
  math:  [['calculo', '⚡', 'Cálculo rápido', 'Quick math'], ['cuenta', '🔢', 'Resuelve la hoja', 'Solve the sheet'], ['sudoku', '🧩', 'Sudoku infantil', 'Kids sudoku'], ['puntos', '🔵', 'Une los puntos', 'Connect the dots']],
  ela:   [['palabra', '🎈', 'Palabra escondida', 'Hidden word'], ['sopa', '🔤', 'Sopa de letras', 'Word search']],
  logic: [['sigue', '🔁', '¿Qué sigue?', 'What comes next?'], ['colores', '🎨', 'Une los colores', 'Link the colors'], ['formas', '🔷', 'Arma la figura', 'Build the shape'], ['laberinto', '🌀', 'Laberinto', 'Maze'], ['intruso', '🔍', 'Encuentra al intruso', 'Odd one out'], ['memo', '🃏', 'Memorama', 'Memory match'], ['simon', '🎵', 'Simón dice', 'Simon says'], ['falta', '👀', '¿Qué falta?', 'What’s missing?'], ['diferencias', '🔎', 'Busca las diferencias', 'Spot the difference']],
};
const gameChips = (subject, gradeId) => (GAMES[subject] || []).map(([k, e, es, en]) => T(`${e} ${es}`, `${e} ${en}`, 'a', ` class="ap-extra" href="/juegos.html?juego=${k}&grado=${gradeId}"`)).join('');

// Weekly creative activities (js/actividades-2027.js + English titles).
const vm = require('vm');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(L.ROOT, 'js', 'actividades-2027.js'), 'utf8'), sandbox);
vm.runInNewContext(fs.readFileSync(path.join(L.ROOT, 'js', 'actividades-2027-en.js'), 'utf8'), sandbox);
const ACTS = sandbox.window.ACTIVIDADES_2027 || [], ACTS_EN = sandbox.window.ACTIVIDADES_2027_EN || {};
const CAT_ES = { manualidades: '✂️ Manualidades', experimentos: '🔬 Experimentos', dibujos: '🎨 Dibujo', cocina: '🍳 Cocina', juegos: '🎲 Juegos' };
const CAT_EN = { manualidades: '✂️ Crafts', experimentos: '🔬 Experiments', dibujos: '🎨 Drawing', cocina: '🍳 Cooking', juegos: '🎲 Games' };
function activitiesFor(ages, offset, n = 6) {
  const [lo, hi] = ages.split('-').map(Number);
  const fit = ACTS.filter(a => { const m = String(a.age).match(/(\d+)\s*-\s*(\d+)/); return m && +m[1] <= hi && +m[2] >= lo; });
  const out = [];
  for (let i = 0; i < fit.length && out.length < n; i++) out.push(fit[(i * 7 + offset * 3) % fit.length]);
  return [...new Set(out)];
}
function activitySection(ages, gradeId, offset, title) {
  const list = activitiesFor(ages, offset);
  if (!list.length) return '';
  return `<section class="ap-how">
    ${T(title[0], title[1], 'h2')}
    <div class="gr-acts">${list.map(a => { const en = ACTS_EN[a.start] || {};
      return `<a class="gr-act" href="/actividad-semana.html?semana=${a.start}"><span class="gr-act-e">${a.emoji}</span>${T(a.title, en.t || a.title, 'b')}${T(`${CAT_ES[a.cat] || ''} · ${a.time}`, `${CAT_EN[a.cat] || ''} · ${a.time}`, 'small')}</a>`; }).join('')}</div>
    <p style="margin-top:12px">${T('Ver todas las actividades creativas para esta edad →', 'See all creative activities for this age →', 'a', ` style="color:#a78bfa;font-weight:800;text-decoration:none" href="/actividades.html?grado=${gradeId}"`)}</p>
  </section>`;
}

const PLAY = {
  early: [['/juegos.html', '🧠 Juegos de memoria y atención', '🧠 Memory & attention games'], ['/actividad-semana.html', '🗓️ Actividad de la semana', '🗓️ Activity of the week'], ['/historias.html', '📖 Cuentos con su nombre', '📖 Stories with their name'], ['/colorear-ia.html', '🎨 Crea su dibujo para colorear', '🎨 Make a coloring page'], ['/charts.html', '📋 Charts de rutinas', '📋 Routine charts']],
  later: [['/juegos.html', '🧠 Sudoku, cálculo y lógica', '🧠 Sudoku, math & logic games'], ['/actividad-semana.html', '🗓️ Actividad de la semana', '🗓️ Activity of the week'], ['/historias.html', '📖 Crea y escucha cuentos', '📖 Create and listen to stories'], ['/actividades.html', '🔬 Experimentos y manualidades', '🔬 Experiments & crafts'], ['/charts.html', '📋 Charts de tareas y metas', '📋 Homework & goal charts']],
};

// ── shared page shell ─────────────────────────────────────────────────────────
function shell({ title, desc, url, crumbs, body, ld }) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="google-adsense-account" content="ca-pub-3864436143903858">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap" rel="stylesheet">
<script>/* Premium = sin anuncios */try{if(localStorage.getItem('chartkids_premium')==='true'){(window.adsbygoogle=window.adsbygoogle||[]).pauseAdRequests=1;document.documentElement.classList.add('ck-premium');}}catch(e){}</script><style>.ck-premium ins.adsbygoogle,.ck-premium .google-auto-placed,.ck-premium .ad-wrap{display:none!important}</style>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3864436143903858" crossorigin="anonymous"></script>
<link rel="stylesheet" href="/css/aprender.css">
<script src="/ck-nav.js" defer></script>
</head>
<body>
<div id="ck-nav"></div>
<main class="ap-wrap">
  <nav class="ap-crumbs"><a href="/index.html" data-es="🏠 Inicio" data-en="🏠 Home">🏠 Inicio</a> › <a href="/aprender.html" data-es="Aprender" data-en="Learn">Aprender</a> › ${crumbs}</nav>
${body}
</main>
<footer class="ap-foot">
  <p>© ${new Date().getFullYear()} ChartKids · <a href="/aprender.html" data-es="Aprender" data-en="Learn">Aprender</a> · <a href="/imprime-y-juega.html" data-es="Imprime y Juega" data-en="Print &amp; Play">Imprime y Juega</a> · <a href="/blog.html">Blog</a> · <a href="/privacy.html" data-es="Privacidad" data-en="Privacy">Privacidad</a></p>
</footer>
<script src="/js/aprender.js" defer></script>
</body>
</html>
`;
}
const breadcrumb = (name, url) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'ChartKids', item: `${L.SITE}/` },
  { '@type': 'ListItem', position: 2, name: 'Aprender', item: `${L.SITE}/aprender.html` },
  { '@type': 'ListItem', position: 3, name, item: url }] });

function writePage(rel, html) {
  const dir = path.join(L.ROOT, rel);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

// Grade and age switchers (strip of pills).
const gradeStrip = cur => `<nav class="gr-strip" aria-label="Grados">${G.GRADES.map(g =>
  `<a href="/grado/${g.slug}/"${g.id === cur ? ' class="on" aria-current="page"' : ''} data-es="${esc(g.short_es)}" data-en="${esc(g.short_en)}">${esc(g.short_es)}</a>`).join('')}</nav>`;
const ageStrip = cur => `<nav class="gr-strip" aria-label="Edades">${G.AGES.map(a =>
  `<a href="/edad/${a.n}-anos/"${a.n === cur ? ' class="on" aria-current="page"' : ''} data-es="${a.n} años" data-en="Age ${a.n}">${a.n} años</a>`).join('')}</nav>`;

// ── 2. grade pages ────────────────────────────────────────────────────────────
const urls = [];
G.GRADES.forEach((g, gi) => {
  const url = `${L.SITE}/grado/${g.slug}/`;
  urls.push(url);
  const res = resourcesFor(g.id);
  const total = res.reduce((n, r) => n + r.items.length, 0);
  const prev = G.GRADES[gi - 1], next = G.GRADES[gi + 1];
  const ages = G.AGES.filter(a => a.grade === g.id);

  const goals = Object.entries(g.goals).map(([s, list]) => {
    const S = G.SUBJECTS[s];
    return `<div class="gr-goal">${T(S.emoji + ' ' + S.es, S.emoji + ' ' + S.en, 'h3')}<ul>${list.map(x => P(x, 'li')).join('')}</ul></div>`;
  }).join('');

  const bySubject = Object.keys(G.SUBJECTS).map(s => {
    const list = res.filter(r => r.subject === s).sort((a, b) => b.items.length - a.items.length);
    if (!list.length) return '';
    const S = G.SUBJECTS[s], n = list.reduce((k, r) => k + r.items.length, 0);
    return `
  <section class="ap-skill" id="${s}">
    <div class="ap-skill-head"><span class="ap-skill-emoji">${S.emoji}</span><div>${T(S.es, S.en, 'h2')}${T(`${n} fichas para ${g.es}`, `${n} worksheets for ${g.en}`, 'p')}</div></div>
    <div class="ap-res-grid">${list.map(r => resCard(r, g.id)).join('')}</div>
    ${sampleStrip(list)}
    ${GAMES[s] ? `${T('🎮 Juegos en línea a su nivel', '🎮 Online games at their level', 'h3')}<div class="ap-extras">${gameChips(s, g.id)}</div>` : ''}
  </section>`;
  }).join('');

  const play = (gi <= 1 ? PLAY.early : PLAY.later).map(([h, es, en]) => T(es, en, 'a', ` class="ap-extra" href="${h}"`)).join('');
  const title = `${g.es} (${g.ages} años): qué aprende y fichas para imprimir | ChartKids`;
  const desc = `${g.es}: qué aprende un niño de ${g.ages} años en matemáticas, lectura, escritura y ciencias, con ${total} fichas gratis para practicar en casa, juegos y consejos para papás.`;

  const body = `
  ${gradeStrip(g.id)}
  <header class="ap-hero">
    <div class="ap-hero-icon">🎒</div>
    ${T(g.es, g.en, 'h1')}
    ${T(`${g.ages} años · ${total} fichas para imprimir`, `Ages ${g.ages} · ${total} printable worksheets`, 'p', ' class="gr-sub"')}
    ${P(g.intro, 'p', ' class="ap-lead"')}
  </header>

  <section class="ap-how gr-goals-box">
    <div class="gr-goals-head">${T(`🎯 Lo que aprende en ${g.es}`, `🎯 What they learn in ${g.en}`, 'h2')}<button class="gr-print" onclick="window.print()" data-es="🖨️ Imprimir lista" data-en="🖨️ Print list">🖨️ Imprimir lista</button></div>
    ${T('Metas del año según el programa escolar de Estados Unidos (Common Core y estándares de ciencias), explicadas para papás.', 'Year goals based on the US school curriculum (Common Core and science standards), explained for parents.', 'p', ' class="gr-note"')}
    <div class="gr-goals">${goals}</div>
  </section>

  <section class="ap-how">
    ${T('🧭 ¿En qué nivel va? Practica en línea', '🧭 Where are they? Practice online', 'h2')}
    ${T('Una prueba de nivel de 10 minutos, rondas de práctica de cada meta y su progreso guardado en este dispositivo. Gratis.', 'A 10-minute level test, practice rounds for every goal and progress saved on this device. Free.', 'p')}
    <div class="ap-extras" style="margin-top:10px">${T('🧭 Prueba de nivel', '🧭 Level test', 'a', ' class="ap-extra" href="/prueba-nivel.html"')}${T(`🔢 Practicar matemáticas de ${g.short_es}`, `🔢 Practice ${g.short_en} math`, 'a', ` class="ap-extra" href="/practica.html?grado=${g.id}&area=math"`)}${T(`📖 Practicar lectura de ${g.short_es}`, `📖 Practice ${g.short_en} reading`, 'a', ` class="ap-extra" href="/practica.html?grado=${g.id}&area=ela"`)}${T('📈 Progreso y 🤖 explicaciones con IA', '📈 Progress and 🤖 AI explanations', 'a', ` class="ap-extra" href="/progreso-escolar.html?grado=${g.id}"`)}</div>
  </section>

  ${pathSection(g)}

  <section class="ap-how gr-goals-box">
    ${T(`👪 Cómo ayudarle en casa en ${g.es}`, `👪 How to help at home in ${g.en}`, 'h2')}
    <div class="gr-goals">${['math', 'ela', 'science', 'sel'].map(s => { const S = G.SUBJECTS[s]; return `<div class="gr-goal">${T(S.emoji + ' ' + S.es, S.emoji + ' ' + S.en, 'h3')}<ul>${GUIDES[g.id][s].map(x => P(x, 'li')).join('')}</ul></div>`; }).join('')}
    <div class="gr-goal">${T('🚩 Cuándo pedir ayuda', '🚩 When to ask for help', 'h3')}<ul>${GUIDES[g.id].signs.map(x => P(x, 'li')).join('')}</ul></div></div>
  </section>

  ${T('Practica en casa por materia', 'Practice at home by subject', 'h2', ' class="gr-h2"')}
  <nav class="ap-jump">${Object.keys(G.SUBJECTS).filter(s => res.some(r => r.subject === s)).map(s => { const S = G.SUBJECTS[s]; return `<a href="#${s}" data-es="${esc(S.emoji + ' ' + S.es)}" data-en="${esc(S.emoji + ' ' + S.en)}">${esc(S.emoji + ' ' + S.es)}</a>`; }).join('')}</nav>
${bySubject}

  ${activitySection(g.ages, g.id, gi, ['✂️ Actividades creativas para ' + g.es, '✂️ Creative activities for ' + g.en])}

  <section class="ap-how">
    ${T('🎮 Juega y crea', '🎮 Play and create', 'h2')}
    <div class="ap-extras">${play}</div>
  </section>

  ${ages.length ? `<section class="ap-how">
    ${T('👶 Desarrollo por edad', '👶 Development by age', 'h2')}
    ${T(`Qué suele lograr un niño a esta edad, más allá de la escuela:`, `What children usually do at this age, beyond school:`, 'p')}
    <div class="ap-extras" style="margin-top:10px">${ages.map(a => T(`Tu hijo de ${a.n} años →`, `Your ${a.n}-year-old →`, 'a', ` class="ap-extra" href="/edad/${a.n}-anos/"`)).join('')}</div>
  </section>` : ''}

  <nav class="gr-pn">
    ${prev ? T(`← ${prev.es}`, `← ${prev.en}`, 'a', ` href="/grado/${prev.slug}/"`) : '<span></span>'}
    ${next ? T(`${next.es} →`, `${next.en} →`, 'a', ` href="/grado/${next.slug}/"`) : '<span></span>'}
  </nav>`;

  writePage(`grado/${g.slug}`, shell({ title, desc, url, crumbs: T(g.es, g.en), body, ld: [
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: `${g.es} — ChartKids`, description: desc, url, inLanguage: 'es',
      isAccessibleForFree: true, educationalLevel: g.en, typicalAgeRange: g.ages },
    breadcrumb(g.es, url)] }));
});
console.log(`✓ ${G.GRADES.length} páginas de grado en /grado/`);

// ── 3. age pages ──────────────────────────────────────────────────────────────
G.AGES.forEach((a, ai) => {
  const url = `${L.SITE}/edad/${a.n}-anos/`;
  urls.push(url);
  const g = G.GRADE[a.grade];
  const res = resourcesFor(g.id).filter(r => r.subject !== 'sel').sort((x, y) => y.items.length - x.items.length).slice(0, 8);
  const prev = G.AGES[ai - 1], next = G.AGES[ai + 1];
  const areas = Object.entries(G.AREAS).map(([k, ar]) =>
    `<div class="gr-goal">${T(ar.emoji + ' ' + ar.es, ar.emoji + ' ' + ar.en, 'h3')}<ul>${a[k].map(x => P(x, 'li')).join('')}</ul></div>`).join('');
  const title = `Niños de ${a.n} años: desarrollo, qué aprenden y actividades | ChartKids`;
  const desc = `Qué hace y aprende un niño de ${a.n} años en lenguaje, pensamiento, movimiento y emociones, cómo ayudarle en casa y fichas gratis para su edad.`;

  const body = `
  ${ageStrip(a.n)}
  <header class="ap-hero">
    <div class="ap-hero-icon">🧒</div>
    ${T(`Tu hijo de ${a.n} años`, `Your ${a.n}-year-old`, 'h1')}
    ${T(`Lo que suele hacer a esta edad y cómo acompañarlo en casa. Grado escolar típico: ${g.es}.`, `What children usually do at this age and how to support them at home. Typical grade: ${g.en}.`, 'p', ' class="ap-lead"')}
  </header>

  <section class="ap-how gr-goals-box">
    <div class="gr-goals-head">${T(`📋 Lo que suele hacer a los ${a.n} años`, `📋 What most ${a.n}-year-olds do`, 'h2')}<button class="gr-print" onclick="window.print()" data-es="🖨️ Imprimir lista" data-en="🖨️ Print list">🖨️ Imprimir lista</button></div>
    <div class="gr-goals">${areas}</div>
    ${T('Cada niño tiene su propio ritmo: esta lista es una guía, no un examen. Si algo te preocupa, coméntalo con su pediatra o maestra.', 'Every child develops at their own pace: this list is a guide, not a test. If something worries you, talk to their pediatrician or teacher.', 'p', ' class="gr-note"')}
  </section>

  <section class="ap-how">
    ${T('💡 Cómo ayudarle en casa', '💡 How to help at home', 'h2')}
    <ul class="gr-tips">${a.tips.map(x => P(x, 'li')).join('')}</ul>
  </section>

  ${activitySection(a.n + '-' + a.n, g.id, ai + 2, [`✂️ Actividades creativas para ${a.n} años`, `✂️ Creative activities for age ${a.n}`])}

  <section class="ap-how">
    ${T('🎮 Juegos en línea para su edad', '🎮 Online games for their age', 'h2')}
    <div class="ap-extras">${[...GAMES.math.slice(0, 2), ...GAMES.ela, ...GAMES.logic.slice(0, 4)].map(([k, e, es, en]) => T(`${e} ${es}`, `${e} ${en}`, 'a', ` class="ap-extra" href="/juegos.html?juego=${k}&grado=${g.id}"`)).join('')}</div>
  </section>

  <section class="ap-skill">
    <div class="ap-skill-head"><span class="ap-skill-emoji">🖨️</span><div>${T(`Fichas recomendadas para ${a.n} años`, `Recommended worksheets for age ${a.n}`, 'h2')}${T(`Del nivel de ${g.es}.`, `At ${g.en} level.`, 'p')}</div></div>
    <div class="ap-res-grid">${res.map(r => resCard(r, g.id)).join('')}</div>
    ${sampleStrip(res)}
    <p style="margin-top:14px">${T(`Ver todo lo de ${g.es} →`, `See everything for ${g.en} →`, 'a', ` class="ckl-more" style="color:#a78bfa;font-weight:800;text-decoration:none" href="/grado/${g.slug}/"`)}</p>
  </section>

  <p class="gr-src">${T('Fuentes: guías de desarrollo de la Academia Americana de Pediatría (AAP) y los CDC, y expectativas escolares comunes en Estados Unidos.', 'Sources: developmental guidance from the American Academy of Pediatrics (AAP) and the CDC, and common US school expectations.')} <a href="https://www.aap.org/en/patient-care/developmental-surveillance-and-screening-patient-care/developmental-milestones/" rel="noopener" target="_blank">AAP</a> · <a href="https://www.understood.org/en/articles/developmental-milestones" rel="noopener" target="_blank">Understood</a></p>

  <nav class="gr-pn">
    ${prev ? T(`← ${prev.n} años`, `← Age ${prev.n}`, 'a', ` href="/edad/${prev.n}-anos/"`) : '<span></span>'}
    ${next ? T(`${next.n} años →`, `Age ${next.n} →`, 'a', ` href="/edad/${next.n}-anos/"`) : '<span></span>'}
  </nav>`;

  writePage(`edad/${a.n}-anos`, shell({ title, desc, url, crumbs: T(`${a.n} años`, `Age ${a.n}`), body, ld: [
    { '@context': 'https://schema.org', '@type': 'WebPage', name: `Niños de ${a.n} años — ChartKids`, description: desc, url, inLanguage: 'es',
      audience: { '@type': 'PeopleAudience', audienceType: 'parents' }, about: { '@type': 'Thing', name: `Desarrollo infantil a los ${a.n} años` } },
    breadcrumb(`${a.n} años`, url)] }));
});
console.log(`✓ ${G.AGES.length} páginas por edad en /edad/`);

// ── 4. sitemap ────────────────────────────────────────────────────────────────
const smFile = path.join(L.ROOT, 'sitemap.xml');
let xml = fs.readFileSync(smFile, 'utf8');
xml = xml.replace(/\s*<url><loc>https:\/\/www\.chartkids\.com\/(grado|edad)\/[^<]*<\/loc>[^\n]*<\/url>/g, '');
const today = new Date().toISOString().slice(0, 10);
xml = xml.replace('</urlset>', urls.map(u => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`).join('\n') + '\n</urlset>');
fs.writeFileSync(smFile, xml);
console.log(`✓ sitemap.xml: ${urls.length} páginas de grado/edad`);
