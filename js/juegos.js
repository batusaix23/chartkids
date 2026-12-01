// js/juegos.js — "Juegos Mentales" (juegos.html): Memorama, ¿Qué sigue?, Sudoku infantil
// and more (10 games), each with 5 levels (Experto and Maestro unlock with a star on the
// level before), Spanish/English. Words and card sets rotate (ck_vistos) so they do not repeat soon. Finishing a game gives 1-3 stars;
// every 10 games with stars give a new sticker for the album (js/cofre.js list,
// js/album.js). No AI, no network.
// Storage (localStorage): ck_juegos = { played, stars, sinceSticker, best: { "<game>-<level>": stars } }
//                         ck_stickers = [{ id, date }] (shared with the chest and the album)
(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const get = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = n => Math.floor(Math.random() * n);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pickN = (a, n) => shuffle(a).slice(0, n);
  // Same rule as the shared bar (ck-nav.js): the saved choice, otherwise Spanish.
  let lang = (() => { try { return localStorage.getItem('ck_lang') || 'es'; } catch (e) { return 'es'; } })();
  if (lang !== 'en') lang = 'es';

  const T = {
    es: {
      levels: { facil: 'Fácil', medio: 'Medio', dificil: 'Difícil', experto: 'Experto', maestro: 'Maestro' },
      locked: lv => `🔒 Gana al menos una estrella en ${lv} para abrir este nivel.`,
      share: '📲 Compartir', shareText: (st, g, lv) => `¡Gané ${'⭐'.repeat(st)} en ${g} (nivel ${lv}) en ChartKids! ¿Me superas? 🧠`,
      multipleOf: m => `múltiplo de ${m}`,
      diploma: '🏅 Mi diploma', dipTitle: lv => `Diploma de ${lv} Mental`, dipSub: 'Juegos Mentales',
      dipWhy: (g, lv, st) => `por ganar ${'⭐'.repeat(st)} en ${g}, nivel ${lv}, con concentración, paciencia y mucho ingenio.`,
      games: {
        memo: ['🃏', 'Memorama', 'Encuentra las parejas'], sigue: ['🔁', '¿Qué sigue?', 'Descubre el patrón'],
        sudoku: ['🧩', 'Sudoku infantil', 'Sin repetir en fila, columna ni cuadro'], simon: ['🎵', 'Simón dice', 'Repite la secuencia'],
        falta: ['👀', '¿Qué falta?', 'Memoriza y descubre cuál desapareció'], calculo: ['⚡', 'Cálculo rápido', 'Resuelve todo lo que puedas en 60 segundos'],
        palabra: ['🎈', 'Palabra escondida', 'Adivina la palabra letra por letra'], intruso: ['🔍', 'Encuentra al intruso', '¿Cuál no pertenece al grupo?'],
        colores: ['🎨', 'Une los colores', 'Une cada par sin cruzar líneas y llena todo'], formas: ['🔷', 'Arma la figura', 'Acomoda las piezas para llenar la figura'],
        sopa: ['🔤', 'Sopa de letras', 'Encuentra las palabras escondidas'],
        laberinto: ['🌀', 'Laberinto', 'Lleva al conejo hasta la zanahoria'], puntos: ['🔵', 'Une los puntos', 'Toca los números en orden y descubre el dibujo'],
        diferencias: ['🔎', 'Busca las diferencias', 'Toca lo que cambió en el dibujo de abajo'], cuenta: ['🔢', 'Resuelve la hoja', 'Escribe las respuestas y revisa'],
      },
      mazeHelp: 'Arrastra el dedo por el camino (o usa las flechas) hasta la 🥕.', mazeDone: s => `¡Llegaste en ${s} segundos!`,
      dotsHelp: n => `Toca los puntos del 1 al ${n} en orden.`, dotsNext: n => `Sigue el ${n}`, dotsDone: (t, e) => `¡Es ${t}! ${e ? `${e} ${e === 1 ? 'toque equivocado' : 'toques equivocados'}.` : 'Sin errores.'}`,
      dotsOffline: 'No se pudo cargar el dibujo. Revisa tu conexión e inténtalo de nuevo.', loading: 'Cargando…',
      difHelp: n => `Hay ${n} diferencias. Tócalas en el dibujo de abajo.`, difFound: (a, b) => `Encontradas: ${a} de ${b}`,
      difDone: m => m ? `¡Las encontraste todas! (${m} ${m === 1 ? 'toque de más' : 'toques de más'})` : '¡Las encontraste todas a la primera!',
      sheetHelp: 'Toca una casilla, escribe la respuesta con los números y presiona ✅ Revisar.', check: '✅ Revisar',
      sheetFix: n => `${n} por corregir. ¡Tú puedes!`, sheetDone: n => n === 1 ? '¡Todo bien a la primera!' : `¡Todo bien! Lo lograste en ${n} intentos.`,
      howMany: '¿Cuántos hay?',
      sopaHelp: 'Toca la primera letra y luego la última de cada palabra (o arrastra el dedo).', sopaTheme: th => `Tema: ${th}`,
      sopaDone: s => `¡Encontraste todas en ${s} segundos!`,
      themes: { animales: 'Animales', frutas: 'Frutas', colores: 'Colores', transporte: 'Transporte', escuela: 'Escuela' },
      linkHelp: 'Arrastra desde un punto hasta el otro del mismo color. Las líneas no se cruzan y hay que llenar todo el tablero.',
      fillAll: '¡Casi! Ahora llena las casillas vacías.', linkDone: s => `¡Tablero completo en ${s} segundos!`,
      shapeHelp: 'Toca una pieza, gírala con ⟳ y toca la figura para colocarla. Toca una pieza puesta para quitarla.',
      rotate: '⟳ Girar', shapeDone: s => `¡Figura completa en ${s} segundos!`,
      memorize: n => `👀 ¡Memoriza! ${n}…`, whichMissing: '¿Cuál falta?', faltaDone: (c, n) => `Encontraste ${c} de ${n}.`,
      timeLeft: s => `⏱️ ${s} s`, correct: n => `✅ ${n}`, calcDone: n => `Resolviste ${n} operaciones en 60 segundos.`,
      hint: 'Pista', wordN: (i, n) => `Palabra ${i} de ${n}`, wordWas: w => `Era: ${w}`, palabraDone: (c, n) => `Adivinaste ${c} de ${n} palabras.`,
      whichOut: '¿Cuál no pertenece?', isNot: (x, c) => `${x} no es ${c}.`, intrusoDone: (c, n) => `Encontraste ${c} de ${n} intrusos.`,
      moves: n => `${n} intentos`, q: (i, n) => `Pregunta ${i} de ${n}`, whatNext: '¿Qué sigue?',
      sudokuHelp: 'Toca una casilla vacía y luego elige qué va. Cada fila, columna y cuadro lleva cada símbolo una sola vez.',
      erase: 'Borrar', simonWatch: '👀 Mira…', simonYou: '👆 ¡Tu turno!', simonLen: n => `Secuencia: ${n}`, start: '▶️ Empezar',
      again: '🔄 Jugar otra vez', other: '🧠 Otro juego', great: ['¡Bien hecho!', '¡Muy bien!', '¡Increíble!'], tryAgain: '¡Casi! Inténtalo otra vez.',
      memoDone: (m, s) => `Lo lograste en ${m} intentos y ${s} segundos.`, sigueDone: (c, n) => `Acertaste ${c} de ${n}.`,
      sudokuDone: e => e ? `Completado con ${e} ${e === 1 ? 'error' : 'errores'}.` : '¡Completado sin errores!', simonDone: n => `Recordaste una secuencia de ${n}.`,
      stats: (s, p, n) => `⭐ ${s} estrellas · 🎮 ${p} juegos · 🏷️ sticker nuevo en ${n}`, newSticker: '¡Sticker nuevo para tu álbum!', album: '🏷️ Ver mi álbum',
      reto: '🌟 Reto del día', retoPlay: '¡Jugar!', retoDone: '✅ ¡Reto cumplido hoy!', retoBack: 'Vuelve mañana por otro reto',
      retoStreak: n => n > 0 ? `🔥 ${n} ${n === 1 ? 'día seguido' : 'días seguidos'}` : '¡Empieza tu racha hoy!',
      retoWin: n => `🌟 ¡Reto del día cumplido! Racha: ${n} ${n === 1 ? 'día' : 'días'}`, retoBest: n => `Mejor racha: ${n}`,
    },
    en: {
      levels: { facil: 'Easy', medio: 'Medium', dificil: 'Hard', experto: 'Expert', maestro: 'Master' },
      locked: lv => `🔒 Win at least one star on ${lv} to unlock this level.`,
      share: '📲 Share', shareText: (st, g, lv) => `I won ${'⭐'.repeat(st)} in ${g} (${lv} level) on ChartKids! Can you beat me? 🧠`,
      multipleOf: m => `a multiple of ${m}`,
      diploma: '🏅 My diploma', dipTitle: lv => `${lv} Mind Diploma`, dipSub: 'Brain Games',
      dipWhy: (g, lv, st) => `for winning ${'⭐'.repeat(st)} in ${g} on ${lv} level, with focus, patience and lots of brain power.`,
      games: {
        memo: ['🃏', 'Memory', 'Find the pairs'], sigue: ['🔁', 'What comes next?', 'Spot the pattern'],
        sudoku: ['🧩', 'Kids Sudoku', 'No repeats in a row, column or box'], simon: ['🎵', 'Simon says', 'Repeat the sequence'],
        falta: ['👀', "What's missing?", 'Memorize and find what disappeared'], calculo: ['⚡', 'Quick math', 'Solve as many as you can in 60 seconds'],
        palabra: ['🎈', 'Hidden word', 'Guess the word letter by letter'], intruso: ['🔍', 'Odd one out', "Which one doesn't belong?"],
        colores: ['🎨', 'Link the colors', 'Join each pair without crossing and fill it all'], formas: ['🔷', 'Build the shape', 'Fit the pieces to fill the shape'],
        sopa: ['🔤', 'Word search', 'Find the hidden words'],
        laberinto: ['🌀', 'Maze', 'Take the bunny to the carrot'], puntos: ['🔵', 'Connect the dots', 'Tap the numbers in order and find the picture'],
        diferencias: ['🔎', 'Spot the differences', 'Tap what changed in the bottom picture'], cuenta: ['🔢', 'Solve the sheet', 'Write the answers and check'],
      },
      mazeHelp: 'Drag your finger along the path (or use the arrows) to the 🥕.', mazeDone: s => `You made it in ${s} seconds!`,
      dotsHelp: n => `Tap the dots from 1 to ${n} in order.`, dotsNext: n => `Next: ${n}`, dotsDone: (t, e) => `It's ${t}! ${e ? `${e} wrong ${e === 1 ? 'tap' : 'taps'}.` : 'No mistakes.'}`,
      dotsOffline: "The picture couldn't load. Check your connection and try again.", loading: 'Loading…',
      difHelp: n => `There are ${n} differences. Tap them in the bottom picture.`, difFound: (a, b) => `Found: ${a} of ${b}`,
      difDone: m => m ? `You found them all! (${m} extra ${m === 1 ? 'tap' : 'taps'})` : 'You found them all on the first try!',
      sheetHelp: 'Tap a box, type the answer with the numbers and press ✅ Check.', check: '✅ Check',
      sheetFix: n => `${n} to fix. You can do it!`, sheetDone: n => n === 1 ? 'All correct on the first try!' : `All correct! You did it in ${n} tries.`,
      howMany: 'How many?',
      sopaHelp: 'Tap the first letter and then the last letter of each word (or drag your finger).', sopaTheme: th => `Theme: ${th}`,
      sopaDone: s => `You found them all in ${s} seconds!`,
      themes: { animales: 'Animals', frutas: 'Fruits', colores: 'Colors', transporte: 'Transport', escuela: 'School' },
      linkHelp: 'Drag from a dot to the other dot of the same color. Lines can’t cross and the whole board must be filled.',
      fillAll: 'Almost! Now fill the empty squares.', linkDone: s => `Board complete in ${s} seconds!`,
      shapeHelp: 'Tap a piece, turn it with ⟳ and tap the shape to place it. Tap a placed piece to take it back.',
      rotate: '⟳ Turn', shapeDone: s => `Shape complete in ${s} seconds!`,
      memorize: n => `👀 Memorize! ${n}…`, whichMissing: "Which one is missing?", faltaDone: (c, n) => `You found ${c} of ${n}.`,
      timeLeft: s => `⏱️ ${s} s`, correct: n => `✅ ${n}`, calcDone: n => `You solved ${n} in 60 seconds.`,
      hint: 'Hint', wordN: (i, n) => `Word ${i} of ${n}`, wordWas: w => `It was: ${w}`, palabraDone: (c, n) => `You guessed ${c} of ${n} words.`,
      whichOut: "Which one doesn't belong?", isNot: (x, c) => `${x} is not ${c}.`, intrusoDone: (c, n) => `You found ${c} of ${n} odd ones.`,
      moves: n => `${n} tries`, q: (i, n) => `Question ${i} of ${n}`, whatNext: 'What comes next?',
      sudokuHelp: 'Tap an empty square, then pick what goes there. Each row, column and box has every symbol once.',
      erase: 'Erase', simonWatch: '👀 Watch…', simonYou: '👆 Your turn!', simonLen: n => `Sequence: ${n}`, start: '▶️ Start',
      again: '🔄 Play again', other: '🧠 Another game', great: ['Well done!', 'Great job!', 'Amazing!'], tryAgain: 'Almost! Try again.',
      memoDone: (m, s) => `You did it in ${m} tries and ${s} seconds.`, sigueDone: (c, n) => `You got ${c} of ${n} right.`,
      sudokuDone: e => e ? `Finished with ${e} ${e === 1 ? 'mistake' : 'mistakes'}.` : 'Finished with no mistakes!', simonDone: n => `You remembered a sequence of ${n}.`,
      stats: (s, p, n) => `⭐ ${s} stars · 🎮 ${p} games · 🏷️ new sticker in ${n}`, newSticker: 'New sticker for your album!', album: '🏷️ See my album',
      reto: '🌟 Daily challenge', retoPlay: 'Play!', retoDone: '✅ Challenge done today!', retoBack: 'Come back tomorrow for a new one',
      retoStreak: n => n > 0 ? `🔥 ${n} ${n === 1 ? 'day' : 'days'} in a row` : 'Start your streak today!',
      retoWin: n => `🌟 Daily challenge done! Streak: ${n} ${n === 1 ? 'day' : 'days'}`, retoBest: n => `Best streak: ${n}`,
    },
  };
  const t = () => T[lang];

  // ── sound (respects the site-wide sound switch) ──
  let actx = null;
  function beep(freq, dur, type) {
    try {
      if (localStorage.getItem('ck_sound') === 'off') return;
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type || 'triangle'; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, actx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.2, actx.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + (dur || 0.25));
      o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + (dur || 0.25) + 0.05);
    } catch (e) {}
  }
  const good = () => { beep(660, 0.12); setTimeout(() => beep(880, 0.18), 110); };
  const bad = () => beep(200, 0.25, 'sawtooth');

  const state = { game: null, level: 'facil' };
  // School grade (US Pre-K–5th) → starting level. Saved in ck_grado, shared with the
  // grade pages (/grado/…); links can pass ?grado=, ?juego= and ?nivel=.
  const GRADE_LEVEL = { prek: 'facil', k: 'facil', g1: 'medio', g2: 'medio', g3: 'dificil', g4: 'experto', g5: 'maestro' };
  const GRADE_NAMES = { prek: ['Pre-K', 'Pre-K'], k: ['Kínder', 'K'], g1: ['1.º', '1st'], g2: ['2.º', '2nd'], g3: ['3.º', '3rd'], g4: ['4.º', '4th'], g5: ['5.º', '5th'] };
  let grado = get('ck_grado', '');
  if (!GRADE_LEVEL[grado]) grado = '';
  if (grado) state.level = GRADE_LEVEL[grado];
  function gradeBar() {
    return `<div class="jg-grade"><span>${lang === 'en' ? 'Grade:' : 'Grado:'}</span>${['', ...Object.keys(GRADE_LEVEL)].map(g =>
      `<button type="button" class="jg-gr${g === grado ? ' on' : ''}" data-grado="${g}">${g ? GRADE_NAMES[g][lang === 'en' ? 1 : 0] : (lang === 'en' ? 'Any' : 'Todos')}</button>`).join('')}</div>`;
  }
  // Five levels. Experto and Maestro open after winning at least one star on the level before.
  const LEVELS = ['facil', 'medio', 'dificil', 'experto', 'maestro'];
  const bestOf = (game, lv) => ((get('ck_juegos', { best: {} }).best || {})[game + '-' + lv]) || 0;
  const unlocked = (game, lv) => { const i = LEVELS.indexOf(lv); return i <= 2 || bestOf(game, LEVELS[i - 1]) >= 1; };
  // Pick n items the player has not seen lately (ck_vistos keeps the last ~80% of each list),
  // so words, card sets, etc. do not come back until most of the others were used.
  function pickFresh(key, list, n, id = x => JSON.stringify(x)) {
    const all = get('ck_vistos', {});
    let seen = all[key] || [];
    let fresh = list.filter(x => !seen.includes(id(x)));
    if (fresh.length < n) { fresh = list.slice(); seen = []; }
    const out = pickN(fresh, n);
    all[key] = seen.concat(out.map(id)).slice(-Math.max(n, Math.floor(list.length * 0.8)));
    set('ck_vistos', all);
    return out;
  }
  let stopCurrent = () => {};

  // ── menu ──
  function stats() {
    const s = get('ck_juegos', { played: 0, stars: 0, sinceSticker: 0, best: {} });
    $('jgStats').textContent = t().stats(s.stars || 0, s.played || 0, 10 - (s.sinceSticker || 0));
  }
  // ── Reto del día: the same game + level for everyone on a given day (from the date),
  // and a streak of days in a row. Stored in ck_reto {last, streak, best}.
  const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  function retoHoy() {
    const keys = Object.keys(T.es.games), key = today();
    let h = 0; for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const day = Math.floor(Date.UTC(+key.slice(0, 4), +key.slice(5, 7) - 1, +key.slice(8, 10)) / 86400000);
    return { game: keys[h % keys.length], level: ['facil', 'medio', 'dificil'][day % 3], key };   // levels take turns
  }
  function retoState() {
    const r = get('ck_reto', { last: '', streak: 0, best: 0 });
    const y = new Date(); y.setDate(y.getDate() - 1);
    if (r.last !== today() && r.last !== today(y)) r.streak = 0;     // a missed day resets it
    return r;
  }
  function retoCheck(game, stars) {
    const h = retoHoy(), r = retoState();
    if (stars <= 0 || game !== h.game || state.level !== h.level || r.last === h.key) return 0;
    r.streak = (r.streak || 0) + 1; r.best = Math.max(r.best || 0, r.streak); r.last = h.key;
    set('ck_reto', r);
    return r.streak;
  }
  function retoCard() {
    const h = retoHoy(), r = retoState(), g = t().games[h.game], done = r.last === h.key;
    return `<div class="jg-reto${done ? ' done' : ''}"><div class="jg-reto-ic">${g[0]}</div>
      <div class="jg-reto-txt"><small>${t().reto}</small><b>${g[1]} · ${t().levels[h.level]}</b>
      <span>${t().retoStreak(r.streak || 0)}${r.best ? ` · ${t().retoBest(r.best)}` : ''}</span></div>
      ${done ? `<div class="jg-reto-ok">${t().retoDone}<small>${t().retoBack}</small></div>`
        : `<button type="button" class="jg-btn" data-reto="1">${t().retoPlay}</button>`}</div>`;
  }

  function menu() {
    stopCurrent(); stopCurrent = () => {};
    state.game = null;
    const g = t().games, best = get('ck_juegos', { best: {} }).best || {};
    $('jgArea').innerHTML = gradeBar() + retoCard() + `<div class="jg-cards">${Object.keys(g).map(k => {
      const b = LEVELS.map(l => best[`${k}-${l}`] || 0);
      return `<button type="button" class="jg-card" data-game="${k}"><span class="jg-ic">${g[k][0]}</span><b>${g[k][1]}</b><small>${g[k][2]}</small>
        <span class="jg-best">${b.map((n, i) => unlocked(k, LEVELS[i]) ? `<i title="${t().levels[LEVELS[i]]}">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</i>` : `<i class="lk" title="${t().levels[LEVELS[i]]}">🔒</i>`).join('')}</span></button>`;
    }).join('')}</div>`;
    stats();
  }
  function head(gameKey, extra) {
    const g = t().games[gameKey];
    return `<div class="jg-head"><button type="button" class="jg-back" data-act="menu" aria-label="←">←</button><b>${g[0]} ${g[1]}</b>
      <div class="jg-levels">${LEVELS.map(l => { const open = unlocked(gameKey, l); return `<button type="button" class="jg-lv${state.level === l ? ' on' : ''}${open ? '' : ' locked'}" data-level="${l}"${open ? '' : ' data-locked="1"'}>${open ? '' : '🔒 '}${t().levels[l]}</button>`; }).join('')}</div></div>
      <div class="jg-info" id="jgInfo">${extra || ''}</div>`;
  }
  function start(game, level) {
    stopCurrent(); stopCurrent = () => {};
    state.game = game; if (level) state.level = level;
    while (!unlocked(game, state.level)) state.level = LEVELS[LEVELS.indexOf(state.level) - 1];
    GAMES[game](state.level);
  }

  // ── result + rewards ──
  function finish(game, stars, msg) {
    stopCurrent(); stopCurrent = () => {};
    const s = get('ck_juegos', { played: 0, stars: 0, sinceSticker: 0, best: {} });
    s.best = s.best || {};
    let sticker = null;
    if (window.ckUso) ckUso('juego', `${game}-${state.level}`);
    if (stars > 0) {
      s.played = (s.played || 0) + 1; s.stars = (s.stars || 0) + stars; s.sinceSticker = (s.sinceSticker || 0) + 1;
      const k = `${game}-${state.level}`; s.best[k] = Math.max(s.best[k] || 0, stars);
      if (s.sinceSticker >= 10 && window.ckCofre) {
        s.sinceSticker = 0;
        const have = new Set(get('ck_stickers', []).map(x => x.id));
        const fresh = ckCofre.STICKERS.filter(x => !have.has(x[0]));
        const pool = fresh.length ? fresh : ckCofre.STICKERS;
        sticker = pool[rnd(pool.length)];
        set('ck_stickers', [...get('ck_stickers', []), { id: sticker[0], date: new Date().toISOString().slice(0, 10) }]);
      }
    }
    set('ck_juegos', s);
    const retoStreak = retoCheck(game, stars);
    const area = $('jgArea');
    area.querySelector('.jg-result')?.remove();
    const div = document.createElement('div');
    div.className = 'jg-result';
    div.innerHTML = `<div class="jg-stars">${[1, 2, 3].map(i => `<span class="${i <= stars ? 'on' : ''}">★</span>`).join('')}</div>
      <b>${stars ? t().great[stars - 1] : t().tryAgain}</b><p>${esc(msg)}</p>
      ${retoStreak ? `<div class="jg-reto-win">${t().retoWin(retoStreak)}</div>` : ''}
      ${sticker ? `<div class="jg-sticker"><span>${sticker[1]}</span><div><b>${t().newSticker}</b><small>${esc(lang === 'es' ? sticker[2] : sticker[3])}</small></div>
        ${window.ckAlbum ? `<button type="button" class="jg-btn jg-sec" data-act="album">${t().album}</button>` : ''}</div>` : ''}
      <div class="jg-btns"><button type="button" class="jg-btn" data-act="again">${t().again}</button>${stars ? `<button type="button" class="jg-btn jg-share" data-share="${stars}">${t().share}</button>` : ''}${stars && (state.level === 'experto' || state.level === 'maestro') ? `<a class="jg-btn jg-diploma" href="${diplomaUrl(game, stars)}" target="_blank" rel="noopener">${t().diploma}</a>` : ''}<button type="button" class="jg-btn jg-sec" data-act="menu">${t().other}</button></div>`;
    area.appendChild(div);
    div.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if ((stars === 3 || retoStreak) && window.ckFx) ckFx.rain(retoStreak ? 120 : 80);
    if (stars) { beep(523, 0.15); setTimeout(() => beep(659, 0.15), 140); setTimeout(() => beep(784, 0.3), 280); }
    stats();
  }

  // Printable diploma for a win on Experto/Maestro: the shared certificate page
  // (certificado.html) filled in through its URL; the family types the name there.
  function diplomaUrl(game, stars) {
    const g = t().games[game], lv = t().levels[state.level];
    const p = new URLSearchParams({ cat: `juego-${game}`, emoji: g[0], name: `${g[1]} · ${lv}`, title: t().dipTitle(lv),
      sub: t().dipSub, why: t().dipWhy(g[1], lv, stars), lang, back: '/juegos.html' });
    return '/certificado.html?' + p.toString();
  }

  // Share a win (WhatsApp or the phone's share sheet). Only the game, level and stars.
  function share(stars) {
    const text = t().shareText(stars, t().games[state.game][1], t().levels[state.level]);
    const url = 'https://www.chartkids.com/juegos.html';
    if (navigator.share) { navigator.share({ text, url }).catch(() => {}); return; }
    window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank', 'noopener');
  }

  // ── 1. Memorama ── (6 card sets; the set rotates so the same one does not come back soon)
  const SETS = [['🐶', '🐱', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🦉', '🐢', '🦒'],
    ['🍎', '🍌', '🍇', '🍓', '🍉', '🍍', '🥝', '🍒', '🍑', '🍋', '🥕', '🌽', '🥑', '🍐', '🥥', '🍊', '🥦', '🍆'],
    ['🚗', '🚌', '🚒', '🚀', '✈️', '🚲', '🚂', '🚁', '⛵', '🛵', '🚜', '🚓', '🚑', '🚕', '🛴', '🚤', '🛸', '🚠'],
    ['🌸', '🌻', '🌵', '🌲', '🍄', '🌈', '⭐', '🌙', '☀️', '❄️', '🔥', '💧', '🍀', '🌹', '🌴', '🌊', '⛄', '🌋'],
    ['🍕', '🍔', '🌭', '🍟', '🍩', '🍪', '🎂', '🍦', '🍿', '🥨', '🧁', '🍫', '🍬', '🥞', '🧀', '🍭', '🥐', '🍯'],
    ['⚽', '🏀', '🎸', '🎹', '🥁', '🎺', '🎨', '🧩', '🪁', '🎈', '🎁', '🎲', '🧸', '🪀', '🛹', '🏆', '🎯', '🎳']];
  function memo(level) {
    const pairs = { facil: 3, medio: 6, dificil: 10, experto: 12, maestro: 15 }[level];
    const cols = { facil: 3, medio: 4, dificil: 5, experto: 6, maestro: 6 }[level];
    const setIx = pickFresh('memo-set', SETS.map((_, i) => i), 1)[0];
    const deck = shuffle(pickN(SETS[setIx], pairs).flatMap(e => [e, e]));
    let first = null, lock = false, moves = 0, found = 0;
    const t0 = Date.now();
    $('jgArea').innerHTML = head('memo', t().moves(0)) +
      `<div class="jg-memo${cols > 5 ? ' jg-memo-sm' : ''}" style="grid-template-columns:repeat(${cols},1fr)">${deck.map((e, i) => `<button type="button" class="jg-mc" data-i="${i}"><span>${e}</span></button>`).join('')}</div>`;
    const cards = [...$('jgArea').querySelectorAll('.jg-mc')];
    cards.forEach(c => c.addEventListener('click', () => {
      if (lock || c.classList.contains('open')) return;
      c.classList.add('open'); beep(500, 0.06);
      if (!first) { first = c; return; }
      moves++; $('jgInfo').textContent = t().moves(moves);
      if (deck[first.dataset.i] === deck[c.dataset.i]) {
        first.classList.add('done'); c.classList.add('done'); first = null; found++; good();
        if (found === pairs) {
          const secs = Math.round((Date.now() - t0) / 1000), r = moves / pairs;
          finish('memo', r <= 1.5 ? 3 : r <= 2.2 ? 2 : 1, t().memoDone(moves, secs));
        }
      } else {
        lock = true; const a = first; first = null;
        setTimeout(() => { a.classList.remove('open'); c.classList.remove('open'); lock = false; }, 800);
      }
    }));
  }

  // ── 2. ¿Qué sigue? ──
  const SHAPES = ['🔴', '🔵', '🟢', '🟡', '🟣', '🟠', '⭐', '❤️', '🔺', '🟦'];
  function makeQuestion(level) {
    const opts = (ans, pool) => shuffle([ans, ...shuffle([...new Set(pool.filter(x => x !== ans))])].slice(0, level === 'facil' ? 3 : 4));
    const emojiPattern = kinds => {
      const kind = kinds[rnd(kinds.length)], e = pickN(SHAPES, 4);
      const unit = { AB: [0, 1], AAB: [0, 0, 1], ABB: [0, 1, 1], ABC: [0, 1, 2], AABB: [0, 0, 1, 1], ABCD: [0, 1, 2, 3], ABAC: [0, 1, 0, 2] }[kind].map(i => e[i]);
      const len = Math.max(6, unit.length * 2), seq = Array.from({ length: len + 1 }, (_, i) => unit[i % unit.length]);
      const ans = seq.pop();
      return { seq, ans, options: opts(ans, e) };
    };
    const numbers = (seq, ans) => {
      const last = seq[seq.length - 1];
      const pool = [ans + 1, ans - 1, ans + 2, ans - 2, last, ans + (ans - last)].filter(x => x > 0 && x !== ans);
      return { seq: seq.map(String), ans: String(ans), options: opts(String(ans), pool.map(String)) };
    };
    if (level === 'facil') return emojiPattern(['AB', 'AAB', 'ABB', 'ABC']);
    if (level === 'medio') {
      if (Math.random() < 0.5) return emojiPattern(['AABB', 'ABCD', 'ABAC']);
      const a = 1 + rnd(5), d = 1 + rnd(3), s = Array.from({ length: 5 }, (_, i) => a + d * i);
      return numbers(s.slice(0, 4), s[4]);
    }
    if (level === 'experto') {
      const type = rnd(5);
      if (type === 0) { const s = [1 + rnd(3), 1 + rnd(4)]; while (s.length < 7) s.push(s[s.length - 1] + s[s.length - 2]); return numbers(s.slice(0, 6), s[6]); }   // each = sum of the two before
      if (type === 1) { const st = 1 + rnd(4), s = Array.from({ length: 6 }, (_, i) => (st + i) * (st + i)); return numbers(s.slice(0, 5), s[5]); }               // squares
      if (type === 2) { const d1 = 1 + rnd(5), d2 = 2 + rnd(6), s = [1 + rnd(9)]; for (let i = 1; i < 7; i++) s.push(s[i - 1] + (i % 2 ? d1 : d2)); return numbers(s.slice(0, 6), s[6]); } // +a, +b, +a…
      if (type === 3) { const d = 2 + rnd(8), top = d * 10 + rnd(10), s = Array.from({ length: 6 }, (_, i) => top - d * i); return numbers(s.slice(0, 5), s[5]); } // counting down
      const a = 1 + rnd(2), s = Array.from({ length: 6 }, (_, i) => a * 3 ** i); return numbers(s.slice(0, 5), s[5]);                                              // ×3
    }
    if (level === 'maestro') {
      const type = rnd(5);
      if (type === 0) { const a = 1 + rnd(5), b = 20 + rnd(10), d1 = 2 + rnd(3), d2 = 1 + rnd(3), s = []; for (let i = 0; i < 4; i++) s.push(a + d1 * i, b - d2 * i); return numbers(s.slice(0, 7), s[7]); } // two sequences taking turns
      if (type === 1) { const P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41], st = rnd(5), s = P.slice(st, st + 7); return numbers(s.slice(0, 6), s[6]); }  // prime numbers
      if (type === 2) { const s = [1 + rnd(3)]; for (let i = 1; i < 6; i++) s.push(s[i - 1] * 2 + 1); return numbers(s.slice(0, 5), s[5]); }                     // ×2 +1
      if (type === 3) { const k = 2 + rnd(2), s = [1 + rnd(5)]; for (let i = 1; i < 7; i++) s.push(s[i - 1] + k * i); return numbers(s.slice(0, 6), s[6]); }       // the jump grows
      const s = [1 + rnd(4)]; for (let i = 1; i < 7; i++) s.push(i % 2 ? s[i - 1] * 2 : s[i - 1] + 3); return numbers(s.slice(0, 6), s[6]);                        // ×2, +3, ×2…
    }
    const type = rnd(4);
    if (type === 0) { const a = 1 + rnd(10), d = 3 + rnd(4), s = Array.from({ length: 6 }, (_, i) => a + d * i); return numbers(s.slice(0, 5), s[5]); }
    if (type === 1) { const a = 1 + rnd(3), s = Array.from({ length: 6 }, (_, i) => a * 2 ** i); return numbers(s.slice(0, 5), s[5]); }
    if (type === 2) { const s = [1 + rnd(5)]; for (let i = 1; i < 6; i++) s.push(s[i - 1] + i); return numbers(s.slice(0, 5), s[5]); }
    const k = 1 + rnd(4), s = [];
    for (let i = 1; i <= 3; i++) { s.push(i * k); s.push(i * k * 10); }
    return numbers(s.slice(0, 5), s[5]);
  }
  function sigue(level) {
    const N = 5;
    let i = 0, right = 0;
    $('jgArea').innerHTML = head('sigue', t().q(1, N)) + '<div id="jgSigue"></div>';
    const ask = () => {
      const q = makeQuestion(level), box = $('jgSigue');
      if (!box) return;
      $('jgInfo').textContent = t().q(i + 1, N);
      box.innerHTML = `<div class="jg-seq">${q.seq.map(x => `<span>${esc(x)}</span>`).join('')}<span class="jg-q">?</span></div>
        <div class="jg-ask">${t().whatNext}</div><div class="jg-opts">${q.options.map(o => `<button type="button" class="jg-opt">${esc(o)}</button>`).join('')}</div>`;
      let locked = false;
      box.querySelectorAll('.jg-opt').forEach(b => b.addEventListener('click', () => {
        if (locked) return;
        locked = true;
        const ok = b.textContent === q.ans;
        b.classList.add(ok ? 'ok' : 'no');
        if (!ok) box.querySelectorAll('.jg-opt').forEach(x => { if (x.textContent === q.ans) x.classList.add('ok'); });
        box.querySelector('.jg-q').textContent = q.ans;
        if (ok) { right++; good(); } else bad();
        const tm = setTimeout(() => {
          if (++i < N) ask();
          else finish('sigue', right === N ? 3 : right >= 4 ? 2 : right >= 2 ? 1 : 0, t().sigueDone(right, N));
        }, ok ? 700 : 1300);
        stopCurrent = () => clearTimeout(tm);
      }));
    };
    ask();
  }

  // ── 3. Sudoku infantil ──
  const SUDOKU = {
    facil: { n: 4, br: 2, bc: 2, givens: 9, sym: ['🍎', '🍌', '🍇', '🍓'] },
    medio: { n: 6, br: 2, bc: 3, givens: 20, sym: ['1', '2', '3', '4', '5', '6'] },
    dificil: { n: 9, br: 3, bc: 3, givens: 40, sym: ['1', '2', '3', '4', '5', '6', '7', '8', '9'] },
    experto: { n: 9, br: 3, bc: 3, givens: 33, sym: ['1', '2', '3', '4', '5', '6', '7', '8', '9'] },
    maestro: { n: 9, br: 3, bc: 3, givens: 27, sym: ['1', '2', '3', '4', '5', '6', '7', '8', '9'] },
  };
  // A valid full grid: the classic shifted pattern, then shuffles that keep it valid
  // (rows inside a band, bands, columns inside a stack, stacks, symbols).
  function fullGrid({ n, br, bc }) {
    const base = (r, c) => (bc * (r % br) + Math.floor(r / br) + c) % n;
    const rows = shuffle([...Array(n / br).keys()]).flatMap(b => shuffle([...Array(br).keys()]).map(r => b * br + r));
    const cols = shuffle([...Array(n / bc).keys()]).flatMap(s => shuffle([...Array(bc).keys()]).map(c => s * bc + c));
    const sym = shuffle([...Array(n).keys()]);
    return rows.map(r => cols.map(c => sym[base(r, c)]));
  }
  function sudoku(level) {
    const cfg = SUDOKU[level], { n, br, bc } = cfg;
    const grid = fullGrid(cfg);
    const given = new Set(pickN([...Array(n * n).keys()], cfg.givens));
    const val = Array.from({ length: n * n }, (_, i) => given.has(i) ? grid[Math.floor(i / n)][i % n] : null);
    let sel = null, errors = 0;
    $('jgArea').innerHTML = head('sudoku', t().sudokuHelp) +
      `<div class="jg-sud jg-sud${n}" style="grid-template-columns:repeat(${n},1fr)">${val.map((v, i) => {
        const r = Math.floor(i / n), c = i % n;
        const cls = ['jg-cell', given.has(i) ? 'given' : '', c % bc === bc - 1 && c < n - 1 ? 'br' : '', r % br === br - 1 && r < n - 1 ? 'bb' : ''].join(' ');
        return `<button type="button" class="${cls}" data-i="${i}">${v == null ? '' : cfg.sym[v]}</button>`;
      }).join('')}</div>
      <div class="jg-pal">${cfg.sym.map((s, k) => `<button type="button" class="jg-sym" data-k="${k}">${s}</button>`).join('')}<button type="button" class="jg-sym jg-erase" data-k="x">${t().erase}</button></div>`;
    const cells = [...$('jgArea').querySelectorAll('.jg-cell')];
    // A placement is wrong if the same symbol is already in its row, column or box.
    const conflict = (i, k) => {
      const r = Math.floor(i / n), c = i % n, r0 = r - r % br, c0 = c - c % bc;
      for (let j = 0; j < n * n; j++) {
        if (j === i || val[j] !== k) continue;
        const rr = Math.floor(j / n), cc = j % n;
        if (rr === r || cc === c || (rr >= r0 && rr < r0 + br && cc >= c0 && cc < c0 + bc)) return true;
      }
      return false;
    };
    cells.forEach(cell => cell.addEventListener('click', () => {
      const i = +cell.dataset.i;
      if (given.has(i)) return;
      cells.forEach(x => x.classList.remove('sel')); cell.classList.add('sel'); sel = i;
    }));
    $('jgArea').querySelectorAll('.jg-sym').forEach(b => b.addEventListener('click', () => {
      if (sel == null) return;
      const cell = cells[sel];
      if (b.dataset.k === 'x') { val[sel] = null; cell.textContent = ''; return; }
      const k = +b.dataset.k;
      if (conflict(sel, k)) { errors++; bad(); cell.classList.add('shake'); setTimeout(() => cell.classList.remove('shake'), 400); return; }
      val[sel] = k; cell.textContent = cfg.sym[k]; beep(600, 0.07);
      if (val.every(v => v != null)) finish('sudoku', errors === 0 ? 3 : errors <= 2 ? 2 : 1, t().sudokuDone(errors));
    }));
  }

  // ── 4. Simón dice ──
  const PADS = [['#ef4444', 262], ['#3b82f6', 330], ['#22c55e', 392], ['#eab308', 523], ['#a855f7', 587], ['#f97316', 659]];
  function simon(level) {
    const cfg = { facil: { pads: 4, speed: 650, goals: [3, 6, 9] }, medio: { pads: 4, speed: 480, goals: [4, 7, 10] }, dificil: { pads: 6, speed: 380, goals: [5, 8, 12] },
      experto: { pads: 6, speed: 320, goals: [6, 10, 14] }, maestro: { pads: 6, speed: 260, goals: [8, 12, 16] } }[level];
    const seq = [], timers = [];
    let pos = 0, listening = false, alive = true;
    stopCurrent = () => { alive = false; timers.forEach(clearTimeout); };
    $('jgArea').innerHTML = head('simon', t().simonLen(0)) +
      `<div class="jg-simon jg-simon${cfg.pads}">${PADS.slice(0, cfg.pads).map(([col], i) => `<button type="button" class="jg-pad" data-i="${i}" style="--c:${col}" aria-label="${i + 1}"></button>`).join('')}</div>
      <div class="jg-ask" id="jgSimonMsg"><button type="button" class="jg-btn" id="jgSimonGo">${t().start}</button></div>`;
    const pads = [...$('jgArea').querySelectorAll('.jg-pad')];
    const flash = (i, ms) => { pads[i].classList.add('lit'); beep(PADS[i][1], ms / 1000); timers.push(setTimeout(() => pads[i].classList.remove('lit'), ms * 0.8)); };
    const playSeq = () => {
      listening = false; $('jgSimonMsg').textContent = t().simonWatch; $('jgInfo').textContent = t().simonLen(seq.length);
      seq.forEach((p, k) => timers.push(setTimeout(() => alive && flash(p, cfg.speed * 0.8), 600 + k * cfg.speed)));
      timers.push(setTimeout(() => { if (!alive) return; listening = true; pos = 0; $('jgSimonMsg').textContent = t().simonYou; }, 600 + seq.length * cfg.speed));
    };
    const next = () => { seq.push(rnd(cfg.pads)); playSeq(); };
    $('jgSimonGo').addEventListener('click', next);
    pads.forEach(p => p.addEventListener('click', () => {
      if (!listening) return;
      const i = +p.dataset.i;
      flash(i, 250);
      if (i !== seq[pos]) {
        listening = false; bad();
        const done = seq.length - 1, stars = done >= cfg.goals[2] ? 3 : done >= cfg.goals[1] ? 2 : done >= cfg.goals[0] ? 1 : 0;
        timers.push(setTimeout(() => finish('simon', stars, t().simonDone(done)), 500));
        return;
      }
      if (++pos === seq.length) {
        listening = false;
        if (seq.length >= 25) { finish('simon', 3, t().simonDone(seq.length)); return; }
        timers.push(setTimeout(() => alive && next(), 700));
      }
    }));
  }

  // ── shared picture groups (¿Qué falta? and Encuentra al intruso) ──
  const GROUPS = {
    frutas:    { es: 'una fruta', en: 'a fruit', items: ['🍎', '🍌', '🍇', '🍓', '🍉', '🍍', '🍒', '🍑', '🍋', '🥝'] },
    verduras:  { es: 'una verdura', en: 'a vegetable', items: ['🥕', '🥦', '🌽', '🥒', '🍆', '🥔', '🧅', '🌶️'] },
    animales:  { es: 'un animal', en: 'an animal', items: ['🐶', '🐱', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮'] },
    vehiculos: { es: 'un vehículo', en: 'a vehicle', items: ['🚗', '🚌', '🚒', '🚀', '✈️', '🚲', '🚂', '🚁', '⛵', '🚜'] },
    ropa:      { es: 'ropa', en: 'clothing', items: ['👕', '👖', '👗', '🧦', '🧢', '👟', '🧤', '🧣', '👒'] },
    deportes:  { es: 'una pelota de deporte', en: 'a sports ball', items: ['⚽', '🏀', '🏈', '⚾', '🎾', '🏐'] },
    musica:    { es: 'un instrumento', en: 'an instrument', items: ['🎸', '🎹', '🥁', '🎺', '🎻', '🎷'] },
    clima:     { es: 'el clima', en: 'weather', items: ['☀️', '🌧️', '⛄', '🌈', '⚡', '❄️', '🌪️'] },
    vuelan:    { es: 'un animal que vuela', en: 'an animal that flies', items: ['🦅', '🐦', '🦋', '🐝', '🦉', '🦆', '🦜'] },
    mar:       { es: 'un animal del mar', en: 'a sea animal', items: ['🐟', '🐬', '🐳', '🐙', '🦀', '🦈', '🐠'] },
    granja:    { es: 'un animal de granja', en: 'a farm animal', items: ['🐮', '🐷', '🐔', '🐑', '🐴', '🐐'] },
    insectos:  { es: 'un insecto', en: 'an insect', items: ['🐝', '🐞', '🦋', '🐛', '🐜', '🦗', '🦟'] },
    postres:   { es: 'un postre', en: 'a dessert', items: ['🍰', '🍩', '🍪', '🍦', '🧁', '🍫', '🍭', '🎂'] },
  };

  // ── 5. ¿Qué falta? ──
  function falta(level) {
    const cfg = { facil: { n: 3, ms: 3000 }, medio: { n: 5, ms: 3000 }, dificil: { n: 7, ms: 2500 }, experto: { n: 9, ms: 3000 }, maestro: { n: 12, ms: 3000 } }[level];
    const pool = [...new Set(Object.values(GROUPS).flatMap(g => g.items))];
    const N = 5, timers = [];
    let i = 0, right = 0, alive = true;
    stopCurrent = () => { alive = false; timers.forEach(clearTimeout); };
    $('jgArea').innerHTML = head('falta', t().q(1, N)) + '<div id="jgFalta"></div>';
    const round = () => {
      const shown = pickN(pool, cfg.n), missing = shown[rnd(shown.length)];
      const box = $('jgFalta');
      $('jgInfo').textContent = t().q(i + 1, N);
      let left = Math.ceil(cfg.ms / 1000);
      box.innerHTML = `<div class="jg-ask" id="jgFaltaMsg">${t().memorize(left)}</div><div class="jg-objs">${shown.map(e => `<span>${e}</span>`).join('')}</div>`;
      const tick = () => {
        if (!alive) return;
        left--;
        if (left > 0) { $('jgFaltaMsg').textContent = t().memorize(left); timers.push(setTimeout(tick, 1000)); return; }
        // Hide, then show the same objects minus one, in a new order.
        const rest = shuffle(shown.filter(e => e !== missing));
        const options = shuffle([missing, ...pickN(pool.filter(e => !shown.includes(e)), level === 'facil' ? 2 : 3)]);
        box.innerHTML = `<div class="jg-objs jg-objs-after">${rest.map(e => `<span>${e}</span>`).join('')}<span class="jg-gap">?</span></div>
          <div class="jg-ask">${t().whichMissing}</div><div class="jg-opts">${options.map(o => `<button type="button" class="jg-opt">${o}</button>`).join('')}</div>`;
        let locked = false;
        box.querySelectorAll('.jg-opt').forEach(b => b.addEventListener('click', () => {
          if (locked) return;
          locked = true;
          const ok = b.textContent === missing;
          b.classList.add(ok ? 'ok' : 'no');
          if (!ok) box.querySelectorAll('.jg-opt').forEach(x => { if (x.textContent === missing) x.classList.add('ok'); });
          box.querySelector('.jg-gap').textContent = missing;
          if (ok) { right++; good(); } else bad();
          timers.push(setTimeout(() => {
            if (!alive) return;
            if (++i < N) round();
            else finish('falta', right === N ? 3 : right >= 4 ? 2 : right >= 2 ? 1 : 0, t().faltaDone(right, N));
          }, ok ? 800 : 1400));
        }));
      };
      timers.push(setTimeout(tick, 1000));
    };
    round();
  }

  // ── 6. Cálculo rápido ──
  function makeSum(level) {
    let a, b, op, ans;
    if (level === 'facil') { a = rnd(6); b = rnd(11 - a); op = '+'; ans = a + b; }
    else if (level === 'medio') {
      if (Math.random() < 0.5) { a = rnd(11); b = rnd(21 - a); op = '+'; ans = a + b; }
      else { a = 5 + rnd(16); b = rnd(a + 1); op = '−'; ans = a - b; }
    } else if (level === 'dificil') {
      const k = rnd(3);
      if (k === 0) { a = 2 + rnd(9); b = 2 + rnd(9); op = '×'; ans = a * b; }
      else if (k === 1) { a = 10 + rnd(60); b = 5 + rnd(30); op = '+'; ans = a + b; }
      else { a = 30 + rnd(70); b = 5 + rnd(a - 10); op = '−'; ans = a - b; }
    } else if (level === 'experto') {
      const k = rnd(4);
      if (k === 0) { a = 3 + rnd(10); b = 3 + rnd(10); op = '×'; ans = a * b; }                        // tables up to 12
      else if (k === 1) { b = 2 + rnd(9); ans = 2 + rnd(10); a = b * ans; op = '÷'; }                   // exact division
      else if (k === 2) { a = 25 + rnd(75); b = 25 + rnd(75); op = '+'; ans = a + b; }
      else { a = 100 + rnd(100); b = 20 + rnd(80); op = '−'; ans = a - b; }
    } else {                                                                                            // maestro
      const k = rnd(4);
      if (k === 0) { const x = 2 + rnd(8), y = 2 + rnd(8), z = 1 + rnd(20); ans = x * y + z; a = x; b = y; op = '×';
        return withOptions(`${x} × ${y} + ${z}`, ans, x); }
      if (k === 1) { const x = 3 + rnd(7), y = 3 + rnd(7), z = 1 + rnd(x * y - 1); ans = x * y - z;
        return withOptions(`${x} × ${y} − ${z}`, ans, x); }
      if (k === 2) { b = 3 + rnd(10); ans = 3 + rnd(10); a = b * ans; op = '÷'; }
      else { a = 100 + rnd(400); b = 50 + rnd(400); op = '+'; ans = a + b; }
    }
    return withOptions(`${a} ${op} ${b}`, ans, op === '×' ? a : 3);
  }
  // Answer + 3 close wrong answers (±1, ±2, ±10, ± one more of the factor).
  function withOptions(text, ans, step) {
    const near = [ans + 1, ans - 1, ans + 2, ans - 2, ans + 10, ans - 10, ans + step, ans - step].filter(x => x >= 0 && x !== ans);
    return { text, ans, options: shuffle([ans, ...shuffle([...new Set(near)]).slice(0, 3)]) };
  }
  function calculo(level) {
    const goals = { facil: [8, 12, 16], medio: [8, 12, 16], dificil: [6, 10, 14], experto: [6, 9, 13], maestro: [5, 8, 11] }[level];
    let left = 60, right = 0, q = null, iv = null;
    stopCurrent = () => clearInterval(iv);
    $('jgArea').innerHTML = head('calculo', '') +
      `<div class="jg-ask" id="jgCalcMsg"><button type="button" class="jg-btn" id="jgCalcGo">${t().start}</button></div><div id="jgCalc"></div>`;
    const info = () => { $('jgInfo').textContent = `${t().timeLeft(left)} · ${t().correct(right)}`; };
    const ask = () => {
      q = makeSum(level);
      $('jgCalc').innerHTML = `<div class="jg-sum">${q.text} = ?</div><div class="jg-opts">${q.options.map(o => `<button type="button" class="jg-opt">${o}</button>`).join('')}</div>`;
      $('jgCalc').querySelectorAll('.jg-opt').forEach(b => b.addEventListener('click', () => {
        if (+b.textContent === q.ans) { right++; good(); info(); ask(); }
        else { bad(); b.classList.add('no'); b.disabled = true; }
      }));
    };
    $('jgCalcGo').addEventListener('click', () => {
      $('jgCalcMsg').textContent = '';
      info(); ask();
      iv = setInterval(() => {
        left--; info();
        if (left <= 0) {
          clearInterval(iv);
          finish('calculo', right >= goals[2] ? 3 : right >= goals[1] ? 2 : right >= goals[0] ? 1 : 0, t().calcDone(right));
        }
      }, 1000);
    });
    info();
  }

  // ── 7. Palabra escondida (friendly hangman: a balloon pops per mistake) ──
  const WORDS = {
    es: {
      facil: [['SOL', '☀️'], ['GATO', '🐱'], ['PATO', '🦆'], ['LUNA', '🌙'], ['OSO', '🐻'], ['CASA', '🏠'], ['PAN', '🍞'], ['PEZ', '🐟'], ['UVA', '🍇'], ['TREN', '🚂'], ['NUBE', '☁️'], ['FLOR', '🌸'], ['MANO', '✋'], ['VACA', '🐮']],
      medio: [['PERRO', '🐶'], ['FRESA', '🍓'], ['CONEJO', '🐰'], ['BARCO', '⛵'], ['CAMISA', '👕'], ['LIBRO', '📚'], ['PLAYA', '🏖️'], ['PELOTA', '⚽'], ['ZAPATO', '👟'], ['CEREZA', '🍒'], ['RATON', '🐭'], ['PASTEL', '🎂']],
      dificil: [['ESTRELLA', '⭐'], ['MARIPOSA', '🦋'], ['ELEFANTE', '🐘'], ['DINOSAURIO', '🦖'], ['CABALLO', '🐴'], ['TORTUGA', '🐢'], ['CHOCOLATE', '🍫'], ['MANZANA', '🍎'], ['ARCOIRIS', '🌈'], ['HELICOPTERO', '🚁'], ['GUITARRA', '🎸']],
      experto: [['COCODRILO', '🐊'], ['BICICLETA', '🚲'], ['MURCIELAGO', '🦇'], ['CANGURO', '🦘'], ['PINGUINO', '🐧'], ['CALABAZA', '🎃'], ['PARAGUAS', '☂️'],
        ['TELESCOPIO', '🔭'], ['HAMBURGUESA', '🍔'], ['DELFIN', '🐬'], ['ZANAHORIA', '🥕'], ['PALOMITAS', '🍿'], ['MONTAÑA', '⛰️'], ['TIBURON', '🦈'],
        ['CARACOL', '🐌'], ['ARDILLA', '🐿️'], ['MANDARINA', '🍊'], ['CEBOLLA', '🧅'], ['VOLCAN', '🌋'], ['GUSANO', '🐛']],
      maestro: [['RINOCERONTE', '🦏'], ['HIPOPOTAMO', '🦛'], ['MARIQUITA', '🐞'], ['DROMEDARIO', '🐪'], ['CALCULADORA', '🧮'], ['COMPUTADORA', '💻'],
        ['MICROSCOPIO', '🔬'], ['ESCORPION', '🦂'], ['SALTAMONTES', '🦗'], ['AMBULANCIA', '🚑'], ['CARRUSEL', '🎠'], ['TELEVISION', '📺'],
        ['DESPERTADOR', '⏰'], ['CAMPAMENTO', '🏕️'], ['ROMPECABEZAS', '🧩'], ['ESTETOSCOPIO', '🩺'], ['FLAMENCO', '🦩'], ['PARACAIDAS', '🪂']],
    },
    en: {
      facil: [['SUN', '☀️'], ['CAT', '🐱'], ['DOG', '🐶'], ['FISH', '🐟'], ['MOON', '🌙'], ['BEAR', '🐻'], ['CAKE', '🎂'], ['TREE', '🌳'], ['STAR', '⭐'], ['BOOK', '📚'], ['DUCK', '🦆'], ['BUS', '🚌']],
      medio: [['APPLE', '🍎'], ['HORSE', '🐴'], ['TRAIN', '🚂'], ['HOUSE', '🏠'], ['CLOUD', '☁️'], ['PIZZA', '🍕'], ['ROBOT', '🤖'], ['TIGER', '🐯'], ['BREAD', '🍞'], ['FLOWER', '🌸'], ['RABBIT', '🐰']],
      dificil: [['ELEPHANT', '🐘'], ['BUTTERFLY', '🦋'], ['DINOSAUR', '🦖'], ['RAINBOW', '🌈'], ['CHOCOLATE', '🍫'], ['PENGUIN', '🐧'], ['GIRAFFE', '🦒'], ['TURTLE', '🐢'], ['SNOWMAN', '⛄'], ['PINEAPPLE', '🍍'], ['GUITAR', '🎸']],
      experto: [['CROCODILE', '🐊'], ['BICYCLE', '🚲'], ['KANGAROO', '🦘'], ['UMBRELLA', '☂️'], ['TELESCOPE', '🔭'], ['HAMBURGER', '🍔'], ['VOLCANO', '🌋'],
        ['DOLPHIN', '🐬'], ['POPCORN', '🍿'], ['MOUNTAIN', '⛰️'], ['SQUIRREL', '🐿️'], ['WATERMELON', '🍉'], ['OCTOPUS', '🐙'], ['LADYBUG', '🐞'],
        ['PUMPKIN', '🎃'], ['SANDWICH', '🥪'], ['MUSHROOM', '🍄'], ['ROCKET', '🚀']],
      maestro: [['RHINOCEROS', '🦏'], ['HIPPOPOTAMUS', '🦛'], ['CALCULATOR', '🧮'], ['COMPUTER', '💻'], ['MICROSCOPE', '🔬'], ['SCORPION', '🦂'],
        ['GRASSHOPPER', '🦗'], ['AMBULANCE', '🚑'], ['CAROUSEL', '🎠'], ['TELEVISION', '📺'], ['STETHOSCOPE', '🩺'], ['STRAWBERRY', '🍓'],
        ['CATERPILLAR', '🐛'], ['FLAMINGO', '🦩'], ['PARACHUTE', '🪂'], ['SKATEBOARD', '🛹'], ['CAMPFIRE', '🔥'], ['DROMEDARY', '🐪']],
    },
  };
  function palabra(level) {
    const N = 3, LIVES = { experto: 5, maestro: 4 }[level] || 6, timers = [];
    const words = pickFresh(`palabra-${lang}-${level}`, WORDS[lang][level], N, w => w[0]);
    let i = 0, solved = 0;
    stopCurrent = () => timers.forEach(clearTimeout);
    $('jgArea').innerHTML = head('palabra', t().wordN(1, N)) + '<div id="jgPal"></div>';
    const keys = (lang === 'es' ? 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ').split('');
    const play = () => {
      const [word, emoji] = words[i];
      const found = new Set();
      let lives = LIVES, over = false;
      $('jgInfo').textContent = t().wordN(i + 1, N);
      const draw = () => {
        $('jgPal').innerHTML = `<div class="jg-hint">${emoji} <small>${t().hint}</small></div>
          <div class="jg-balloons">${Array.from({ length: LIVES }, (_, k) => `<span class="${k < lives ? '' : 'pop'}">${k < lives ? '🎈' : '💥'}</span>`).join('')}</div>
          <div class="jg-word">${word.split('').map(ch => `<span>${found.has(ch) || over ? ch : ''}</span>`).join('')}</div>
          <div class="jg-keys">${keys.map(k => `<button type="button" class="jg-key${found.has(k) ? ' ok' : ''}${$('jgPal').dataset['x' + k] ? ' no' : ''}" data-k="${k}"${found.has(k) || $('jgPal').dataset['x' + k] || over ? ' disabled' : ''}>${k}</button>`).join('')}</div>`;
      };
      Object.keys($('jgPal').dataset).forEach(k => delete $('jgPal').dataset[k]);
      draw();
      $('jgPal').onclick = e => {
        const b = e.target.closest('.jg-key');
        if (!b || over || b.disabled) return;
        const k = b.dataset.k;
        if (word.includes(k)) { found.add(k); good(); }
        else { $('jgPal').dataset['x' + k] = '1'; lives--; bad(); }
        const won = word.split('').every(ch => found.has(ch));
        if (won || lives <= 0) {
          over = true;
          if (won) solved++;
          draw();
          if (!won) $('jgPal').insertAdjacentHTML('beforeend', `<div class="jg-ask">${t().wordWas(word)}</div>`);
          timers.push(setTimeout(() => {
            if (++i < N) play();
            else finish('palabra', solved, t().palabraDone(solved, N));
          }, won ? 1000 : 1800));
        } else draw();
      };
    };
    play();
  }

  // ── 8. Encuentra al intruso ──
  function intruso(level) {
    const N = 6, timers = [];
    let i = 0, right = 0;
    stopCurrent = () => timers.forEach(clearTimeout);
    // Easy: very different groups. Hard: close ones (fruit vs vegetable, sea vs farm…) and even/odd numbers.
    const EASY = ['frutas', 'animales', 'vehiculos', 'ropa', 'musica', 'deportes'];
    const HARD_PAIRS = [['frutas', 'verduras'], ['verduras', 'frutas'], ['mar', 'granja'], ['granja', 'mar'], ['vuelan', 'mar'], ['vuelan', 'granja'], ['clima', 'frutas'],
      ['insectos', 'vuelan'], ['postres', 'frutas'], ['frutas', 'postres'], ['insectos', 'mar']];
    const high = level === 'experto' || level === 'maestro';
    $('jgArea').innerHTML = head('intruso', t().q(1, N)) + '<div id="jgInt"></div>';
    const round = () => {
      let items, odd, why;
      if (high && Math.random() < 0.4) {
        // Multiples: four or five numbers share a factor, one does not.
        const m = level === 'maestro' ? [3, 4, 5, 6][rnd(4)] : [3, 5][rnd(2)];
        const nums = [...Array(60).keys()].map(x => x + 1);
        const base = pickN(nums.filter(x => x % m === 0), level === 'maestro' ? 5 : 4);
        const out = pickN(nums.filter(x => x % m !== 0 && x > m), 1)[0];
        items = shuffle([...base.map(String), String(out)]); odd = String(out);
        why = t().isNot(odd, t().multipleOf(m));
      } else if (level === 'dificil' && Math.random() < 0.3) {
        const even = Math.random() < 0.5;
        const base = shuffle([...Array(20).keys()].map(x => x + 1).filter(x => (x % 2 === 0) === even)).slice(0, 4);
        const out = shuffle([...Array(20).keys()].map(x => x + 1).filter(x => (x % 2 === 0) !== even))[0];
        items = shuffle([...base.map(String), String(out)]); odd = String(out);
        why = t().isNot(odd, lang === 'es' ? (even ? 'par' : 'impar') : (even ? 'even' : 'odd'));
      } else {
        const [g, o] = level === 'dificil' || high ? HARD_PAIRS[rnd(HARD_PAIRS.length)] : (() => { const g = EASY[rnd(EASY.length)]; return [g, shuffle(EASY.filter(x => x !== g))[0]]; })();
        const n = level === 'facil' ? 3 : high ? 5 : 4;
        const cand = GROUPS[o].items.filter(x => !GROUPS[g].items.includes(x));
        odd = cand[rnd(cand.length)];
        items = shuffle([...pickN(GROUPS[g].items, n), odd]);
        why = t().isNot(odd, GROUPS[g][lang]);
      }
      const box = $('jgInt');
      $('jgInfo').textContent = t().q(i + 1, N);
      box.innerHTML = `<div class="jg-ask">${t().whichOut}</div><div class="jg-opts jg-big">${items.map(o => `<button type="button" class="jg-opt">${o}</button>`).join('')}</div><div class="jg-why" id="jgWhy"></div>`;
      let locked = false;
      box.querySelectorAll('.jg-opt').forEach(b => b.addEventListener('click', () => {
        if (locked) return;
        locked = true;
        const ok = b.textContent === odd;
        b.classList.add(ok ? 'ok' : 'no');
        if (!ok) box.querySelectorAll('.jg-opt').forEach(x => { if (x.textContent === odd) x.classList.add('ok'); });
        $('jgWhy').textContent = why;
        if (ok) { right++; good(); } else bad();
        timers.push(setTimeout(() => {
          if (++i < N) round();
          else finish('intruso', right === N ? 3 : right >= 4 ? 2 : right >= 2 ? 1 : 0, t().intrusoDone(right, N));
        }, ok ? 1100 : 1800));
      }));
    };
    round();
  }

  // Stars by time for the two board puzzles below.
  const timeStars = (secs, [a, b]) => secs <= a ? 3 : secs <= b ? 2 : 1;
  const COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#f97316', '#ec4899', '#06b6d4', '#84cc16', '#92400e', '#475569', '#0f766e'];

  // ── 9. Une los colores (a number-link puzzle) ──
  // A random path that visits every cell once ("backbite" moves on a snake path), cut
  // into one segment per color: its two ends become the dots, so a full solution exists.
  function linkPuzzle(n, k) {
    const nb = i => { const r = Math.floor(i / n), c = i % n, o = []; if (r) o.push(i - n); if (r < n - 1) o.push(i + n); if (c) o.push(i - 1); if (c < n - 1) o.push(i + 1); return o; };
    for (let tries = 0; tries < 200; tries++) {
      let p = [];
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) p.push(r * n + (r % 2 ? n - 1 - c : c));
      for (let s = 0; s < n * n * 40; s++) {
        if (Math.random() < 0.5) p.reverse();
        const end = p[p.length - 1], cand = nb(end).filter(x => x !== p[p.length - 2]);
        const j = p.indexOf(cand[rnd(cand.length)]);
        p = p.slice(0, j + 1).concat(p.slice(j + 1).reverse());
      }
      const sizes = Array(k).fill(3);
      for (let left = n * n - 3 * k; left > 0; left--) sizes[rnd(k)]++;
      const segs = []; let at = 0;
      for (const s of sizes) { segs.push(p.slice(at, at + s)); at += s; }
      const adj = (a, b) => nb(a).includes(b);
      if (segs.every(s => !adj(s[0], s[s.length - 1]))) return segs;   // no trivial neighbours
    }
    return null;
  }
  function colores(level) {
    const cfg = { facil: { n: 5, k: 4, t: [60, 150] }, medio: { n: 6, k: 5, t: [90, 210] }, dificil: { n: 7, k: 7, t: [150, 300] },
      experto: { n: 8, k: 8, t: [200, 400] }, maestro: { n: 9, k: 10, t: [260, 520] } }[level];
    const { n, k } = cfg, segs = linkPuzzle(n, k);
    const dots = {}; segs.forEach((s, c) => { dots[s[0]] = c; dots[s[s.length - 1]] = c; });
    const owner = Array(n * n).fill(-1), paths = Array.from({ length: k }, () => []);
    let active = -1;
    const t0 = Date.now();
    $('jgArea').innerHTML = head('colores', t().linkHelp) +
      `<div class="jg-link" id="jgLink" style="--n:${n}">${Array.from({ length: n * n }, (_, i) => `<div class="jg-lc" data-i="${i}">${dots[i] != null ? `<span class="jg-dot" style="background:${COLORS[dots[i]]}"></span>` : ''}</div>`).join('')}
      <svg class="jg-lines" viewBox="0 0 ${n} ${n}" preserveAspectRatio="none"></svg></div><div class="jg-ask" id="jgLinkMsg"></div>`;
    const board = $('jgLink'), cells = [...board.querySelectorAll('.jg-lc')];
    const done = c => { const p = paths[c]; return p.length > 1 && dots[p[0]] === c && dots[p[p.length - 1]] === c && p[0] !== p[p.length - 1]; };
    const cut = (c, idx) => { paths[c].slice(idx).forEach(i => { owner[i] = -1; }); paths[c] = paths[c].slice(0, idx); };
    const draw = () => {
      cells.forEach((el, i) => { el.style.background = owner[i] >= 0 ? COLORS[owner[i]] + '33' : ''; });
      board.querySelector('svg').innerHTML = paths.map((p, c) => p.length > 1 ? `<polyline points="${p.map(i => `${i % n + 0.5},${Math.floor(i / n) + 0.5}`).join(' ')}" fill="none" stroke="${COLORS[c]}" stroke-width="0.32" stroke-linecap="round" stroke-linejoin="round"/>` : '').join('');
    };
    const cellAt = e => { const el = document.elementFromPoint(e.clientX, e.clientY); const c = el && el.closest && el.closest('.jg-lc'); return c && board.contains(c) ? +c.dataset.i : -1; };
    const isAdj = (a, b) => Math.abs(a - b) === n || (Math.abs(a - b) === 1 && Math.floor(a / n) === Math.floor(b / n));
    board.addEventListener('pointerdown', e => {
      const i = cellAt(e); if (i < 0) return;
      e.preventDefault();
      if (dots[i] != null) { const c = dots[i]; cut(c, 0); paths[c] = [i]; owner[i] = c; active = c; }
      else if (owner[i] >= 0) { const c = owner[i]; cut(c, paths[c].indexOf(i) + 1); active = c; }
      else return;
      beep(500, 0.05); draw();
    });
    board.addEventListener('pointermove', e => {
      if (active < 0) return;
      const i = cellAt(e), p = paths[active], last = p[p.length - 1];
      if (i < 0 || i === last || !isAdj(i, last)) return;
      if (p.length > 1 && i === p[p.length - 2]) { owner[last] = dots[last] === active && p.length === 1 ? active : -1; p.pop(); draw(); return; }
      if (p.includes(i)) { cut(active, p.indexOf(i) + 1); draw(); return; }
      if (done(active)) return;
      if (dots[i] != null) {
        if (dots[i] !== active || i === p[0]) return;
        p.push(i); owner[i] = active; good(); draw(); active = -1; return;
      }
      if (owner[i] >= 0) cut(owner[i], paths[owner[i]].indexOf(i));
      p.push(i); owner[i] = active; beep(420, 0.03); draw();
    });
    const up = () => {
      if (active < 0 && !paths.some(p => p.length)) return;
      active = -1;
      const allLinked = paths.every((_, c) => done(c));
      if (allLinked && owner.every(o => o >= 0)) finish('colores', timeStars(Math.round((Date.now() - t0) / 1000), cfg.t), t().linkDone(Math.round((Date.now() - t0) / 1000)));
      else $('jgLinkMsg').textContent = allLinked ? t().fillAll : '';
    };
    board.addEventListener('pointerup', up);
    board.addEventListener('pointerleave', () => { if (active >= 0) up(); });
    draw();
  }

  // ── 10. Arma la figura (fit polyomino pieces into an abstract shape) ──
  // A random blob is cut into connected pieces of 2-5 cells by growing regions from
  // seeds, so the pieces always fit back together.
  function shapePuzzle(size, cellsWanted, pieces) {
    const nb = i => { const r = Math.floor(i / size), c = i % size, o = []; if (r) o.push(i - size); if (r < size - 1) o.push(i + size); if (c) o.push(i - 1); if (c < size - 1) o.push(i + 1); return o; };
    for (let tries = 0; tries < 400; tries++) {
      const region = new Set([rnd(size * size)]);
      while (region.size < cellsWanted) { const from = [...region][rnd(region.size)]; const to = nb(from)[rnd(nb(from).length)]; region.add(to); }
      const label = new Map(), seeds = shuffle([...region]).slice(0, pieces);
      seeds.forEach((s, p) => label.set(s, p));
      let grew = true;
      while (grew) {
        grew = false;
        for (const p of shuffle([...Array(pieces).keys()])) {
          const mine = [...label].filter(([, q]) => q === p).map(([c]) => c);
          if (mine.length >= 5) continue;
          const free = shuffle(mine.flatMap(nb).filter(c => region.has(c) && !label.has(c)));
          if (free.length) { label.set(free[0], p); grew = true; }
        }
      }
      if (label.size !== region.size) continue;
      const groups = Array.from({ length: pieces }, (_, p) => [...label].filter(([, q]) => q === p).map(([c]) => [c % size, Math.floor(c / size)]));
      if (groups.some(g => g.length < 2)) continue;
      return { region, groups };
    }
    return null;
  }
  const norm = cells => { const mx = Math.min(...cells.map(c => c[0])), my = Math.min(...cells.map(c => c[1])); return cells.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[1] - b[1] || a[0] - b[0]); };
  const rot = cells => norm(cells.map(([x, y]) => [-y, x]));
  function formas(level) {
    const cfg = { facil: { size: 5, cells: 12, pieces: 4, t: [60, 150] }, medio: { size: 6, cells: 18, pieces: 5, t: [100, 220] }, dificil: { size: 7, cells: 26, pieces: 7, t: [160, 320] },
      experto: { size: 8, cells: 34, pieces: 9, t: [220, 420] }, maestro: { size: 9, cells: 44, pieces: 11, t: [300, 560] } }[level];
    const pz = shapePuzzle(cfg.size, cfg.cells, cfg.pieces), S = cfg.size;
    const pieces = pz.groups.map((g, p) => { let c = norm(g); for (let r = rnd(4); r > 0; r--) c = rot(c); return { id: p, cells: c, at: null }; });
    const fill = Array(S * S).fill(-1);
    let sel = null;
    const t0 = Date.now();
    $('jgArea').innerHTML = head('formas', t().shapeHelp) +
      `<div class="jg-shape" id="jgShape" style="--n:${S}">${Array.from({ length: S * S }, (_, i) => `<div class="jg-sc${pz.region.has(i) ? ' slot' : ''}" data-i="${i}"></div>`).join('')}</div>
       <div class="jg-tray-bar"><button type="button" class="jg-btn jg-sec" id="jgRot">${t().rotate}</button></div><div class="jg-tray" id="jgTray"></div>`;
    const board = $('jgShape'), cells = [...board.querySelectorAll('.jg-sc')];
    const target = (pc, i) => pc.cells.map(([x, y]) => { const ax = i % S + x - pc.cells[0][0], ay = Math.floor(i / S) + y - pc.cells[0][1]; return ax < 0 || ay < 0 || ax >= S || ay >= S ? -1 : ay * S + ax; });
    const fits = (pc, i) => target(pc, i).every(c => c >= 0 && pz.region.has(c) && fill[c] < 0);
    const mini = pc => { const w = Math.max(...pc.cells.map(c => c[0])) + 1, h = Math.max(...pc.cells.map(c => c[1])) + 1;
      return `<svg viewBox="0 0 ${w} ${h}" style="width:${w * 26}px;height:${h * 26}px">${pc.cells.map(([x, y]) => `<rect x="${x + 0.05}" y="${y + 0.05}" width="0.9" height="0.9" rx="0.15" fill="${COLORS[pc.id % COLORS.length]}"/>`).join('')}</svg>`; };
    const draw = (hover = -1) => {
      const prev = sel != null && hover >= 0 ? target(pieces[sel], hover) : [];
      const ok = sel != null && hover >= 0 && fits(pieces[sel], hover);
      cells.forEach((el, i) => {
        el.style.background = fill[i] >= 0 ? COLORS[fill[i] % COLORS.length] : '';
        el.classList.toggle('hov-ok', ok && prev.includes(i));
        el.classList.toggle('hov-no', !ok && prev.includes(i) && pz.region.has(i));
      });
      $('jgTray').innerHTML = pieces.filter(p => p.at == null).map(p => `<button type="button" class="jg-piece${sel === p.id ? ' on' : ''}" data-p="${p.id}">${mini(p)}</button>`).join('');
    };
    $('jgTray').addEventListener('click', e => { const b = e.target.closest('.jg-piece'); if (!b) return; sel = sel === +b.dataset.p ? null : +b.dataset.p; beep(500, 0.05); draw(); });
    $('jgRot').addEventListener('click', () => { if (sel == null) return; pieces[sel].cells = rot(pieces[sel].cells); beep(600, 0.05); draw(); });
    board.addEventListener('pointermove', e => { const c = e.target.closest('.jg-sc'); draw(c ? +c.dataset.i : -1); });
    board.addEventListener('click', e => {
      const c = e.target.closest('.jg-sc'); if (!c) return;
      const i = +c.dataset.i;
      if (fill[i] >= 0) {                                    // take a placed piece back
        const p = fill[i]; fill.forEach((v, j) => { if (v === p) fill[j] = -1; }); pieces[p].at = null; sel = p; beep(350, 0.05); draw(i); return;
      }
      if (sel == null) return;
      if (!fits(pieces[sel], i)) { bad(); return; }
      target(pieces[sel], i).forEach(j => { fill[j] = sel; });
      pieces[sel].at = i; sel = null; good();
      draw();
      if ([...pz.region].every(j => fill[j] >= 0)) {
        const secs = Math.round((Date.now() - t0) / 1000);
        finish('formas', timeStars(secs, cfg.t), t().shapeDone(secs));
      }
    });
    draw();
  }

  // ── 11. Sopa de letras (word search by theme) ──
  const SOPA_WORDS = {
    es: {
      animales: ['GATO', 'PERRO', 'LEON', 'TIGRE', 'OSO', 'PATO', 'RANA', 'VACA', 'CEBRA', 'JIRAFA', 'MONO', 'LOBO', 'ZORRO', 'BUHO', 'CABALLO', 'CONEJO', 'TORTUGA', 'ELEFANTE'],
      frutas: ['UVA', 'PERA', 'MANGO', 'FRESA', 'KIWI', 'MELON', 'SANDIA', 'COCO', 'LIMON', 'CEREZA', 'PLATANO', 'MANZANA', 'DURAZNO', 'NARANJA'],
      colores: ['ROJO', 'AZUL', 'VERDE', 'ROSA', 'NEGRO', 'BLANCO', 'GRIS', 'CAFE', 'MORADO', 'NARANJA', 'AMARILLO', 'DORADO'],
      transporte: ['AUTO', 'TREN', 'BARCO', 'AVION', 'MOTO', 'BICI', 'CAMION', 'COHETE', 'METRO', 'TAXI', 'GLOBO', 'SUBMARINO'],
      escuela: ['LAPIZ', 'LIBRO', 'MESA', 'REGLA', 'GOMA', 'MOCHILA', 'CUADERNO', 'MAESTRA', 'CLASE', 'TIJERAS', 'COLORES', 'RECREO'],
    },
    en: {
      animales: ['CAT', 'DOG', 'LION', 'TIGER', 'BEAR', 'DUCK', 'FROG', 'COW', 'ZEBRA', 'GIRAFFE', 'MONKEY', 'WOLF', 'FOX', 'OWL', 'HORSE', 'RABBIT', 'TURTLE', 'ELEPHANT'],
      frutas: ['GRAPE', 'PEAR', 'MANGO', 'KIWI', 'MELON', 'LEMON', 'CHERRY', 'BANANA', 'APPLE', 'PEACH', 'PLUM', 'COCONUT', 'ORANGE', 'LIME'],
      colores: ['RED', 'BLUE', 'GREEN', 'PINK', 'BLACK', 'WHITE', 'GRAY', 'BROWN', 'PURPLE', 'ORANGE', 'YELLOW', 'GOLD'],
      transporte: ['CAR', 'TRAIN', 'BOAT', 'PLANE', 'BIKE', 'TRUCK', 'ROCKET', 'BUS', 'TAXI', 'SHIP', 'SUBWAY', 'SCOOTER'],
      escuela: ['PENCIL', 'BOOK', 'DESK', 'RULER', 'ERASER', 'BACKPACK', 'NOTEBOOK', 'TEACHER', 'CLASS', 'PAPER', 'CRAYON', 'RECESS'],
    },
  };
  // Directions: right, down, down-right, up-right; Experto/Maestro also backwards ones.
  const DIRS = { facil: [[1, 0]], medio: [[1, 0], [0, 1]], dificil: [[1, 0], [0, 1], [1, 1]],
    experto: [[1, 0], [0, 1], [1, 1], [-1, 0], [0, -1]], maestro: [[1, 0], [0, 1], [1, 1], [1, -1], [-1, 0], [0, -1], [-1, -1], [-1, 1]] };
  function sopaPuzzle(level, lng) {
    const cfg = { facil: { n: 6, k: 4 }, medio: { n: 8, k: 5 }, dificil: { n: 9, k: 6 }, experto: { n: 10, k: 7 }, maestro: { n: 12, k: 9 } }[level];
    const theme = pickFresh('sopa-theme', Object.keys(SOPA_WORDS[lng]), 1)[0];
    const pool = SOPA_WORDS[lng][theme].filter(w => w.length <= cfg.n);
    const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', dirs = DIRS[level];
    for (let tries = 0; tries < 60; tries++) {
      const words = pickN(pool, cfg.k).sort((a, b) => b.length - a.length);
      const grid = Array(cfg.n * cfg.n).fill(''), placed = [];
      const ok = words.every(w => {
        for (let a = 0; a < 300; a++) {
          const [dx, dy] = dirs[rnd(dirs.length)], x0 = rnd(cfg.n), y0 = rnd(cfg.n);
          const xe = x0 + dx * (w.length - 1), ye = y0 + dy * (w.length - 1);
          if (xe < 0 || ye < 0 || xe >= cfg.n || ye >= cfg.n) continue;
          const cells = [...w].map((_, i) => (y0 + dy * i) * cfg.n + x0 + dx * i);
          if (cells.some((c, i) => grid[c] && grid[c] !== w[i])) continue;
          cells.forEach((c, i) => { grid[c] = w[i]; });
          placed.push({ w, cells });
          return true;
        }
        return false;
      });
      if (!ok) continue;
      for (let i = 0; i < grid.length; i++) if (!grid[i]) grid[i] = abc[rnd(26)];
      return { n: cfg.n, grid, words: placed, theme };
    }
    return null;
  }
  function sopa(level) {
    const pz = sopaPuzzle(level, lang), { n } = pz;
    const found = new Set(), t0 = Date.now();
    let start = -1;
    $('jgArea').innerHTML = head('sopa', `${t().sopaTheme(t().themes[pz.theme])} · ${t().sopaHelp}`) +
      `<div class="jg-sopa" id="jgSopa" style="--n:${n}">${pz.grid.map((ch, i) => `<div class="jg-sl" data-i="${i}">${ch}</div>`).join('')}</div>
       <div class="jg-sopa-words" id="jgSopaW"></div>`;
    const board = $('jgSopa'), cells = [...board.querySelectorAll('.jg-sl')];
    const drawWords = () => { $('jgSopaW').innerHTML = pz.words.map((p, k) => `<span class="${found.has(k) ? 'got' : ''}" style="--c:${COLORS[k % COLORS.length]}">${p.w}</span>`).join(''); };
    const cellAt = e => { const el = document.elementFromPoint(e.clientX, e.clientY); const c = el && el.closest && el.closest('.jg-sl'); return c && board.contains(c) ? +c.dataset.i : -1; };
    // Cells on the straight line from a to b (8 directions), or null.
    const line = (a, b) => {
      const ax = a % n, ay = Math.floor(a / n), bx = b % n, by = Math.floor(b / n);
      const dx = Math.sign(bx - ax), dy = Math.sign(by - ay), len = Math.max(Math.abs(bx - ax), Math.abs(by - ay));
      if (!(ax === bx || ay === by || Math.abs(bx - ax) === Math.abs(by - ay))) return null;
      return Array.from({ length: len + 1 }, (_, i) => (ay + dy * i) * n + ax + dx * i);
    };
    const tryPick = (a, b) => {
      const ln = line(a, b); if (!ln || ln.length < 2) return false;
      const key = ln.join(','), rev = ln.slice().reverse().join(',');
      const k = pz.words.findIndex((p, i) => !found.has(i) && (p.cells.join(',') === key || p.cells.join(',') === rev));
      if (k < 0) { bad(); return true; }
      found.add(k); good();
      pz.words[k].cells.forEach(c => { cells[c].classList.add('got'); cells[c].style.setProperty('--c', COLORS[k % COLORS.length]); });
      drawWords();
      if (found.size === pz.words.length) {
        const secs = Math.round((Date.now() - t0) / 1000), lim = { facil: [45, 120], medio: [70, 160], dificil: [100, 220], experto: [140, 300], maestro: [200, 420] }[level];
        finish('sopa', timeStars(secs, lim), t().sopaDone(secs));
      }
      return true;
    };
    const clearSel = () => cells.forEach(c => c.classList.remove('sel'));
    board.addEventListener('pointerdown', e => {
      const i = cellAt(e); if (i < 0) return;
      e.preventDefault();
      if (start >= 0 && start !== i) { clearSel(); tryPick(start, i); start = -1; return; }   // second tap
      start = i; clearSel(); cells[i].classList.add('sel'); beep(500, 0.04);
    });
    board.addEventListener('pointermove', e => {
      if (start < 0 || !(e.buttons & 1) && e.pointerType === 'mouse') return;
      const i = cellAt(e); if (i < 0) return;
      const ln = line(start, i); clearSel(); (ln || [start]).forEach(c => cells[c].classList.add('sel'));
    });
    board.addEventListener('pointerup', e => {
      const i = cellAt(e);
      if (start >= 0 && i >= 0 && i !== start) { clearSel(); tryPick(start, i); start = -1; }   // drag finished
    });
    drawWords();
  }

  // ── 12. Laberinto (a new maze every time; walls block the way) ──
  function makeMaze(w, h) {
    // walls[cell] = [top, right, bottom, left]; carved with an iterative backtracker.
    const walls = Array.from({ length: w * h }, () => [1, 1, 1, 1]), seen = new Set([0]), stack = [0];
    while (stack.length) {
      const c = stack[stack.length - 1], x = c % w, y = Math.floor(c / w);
      const opts = [[0, x, y - 1], [1, x + 1, y], [2, x, y + 1], [3, x - 1, y]].filter(([, nx, ny]) => nx >= 0 && ny >= 0 && nx < w && ny < h && !seen.has(ny * w + nx));
      if (!opts.length) { stack.pop(); continue; }
      const [d, nx, ny] = opts[rnd(opts.length)], n = ny * w + nx;
      walls[c][d] = 0; walls[n][(d + 2) % 4] = 0; seen.add(n); stack.push(n);
    }
    return walls;
  }
  function laberinto(level) {
    const n = { facil: 6, medio: 8, dificil: 10, experto: 13, maestro: 16 }[level];
    const lim = { facil: [25, 60], medio: [40, 90], dificil: [60, 130], experto: [90, 180], maestro: [130, 260] }[level];
    const walls = makeMaze(n, n), goal = n * n - 1, t0 = Date.now();
    let pos = 0, path = [0], won = false;
    const S = 40;   // SVG units per cell
    const wallSvg = walls.map((wl, c) => {
      const x = (c % n) * S, y = Math.floor(c / n) * S, seg = [];
      if (wl[0]) seg.push(`M${x},${y}h${S}`); if (wl[3]) seg.push(`M${x},${y}v${S}`);
      if (wl[1] && c % n === n - 1) seg.push(`M${x + S},${y}v${S}`); if (wl[2] && Math.floor(c / n) === n - 1) seg.push(`M${x},${y + S}h${S}`);
      return seg.join('');
    }).join('');
    $('jgArea').innerHTML = head('laberinto', t().mazeHelp) +
      `<div class="jg-maze" id="jgMaze"><svg viewBox="-4 -4 ${n * S + 8} ${n * S + 8}">
        <rect x="-4" y="-4" width="${n * S + 8}" height="${n * S + 8}" fill="#fffaf3"/>
        <polyline id="jgTrail" fill="none" stroke="#a78bfa" stroke-width="${S * 0.28}" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>
        <path d="${wallSvg}" stroke="#4c1d95" stroke-width="4" stroke-linecap="round" fill="none"/>
        <text id="jgGoal" x="${(n - 0.5) * S}" y="${(n - 0.5) * S + S * 0.3}" text-anchor="middle" font-size="${S * 0.75}">🥕</text>
        <text id="jgMe" text-anchor="middle" font-size="${S * 0.75}">🐰</text></svg></div>
      <div class="jg-pad4"><button type="button" data-mv="0">▲</button><div><button type="button" data-mv="3">◀</button><button type="button" data-mv="2">▼</button><button type="button" data-mv="1">▶</button></div></div>`;
    const svg = $('jgMaze').querySelector('svg'), me = $('jgMe'), trail = $('jgTrail');
    const ctr = c => [(c % n + 0.5) * S, (Math.floor(c / n) + 0.5) * S];
    const draw = () => {
      const [x, y] = ctr(pos); me.setAttribute('x', x); me.setAttribute('y', y + S * 0.3);
      trail.setAttribute('points', path.map(c => ctr(c).join(',')).join(' '));
    };
    const step = d => {
      if (won || walls[pos][d]) { if (!won) beep(180, 0.06, 'square'); return; }
      const x = pos % n, y = Math.floor(pos / n);
      const next = [(y - 1) * n + x, y * n + x + 1, (y + 1) * n + x, y * n + x - 1][d];
      if (path.length > 1 && path[path.length - 2] === next) path.pop(); else path.push(next);   // going back erases the trail
      pos = next; beep(520, 0.03); draw();
      if (pos === goal) { won = true; const secs = Math.round((Date.now() - t0) / 1000); finish('laberinto', timeStars(secs, lim), t().mazeDone(secs)); }
    };
    // Drag: move toward the cell under the finger, one open step at a time.
    const cellAt = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(svg.getScreenCTM().inverse()); const x = Math.floor(q.x / S), y = Math.floor(q.y / S); return x < 0 || y < 0 || x >= n || y >= n ? -1 : y * n + x; };
    let dragging = false;
    const follow = e => {
      const c = cellAt(e); if (c < 0 || c === pos) return;
      const dx = c % n - pos % n, dy = Math.floor(c / n) - Math.floor(pos / n);
      if (Math.abs(dx) + Math.abs(dy) !== 1) return;
      step(dy < 0 ? 0 : dx > 0 ? 1 : dy > 0 ? 2 : 3);
    };
    svg.addEventListener('pointerdown', e => { e.preventDefault(); dragging = true; follow(e); });
    svg.addEventListener('pointermove', e => { if (dragging) follow(e); });
    const up = () => { dragging = false; };
    addEventListener('pointerup', up);
    $('jgArea').querySelector('.jg-pad4').addEventListener('click', e => { const b = e.target.closest('[data-mv]'); if (b) step(+b.dataset.mv); });
    const key = e => { const d = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3 }[e.key]; if (d != null && $('jgMaze')) { e.preventDefault(); step(d); } };
    addEventListener('keydown', key);
    stopCurrent = () => { removeEventListener('keydown', key); removeEventListener('pointerup', up); };
    draw();
  }

  // ── 13. Une los puntos (the site's own dot-to-dot sheets, tapped in order) ──
  // Loads /data/printables/puntos.json and one sheet.svg; every number in the sheet is
  // paired with its nearest dot, so the game checks the order on the real sheet.
  function puntos(level) {
    const want = { facil: 'facil', medio: 'medio' }[level] || 'dificil';
    $('jgArea').innerHTML = head('puntos', t().loading) + '<div class="jg-dots" id="jgDots"></div>';
    const box = $('jgDots');
    let alive = true; stopCurrent = () => { alive = false; };
    fetch('/data/printables/puntos.json').then(r => r.json()).then(data => {
      const items = data.items.filter(i => i.diff === want && !i.href);
      const it = pickFresh('puntos-' + want, items, 1, i => i.slug)[0];
      return fetch(`/dots/${it.slug}/sheet.svg`).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }).then(svgText => ({ it, svgText }));
    }).then(({ it, svgText }) => {
      if (!alive || !$('jgDots')) return;
      box.innerHTML = svgText;
      const svg = box.querySelector('svg');
      const C = [...svg.querySelectorAll('circle')].map(c => ({ el: c, x: +c.getAttribute('cx'), y: +c.getAttribute('cy') }));
      const nums = [...svg.querySelectorAll('text')].filter(x => /^\d+$/.test(x.textContent.trim()))
        .map(x => ({ n: +x.textContent.trim(), x: +x.getAttribute('x'), y: +x.getAttribute('y') }));
      const N = Math.max(...nums.map(x => x.n));
      const dot = {};
      // The generator writes dot k as the k-th circle (true for all 100 sheets); fall back to
      // the nearest circle only if the counts don't match.
      if (C.length === nums.length && nums.every((m, i) => m.n === i + 1)) nums.forEach((m, i) => { dot[m.n] = C[i]; });
      else nums.forEach(m => { let best = null, bd = 1e9; C.forEach(c => { const d = Math.hypot(c.x - m.x, c.y - m.y); if (d < bd) { bd = d; best = c; } }); dot[m.n] = best; });
      if (!N || !dot[1]) throw new Error('no dots');
      // Show only the drawing area (not the page header).
      const xs = C.map(c => c.x), ys = C.map(c => c.y), m = 50;
      const minX = Math.min(...xs) - m, minY = Math.min(...ys) - m;
      svg.setAttribute('viewBox', `${minX} ${minY} ${Math.max(...xs) + m - minX} ${Math.max(...ys) + m - minY}`);
      svg.removeAttribute('width'); svg.removeAttribute('height');
      const NS = 'http://www.w3.org/2000/svg', lines = document.createElementNS(NS, 'g');
      svg.appendChild(lines);
      let next = 1, mistakes = 0;
      const info = () => { $('jgInfo').textContent = `${t().dotsHelp(N)} · ${t().dotsNext(next)}`; };
      const mark = k => { dot[k].el.setAttribute('fill', '#7c3aed'); dot[k].el.setAttribute('r', '10'); };
      mark(1); next = 2; info();
      svg.addEventListener('pointerdown', e => {
        if (next > N) return;
        const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
        const q = p.matrixTransform(svg.getScreenCTM().inverse());
        let hit = null, hd = 30;
        for (let k = 1; k <= N; k++) { const d = dot[k] && Math.hypot(dot[k].x - q.x, dot[k].y - q.y); if (d != null && d < hd) { hd = d; hit = k; } }
        if (hit == null || hit < next) return;
        if (hit !== next) { mistakes++; bad(); return; }
        const a = dot[next - 1], b = dot[next], ln = document.createElementNS(NS, 'line');
        ln.setAttribute('x1', a.x); ln.setAttribute('y1', a.y); ln.setAttribute('x2', b.x); ln.setAttribute('y2', b.y);
        ln.setAttribute('stroke', '#7c3aed'); ln.setAttribute('stroke-width', '5'); ln.setAttribute('stroke-linecap', 'round');
        lines.appendChild(ln); mark(next); beep(400 + next * 8, 0.05);
        next++;
        if (next > N) {
          const name = lang === 'es' ? it.title_es : it.title_en;
          finish('puntos', mistakes === 0 ? 3 : mistakes <= 3 ? 2 : 1, t().dotsDone(name.toLowerCase(), mistakes));
        } else info();
      });
    }).catch(() => { if (alive && $('jgDots')) { box.innerHTML = `<p class="jg-ask">${t().dotsOffline}</p>`; $('jgInfo').textContent = ''; } });
  }

  // ── 14. Busca las diferencias (same idea as the printable sheets) ──
  const DIF_SHAPES = ['circle', 'square', 'triangle', 'star', 'heart'];
  function shapeSvg({ x, y, s, c }, r) {
    const st = `fill="${c}" stroke="#1f2937" stroke-width="3" stroke-linejoin="round"`;
    if (s === 'circle') return `<circle cx="${x}" cy="${y}" r="${r}" ${st}/>`;
    if (s === 'square') return `<rect x="${x - r * 0.85}" y="${y - r * 0.85}" width="${r * 1.7}" height="${r * 1.7}" rx="6" ${st}/>`;
    if (s === 'triangle') return `<polygon points="${x},${y - r} ${x + r * 0.95},${y + r * 0.75} ${x - r * 0.95},${y + r * 0.75}" ${st}/>`;
    if (s === 'star') { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; p.push(`${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`); } return `<polygon points="${p.join(' ')}" ${st}/>`; }
    const k = r / 30;
    return `<path d="M ${x} ${y + 24 * k} C ${x - 40 * k} ${y - 4 * k} ${x - 26 * k} ${y - 34 * k} ${x} ${y - 14 * k} C ${x + 26 * k} ${y - 34 * k} ${x + 40 * k} ${y - 4 * k} ${x} ${y + 24 * k} Z" ${st}/>`;
  }
  function difScene(level) {
    const cfg = { facil: { items: 8, diffs: 3, r: 34 }, medio: { items: 12, diffs: 5, r: 29 }, dificil: { items: 16, diffs: 7, r: 25 }, experto: { items: 18, diffs: 8, r: 23 }, maestro: { items: 22, diffs: 10, r: 21 } }[level];
    const PW = 600, PH = 340, R = cfg.r;
    for (;;) {
      const items = [];
      for (let tries = 0; items.length < cfg.items && tries < 4000; tries++) {
        const x = R + 14 + rnd(PW - 2 * R - 28), y = R + 14 + rnd(PH - 2 * R - 28);
        if (items.some(o => Math.hypot(o.x - x, o.y - y) < R * 2.5)) continue;
        items.push({ x, y, s: DIF_SHAPES[rnd(DIF_SHAPES.length)], c: COLORS[rnd(8)] });
      }
      if (items.length < cfg.items) continue;
      const picks = pickN([...items.keys()], cfg.diffs), changed = items.map(o => ({ ...o }));
      picks.forEach((i, k) => {
        const kind = k === 0 ? 1 : rnd(3);
        if (kind === 0) { let c; do c = COLORS[rnd(8)]; while (c === items[i].c); changed[i].c = c; }
        else if (kind === 1) changed[i].gone = true;
        else { let s; do s = DIF_SHAPES[rnd(5)]; while (s === items[i].s); changed[i].s = s; }
      });
      return { cfg, items, changed, picks, PW, PH };
    }
  }
  function diferencias(level) {
    const sc = difScene(level), { cfg, PW, PH } = sc, found = new Set(), t0 = Date.now();
    let misses = 0;
    const panel = (list, id) => `<svg id="${id}" class="jg-difp" viewBox="0 0 ${PW} ${PH}"><rect width="${PW}" height="${PH}" rx="18" fill="#fffaf3" stroke="#4c1d95" stroke-width="4"/>${list.filter(o => !o.gone).map(o => shapeSvg(o, cfg.r)).join('')}<g class="marks"></g></svg>`;
    $('jgArea').innerHTML = head('diferencias', t().difHelp(cfg.diffs)) +
      `<div class="jg-dif">${panel(sc.items, 'jgDifA')}<div class="jg-ask" id="jgDifN">${t().difFound(0, cfg.diffs)}</div>${panel(sc.changed, 'jgDifB')}</div>`;
    const B = $('jgDifB');
    const ring = (svg, x, y, col) => svg.querySelector('.marks').insertAdjacentHTML('beforeend', `<circle cx="${x}" cy="${y}" r="${cfg.r * 1.5}" fill="none" stroke="${col}" stroke-width="5"/>`);
    B.addEventListener('pointerdown', e => {
      if (found.size === cfg.diffs) return;
      const p = B.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
      const q = p.matrixTransform(B.getScreenCTM().inverse());
      const k = sc.picks.find(i => !found.has(i) && Math.hypot(sc.items[i].x - q.x, sc.items[i].y - q.y) < cfg.r * 1.6);
      if (k == null) {
        misses++; bad();
        const x = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        x.setAttribute('x', q.x); x.setAttribute('y', q.y + 10); x.setAttribute('text-anchor', 'middle'); x.setAttribute('font-size', '30'); x.textContent = '✖';
        x.setAttribute('fill', '#ef4444'); B.querySelector('.marks').appendChild(x); setTimeout(() => x.remove(), 600);
        return;
      }
      found.add(k); good();
      ring(B, sc.items[k].x, sc.items[k].y, '#16a34a'); ring($('jgDifA'), sc.items[k].x, sc.items[k].y, '#16a34a');
      $('jgDifN').textContent = t().difFound(found.size, cfg.diffs);
      if (found.size === cfg.diffs) finish('diferencias', misses <= 1 ? 3 : misses <= 4 ? 2 : 1, t().difDone(misses));
    });
  }

  // ── 15. Resuelve la hoja (counting and operations to type in and check) ──
  const COUNT_EMO = ['🍎', '⭐', '🐟', '🎈', '🚗', '🌸', '🐞', '⚽', '🍓', '🐥'];
  function sheetProblem(level) {
    if (level === 'facil') { const k = 1 + rnd(10), e = COUNT_EMO[rnd(COUNT_EMO.length)]; return { q: `<span class="jg-cnt">${e.repeat(k)}</span><small>${t().howMany}</small>`, a: k }; }
    if (level === 'medio') {
      if (rnd(2)) { const a = 1 + rnd(10), b = 1 + rnd(10); return { q: `${a} + ${b} =`, a: a + b }; }
      const a = 5 + rnd(15), b = rnd(a + 1); return { q: `${a} − ${b} =`, a: a - b };
    }
    if (level === 'dificil') {
      if (rnd(2)) { const a = 10 + rnd(80), b = 5 + rnd(50); return { q: `${a} + ${b} =`, a: a + b }; }
      const a = 30 + rnd(70), b = 5 + rnd(a - 10); return { q: `${a} − ${b} =`, a: a - b };
    }
    if (level === 'experto') {
      const k = rnd(3);
      if (k === 0) { const a = 2 + rnd(9), b = 2 + rnd(9); return { q: `${a} × ${b} =`, a: a * b }; }
      if (k === 1) { const a = 10 + rnd(40), c = a + 5 + rnd(40); return { q: `${a} + ? = ${c}`, a: c - a }; }
      const b = 2 + rnd(9), ans = 2 + rnd(9); return { q: `${b * ans} ÷ ${b} =`, a: ans };
    }
    const k = rnd(3);
    if (k === 0) { const a = 12 + rnd(40), b = 2 + rnd(8); return { q: `${a} × ${b} =`, a: a * b }; }
    if (k === 1) { const a = 3 + rnd(9), ans = 3 + rnd(9); return { q: `${a} × ? = ${a * ans}`, a: ans }; }
    const x = 2 + rnd(8), y = 2 + rnd(8), z = 1 + rnd(20); return { q: `${x} × ${y} + ${z} =`, a: x * y + z };
  }
  function cuenta(level) {
    const N = 6, probs = Array.from({ length: N }, () => sheetProblem(level)), vals = Array(N).fill(''), ok = Array(N).fill(false);
    let sel = 0, tries = 0;
    $('jgArea').innerHTML = head('cuenta', t().sheetHelp) +
      `<div class="jg-sheet" id="jgSheet">${probs.map((p, i) => `<button type="button" class="jg-prob" data-i="${i}"><span class="jg-pq">${p.q}</span><b class="jg-ans" id="jgAns${i}"></b></button>`).join('')}</div>
       <div class="jg-keys jg-num">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map(k => `<button type="button" class="jg-key" data-k="${k}">${k}</button>`).join('')}<button type="button" class="jg-key jg-check" data-k="ok">${t().check}</button></div>
       <div class="jg-ask" id="jgSheetMsg"></div>`;
    const paint = () => probs.forEach((_, i) => {
      const b = $('jgSheet').children[i];
      b.classList.toggle('sel', i === sel && !ok[i]); $('jgAns' + i).textContent = vals[i] || '?';
    });
    $('jgSheet').addEventListener('click', e => { const b = e.target.closest('.jg-prob'); if (!b || ok[+b.dataset.i]) return; sel = +b.dataset.i; b.classList.remove('no'); paint(); });
    $('jgArea').querySelector('.jg-num').addEventListener('click', e => {
      const b = e.target.closest('[data-k]'); if (!b) return;
      const k = b.dataset.k;
      if (k === 'ok') {
        tries++;
        let wrong = 0;
        probs.forEach((p, i) => { const el = $('jgSheet').children[i]; if (ok[i]) return; if (+vals[i] === p.a && vals[i] !== '') { ok[i] = true; el.classList.add('ok'); el.classList.remove('no', 'sel'); } else { wrong++; el.classList.add('no'); } });
        if (!wrong) { good(); finish('cuenta', tries === 1 ? 3 : tries === 2 ? 2 : 1, t().sheetDone(tries)); return; }
        bad(); $('jgSheetMsg').textContent = t().sheetFix(wrong);
        sel = ok.indexOf(false); paint(); return;
      }
      if (ok[sel]) return;
      if (k === '⌫') vals[sel] = vals[sel].slice(0, -1); else if (vals[sel].length < 4) vals[sel] += k;
      $('jgSheet').children[sel].classList.remove('no'); beep(600, 0.03); paint();
    });
    paint();
  }

  const GAMES = { memo, sigue, sudoku, simon, falta, calculo, palabra, intruso, colores, formas, sopa, laberinto, puntos, diferencias, cuenta };

  document.addEventListener('click', e => {
    const gb = e.target.closest('[data-grado]');
    if (gb) { grado = gb.dataset.grado; set('ck_grado', grado); state.level = GRADE_LEVEL[grado] || 'facil'; menu(); return; }
    if (e.target.closest('[data-reto]')) { const h = retoHoy(); start(h.game, h.level); return; }
    const c = e.target.closest('[data-game]'); if (c) { start(c.dataset.game); return; }
    const l = e.target.closest('[data-level]');
    if (l && l.dataset.locked) { $('jgInfo').textContent = t().locked(t().levels[LEVELS[LEVELS.indexOf(l.dataset.level) - 1]]); bad(); return; }
    if (l) { start(state.game, l.dataset.level); return; }
    const sh = e.target.closest('[data-share]'); if (sh) { share(+sh.dataset.share); return; }
    const a = e.target.closest('[data-act]'); if (!a) return;
    if (a.dataset.act === 'menu') menu();
    if (a.dataset.act === 'again') start(state.game);
    if (a.dataset.act === 'album' && window.ckAlbum) ckAlbum.open();
  });

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-es]').forEach(el => { el.textContent = el.dataset[lang]; });
    if (state.game) start(state.game); else menu();
  }
  // ck-nav.js calls setLang() when ES/EN is pressed in the shared bar.
  window.setLang = l => { lang = l === 'en' ? 'en' : 'es'; applyLang(); };

  window.ckJuegos = { start, menu, _t: { LEVELS, pickFresh, unlocked, sopaPuzzle, makeMaze, difScene, sheetProblem, retoHoy, retoState, retoCheck, fullGrid, makeQuestion, SUDOKU, makeSum, GROUPS, WORDS, linkPuzzle, shapePuzzle } };
  applyLang();
  (function deepLink() {
    const q = new URLSearchParams(location.search);
    const g = q.get('grado'), game = q.get('juego'), lv = q.get('nivel');
    if (GRADE_LEVEL[g]) { grado = g; set('ck_grado', g); state.level = GRADE_LEVEL[g]; }
    if (LEVELS.includes(lv)) state.level = lv;
    if (GAMES[game]) { start(game); $('jgArea').scrollIntoView({ block: 'start' }); }
    else if (g) menu();
  })();
})();
