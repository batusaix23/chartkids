'use strict';
// social/build-social.js — the 2027 social-media calendar for ChartKids, kept apart from the
// website so automations (Buffer, Make, Zapier, Meta Business Suite…) read only this folder.
//   • Monday 09:00  → the week's activity (js/actividades-2027.js), with its special day
//   • Thursday 18:00 → a ChartKids feature with a concrete example of use (FEATURES below)
// Writes: social/posts-2027.json, social/posts-2027.csv and social/images/<id>.jpg (1080×1080,
// rendered with headless Edge from social/template.html; needs the site served on :8090).
// Run from the repo root:  node social/build-social.js [--no-images] [--force-images]
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFile } = require('child_process');
const sharp = require('sharp');

const ROOT = path.join(__dirname, '..');
const OUT = __dirname;
const SITE = 'https://www.chartkids.com';
const TZ = 'America/Mexico_City';
const EDGE = process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const BASE = process.env.SITE_URL || 'http://127.0.0.1:8090';
const BASE_TAGS = ['#ChartKids', '#crianza', '#niños', '#actividadesparaniños'];
const utm = (p, id) => `${SITE}${p}${p.includes('?') ? '&' : '?'}utm_source=social&utm_medium=post&utm_campaign=${id}`;

// ── Features: what ChartKids does, each with an example of use ──
const FEATURES = [
  { e: '⭐', t: 'Charts de recompensas con IA', p: '/index.html', c: '#7c3aed',
    x: 'Cuéntale a la IA qué quieres mejorar con tu peque y en segundos tienes un chart de recompensas listo. Gratis.',
    l: 'Escribe algo como: "Mi hijo de 6 años no quiere bañarse ni recoger sus juguetes. Premio: ir al parque." ✨\n\nEn segundos ChartKids arma un chart semanal con las tareas, los días y el premio. Lo usas en el celular o lo imprimes.\n\n✅ Gratis y sin registro\n✅ Para niños de 3 a 12 años', h: ['#chartderecompensas', '#rutinas'] },
  { e: '🌙', t: 'Rutina de noche en un clic', p: '/charts/chart-rutina-de-noche/', c: '#1d4ed8',
    x: '¿Batallas a la hora de dormir? Una rutina de noche lista en un clic: baño, pijama, dientes, cuento y a la cama.',
    l: 'Las noches son más tranquilas cuando los niños saben qué sigue. 🌙\n\nEjemplo: baño 🛁 → pijama 👕 → dientes 🦷 → cuento 📖 → a la cama 😴\n\nEn ChartKids la rutina de noche se crea en un clic, se imprime o se usa en el celular, y cada noche tu peque gana una estrella.', h: ['#rutinadenoche', '#horadedormir'] },
  { e: '🐉', t: 'Una mascota que crece con cada estrella', p: '/index.html', c: '#16a34a',
    x: 'En ChartKids cada chart tiene una mascota: nace de un huevo y crece con las estrellas de tu peque. 🥚🐣🐉',
    l: '¿Cómo motivar a cumplir las tareas? Con una mascota que crece. 🥚➡️🐣➡️🐉\n\nAl crear un chart, tu peque elige su mascota (dragón, dino, unicornio…). Con cada tarea cumplida gana estrellas y la mascota crece. ¡Hasta le habla con voz!\n\nUn pequeño truco que hace que quieran marcar su estrella cada día.', h: ['#motivacioninfantil', '#gamificacion'] },
  { e: '🧠', t: '15 juegos mentales gratis', p: '/juegos.html', c: '#db2777',
    x: 'Memorama, sudoku, laberintos, une los puntos, sopa de letras y más: 15 juegos mentales con 5 niveles. Gratis.',
    l: '10 minutos al día de juegos mentales entrenan memoria, lógica y atención. 🧠\n\nEn ChartKids hay 15 juegos con 5 niveles, del fácil al Maestro: memorama, sudoku, Simón dice, laberinto, une los puntos, busca las diferencias, sopa de letras, cálculo y más.\n\nGanan estrellas, stickers y hasta un diploma imprimible. 🏅', h: ['#juegoseducativos', '#juegosmentales'] },
  { e: '🌟', t: 'El Reto del día', p: '/juegos.html', c: '#ea580c',
    x: 'Cada día un juego y nivel nuevos en el Reto del día. ¿Cuántos días seguidos lo puede cumplir tu peque? 🔥',
    l: 'Un pequeño reto cada día crea un gran hábito. 🌟\n\nEn Juegos Mentales aparece el Reto del día: un juego y nivel distintos cada día. Si lo cumple, suma un día a su racha 🔥 y gana confeti.\n\nEjemplo: lunes memorama, martes laberinto, miércoles sudoku… ¡a no romper la racha!', h: ['#retodeldia', '#habitos'] },
  { e: '🖨️', t: 'Más de 1,600 fichas para imprimir', p: '/imprime-y-juega.html', c: '#0891b2',
    x: 'Laberintos, une los puntos, sudokus, matemáticas, escritura, busca las diferencias… más de 1,600 fichas gratis con solución.',
    l: '¿Tarde lluviosa o viaje largo? Imprime y juega. 🖨️\n\nEn ChartKids hay más de 1,600 fichas gratis: laberintos, une los puntos, sudokus, matemáticas por nivel, escritura, busca las diferencias, arma la figura y más. Todas con hoja de solución.\n\nFiltra por edad y dificultad y listo.', h: ['#fichaseducativas', '#imprimibles'] },
  { e: '✏️', t: 'Resuelve las fichas en el celular', p: '/imprime-y-juega.html', c: '#7c3aed',
    x: '¿No tienes impresora? Las fichas de ChartKids se resuelven en la pantalla con el dedo: colores, borrador y "ver solución".',
    l: 'Sin impresora también se puede. ✏️\n\nAbre cualquier ficha y toca "Resolver aquí": tu peque traza el laberinto, une los puntos o encierra las diferencias con el dedo, con 8 colores, borrador y deshacer.\n\nAl terminar toca "Ver solución" para revisar. ¡Y el dibujo queda guardado!', h: ['#aprendizajedigital', '#fichas'] },
  { e: '📖', t: 'Crea un cuento con tu peque de protagonista', p: '/historias.html', c: '#c026d3',
    x: 'Escribe el nombre de tu peque, un compañero de aventura y un lugar: la IA crea un cuento y lo lee en voz alta. 📖',
    l: 'El cuento favorito es el que tiene su nombre. 📖✨\n\nEjemplo: "Sofía, 5 años, con un dragón, en el bosque, que aprenda a compartir". ChartKids escribe el cuento y lo lee en voz alta, resaltando cada frase para seguir la lectura.\n\nPerfecto para la hora de dormir.', h: ['#cuentosinfantiles', '#lectura'] },
  { e: '📲', t: 'Resumen semanal para WhatsApp', p: '/index.html', c: '#16a34a',
    x: 'Comparte el avance de la semana con la familia: ChartKids crea una imagen con las estrellas y la mascota de tu peque.',
    l: 'Que los abuelos también celebren. 📲\n\nCon el botón "Resumen", ChartKids crea una imagen con las estrellas de la semana, la mejor tarea y la mascota de tu peque, lista para mandar por WhatsApp.\n\nUn "¡bien hecho!" de la familia motiva muchísimo. 💛', h: ['#familia', '#logros'] },
  { e: '🔔', t: 'Recordatorio diario en tu calendario', p: '/index.html', c: '#f59e0b',
    x: 'Activa un recordatorio diario para marcar las estrellas: "⭐ ¡Chispa te espera!" en tu calendario, sin apps extra.',
    l: 'Los hábitos necesitan constancia… y un recordatorio. 🔔\n\nEn tu chart toca "Recordatorio", elige la hora y se agrega a tu calendario (Google o iPhone): cada día te avisa "⭐ ¡Chispa te espera! Chart de Sofía".\n\nFunciona aunque la página esté cerrada.', h: ['#rutinas', '#organizacion'] },
  { e: '👫', t: 'Charts para hermanos en equipo', p: '/charts/chart-para-hermanos/', c: '#0891b2',
    x: 'Hermanos que compiten menos y cooperan más: un chart en equipo donde suman estrellas para una meta común.',
    l: '¿Peleas entre hermanos? Pruébalos en equipo. 👫\n\nCon ChartKids cada hermano tiene su chart, y además una meta en equipo: todas las estrellas suman para un premio familiar, como una salida al parque.\n\nMenos comparaciones, más ayudarse.', h: ['#hermanos', '#crianzapositiva'] },
  { e: '💰', t: 'Chart de mesada: tareas y dinero', p: '/charts/chart-de-mesada/', c: '#15803d',
    x: 'Enseña el valor del dinero: cada tarea cumplida suma a la mesada semanal de tu peque. Gratis en ChartKids.',
    l: 'Educación financiera desde pequeños. 💰\n\nCon el chart de mesada cada tarea vale una parte de la mesada. Ejemplo: 7 tareas × 7 días; si cumple 40 de 49, gana su parte proporcional.\n\nTip: divide lo ganado en gastar, ahorrar y compartir. 🐷', h: ['#educacionfinanciera', '#mesada'] },
  { e: '🎁', t: 'Cofre sorpresa y álbum de stickers', p: '/recompensas.html', c: '#db2777',
    x: 'Cada semana completada abre un cofre sorpresa con stickers para el álbum. ¿Podrá juntar los 24? 🏷️',
    l: 'Pequeñas sorpresas, grandes motivaciones. 🎁\n\nAl completar su semana, tu peque abre un cofre con un sticker nuevo para su álbum. Hay 24 por coleccionar, ¡y algunos dorados!\n\nY en "Mi progreso" ve todos sus logros, rachas y mascotas.', h: ['#stickers', '#motivacion'] },
  { e: '🏅', t: 'Diplomas de juegos para imprimir', p: '/juegos.html', c: '#f59e0b',
    x: 'Gana en nivel Experto o Maestro y obtén tu diploma imprimible con tu nombre. 🏅',
    l: 'Celebrar el esfuerzo con un diploma. 🏅\n\nCuando tu peque gana un juego mental en nivel Experto o Maestro, aparece "Mi diploma": escribe su nombre e imprímelo.\n\nEjemplo: "Diploma de Experto Mental — por ganar ⭐⭐⭐ en Memorama". ¡Directo al refrigerador!', h: ['#logros', '#autoestima'] },
  { e: '📵', t: 'Funciona sin internet', p: '/index.html', c: '#475569',
    x: 'Instala ChartKids en tu celular: abre con un toque, funciona sin internet y no ocupa espacio. 📲',
    l: '¿En el coche o sin datos? ChartKids sigue funcionando. 📵\n\nToca "📲 Instalar" y ChartKids queda en tu pantalla de inicio como una app. Los charts, juegos y fichas que ya abriste funcionan sin internet.\n\nSin descargas de tiendas y sin ocupar casi espacio.', h: ['#apps', '#familia'] },
  { e: '🔒', t: 'Gratis, sin registro y seguro', p: '/acerca.html', c: '#7c3aed',
    x: 'ChartKids es gratis y sin registro. Los datos de tu peque se quedan en tu celular. 🔒',
    l: 'Seguridad primero. 🔒\n\nEn ChartKids los niños no crean cuentas. Charts, estrellas y juegos se guardan en tu propio dispositivo, y lo que crea la IA pasa por filtros de seguridad infantil.\n\nCasi todo es gratis y sin registro.', h: ['#seguridaddigital', '#crianzadigital'] },
];

const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
function loadActivities() {
  const g = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'js', 'actividades-2027.js'), 'utf8'))(g);
  return g.ACTIVIDADES_2027;
}
const CAT_COLOR = { manualidades: '#f97316', experimentos: '#06b6d4', dibujos: '#ec4899', cocina: '#22c55e', juegos: '#a855f7' };
const CAT_TAGS = { manualidades: '#manualidades', experimentos: '#experimentosparaniños', dibujos: '#arteinfantil', cocina: '#cocinaconniños', juegos: '#juegosenfamilia' };

function build() {
  const posts = [];
  // Monday: the activity of the week
  for (const a of loadActivities()) {
    const id = `act-${a.start}`;
    const tags = [...BASE_TAGS, CAT_TAGS[a.cat] || '#manualidades'];
    const head = a.dia ? `🎉 ${a.dia}\n\n` : '';
    posts.push({
      id, type: 'actividad', date: a.start, time: '09:00', timezone: TZ, platforms: ['instagram', 'facebook', 'x'],
      title: `${a.emoji} ${a.title}`,
      caption_long: `${head}${a.emoji} Actividad de la semana: ${a.title}\n\n${a.desc}\n\n🧰 Necesitas: ${a.mats.map(m => m[1]).join(', ')}.\n👧 Edad: ${a.age} · ⏱️ ${a.time}\n\nPaso a paso completo y gratis 👉 chartkids.com/actividad-semana.html\n\n${tags.join(' ')}`,
      caption_short: `${a.emoji} ${a.title}${a.dia ? ` (${a.dia.replace(/ \(.*\)$/, '')})` : ''}: ${a.desc.split('. ')[0].replace(/\.$/, '')}. Paso a paso gratis 👉`,
      link: utm('/actividad-semana.html', id), hashtags: tags, image: `images/${id}.jpg`,
      alt_text: `${a.title}: actividad para niños de ${a.age}.`,
      card: { e: a.emoji, k: a.dia ? a.dia.replace(/ \(.*\)$/, '') : 'Actividad de la semana', t: a.title, s: `${a.age} · ${a.time}`, c: CAT_COLOR[a.cat] || '#7c3aed' },
    });
  }
  // Thursday: a feature, cycling through the list, from the first Thursday of the calendar
  const first = new Date(Date.UTC(2026, 11, 3));           // Thu 3 Dec 2026
  for (let d = new Date(first), k = 0; d <= new Date(Date.UTC(2027, 11, 30)); d.setUTCDate(d.getUTCDate() + 7), k++) {
    const f = FEATURES[k % FEATURES.length], date = ymd(d), id = `app-${date}`;
    const tags = [...BASE_TAGS, ...f.h];
    posts.push({
      id, type: 'app', date, time: '18:00', timezone: TZ, platforms: ['instagram', 'facebook', 'x'],
      title: `${f.e} ${f.t}`,
      caption_long: `${f.e} ${f.t}\n\n${f.l}\n\n👉 chartkids.com${f.p.replace(/index\.html$/, '')}\n\n${tags.join(' ')}`,
      caption_short: f.x,
      link: utm(f.p, id), hashtags: tags, image: `images/${id}.jpg`, alt_text: `${f.t} — ChartKids.`,
      card: { e: f.e, k: 'ChartKids', t: f.t, s: 'Gratis · chartkids.com', c: f.c },
    });
  }
  posts.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  // X/Twitter: short caption + link must fit 280 (links count as 23)
  for (const p of posts) if (p.caption_short.length + 24 > 280) p.caption_short = p.caption_short.slice(0, 250) + '…';
  return posts;
}

function csv(posts) {
  const q = v => `"${String(v).replace(/"/g, '""')}"`;
  const cols = ['id', 'date', 'time', 'timezone', 'type', 'platforms', 'title', 'caption_long', 'caption_short', 'link', 'hashtags', 'image', 'alt_text'];
  return '\ufeff' + [cols.join(','), ...posts.map(p => cols.map(c => q(Array.isArray(p[c]) ? p[c].join(' ') : p[c])).join(','))].join('\r\n') + '\r\n';
}

function shoot(url, out, profile) {
  return new Promise((resolve, reject) => {
    execFile(EDGE, ['--headless', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${profile}`,
      '--window-size=1080,1080', '--virtual-time-budget=3000', `--screenshot=${out}`, url],
      { timeout: 60000 }, err => (err && !fs.existsSync(out) ? reject(err) : resolve()));
  });
}

async function images(posts) {
  fs.mkdirSync(path.join(OUT, 'images'), { recursive: true });
  const todo = posts.filter(p => !fs.existsSync(path.join(OUT, p.image)) || process.argv.includes('--force-images'));
  const profiles = [0, 1, 2, 3].map(i => fs.mkdtempSync(path.join(os.tmpdir(), `ck-social-${i}-`)));
  let done = 0;
  async function worker(w) {
    while (todo.length) {
      const p = todo.shift(), qs = new URLSearchParams(p.card).toString();
      const png = path.join(OUT, p.image.replace(/.jpg$/, '.png'));
      await shoot(`${BASE}/social/template.html?${qs}`, png, profiles[w]);
      await sharp(png).jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(OUT, p.image));   // ~10x smaller than PNG
      fs.unlinkSync(png);
      if (++done % 10 === 0) console.log(`  … ${done} imágenes`);
    }
  }
  await Promise.all(profiles.map((_, w) => worker(w)));
  profiles.forEach(p => { try { fs.rmSync(p, { recursive: true, force: true }); } catch (e) {} });
  return done;
}

(async () => {
  const posts = build();
  fs.writeFileSync(path.join(OUT, 'posts-2027.json'), JSON.stringify({ generated: new Date().toISOString().slice(0, 10), timezone: TZ, count: posts.length, posts: posts.map(({ card, ...p }) => p) }, null, 2) + '\n');
  fs.writeFileSync(path.join(OUT, 'posts-2027.csv'), csv(posts));
  const n = process.argv.includes('--no-images') ? 0 : await images(posts);
  console.log(`✓ social: ${posts.length} posts (${posts.filter(p => p.type === 'actividad').length} actividades, ${posts.filter(p => p.type === 'app').length} de la app) · ${n} imágenes nuevas`);
})().catch(e => { console.error(e); process.exit(1); });
