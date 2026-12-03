'use strict';
// printables/build-aprende.js — the educational layer, from printables/aprende.js:
//   1. adds/refreshes the "¿Qué aprende?" block in every existing printable page
//      (item pages + category hubs), so it shows without re-running each gen-*.js;
//   2. writes /aprender.html — explore everything by skill and age;
//   3. lists /aprender.html in sitemap.xml.
// Run after build-hubs.js:  node printables/build-aprende.js

const fs = require('fs');
const path = require('path');
const L = require('./lib');
const A = require('./aprende');
const G = require('./grados');
const { esc } = A;

const { GROUPS, groupOf } = A;

// Interactive pages that also practice each skill.
const EXTRAS = {
  numeros:        [['/juegos.html', '🧠 Juegos de cálculo y memoria', '🧠 Math & memory games']],
  operaciones:    [['/juegos.html', '🧠 Juego de cálculo mental', '🧠 Mental math game']],
  lectoescritura: [['/historias.html', '📖 Cuentos con IA y lector en voz alta', '📖 AI stories & read-aloud'], ['/juegos.html', '🔤 Palabra escondida y sopa de letras', '🔤 Hidden word & word search']],
  motricidad:     [['/actividades.html', '✂️ Manualidades semanales', '✂️ Weekly crafts'], ['/colorear-ia.html', '🎨 Crea tu dibujo para colorear', '🎨 Make your own coloring page']],
  logica:         [['/juegos.html', '🧩 Sudoku, Simón dice y más', '🧩 Sudoku, Simon says and more']],
  atencion:       [['/juegos.html', '🃏 Memorama y busca las diferencias', '🃏 Memory match & spot the difference']],
  espacial:       [['/juegos.html', '🌀 Laberintos y arma la figura en línea', '🌀 Online mazes & build the shape']],
  ciencia:        [['/actividad-semana.html', '🗓️ Actividad de la semana', '🗓️ Activity of the week'], ['/actividades.html', '🔬 Experimentos en casa', '🔬 Experiments at home']],
  creatividad:    [['/actividades.html', '🎨 Dibujo, manualidades y cocina', '🎨 Drawing, crafts & cooking'], ['/historias.html', '📖 Inventa un cuento', '📖 Make up a story']],
  habitos:        [['/charts.html', '📋 Charts de rutinas y conducta', '📋 Routine & behavior charts'], ['/recompensas.html', '⭐ Sistema de recompensas', '⭐ Reward system']],
  ingles:         [['/historias.html', '📖 Cuentos en inglés (cambia a EN)', '📖 Stories in English']],
};

// ── Load manifests ────────────────────────────────────────────────────────────
const manifests = {};
for (const cat of Object.keys(L.CATS).filter(k => L.CATS[k].hub !== false)) {
  const f = path.join(L.ROOT, 'data', 'printables', `${cat}.json`);
  if (fs.existsSync(f)) manifests[cat] = JSON.parse(fs.readFileSync(f, 'utf8'));
}
const catOfDir = Object.fromEntries(Object.entries(L.CATS).map(([k, c]) => [c.dir, k]));

// ── 1. Inject the block into existing pages ──────────────────────────────────
let pages = 0, changed = 0;
function inject(file, box, anchors) {
  if (!fs.existsSync(file)) return;
  const html = fs.readFileSync(file, 'utf8');
  const out = A.injectBox(html, box, anchors);
  pages++;
  if (out !== html) { fs.writeFileSync(file, out); changed++; }
}
for (const [cat, m] of Object.entries(manifests)) {
  for (const it of m.items) {
    const href = it.href || L.itemUrl(cat, it.slug);
    const itemCat = catOfDir[href.split('/')[1]] || cat;
    inject(path.join(L.ROOT, href, 'index.html'), A.learnBox(itemCat, it.slug, it.age),
      ['<div class="pi-nav">', '<section class="pi-related">', '</main>']);
  }
  inject(path.join(L.ROOT, L.CATS[cat].page), A.learnBox(cat), ['<a href="/imprime-y-juega.html" class="back-link"']);
}
console.log(`✓ bloque "¿Qué aprende?": ${pages} páginas revisadas, ${changed} actualizadas`);

// ── 2. /aprender.html ─────────────────────────────────────────────────────────
// Resources = a category, or a sub-topic of matematicas/escritura.
const resources = new Map();
for (const [cat, m] of Object.entries(manifests)) {
  for (const it of m.items) {
    const href = it.href || L.itemUrl(cat, it.slug);
    const itemCat = catOfDir[href.split('/')[1]] || cat;
    const g = groupOf(cat, it.slug);
    const key = cat + '|' + (g || '');
    if (!resources.has(key)) {
      const c = L.CATS[cat];
      const [n_es, n_en] = g ? GROUPS[cat][g] : [c.es, c.en];
      resources.set(key, { cat, g, n_es, n_en, emoji: c.emoji, color: c.color, page: c.page,
        skills: A.learnFor(itemCat, it.slug).skills, count: { all: 0 }, items: [] });
    }
    const r = resources.get(key);
    r.count.all++;
    for (const b of A.bandsOf(it.age)) r.count[b] = (r.count[b] || 0) + 1;
    r.items.push({ href, title_es: it.title_es, title_en: it.title_en, bands: A.bandsOf(it.age), en: !!it.en });
  }
}
const T = (es, en, tag = 'span', attrs = '') => `<${tag}${attrs} data-es="${esc(es)}" data-en="${esc(en)}">${esc(es)}</${tag}>`;

function resourceCard(r) {
  const base = `/${r.page}` + (r.g ? `?tema=${r.g}&n=${encodeURIComponent(r.n_es)}&ne=${encodeURIComponent(r.n_en)}` : '');
  const counts = ['all', ...A.BANDS.map(b => b.id)].map(b => ` data-c-${b}="${r.count[b] || 0}"`).join('');
  return `<a class="ap-res" href="${base}" data-href="${base}"${counts} style="--c:${r.color}">
      <span class="ap-res-emoji">${r.emoji}</span>
      ${T(r.n_es, r.n_en, 'span', ' class="ap-res-name"')}
      <span class="ap-res-count"><b>${r.count.all}</b> ${T('fichas', 'worksheets')}</span>
    </a>`;
}

// A few example sheets per age band (and for "all ages"), taken round-robin
// from the skill's resources so the strip shows variety.
function samples(list) {
  const out = [];
  for (const band of ['all', ...A.BANDS.map(b => b.id)]) {
    const pools = list.map(r => r.items.filter(i => band === 'all' || i.bands.includes(band)))
      .map(p => p.filter((_, k) => k % Math.max(1, Math.floor(p.length / 3)) === 0));
    const picked = [];
    for (let k = 0; picked.length < 4 && k < 20; k++) {
      for (const p of pools) if (p[k] && picked.length < 4) picked.push(p[k]);
    }
    for (const i of picked) {
      out.push(`<a class="ap-sample" data-band="${band}" href="${i.href}"${band === 'all' ? '' : ' hidden'}><img src="${i.href}sheet.svg"${i.en ? ` data-src-en="${i.href}sheet-en.svg"` : ''} alt="${esc(i.title_es)}" loading="lazy" width="816" height="1056">${T(i.title_es, i.title_en)}</a>`);
    }
  }
  return out.join('\n      ');
}

const skillSections = Object.entries(A.SKILLS).map(([id, s]) => {
  const all = [...resources.values()];
  const primary = all.filter(r => r.skills[0] === id);
  const rest = all.filter(r => r.skills[0] !== id && r.skills.includes(id));
  const list = primary.concat(rest);
  if (!list.length) return '';
  const total = list.reduce((n, r) => n + r.count.all, 0);
  const extras = (EXTRAS[id] || []).map(([href, es, en]) => T(es, en, 'a', ` class="ap-extra" href="${href}"`)).join('');
  return `
  <section class="ap-skill" id="${id}">
    <div class="ap-skill-head">
      <span class="ap-skill-emoji">${s.emoji}</span>
      <div>
        ${T(s.es, s.en, 'h2')}
        ${T(s.d_es, s.d_en, 'p')}
      </div>
    </div>
    ${T('Fichas para imprimir', 'Printable worksheets', 'h3')}
    <div class="ap-res-grid">
    ${list.map(resourceCard).join('\n    ')}
    </div>
    <div class="ap-samples">
      ${samples(list)}
    </div>
    ${extras ? `${T('También en línea', 'Also online', 'h3')}<div class="ap-extras">${extras}</div>` : ''}
    <p class="ap-skill-total">${T(`${total} fichas trabajan esta habilidad`, `${total} worksheets practice this skill`)}</p>
  </section>`;
}).join('');

const totalSheets = Object.values(manifests).reduce((n, m) => n + m.total, 0);
const shown = Math.floor(totalSheets / 50) * 50;
const url = `${L.SITE}/aprender.html`;
const desc_es = `Aprender jugando: más de ${shown} fichas imprimibles y juegos ordenados por habilidad (números, lectura y escritura, lógica, motricidad fina, ciencia…) y por edad, de 3 a 12 años. Con consejos para papás.`;
const desc_en = `Learning through play: over ${shown} printable worksheets and games organized by skill (numbers, reading & writing, logic, fine motor, science…) and by age, from 3 to 12. With tips for parents.`;

const page = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="google-adsense-account" content="ca-pub-3864436143903858">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Aprender Jugando: Fichas por Grado, Edad y Habilidad (Pre-K a 5.º) | ChartKids</title>
<meta name="description" content="${esc(desc_es)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="Aprender jugando — fichas y juegos por habilidad y edad | ChartKids">
<meta property="og:description" content="${esc(desc_es)}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify([
  { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Aprender jugando — ChartKids', description: desc_es, url, inLanguage: 'es',
    isAccessibleForFree: true, audience: { '@type': 'EducationalAudience', educationalRole: 'parent' },
    about: Object.values(A.SKILLS).map(s => ({ '@type': 'DefinedTerm', name: s.es })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'ChartKids', item: `${L.SITE}/` },
    { '@type': 'ListItem', position: 2, name: 'Aprender jugando', item: url }] },
]).replace(/</g, '\\u003c')}</script>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap" rel="stylesheet">
<script>/* Premium = sin anuncios */try{if(localStorage.getItem('chartkids_premium')==='true'){(window.adsbygoogle=window.adsbygoogle||[]).pauseAdRequests=1;document.documentElement.classList.add('ck-premium');}}catch(e){}</script><style>.ck-premium ins.adsbygoogle,.ck-premium .google-auto-placed,.ck-premium .ad-wrap{display:none!important}</style>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3864436143903858" crossorigin="anonymous"></script>
<link rel="stylesheet" href="/css/aprender.css">
<script src="/ck-nav.js" defer></script>
</head>
<body>
<div id="ck-nav"></div>
<main class="ap-wrap">
  <nav class="ap-crumbs"><a href="/index.html" data-es="🏠 Inicio" data-en="🏠 Home">🏠 Inicio</a> › ${T('Aprender jugando', 'Learning through play')}</nav>
  <header class="ap-hero">
    <div class="ap-hero-icon">🎓</div>
    ${T('Aprender jugando', 'Learning Through Play', 'h1')}
    ${T(`Más de ${shown} fichas para imprimir y juegos gratis, ordenados por lo que tu hijo aprende y por su edad. Elige una habilidad, imprime una ficha y dedica 10 o 15 minutos al día: la constancia vale más que la cantidad.`,
        `Over ${shown} free printable worksheets and games, organized by what your child learns and by age. Pick a skill, print a worksheet and spend 10–15 minutes a day: consistency matters more than quantity.`, 'p', ' class="ap-lead"')}
  </header>

  <section class="ap-how">
    ${T('🎒 Elige el grado escolar', '🎒 Choose the school grade', 'h2')}
    ${T('Lo que aprende en cada año (programa escolar de Estados Unidos) y las fichas para practicarlo en casa.', 'What children learn each year (US school curriculum) and worksheets to practice it at home.', 'p')}
    <div class="ap-extras" style="margin:12px 0 4px">${T('🧭 Prueba de nivel gratis', '🧭 Free level test', 'a', ' class="ap-extra" href="/prueba-nivel.html"')}${T('🎯 Práctica rápida', '🎯 Quick practice', 'a', ' class="ap-extra" href="/practica.html"')}${T('📈 Progreso y guía para papás', '📈 Progress & parent guide', 'a', ' class="ap-extra" href="/progreso-escolar.html"')}</div>
    <div class="ap-grades" style="margin-top:12px">${G.GRADES.map(g => `<a class="ap-grade" href="/grado/${g.slug}/"><b data-es="${esc(g.es)}" data-en="${esc(g.en)}">${esc(g.es)}</b><span data-es="${g.ages} años" data-en="Ages ${g.ages}">${g.ages} años</span></a>`).join('')}</div>
    ${T('👶 O elige la edad: qué suele hacer y cómo ayudarle', '👶 Or choose the age: what to expect and how to help', 'h3', ' style="font-size:1rem;margin:16px 0 10px"')}
    <div class="ap-extras">${G.AGES.map(a => T(`${a.n} años`, `Age ${a.n}`, 'a', ` class="ap-extra" href="/edad/${a.n}-anos/"`)).join('')}</div>
  </section>

  ${T('🧩 O explora por habilidad', '🧩 Or explore by skill', 'h2', ' class="gr-h2"')}
  <div class="ap-filter" role="group" aria-label="Edad">
    ${T('¿Qué edad tiene tu hijo?', 'How old is your child?', 'span', ' class="ap-filter-label"')}
    <div class="ap-chips" id="apAges">
      <button class="ap-chip active" data-band="all" data-es="Todas" data-en="All">Todas</button>
      ${A.BANDS.map(b => `<button class="ap-chip" data-band="${b.id}" data-es="${b.es}" data-en="${b.en}">${b.es}</button>`).join('\n      ')}
    </div>
  </div>

  <nav class="ap-jump" aria-label="Habilidades">
    ${Object.entries(A.SKILLS).map(([id, s]) => `<a href="#${id}" data-es="${esc(s.emoji + ' ' + s.es)}" data-en="${esc(s.emoji + ' ' + s.en)}">${esc(s.emoji + ' ' + s.es)}</a>`).join('\n    ')}
  </nav>

  <section class="ap-how">
    ${T('Cómo aprovechar ChartKids en casa', 'How to use ChartKids at home', 'h2')}
    <ol>
      ${T('Elige la edad y una habilidad que quieran reforzar (por ejemplo, contar o escribir su nombre).', 'Pick the age and one skill to work on (for example, counting or writing their name).', 'li')}
      ${T('Imprime una o dos fichas. Empieza por el nivel fácil aunque parezca sencillo: el éxito motiva.', 'Print one or two worksheets. Start with the easy level even if it seems simple: success motivates.', 'li')}
      ${T('Acompáñalo 10 a 15 minutos. Pregunta en vez de corregir: "¿cómo lo resolviste?".', 'Sit with them for 10–15 minutes. Ask instead of correcting: "how did you solve it?".', 'li')}
      ${T('Celebra el esfuerzo con un chart de recompensas o un certificado, y sube de nivel cuando lo haga sin ayuda.', 'Celebrate effort with a reward chart or a certificate, and move up a level when they do it on their own.', 'li')}
    </ol>
  </section>
${skillSections}

  <section class="ap-how">
    ${T('¿Por qué aprender jugando?', 'Why learn through play?', 'h2')}
    ${T('Los niños aprenden mejor cuando están motivados y se divierten. Un laberinto entrena la planeación, un dibujo para colorear fortalece la mano que después va a escribir y un experimento sencillo despierta las preguntas que llevan a la ciencia. Cada ficha de ChartKids indica qué habilidad trabaja y trae un consejo para que acompañes a tu hijo sin presionarlo.',
        'Children learn best when they are motivated and having fun. A maze trains planning, a coloring page strengthens the hand that will later write, and a simple experiment sparks the questions that lead to science. Every ChartKids worksheet shows which skill it practices and includes a tip so you can support your child without pressure.', 'p')}
  </section>
</main>
<footer class="ap-foot">
  <p>© ${new Date().getFullYear()} ChartKids · <a href="/imprime-y-juega.html" data-es="Imprime y Juega" data-en="Print &amp; Play">Imprime y Juega</a> · <a href="/juegos.html" data-es="Juegos" data-en="Games">Juegos</a> · <a href="/blog.html">Blog</a> · <a href="/privacy.html" data-es="Privacidad" data-en="Privacy">Privacidad</a></p>
</footer>
<script src="/js/aprender.js" defer></script>
</body>
</html>
`;
fs.writeFileSync(path.join(L.ROOT, 'aprender.html'), page);
console.log(`✓ aprender.html: ${Object.keys(A.SKILLS).length} habilidades, ${resources.size} colecciones, ${totalSheets} fichas`);

// ── 3. sitemap ────────────────────────────────────────────────────────────────
const smFile = path.join(L.ROOT, 'sitemap.xml');
let xml = fs.readFileSync(smFile, 'utf8');
if (!xml.includes(`<loc>${url}</loc>`)) {
  const today = new Date().toISOString().slice(0, 10);
  xml = xml.replace('</urlset>', `  <url><loc>${url}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.9</priority></url>\n</urlset>`);
  fs.writeFileSync(smFile, xml);
  console.log('✓ sitemap.xml: aprender.html agregado');
}
