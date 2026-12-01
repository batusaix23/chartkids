'use strict';
// printables/gen-emociones.js — "Emociones": social-emotional worksheets for the
// habits & emotions goals in printables/grados.js: naming feelings, sharing and taking
// turns, solving conflicts, teamwork, trying again (growth mindset), empathy,
// handling frustration and healthy screen use. Answer keys where there is one answer.
// Run: node printables/gen-emociones.js --write

const L = require('./lib');
const Y = require('./layouts');
const { stacked } = require('./gen-lectura');

const FEELINGS = [['😀', 'feliz'], ['😢', 'triste'], ['😠', 'enojado'], ['😨', 'asustado'], ['😲', 'sorprendido'], ['😴', 'cansado'], ['😳', 'avergonzado'], ['🤩', 'emocionado']];
const FEEL_SITUATIONS = [
  { emoji: '🎂', text: 'Es tu cumpleaños y llegan tus amigos.', opts: ['😀', '😢', '😠'], ans: 0 },
  { emoji: '🍦', text: 'Se te cae el helado al piso.', opts: ['🤩', '😢', '😴'], ans: 1 },
  { emoji: '⛈️', text: 'Hay truenos muy fuertes en la noche.', opts: ['😨', '😀', '😴'], ans: 0 },
  { emoji: '🧸', text: 'Alguien te quita tu juguete sin pedirlo.', opts: ['😀', '🤩', '😠'], ans: 2 },
  { emoji: '🎁', text: 'Recibes un regalo que no esperabas.', opts: ['😢', '😲', '😠'], ans: 1 },
  { emoji: '🏃', text: 'Jugaste todo el día en el parque.', opts: ['😴', '😨', '😠'], ans: 0 },
  { emoji: '🐶', text: 'Tu perrito se perdió.', opts: ['😀', '😢', '😴'], ans: 1 },
  { emoji: '🎢', text: 'Mañana vas a ir a la feria.', opts: ['🤩', '😢', '😠'], ans: 0 },
  { emoji: '🎤', text: 'Te equivocas al cantar frente a todos.', opts: ['😳', '🤩', '😴'], ans: 0 },
  { emoji: '🌟', text: 'Tu maestra te felicita por tu trabajo.', opts: ['😠', '😀', '😨'], ans: 1 },
];
const SHARE = [['🤝', 'Prestar mi juguete', 0], ['⏳', 'Esperar mi turno', 0], ['🙋', 'Pedir "¿me prestas?"', 0], ['🎲', 'Jugar por turnos', 0], ['🍪', 'Compartir mi galleta', 0], ['🙏', 'Decir gracias', 0],
  ['😤', 'Arrebatar un juguete', 1], ['🗣️', 'Gritar para ser primero', 1], ['🙅', 'No dejar jugar a otros', 1], ['🚫', 'Empujar en la fila', 1], ['😾', 'Esconder los juguetes', 1], ['💢', 'Romper el juego de otro', 1]];
const TEAM = [['👂', 'Escucho las ideas de otros', 0], ['🤲', 'Ayudo a un compañero', 0], ['🗳️', 'Decidimos juntos', 0], ['🔄', 'Tomamos turnos para hablar', 0], ['🙌', 'Celebramos el trabajo de todos', 0], ['❓', 'Pido ayuda si la necesito', 0],
  ['🙉', 'No escucho a nadie', 1], ['🧍', 'Hago todo yo solo', 1], ['😒', 'Me burlo de una idea', 1], ['🛑', 'Me rindo y me voy', 1], ['👑', 'Siempre quiero mandar', 1], ['🤐', 'No ayudo en nada', 1]];
const CONFLICTS = [
  { emoji: '⚽', text: 'Tú y tu hermano quieren el mismo balón al mismo tiempo.', q: '¿Cómo lo pueden resolver?', ans: 'Ejemplo: jugar juntos, tomar turnos de 10 minutos o elegir otro juego.' },
  { emoji: '🖍️', text: 'Una amiga rayó tu dibujo sin querer.', q: '¿Qué le puedes decir con calma?', ans: 'Ejemplo: "Me siento triste porque rayaste mi dibujo. ¿Me ayudas a arreglarlo?"' },
  { emoji: '🎮', text: 'Tu primo no te deja jugar el videojuego.', q: '¿Qué puedes hacer en lugar de gritar?', ans: 'Ejemplo: respirar, pedirle un turno o pedir ayuda a un adulto.' },
  { emoji: '🏃', text: 'En el recreo, dos compañeros quieren ser el capitán.', q: '¿Qué solución justa propones?', ans: 'Ejemplo: echar volados, turnarse cada partido o votar.' },
  { emoji: '📚', text: 'Tu compañero de equipo no hace su parte del trabajo.', q: '¿Cómo se lo dices de forma amable?', ans: 'Ejemplo: "Necesitamos tu parte. ¿Qué te gustaría hacer? ¿Te ayudo a empezar?"' },
  { emoji: '🍕', text: 'Queda una sola rebanada de pizza y la quieren dos personas.', q: '¿Qué pueden hacer?', ans: 'Ejemplo: partirla a la mitad o que la tome quien no ha comido.' },
];
const GROWTH = [
  { emoji: '😣', text: '"No puedo hacerlo."', opts: ['Fijo', 'Crece'], ans: 0 }, { emoji: '💪', text: '"Todavía no puedo, pero voy a practicar."', opts: ['Fijo', 'Crece'], ans: 1 },
  { emoji: '😤', text: '"Esto es demasiado difícil, me rindo."', opts: ['Fijo', 'Crece'], ans: 0 }, { emoji: '🧠', text: '"Los errores me ayudan a aprender."', opts: ['Fijo', 'Crece'], ans: 1 },
  { emoji: '🙄', text: '"Soy malo para las matemáticas."', opts: ['Fijo', 'Crece'], ans: 0 }, { emoji: '🔁', text: '"Voy a intentar otra estrategia."', opts: ['Fijo', 'Crece'], ans: 1 },
  { emoji: '😔', text: '"Ella es más lista, yo nunca podré."', opts: ['Fijo', 'Crece'], ans: 0 }, { emoji: '🌱', text: '"Si sigo practicando, voy a mejorar."', opts: ['Fijo', 'Crece'], ans: 1 },
  { emoji: '😑', text: '"Ya está bien así, no lo reviso."', opts: ['Fijo', 'Crece'], ans: 0 }, { emoji: '🙋', text: '"Voy a pedir ayuda para entenderlo."', opts: ['Fijo', 'Crece'], ans: 1 },
];
const GROWTH_REWRITE = [
  { emoji: '😣', text: 'Piensas: "No sé leer esta palabra."', q: 'Cámbialo por una frase que crece:', ans: '"Todavía no sé leerla; la voy a separar en sílabas."' },
  { emoji: '🚲', text: 'Piensas: "Nunca voy a aprender a andar en bici."', q: 'Cámbialo por una frase que crece:', ans: '"Si practico un poco cada día, voy a lograrlo."' },
  { emoji: '✖️', text: 'Piensas: "Me equivoqué, soy un desastre."', q: 'Cámbialo por una frase que crece:', ans: '"Me equivoqué y puedo aprender de este error."' },
  { emoji: '🎹', text: 'Piensas: "Esta canción es imposible."', q: 'Cámbialo por una frase que crece:', ans: '"Voy a practicarla por partes, poco a poco."' },
  { emoji: '📝', text: 'Piensas: "Saqué mala calificación, no sirvo para esto."', q: 'Cámbialo por una frase que crece:', ans: '"Voy a revisar qué falló y estudiar de otra forma."' },
];
const EMPATHY = [
  { emoji: '🧒', text: 'Un niño nuevo come solo en el recreo.', q: '¿Cómo se siente? ¿Qué puedes hacer?', ans: 'Se siente solo. Puedo invitarlo a comer o a jugar conmigo.' },
  { emoji: '🤕', text: 'Tu amiga se cayó y se raspó la rodilla.', q: '¿Cómo se siente? ¿Qué puedes hacer?', ans: 'Le duele y está asustada. Puedo preguntarle si está bien y avisar a un adulto.' },
  { emoji: '😞', text: 'Tu hermano perdió en su partido de futbol.', q: '¿Cómo se siente? ¿Qué puedes hacer?', ans: 'Está triste. Puedo decirle que jugó bien y acompañarlo.' },
  { emoji: '👵', text: 'Tu abuela lleva muchas bolsas del mercado.', q: '¿Cómo se siente? ¿Qué puedes hacer?', ans: 'Está cansada. Puedo ayudarle a cargar las bolsas.' },
  { emoji: '😢', text: 'Se burlaron de un compañero por su ropa.', q: '¿Cómo se siente? ¿Qué puedes hacer?', ans: 'Se siente mal y avergonzado. Puedo defenderlo con respeto y avisar a la maestra.' },
  { emoji: '🐱', text: 'La mascota de tu vecina está enferma.', q: '¿Cómo se siente? ¿Qué puedes hacer?', ans: 'Está preocupada. Puedo preguntarle cómo sigue y hacerle un dibujo.' },
];
const SCREENS = [['📚', 'Leer un libro antes de dormir', 0], ['⏰', 'Usar un temporizador', 0], ['🚶', 'Hacer pausas para moverme', 0], ['👨‍👩‍👧', 'Ver videos con mi familia', 0], ['🔒', 'No dar mis datos en internet', 0], ['🙋', 'Avisar si algo me incomoda', 0],
  ['📱', 'Usar el celular en la cama', 1], ['🍽️', 'Jugar videojuegos al comer', 1], ['🕛', 'Ver videos hasta muy noche', 1], ['🔑', 'Compartir mi contraseña', 1], ['💬', 'Hablar con desconocidos', 1], ['😡', 'Escribir comentarios groseros', 1]];

function feelingFaces(r, answer) {
  const set = L.shuffle(FEELINGS, r).slice(0, 5);
  return Y.matchLines(set.map(f => [f[0], '', '', f[1]]), r, answer);
}

function build() {
  const items = [];
  const mk = (slug, title_es, title_en, diff, age, ins, fn, tip, hasAnswer = true) => {
    const seed = L.seedOf('emociones:' + slug), q = fn(L.rng(seed), false), a = hasAnswer ? fn(L.rng(seed), true) : null;
    if (a && JSON.stringify(q.answers) !== JSON.stringify(a.answers)) throw new Error(`${slug}: answer key differs`);
    const common = { cat: 'emociones', title: title_es, diff };
    items.push({ slug, title_es, title_en, diff, age,
      desc_es: `${title_es}: ficha de emociones y valores para imprimir gratis, para niños de ${age} años.`,
      desc_en: `${title_en}: free printable social-emotional worksheet for kids aged ${age}.`,
      tip_es: tip[0], tip_en: tip[1],
      sheet: L.sheet({ ...common, instruction: ins, body: q.body }), answer: a ? L.sheet({ ...common, instruction: 'Respuestas sugeridas', body: a.body, answer: true }) : undefined });
  };
  [1, 2, 3].forEach(i => mk(`caras-emociones-${i}`, `¿Cómo se siente? Caras · Hoja ${i}`, `Feelings Faces · Sheet ${i}`, 'facil', '3-5', 'Une cada cara con el nombre de su emoción', feelingFaces,
    ['Hagan las caras frente a un espejo y adivinen la emoción del otro.', 'Make the faces in a mirror and guess each other’s feeling.']));
  [1, 2].forEach(i => mk(`emociones-situaciones-${i}`, `¿Cómo te sentirías? · Hoja ${i}`, `How Would You Feel? · Sheet ${i}`, 'facil', '4-6', 'Encierra la cara que muestra cómo te sentirías',
    (r, a) => Y.circleRows(L.shuffle(FEEL_SITUATIONS, r).slice(0, 6), a), ['No hay emociones malas: lo importante es qué hacemos con ellas.', 'There are no bad feelings: what matters is what we do with them.']));
  mk('compartir-turnos-1', 'Compartir y esperar turno', 'Sharing and Taking Turns', 'facil', '3-5', '¿Está bien o no? Escribe el número en su columna',
    (r, a) => Y.sortTable([['✅', 'Está bien'], ['❌', 'No está bien']], SHARE, r, a), ['Jueguen un juego de mesa y practiquen decir "es tu turno".', 'Play a board game and practice saying "it’s your turn".']);
  mk('trabajo-en-equipo-1', 'Trabajo en equipo', 'Teamwork', 'facil', '4-6', '¿Ayuda al equipo? Escribe el número en su columna',
    (r, a) => Y.sortTable([['🤝', 'Ayuda al equipo'], ['🚫', 'No ayuda']], TEAM, r, a), ['Armen juntos un rompecabezas o una torre y repartan tareas.', 'Build a puzzle or tower together and split the jobs.']);
  [1, 2].forEach(i => mk(`resolver-conflictos-${i}`, `Resolver conflictos · Hoja ${i}`, `Solving Conflicts · Sheet ${i}`, 'medio', '4-6', 'Para, respira, habla y busca una solución',
    (r, a) => Y.situations(L.shuffle(CONFLICTS, r).slice(0, 4), a), ['Practiquen los pasos: 1) para y respira, 2) di cómo te sientes, 3) escucha, 4) busquen una solución.', 'Practice the steps: stop and breathe, say how you feel, listen, find a solution.']));
  [1, 2].forEach(i => mk(`mentalidad-crecimiento-${i}`, `Todavía no: mentalidad de crecimiento · Hoja ${i}`, `Not Yet: Growth Mindset · Sheet ${i}`, 'medio', '6-8', '¿Es una frase fija o una frase que crece? Encierra',
    (r, a) => Y.circleRows(L.shuffle(GROWTH, r).slice(0, 7), a, { optSize: 24 }), ['Agrega la palabra "todavía" cuando tu hijo diga "no puedo".', 'Add the word "yet" when your child says "I can’t".']));
  mk('intentar-de-nuevo-1', 'Intentar de nuevo', 'Try Again', 'medio', '6-8', 'Cambia cada pensamiento por uno que te ayude a seguir',
    (r, a) => Y.situations(L.shuffle(GROWTH_REWRITE, r).slice(0, 4), a), ['Cuéntale algo que te costó trabajo aprender y cómo lo lograste.', 'Tell them about something that was hard for you to learn and how you did it.']);
  [1, 2].forEach(i => mk(`empatia-${i}`, `Empatía: ponerse en su lugar · Hoja ${i}`, `Empathy · Sheet ${i}`, 'medio', '6-8', '¿Cómo se siente la otra persona y qué puedes hacer?',
    (r, a) => Y.situations(L.shuffle(EMPATHY, r).slice(0, 4), a), ['Al leer cuentos, pregúntale cómo se siente cada personaje y por qué.', 'When reading stories, ask how each character feels and why.']));
  mk('pantallas-saludables-1', 'Uso responsable de pantallas', 'Healthy Screen Use', 'dificil', '9-12', '¿Hábito sano o no? Escribe el número en su columna',
    (r, a) => Y.sortTable([['✅', 'Hábito sano'], ['⚠️', 'Hay que cambiarlo']], SCREENS, r, a), ['Revisen juntos cuánto tiempo pasan frente a pantallas en un día normal.', 'Check together how much screen time you have on a normal day.']);
  const ORGS = [
    ['termometro-frustracion', 'Mi termómetro de la frustración', 'My Frustration Thermometer', 'dificil', '8-12', '¿Qué siento y qué hago en cada nivel?', [['🟢 Tranquilo: ¿cómo se siente mi cuerpo?', '#dcfce7'], ['🟡 Molesto: ¿qué me pasa? ¿qué puedo hacer?', '#fef9c3'], ['🟠 Frustrado: señales de alerta en mi cuerpo', '#ffedd5'], ['🔴 Muy enojado: mi plan (respirar, contar, alejarme)', '#fee2e2', 1.3], ['🧑‍🤝‍🧑 Personas a las que puedo pedir ayuda', '#e0e7ff', 0.8]],
      ['Elijan juntos 3 estrategias para calmarse y practíquenlas cuando estén tranquilos.', 'Pick 3 calm-down strategies together and practice them when calm.']],
    ['plan-para-calmarme', 'Mi plan para calmarme', 'My Calm-Down Plan', 'medio', '6-8', 'Escribe o dibuja lo que te ayuda', [['😮‍💨 Cuando me enojo, mi cuerpo…', '#fee2e2'], ['🌬️ Respiro: huelo la flor, soplo la vela (5 veces)', '#e0f2fe', 0.7], ['🧸 Cosas que me calman', '#dcfce7'], ['🗣️ Palabras que puedo decir', '#fef9c3'], ['🤗 Quién me puede ayudar', '#fce7f3', 0.8]],
      ['Pongan el plan en un lugar visible y úsenlo juntos las primeras veces.', 'Put the plan somewhere visible and use it together at first.']],
    ['acuerdo-pantallas', 'Acuerdo familiar de pantallas', 'Family Screen Agreement', 'dificil', '9-12', 'Escriban juntos sus reglas', [['⏰ Cuánto tiempo al día y en qué horario', '#e0f2fe'], ['📵 Lugares y momentos sin pantallas (comida, cama…)', '#fee2e2'], ['🔒 Reglas de seguridad en internet', '#e0e7ff'], ['✅ Qué hago antes de usar pantallas (tarea, cuarto…)', '#dcfce7'], ['✍️ Firmas de la familia', '#f1f5f9', 0.6]],
      ['Que el niño proponga algunas reglas: así las cumple con más gusto.', 'Let your child suggest some rules: they will follow them more willingly.']],
    ['diario-emociones', 'Mi diario de emociones', 'My Feelings Journal', 'facil', '6-8', 'Escribe o dibuja cómo te sentiste hoy', [['📅 Hoy me sentí… (encierra: 😀 😢 😠 😨 😲 😴)', '#fef9c3', 0.7], ['❓ ¿Por qué me sentí así?', '#e0f2fe'], ['💡 ¿Qué hice con esa emoción?', '#dcfce7'], ['🌟 Algo bueno de mi día', '#fce7f3'], ['🎨 Dibujo de mi día', '#f1f5f9', 1.4]],
      ['Escriban juntos unos minutos antes de dormir; tú también puedes compartir tu día.', 'Write together for a few minutes before bed; share your day too.']],
  ];
  for (const [slug, es, en, diff, age, ins, blocks, tip] of ORGS) mk(slug, es, en, diff, age, ins, () => ({ body: stacked(blocks), answers: [] }), tip, false);
  return items;
}

if (require.main === module) {
  const items = build();
  console.log(`${items.length} fichas de emociones`);
  if (process.argv.includes('--write')) L.writeCategory('emociones', items);
}
module.exports = { build };
