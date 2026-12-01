'use strict';
// printables/gen-emociones.js — "Emociones", in Spanish and English: social-emotional
// worksheets for every habits & emotions goal in printables/grados.js (feelings,
// sharing, routines, class rules, conflicts, teamwork, growth mindset, responsibility,
// organization, empathy, study habits, goals, frustration, time and screens), built
// from printables/textos/emociones.js. 15+ sheets per goal.
// Run: node printables/gen-emociones.js --write

const L = require('./lib');
const Y = require('./layouts');
const E = require('./textos/emociones');
const { stacked } = require('./gen-lectura');
const { BODY_TOP, W } = L;

const li = lang => (lang === 'en' ? 1 : 0);
function pickBalanced(pool, nCols, n, r) {
  const byCol = [...Array(nCols)].map((_, k) => L.shuffle(pool.filter(p => p[3] === k), r));
  const out = [];
  for (let round = 0; out.length < n && round < 20; round++) for (const col of byCol) if (col[round] && out.length < n) out.push(col[round]);
  return out;
}
const sortSheet = (key, lang, n = 8) => (r, answer) => {
  const S = E.SORTS[key], i = li(lang);
  return Y.sortTable(S.cols.map(c => [c[0], c[1 + i]]), pickBalanced(S.pool, S.cols.length, n, r).map(p => [p[0], p[1 + i], p[3]]), r, answer);
};
const situationSheet = (key, lang, n = 4) => (r, answer) => {
  const S = E.SITUATIONS[key], i = li(lang);
  return Y.situations(L.shuffle(S.list, r).slice(0, n).map(s => ({ emoji: s[0], text: s[1 + i], q: S.q[i], ans: s[3 + i] })), answer);
};
const facesSheet = lang => (r, answer) => Y.matchLines(L.shuffle(E.FEELINGS, r).slice(0, 5).map(f => [f[0], '', '', f[1 + li(lang)]]), r, answer);
const feelSheet = lang => (r, answer) => Y.circleRows(L.shuffle(E.FEEL_SITUATIONS, r).slice(0, 6).map(s => ({ emoji: s[0], text: s[1 + li(lang)], opts: s[3], ans: s[4] })), answer);
const growthSheet = lang => (r, answer) => {
  const i = li(lang), opts = i ? ['Fixed', 'Growth'] : ['Fijo', 'Crece'];
  return Y.circleRows(L.shuffle(E.GROWTH, r).slice(0, 7).map(g => ({ emoji: g[0], text: g[1 + i], opts, ans: g[3] ? 1 : 0 })), answer, { optSize: 22 });
};
const routineSheet = lang => (r, answer) => Y.orderBoxes(L.shuffle(E.ROUTINES, r).slice(0, 2).map(x => ({ title: x[lang], steps: x.steps.map(s => [s[0], s[1 + li(lang)]]) })), r, answer);
function organizer(def, prompt, lang) {
  const i = li(lang);
  const head = `<rect x="40" y="${BODY_TOP + 10}" width="${W - 80}" height="46" rx="12" fill="#fff1f2" stroke="#fda4af" stroke-width="2"/>` +
    Y.txt(60, BODY_TOP + 41, `${i ? 'For' : 'Para'}: ${prompt[i]}`, { size: 21, weight: 900, color: '#9f1239' });
  return head + stacked(def.boxes.map(b => [b[i], b[2], b[3]]), { top: BODY_TOP + 70 });
}

function build() {
  const items = [];
  const mk = (slug, t, diff, age, ins, fn, tip, hasAnswer = true) => {
    const seed = L.seedOf('emociones:' + slug), out = {};
    for (const lang of ['es', 'en']) {
      const i = li(lang), f = fn(lang), q = f(L.rng(seed), false), a = hasAnswer ? f(L.rng(seed), true) : null;
      if (a && JSON.stringify(q.answers) !== JSON.stringify(a.answers)) throw new Error(`${slug} (${lang}): answer key differs`);
      const common = { cat: 'emociones', title: t[i], diff, lang };
      out[lang] = { sheet: L.sheet({ ...common, instruction: ins[i], body: q.body }), answer: a ? L.sheet({ ...common, instruction: i ? 'Suggested answers' : 'Respuestas sugeridas', body: a.body, answer: true }) : undefined };
    }
    items.push({ slug, title_es: t[0], title_en: t[1], diff, age,
      desc_es: `${t[0]}: ficha de emociones y valores para imprimir gratis, en español e inglés, para niños de ${age} años.`,
      desc_en: `${t[1]}: free printable social-emotional worksheet in English and Spanish for kids aged ${age}.`,
      tip_es: tip[0], tip_en: tip[1], sheet: out.es.sheet, answer: out.es.answer, sheet_en: out.en.sheet, answer_en: out.en.answer });
  };
  const many = (n, base, t, diff, age, ins, fn, tip) => { for (let k = 1; k <= n; k++) mk(`${base}-${k}`, [`${t[0]} · Hoja ${k}`, `${t[1]} · Sheet ${k}`], diff, age, ins, fn, tip); };
  const SORT_INS = ['¿Está bien o no? Escribe el número en su columna', 'Good choice or not? Write each number in its column'];

  many(6, 'caras-emociones', ['¿Cómo se siente? Caras', 'Feelings Faces'], 'facil', '3-5', ['Une cada cara con el nombre de su emoción', 'Match each face to its feeling'], facesSheet,
    ['Hagan las caras frente a un espejo y adivinen la emoción del otro.', 'Make the faces in a mirror and guess each other’s feeling.']);
  many(8, 'emociones-situaciones', ['¿Cómo te sentirías?', 'How Would You Feel?'], 'facil', '4-6', ['Encierra la cara que muestra cómo te sentirías', 'Circle the face that shows how you would feel'], feelSheet,
    ['No hay emociones malas: lo importante es qué hacemos con ellas.', 'There are no bad feelings: what matters is what we do with them.']);
  many(15, 'compartir-turnos', ['Compartir y esperar turno', 'Sharing and Taking Turns'], 'facil', '3-5', SORT_INS, l => sortSheet('compartir', l),
    ['Jueguen un juego de mesa y practiquen decir "es tu turno".', 'Play a board game and practice saying "your turn".']);
  many(12, 'rutinas', ['Mis rutinas', 'My Routines'], 'facil', '3-5', ['Numera del 1 al 4 en el orden correcto', 'Number 1 to 4 in the right order'], routineSheet,
    ['Hagan un cartel con dibujos de la rutina y péguenlo donde se vea.', 'Make a picture chart of the routine and hang it where they can see it.']);
  many(15, 'reglas-salon', ['Las reglas del salón', 'Classroom Rules'], 'facil', '4-6', SORT_INS, l => sortSheet('reglas-salon', l),
    ['Pregúntale por qué existe cada regla: así la entiende y la cumple.', 'Ask why each rule exists: understanding helps them follow it.']);
  many(15, 'resolver-conflictos', ['Resolver conflictos', 'Solving Conflicts'], 'medio', '4-6', ['Para, respira, habla y busca una solución', 'Stop, breathe, talk and find a solution'], l => situationSheet('conflictos', l),
    ['Practiquen: 1) para y respira, 2) di cómo te sientes, 3) escucha, 4) busquen una solución.', 'Practice: stop and breathe, say how you feel, listen, find a solution.']);
  many(15, 'trabajo-en-equipo', ['Trabajo en equipo', 'Teamwork'], 'facil', '4-6', ['¿Ayuda al equipo? Escribe el número en su columna', 'Does it help the team? Write each number in its column'], l => sortSheet('equipo', l),
    ['Armen juntos un rompecabezas o una torre y repartan tareas.', 'Build a puzzle or tower together and split the jobs.']);
  many(8, 'expresar-emociones', ['Digo lo que siento', 'I Say How I Feel'], 'medio', '6-8', ['Escribe cómo te sentirías y por qué', 'Write how you would feel and why'], l => situationSheet('expresar', l),
    ['Modela tú también: "Me siento cansado porque trabajé mucho hoy".', 'Model it yourself: "I feel tired because I worked hard today."']);
  many(8, 'mentalidad-crecimiento', ['Todavía no: mentalidad de crecimiento', 'Not Yet: Growth Mindset'], 'medio', '6-8', ['¿Es una frase fija o una frase que crece? Encierra', 'Is it a fixed or a growth thought? Circle'], growthSheet,
    ['Agrega la palabra "todavía" cuando tu hijo diga "no puedo".', 'Add the word "yet" when your child says "I can’t".']);
  many(7, 'intentar-de-nuevo', ['Intentar de nuevo', 'Try Again'], 'medio', '6-8', ['Cambia cada pensamiento por uno que te ayude', 'Change each thought into a helpful one'], l => situationSheet('intentar-de-nuevo', l),
    ['Cuéntale algo que te costó aprender y cómo lo lograste.', 'Tell them about something that was hard for you to learn and how you did it.']);
  many(13, 'responsabilidades', ['Soy responsable', 'I Am Responsible'], 'medio', '6-8', ['¿Es responsable? Escribe el número en su columna', 'Is it responsible? Write each number in its column'], l => sortSheet('responsabilidades', l),
    ['Den a tu hijo una tarea fija en casa y reconozcan cuando la cumpla.', 'Give your child a regular chore and notice when they do it.']);
  many(13, 'organizacion', ['Me organizo', 'Getting Organized'], 'medio', '6-8', ['¿Organizado o desorganizado? Escribe el número', 'Organized or not? Write each number in its column'], l => sortSheet('organizacion', l),
    ['Revisen juntos la mochila el domingo en la noche.', 'Check the backpack together on Sunday night.']);
  many(15, 'empatia', ['Empatía: ponerse en su lugar', 'Empathy'], 'medio', '6-8', ['¿Cómo se siente y qué puedes hacer?', 'How do they feel and what can you do?'], l => situationSheet('empatia', l),
    ['Al leer cuentos, pregúntale cómo se siente cada personaje y por qué.', 'When reading stories, ask how each character feels and why.']);
  many(10, 'habitos-estudio', ['Hábitos de estudio', 'Study Habits'], 'medio', '8-12', ['¿Buen o mal hábito? Escribe el número en su columna', 'Good or bad habit? Write each number in its column'], l => sortSheet('habitos-estudio', l),
    ['Preparen juntos un rincón de estudio tranquilo y sin pantallas.', 'Set up a quiet, screen-free study corner together.']);
  many(8, 'decisiones-tareas', ['Primero lo primero', 'First Things First'], 'dificil', '9-12', ['¿Qué deberías hacer primero? ¿Por qué?', 'What should you do first? Why?'], l => situationSheet('decisiones-tareas', l),
    ['Reconoce cuando haga algo sin que se lo recuerdes: eso crea el hábito.', 'Praise them when they do something without a reminder: that builds the habit.']);
  many(5, 'frustracion-estrategias', ['¿Qué me ayuda cuando me frustro?', 'What Helps When I’m Frustrated?'], 'dificil', '8-12', ['¿Me ayuda o no? Escribe el número en su columna', 'Does it help? Write each number in its column'], l => sortSheet('frustracion', l),
    ['Elijan juntos 3 estrategias y practíquenlas cuando estén tranquilos.', 'Pick 3 strategies together and practice them while calm.']);
  many(4, 'frustracion-situaciones', ['Cuando algo no me sale', 'When Things Go Wrong'], 'dificil', '8-12', ['¿Qué puedes hacer para calmarte?', 'What can you do to calm down?'], l => situationSheet('frustracion', l),
    ['Cuéntale una vez que tú te frustraste y qué hiciste.', 'Tell them about a time you got frustrated and what you did.']);
  many(8, 'manejo-del-tiempo', ['Uso bien mi tiempo', 'Managing My Time'], 'dificil', '9-12', ['¿Buen uso del tiempo o no? Escribe el número', 'Good use of time or not? Write each number in its column'], l => sortSheet('tiempo', l),
    ['Usen un temporizador para tareas y descansos.', 'Use a timer for work and breaks.']);
  many(8, 'pantallas-saludables', ['Uso responsable de pantallas', 'Healthy Screen Use'], 'dificil', '9-12', ['¿Hábito sano o no? Escribe el número en su columna', 'Healthy habit or not? Write each number in its column'], l => sortSheet('pantallas', l),
    ['Revisen juntos cuánto tiempo pasan frente a pantallas en un día normal.', 'Check together how much screen time you have on a normal day.']);
  many(4, 'ciudadania-digital', ['Seguridad en internet', 'Online Safety'], 'dificil', '9-12', ['¿Qué es lo correcto hacer?', 'What is the right thing to do?'], l => situationSheet('ciudadania-digital', l),
    ['Acuerden con quién hablar si algo en internet les incomoda.', 'Agree on who to talk to if something online feels wrong.']);
  const ORG_META = { 'plan-para-calmarme': ['medio', '6-8'], 'termometro-frustracion': ['dificil', '8-12'], 'diario-emociones': ['facil', '6-8'], 'mis-metas': ['medio', '8-12'], 'plan-de-estudio': ['medio', '8-12'],
    'horario-semanal': ['dificil', '9-12'], 'lista-pendientes': ['dificil', '9-12'], 'acuerdo-pantallas': ['dificil', '9-12'] };
  const ORG_TIP = ['Llénenlo juntos la primera vez y pónganlo donde se vea.', 'Fill it in together the first time and hang it where it can be seen.'];
  for (const [key, def] of Object.entries(E.ORGS)) {
    def.prompts.forEach((pr, k) => mk(`${key}-${k + 1}`, [`${def.t[0]}: ${pr[0]}`, `${def.t[1]}: ${pr[1]}`], ORG_META[key][0], ORG_META[key][1], def.ins, l => () => ({ body: organizer(def, pr, l), answers: [] }), ORG_TIP, false));
  }
  return items;
}

if (require.main === module) {
  const items = build();
  console.log(`${items.length} fichas de emociones (es + en)`);
  if (process.argv.includes('--write')) L.writeCategory('emociones', items);
}
module.exports = { build };
