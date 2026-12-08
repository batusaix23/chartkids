'use strict';
// printables/build-hubs.js — writes the 10 category hub pages (laberintos.html, …)
// and updates the counters on imprime-y-juega.html, all from the manifests in
// data/printables/*.json. Run after any gen-*.js:  node printables/build-hubs.js
// A category without a manifest yet is left untouched.

const fs = require('fs');
const path = require('path');
const L = require('./lib');

const TEXT = {
  laberintos:   { h1_es: 'Laberintos para Imprimir', h1_en: 'Printable Mazes',
    d_es: 'laberintos en 3 niveles, de caminos sencillos para los más pequeños a desafíos para los mayores. Cada uno incluye su solución.',
    d_en: 'mazes in 3 levels, from simple paths for little ones to real challenges for older kids. Each one comes with its answer key.' },
  puntos:       { h1_es: 'Une los Puntos', h1_en: 'Connect the Dots',
    d_es: 'fichas para unir los puntos en orden y descubrir el dibujo escondido. Del 1 al 15 para empezar y hasta el 60 para expertos.',
    d_en: 'worksheets: join the dots in order to reveal a hidden picture. From 1–15 for beginners up to 60 for experts.' },
  colorear:     { h1_es: 'Dibujos para Colorear', h1_en: 'Coloring Pages',
    d_es: 'dibujos con contornos gruesos y zonas grandes, pensados para que los niños coloreen fácil: animales, vehículos, fantasía y más.',
    d_en: 'pictures with thick outlines and big areas, made easy for kids to color: animals, vehicles, fantasy and more.' },
  numeros:      { h1_es: 'Colorear por Números', h1_en: 'Color by Number',
    d_es: 'fichas para colorear siguiendo la clave: cada número va dentro de su zona. Incluye la imagen terminada para comparar.',
    d_en: 'worksheets to color by the key: every number sits inside its area. Includes the finished picture to compare.' },
  busca:        { h1_es: 'Busca y Encuentra', h1_en: 'Seek and Find',
    d_es: 'escenas para encontrar y contar objetos escondidos. Entrenan la atención y la observación. Con hoja de soluciones.',
    d_en: 'scenes to find and count hidden objects. Great for attention and observation. Answer key included.' },
  matematicas:  { h1_es: 'Fichas de Matemáticas', h1_en: 'Math Worksheets',
    d_es: 'fichas de conteo, patrones, sumas, restas, multiplicaciones y fracciones, por niveles. Las de operaciones incluyen hoja de respuestas.',
    d_en: 'worksheets for counting, patterns, addition, subtraction, multiplication and fractions, by level. Operations come with answer keys.' },
  escritura:    { h1_es: 'Fichas de Escritura', h1_en: 'Writing Worksheets',
    d_es: 'fichas de trazos, letras, palabras, frases, trazado de palabras en inglés y sopas de letras para practicar la escritura paso a paso.',
    d_en: 'worksheets for strokes, letters, words, sentences, word tracing and word searches to practice handwriting step by step.' },
  stem:         { h1_es: 'Fichas STEM', h1_en: 'STEM Worksheets',
    d_es: 'experimentos y retos de ciencia, tecnología, ingeniería y matemáticas para hacer en casa, con hoja de registro.',
    d_en: 'science, technology, engineering and math experiments and challenges to do at home, with a record sheet.' },
  certificados: { h1_es: 'Certificados para Niños', h1_en: 'Certificates for Kids',
    d_es: 'certificados para premiar logros, esfuerzo y buen comportamiento. Escribe el nombre y ¡a celebrar!',
    d_en: 'certificates to celebrate achievements, effort and good behavior. Write the name and celebrate!' },
  calendarios:  { h1_es: 'Calendarios Infantiles', h1_en: 'Kids Calendars',
    d_es: 'calendarios y planificadores para organizar rutinas, tareas y actividades de los niños.',
    d_en: 'calendars and planners to organize kids’ routines, chores and activities.' },
  sudoku:       { h1_es: 'Sudoku para Niños', h1_en: 'Sudoku for Kids',
    d_es: 'sudokus para imprimir: 4×4 para empezar, 6×6 y 9×9 para expertos. Todos con una sola solución y hoja de respuestas.',
    d_en: 'printable sudokus: 4×4 to start, 6×6 and 9×9 for experts. All with a single solution and an answer key.' },
  secuencias:   { h1_es: '¿Qué Sigue? Patrones y Secuencias', h1_en: 'What Comes Next? Patterns & Sequences',
    d_es: 'fichas de patrones con figuras y números para descubrir qué sigue. Entrenan la lógica y el razonamiento. Con solución.',
    d_en: 'pattern worksheets with shapes and numbers to find what comes next. Great for logic and reasoning. Answer key included.' },
  intruso:      { h1_es: 'Encuentra el Intruso', h1_en: 'Odd One Out',
    d_es: 'fichas para tachar el que no pertenece al grupo: frutas, animales, vehículos y más. La solución explica por qué.',
    d_en: 'worksheets to cross out the one that doesn’t belong: fruit, animals, vehicles and more. The answer key explains why.' },
  colores:      { h1_es: 'Une los Colores', h1_en: 'Link the Colors',
    d_es: 'fichas de lógica: une cada par de puntos del mismo color y número sin cruzar líneas y llena todo el tablero. Cada una tiene una sola solución.',
    d_en: 'logic worksheets: join each pair of dots with the same color and number without crossing lines and fill the whole board. Each has exactly one solution.' },
  figuras:      { h1_es: 'Arma la Figura', h1_en: 'Build the Shape',
    d_es: 'rompecabezas para recortar: piezas de colores que se acomodan para llenar una figura. Entrena el razonamiento espacial y trae solución.',
    d_en: 'cut-out puzzles: colored pieces that fit together to fill a shape. Trains spatial reasoning, with answer key.' },
  lectura:      { h1_es: 'Lectura y Comprensión', h1_en: 'Reading Comprehension',
    d_es: 'fichas de lectura por grado con textos originales y preguntas (quién, qué, idea principal, inferencias, citar el texto), rimas, sílabas trabadas, prefijos y organizadores para escribir. Con respuestas.',
    d_en: 'reading worksheets by grade with original texts and questions (who, what, main idea, inferences, citing the text), rhymes, blends, prefixes and writing organizers. With answer keys.' },
  ciencias:     { h1_es: 'Fichas de Ciencias', h1_en: 'Science Worksheets',
    d_es: 'fichas de ciencias naturales: los sentidos, el clima y las estaciones, seres vivos y hábitats, estados de la materia, imanes, ciclos de vida, cadenas alimenticias, el sistema solar y lecturas científicas. Con respuestas.',
    d_en: 'science worksheets: the senses, weather and seasons, living things and habitats, states of matter, magnets, life cycles, food chains, the solar system and science readings. With answer keys.' },
  emociones:    { h1_es: 'Emociones y Valores', h1_en: 'Feelings and Social Skills',
    d_es: 'fichas para reconocer emociones, compartir, resolver conflictos, trabajar en equipo, intentar de nuevo, ponerse en el lugar del otro y usar las pantallas con responsabilidad.',
    d_en: 'worksheets to name feelings, share, solve conflicts, work as a team, try again, show empathy and use screens responsibly.' },
  diferencias:  { h1_es: 'Busca las Diferencias', h1_en: 'Spot the Differences',
    d_es: 'fichas de atención: compara dos dibujos de figuras de colores y encierra lo que cambió. De 3 a 7 diferencias, con solución.',
    d_en: 'attention worksheets: compare two pictures of colored shapes and circle what changed. 3 to 7 differences, with answer key.' },
};

function hubPage(cat, m) {
  const c = L.CATS[cat], x = TEXT[cat];
  const n = m.total;
  const diffs = new Set(m.items.map(i => i.diff)), ages = new Set(m.items.map(i => i.age));
  const chips = (id, label_es, label_en, vals) => `
  <span class="filter-label" data-es="${label_es}" data-en="${label_en}">${label_es}</span>
  <div class="filter-chips" id="${id}">
    <button class="fchip active" data-val="" data-es="Todos" data-en="All">Todos</button>
    ${vals.map(v => `<button class="fchip" data-val="${v.val}" data-es="${v.es}" data-en="${v.en}">${v.es}</button>`).join('\n    ')}
  </div>`;
  const diffChips = ['facil', 'medio', 'dificil'].filter(d => diffs.has(d)).map(d => ({ val: d, es: L.DIFF[d].es, en: L.DIFF[d].en }));
  const ageChips = ['3-5', '6-8', '9-12'].filter(a => ages.has(a)).map(a => ({ val: a, es: a, en: a }));
  const filters = [diffChips.length > 1 && chips('diffChips', 'Dificultad', 'Difficulty', diffChips),
                   ageChips.length > 1 && chips('ageChips', 'Edad', 'Age', ageChips)].filter(Boolean);

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="google-adsense-account" content="ca-pub-3864436143903858">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${x.h1_es} Gratis — ChartKids | ${n} Fichas</title>
<meta name="description" content="${n} ${L.esc(x.d_es)} Gratis y sin registro.">
<link rel="canonical" href="${L.SITE}/${c.page}">
${(() => { const first = m.items.find(i => !i.href); const img = first ? `${L.SITE}/${c.dir}/${first.slug}/og.jpg` : ''; return `<meta property="og:type" content="website">
<meta property="og:url" content="${L.SITE}/${c.page}">
<meta property="og:title" content="${x.h1_es} — ${n} fichas gratis | ChartKids">
<meta property="og:description" content="${n} ${L.esc(x.d_es)}">
${img ? `<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1000">
<meta property="og:image:height" content="525">
` : ''}<meta name="twitter:card" content="summary_large_image">
`; })()}<script type="application/ld+json">${JSON.stringify([
  { '@context': 'https://schema.org', '@type': 'CollectionPage', name: `${x.h1_es} — ChartKids`, description: `${n} ${x.d_es}`,
    url: `${L.SITE}/${c.page}`, inLanguage: 'es', isAccessibleForFree: true,
    about: { '@type': 'Thing', name: x.h1_es }, audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
    mainEntity: { '@type': 'ItemList', numberOfItems: n,
      itemListElement: m.items.filter(i => !i.href).slice(0, 20).map((i, k) => ({ '@type': 'ListItem', position: k + 1, name: i.title_es, url: `${L.SITE}/${c.dir}/${i.slug}/` })) } },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'ChartKids', item: `${L.SITE}/` },
    { '@type': 'ListItem', position: 2, name: 'Imprime y Juega', item: `${L.SITE}/imprime-y-juega.html` },
    { '@type': 'ListItem', position: 3, name: x.h1_es, item: `${L.SITE}/${c.page}` }] },
]).replace(/</g, '\\u003c')}</script>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap" rel="stylesheet">
<script>/* Premium = sin anuncios */try{if(localStorage.getItem('chartkids_premium')==='true'){(window.adsbygoogle=window.adsbygoogle||[]).pauseAdRequests=1;document.documentElement.classList.add('ck-premium');}}catch(e){}</script><style>.ck-premium ins.adsbygoogle,.ck-premium .google-auto-placed,.ck-premium .ad-wrap{display:none!important}</style>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3864436143903858" crossorigin="anonymous"></script>
<link rel="stylesheet" href="/css/printables-category.css">
<style>:root{--cat:${c.color}}</style>
<script src="/ck-nav.js" defer></script>
<script src="/ck-explore.js" defer></script>
<script src="/js/printables-category.js" data-cat="${cat}" defer></script>
</head>
<body>
<div id="ck-nav"></div>
<div class="container">
<nav class="crumbs">
  <a href="/index.html" data-es="🏠 Inicio" data-en="🏠 Home">🏠 Inicio</a> ›
  <a href="/imprime-y-juega.html" data-es="Imprime y Juega" data-en="Print &amp; Play">Imprime y Juega</a> ›
  <span data-es="${c.es}" data-en="${c.en}">${c.es}</span>
</nav>
<div class="cat-hero">
  <div class="cat-hero-icon">${c.emoji}</div>
  <span class="cat-badge" data-es="${n} fichas" data-en="${n} worksheets">${n} fichas</span>
  <h1 data-es="${x.h1_es}" data-en="${x.h1_en}">${x.h1_es}</h1>
  <p class="cat-hero-desc" data-es="${n} ${L.esc(x.d_es)}" data-en="${n} ${L.esc(x.d_en)}">${n} ${L.esc(x.d_es)}</p>
</div>
${filters.length ? `<div class="filter-bar">${filters.join('\n  <div class="fdiv"></div>')}
</div>` : ''}
<p class="result-count" id="resultCount"></p>
<div class="items-grid" id="itemsGrid"><p class="no-results" data-es="Cargando fichas…" data-en="Loading worksheets…">Cargando fichas…</p></div>
${require('./aprende').learnBox(cat)}
<a href="/imprime-y-juega.html" class="back-link" data-es="← Todas las categorías" data-en="← All categories">← Todas las categorías</a>
</div>
<footer>
  <p>© ${new Date().getFullYear()} ChartKids · <a href="/imprime-y-juega.html" data-es="Imprime y Juega" data-en="Print &amp; Play">Imprime y Juega</a> · <a href="/blog.html">Blog</a> · <a href="/privacy.html" data-es="Privacidad" data-en="Privacy">Privacidad</a></p>
</footer>
</body>
</html>
`;
}

function updateHub(manifests) {
  const file = path.join(L.ROOT, 'imprime-y-juega.html');
  let html = fs.readFileSync(file, 'utf8');
  for (const [cat, m] of Object.entries(manifests)) {
    const page = L.CATS[cat].page;
    const re = new RegExp(`(href:'${page.replace('.', '\\.')}'[\\s\\S]*?count:)\\d+`);
    if (!re.test(html)) throw new Error(`hub entry for ${page} not found`);
    html = html.replace(re, `$1${m.total}`);
  }
  // Total = all counts listed on the hub (built or not yet built).
  const total = [...html.matchAll(/count:(\d+)/g)].reduce((s, x) => s + Number(x[1]), 0);
  const shown = Math.floor(total / 50) * 50;
  html = html.replace(/\d+\+ Fichas Gratis/, `${shown}+ Fichas Gratis`)
             .replace(/content="\d+\+ fichas educativas/, `content="${shown}+ fichas educativas`)
             .replace(/Más de \d+ fichas educativas/, `Más de ${shown} fichas educativas`)
             .replace(/<div class="stat-num">\d+\+<\/div>/, `<div class="stat-num">${shown}+</div>`);
  fs.writeFileSync(file, html);
  console.log(`✓ imprime-y-juega.html: ${total} fichas en total (se muestra "${shown}+")`);
}

// Older printable collections (their own generators and URLs) shown inside a hub.
// Each item keeps its URL; its inline SVG is saved as sheet.svg for the thumbnail.
const LEGACY = {
  escritura: [
    { dir: 'tracing', group_es: 'Trazado de palabras', group_en: 'Word tracing', diff: () => 'facil' },
    { dir: 'wordsearch', group_es: 'Sopa de letras', group_en: 'Word search' },
  ],
  matematicas: [
    { dir: 'counting', group_es: 'Conteo', group_en: 'Counting' },
    { dir: 'patterns', group_es: 'Patrones', group_en: 'Patterns' },
  ],
};
const LEVEL_OF = slug => /-hard-/.test(slug) ? 'dificil' : /-medium-/.test(slug) ? 'medio' : 'facil';
const AGE_OF = { facil: '3-5', medio: '6-8', dificil: '9-12' };

function legacyItems(cat) {
  const out = [];
  for (const src of LEGACY[cat] || []) {
    const base = path.join(L.ROOT, src.dir);
    for (const slug of fs.readdirSync(base).sort()) {
      const page = path.join(base, slug, 'index.html');
      if (!fs.existsSync(page)) continue;
      const html = fs.readFileSync(page, 'utf8');
      const h1 = html.match(/<h1[^>]*data-es="([^"]*)"[^>]*data-en="([^"]*)"/);
      const svg = html.match(/<svg[\s\S]*?<\/svg>/);
      if (!h1 || !svg) throw new Error(`${src.dir}/${slug}: no title or drawing found`);
      const one = svg[0].includes('xmlns=') ? svg[0] : svg[0].replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
      const sheetFile = path.join(base, slug, 'sheet.svg');
      if (!fs.existsSync(sheetFile) || fs.readFileSync(sheetFile, 'utf8') !== one) fs.writeFileSync(sheetFile, one);
      const diff = src.diff ? src.diff(slug) : LEVEL_OF(slug);
      const unq = s => s.replace(/&quot;/g, '"').replace(/&amp;/g, '&');
      out.push({ slug, title_es: unq(h1[1]), title_en: unq(h1[2]), diff, age: AGE_OF[diff],
        href: `/${src.dir}/${slug}/`, group_es: src.group_es, group_en: src.group_en, answer: false,
        ...(fs.existsSync(path.join(base, slug, 'sheet-en.svg')) ? { en: true } : {}) });
    }
  }
  return out;
}

// For every built category, replace its sitemap entries (hub page + /<dir>/…) with
// exactly the items in its manifest, so removed or renamed sheets drop out.
function updateSitemap(manifests) {
  const file = path.join(L.ROOT, 'sitemap.xml');
  let xml = fs.readFileSync(file, 'utf8');
  const before = (xml.match(/<url>/g) || []).length;
  // The site is served from www (chartkids.com redirects there): one canonical host,
  // and drop duplicate entries left over from older generators.
  xml = xml.replace(/<loc>https?:\/\/chartkids\.com/g, '<loc>https://www.chartkids.com');
  const seen = new Set();
  xml = xml.replace(/\s*<url>\s*<loc>([^<]+)<\/loc>[\s\S]*?<\/url>/g, (m, loc) => (seen.has(loc) ? '' : (seen.add(loc), m)));
  for (const [cat, m] of Object.entries(manifests)) {
    const c = L.CATS[cat];
    const owned = new RegExp(`\\s*<url>\\s*<loc>https?://(www\\.)?chartkids\\.com/(${c.dir}/[^<]*|${c.page.replace('.', '\\.')})</loc>[\\s\\S]*?</url>`, 'g');
    xml = xml.replace(owned, '');
    const today = new Date().toISOString().slice(0, 10);
    const entries = [`  <url><loc>${L.SITE}/${c.page}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>`]
      .concat((L.INDEX_ITEMS ? m.items : []).filter(i => !i.href).map(i => `  <url><loc>${L.SITE}/${c.dir}/${i.slug}/</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>`));
    xml = xml.replace('</urlset>', entries.join('\n') + '\n</urlset>');
  }
  // Legacy collections (hub:false) were listed by their own generators: drop their sheets too.
  if (!L.INDEX_ITEMS) {
    const dirs = Object.values(L.CATS).map(c => c.dir).join('|');
    xml = xml.replace(new RegExp(`\\s*<url>\\s*<loc>https://www\\.chartkids\\.com/(${dirs})/[^<]+</loc>[\\s\\S]*?</url>`, 'g'), '');
  }
  fs.writeFileSync(file, xml);
  console.log(`✓ sitemap.xml: ${before} → ${(xml.match(/<url>/g) || []).length} URLs`);
}

const manifests = {};
for (const cat of Object.keys(L.CATS).filter(k => L.CATS[k].hub !== false)) {
  const f = path.join(L.ROOT, 'data', 'printables', `${cat}.json`);
  if (!fs.existsSync(f)) continue;
  const m = JSON.parse(fs.readFileSync(f, 'utf8'));
  // own sheets (from gen-*.js) + older collections shown in this hub; idempotent
  m.items = m.items.filter(i => !i.href).concat(legacyItems(cat));
  m.total = m.items.length;
  fs.writeFileSync(f, JSON.stringify(m));
  manifests[cat] = m;
  fs.writeFileSync(path.join(L.ROOT, L.CATS[cat].page), hubPage(cat, manifests[cat]));
  console.log(`✓ ${L.CATS[cat].page}: ${manifests[cat].total} fichas`);
}
updateHub(manifests);
updateSitemap(manifests);
