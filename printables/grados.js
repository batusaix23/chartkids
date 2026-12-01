'use strict';
// printables/grados.js — grades (US school system, Pre-K to 5th) and ages (3–10).
//
//  GRADES   per grade: name, ages, intro and year goals by subject (aligned in spirit
//           with Common Core math/ELA and NGSS science; paraphrased for parents).
//  AGES     per age: typical milestones by area + tips (based on CDC/AAP guidance
//           for 3–5 and common school-age expectations for 6–10).
//  gradesOf(cat, item)  which grades a printable fits (array of grade ids).
//  SUBJECTS / subjectOf(cat)  how printables are grouped on grade pages.
//
// Every text is [es, en].

const GRADES = [
  { id: 'prek', slug: 'preescolar', es: 'Preescolar (Pre-K)', en: 'Pre-K', short_es: 'Pre-K', short_en: 'Pre-K', ages: '3-4', age: 4,
    intro: ['El año del juego, la curiosidad y las primeras bases: contar, reconocer letras, sostener el lápiz y aprender a convivir.',
            'The year of play, curiosity and first foundations: counting, recognizing letters, holding a pencil and getting along with others.'],
    goals: {
      math: [['Contar objetos hasta 10 (y recitar hasta 20).', 'Count objects up to 10 (and recite up to 20).'],
             ['Reconocer los números del 0 al 10.', 'Recognize numbers 0 to 10.'],
             ['Comparar grupos: ¿dónde hay más o menos?', 'Compare groups: which has more or fewer?'],
             ['Nombrar figuras básicas: círculo, cuadrado, triángulo.', 'Name basic shapes: circle, square, triangle.'],
             ['Continuar patrones sencillos (rojo, azul, rojo…).', 'Continue simple patterns (red, blue, red…).']],
      ela:  [['Reconocer su nombre escrito y algunas letras.', 'Recognize their written name and some letters.'],
             ['Jugar con rimas y sonidos de las palabras.', 'Play with rhymes and word sounds.'],
             ['Sostener el lápiz y hacer trazos (líneas, círculos).', 'Hold a pencil and make strokes (lines, circles).'],
             ['Escuchar un cuento y responder preguntas sencillas.', 'Listen to a story and answer simple questions.']],
      science: [['Observar el mundo con los cinco sentidos.', 'Observe the world with the five senses.'],
                ['Conocer plantas, animales y lo que necesitan para vivir.', 'Learn about plants, animals and what they need to live.'],
                ['Notar el clima: sol, lluvia, frío y calor.', 'Notice the weather: sun, rain, cold and heat.']],
      sel:  [['Esperar su turno y compartir.', 'Wait their turn and share.'],
             ['Nombrar emociones: feliz, triste, enojado, asustado.', 'Name feelings: happy, sad, angry, scared.'],
             ['Seguir rutinas e instrucciones de 2 o 3 pasos.', 'Follow routines and 2–3 step instructions.']] } },
  { id: 'k', slug: 'kinder', es: 'Kínder', en: 'Kindergarten', short_es: 'Kínder', short_en: 'K', ages: '5-6', age: 5,
    intro: ['El gran paso a la escuela: todas las letras y sus sonidos, los números hasta 100 y las primeras sumas y restas.',
            'The big step into school: every letter and its sound, numbers to 100 and the first additions and subtractions.'],
    goals: {
      math: [['Contar hasta 100 de 1 en 1 y de 10 en 10.', 'Count to 100 by ones and by tens.'],
             ['Escribir los números del 0 al 20.', 'Write numbers 0 to 20.'],
             ['Sumar y restar hasta 10 con objetos y dibujos.', 'Add and subtract within 10 using objects and drawings.'],
             ['Comparar números: mayor, menor o igual.', 'Compare numbers: greater, less or equal.'],
             ['Reconocer figuras planas y sólidas (cubo, esfera, cono).', 'Identify flat and solid shapes (cube, sphere, cone).']],
      ela:  [['Reconocer todas las letras, mayúsculas y minúsculas, y su sonido.', 'Know all upper- and lowercase letters and their sounds.'],
             ['Leer palabras sencillas y unir sílabas.', 'Read simple words and blend sounds.'],
             ['Escribir su nombre y palabras cortas como suenan.', 'Write their name and short words the way they sound.'],
             ['Contar un cuento con inicio, desarrollo y final.', 'Retell a story with a beginning, middle and end.']],
      science: [['Qué necesitan plantas y animales para vivir.', 'What plants and animals need to live.'],
                ['Empujar y jalar: cómo se mueven las cosas.', 'Pushes and pulls: how things move.'],
                ['El clima y las estaciones del año.', 'Weather and the seasons.']],
      sel:  [['Seguir las reglas del salón.', 'Follow classroom rules.'],
             ['Resolver un conflicto con palabras.', 'Solve a conflict with words.'],
             ['Trabajar en equipo y pedir ayuda.', 'Work in a team and ask for help.']] } },
  { id: 'g1', slug: 'primero', es: '1.er grado', en: '1st Grade', short_es: '1.º', short_en: '1st', ages: '6-7', age: 6,
    intro: ['Aprende a leer con fluidez, suma y resta hasta 20 y entiende decenas y unidades.',
            'Learning to read fluently, adding and subtracting within 20 and understanding tens and ones.'],
    goals: {
      math: [['Sumar y restar hasta 20 (y con rapidez hasta 10).', 'Add and subtract within 20 (fluently within 10).'],
             ['Entender decenas y unidades hasta 120.', 'Understand tens and ones up to 120.'],
             ['Resolver problemas con palabras.', 'Solve word problems.'],
             ['Decir la hora en punto y y media.', 'Tell time to the hour and half hour.'],
             ['Partir figuras en mitades y cuartos.', 'Split shapes into halves and fourths.']],
      ela:  [['Leer textos sencillos con fluidez y comprensión.', 'Read simple texts fluently and with understanding.'],
             ['Leer palabras con sílabas trabadas (bra, pla, tre…).', 'Read words with blends and digraphs.'],
             ['Escribir oraciones con mayúscula y punto final.', 'Write sentences with a capital letter and a period.'],
             ['Responder quién, qué, dónde y por qué sobre un texto.', 'Answer who, what, where and why about a text.']],
      science: [['Luz y sonido: cómo vemos y oímos.', 'Light and sound: how we see and hear.'],
                ['Partes de plantas y animales y para qué sirven.', 'Parts of plants and animals and what they do.'],
                ['Patrones del cielo: el sol, la luna y las estrellas.', 'Sky patterns: the sun, moon and stars.']],
      sel:  [['Expresar lo que siente con palabras.', 'Express feelings in words.'],
             ['Intentar de nuevo cuando algo sale mal.', 'Try again when something goes wrong.'],
             ['Cumplir pequeñas responsabilidades.', 'Handle small responsibilities.']] } },
  { id: 'g2', slug: 'segundo', es: '2.º grado', en: '2nd Grade', short_es: '2.º', short_en: '2nd', ages: '7-8', age: 7,
    intro: ['Gana soltura: suma y resta hasta 100, cuenta dinero, lee la hora y escribe párrafos.',
            'Gaining confidence: adding and subtracting within 100, counting money, telling time and writing paragraphs.'],
    goals: {
      math: [['Sumar y restar hasta 100 (y con rapidez hasta 20).', 'Add and subtract within 100 (fluently within 20).'],
             ['Entender centenas, decenas y unidades hasta 1,000.', 'Understand hundreds, tens and ones up to 1,000.'],
             ['Contar dinero y resolver problemas con monedas.', 'Count money and solve problems with coins.'],
             ['Leer la hora de 5 en 5 minutos.', 'Tell time to the nearest five minutes.'],
             ['Empezar a multiplicar con grupos iguales.', 'Start multiplying with equal groups.']],
      ela:  [['Leer textos de su grado y entender la idea principal.', 'Read grade-level texts and find the main idea.'],
             ['Leer palabras largas dividiéndolas en sílabas.', 'Read longer words by breaking them into syllables.'],
             ['Escribir un párrafo con inicio y cierre.', 'Write a paragraph with an opening and a closing.'],
             ['Usar palabras con prefijos y sufijos comunes.', 'Use words with common prefixes and suffixes.']],
      science: [['Estados de la materia: sólido, líquido y gas.', 'States of matter: solid, liquid and gas.'],
                ['Hábitats y cómo viven los animales en ellos.', 'Habitats and how animals live in them.'],
                ['Cómo cambia la Tierra: viento, agua y erosión.', 'How Earth changes: wind, water and erosion.']],
      sel:  [['Organizar sus útiles y tareas.', 'Organize their supplies and homework.'],
             ['Ponerse en el lugar del otro.', 'Put themselves in someone else’s shoes.']] } },
  { id: 'g3', slug: 'tercero', es: '3.er grado', en: '3rd Grade', short_es: '3.º', short_en: '3rd', ages: '8-9', age: 8,
    intro: ['El año de las tablas de multiplicar, las fracciones y de pasar de "aprender a leer" a "leer para aprender".',
            'The year of times tables, fractions and moving from "learning to read" to "reading to learn".'],
    goals: {
      math: [['Multiplicar y dividir hasta 100 (saber las tablas).', 'Multiply and divide within 100 (know the times tables).'],
             ['Entender fracciones y ubicarlas en la recta numérica.', 'Understand fractions and place them on a number line.'],
             ['Calcular área y perímetro.', 'Find area and perimeter.'],
             ['Resolver problemas de dos pasos.', 'Solve two-step word problems.'],
             ['Redondear a decenas y centenas.', 'Round to the nearest ten and hundred.']],
      ela:  [['Leer libros por capítulos y comprenderlos.', 'Read chapter books with understanding.'],
             ['Encontrar la idea principal y los detalles.', 'Find the main idea and supporting details.'],
             ['Escribir textos de opinión, informativos y narrativos.', 'Write opinion, informative and narrative pieces.'],
             ['Mejorar la ortografía y usar el diccionario.', 'Improve spelling and use a dictionary.']],
      science: [['Fuerzas e imanes.', 'Forces and magnets.'],
                ['Ciclos de vida de plantas y animales.', 'Life cycles of plants and animals.'],
                ['El clima y el tiempo atmosférico.', 'Climate and weather.']],
      sel:  [['Crear hábitos de estudio.', 'Build study habits.'],
             ['Ponerse metas y darles seguimiento.', 'Set goals and follow through.']] } },
  { id: 'g4', slug: 'cuarto', es: '4.º grado', en: '4th Grade', short_es: '4.º', short_en: '4th', ages: '9-10', age: 9,
    intro: ['Más autonomía: operaciones con números grandes, fracciones equivalentes, decimales y ensayos de varios párrafos.',
            'More independence: operations with big numbers, equivalent fractions, decimals and multi-paragraph essays.'],
    goals: {
      math: [['Multiplicar números de varias cifras.', 'Multiply multi-digit numbers.'],
             ['Dividir con residuo.', 'Divide with remainders.'],
             ['Fracciones equivalentes y sumas de fracciones.', 'Equivalent fractions and adding fractions.'],
             ['Decimales: décimas y centésimas.', 'Decimals: tenths and hundredths.'],
             ['Medir ángulos.', 'Measure angles.']],
      ela:  [['Hacer inferencias y resumir un texto.', 'Make inferences and summarize a text.'],
             ['Comparar dos textos sobre un mismo tema.', 'Compare two texts on the same topic.'],
             ['Escribir ensayos de varios párrafos.', 'Write multi-paragraph essays.'],
             ['Investigar un tema y presentar lo aprendido.', 'Research a topic and present findings.']],
      science: [['La energía y sus transformaciones.', 'Energy and how it changes form.'],
                ['Rocas, erosión y la historia de la Tierra.', 'Rocks, erosion and Earth’s history.'],
                ['Estructuras internas y externas de los seres vivos.', 'Internal and external structures of living things.']],
      sel:  [['Hacer sus tareas sin que se lo recuerden.', 'Do homework without reminders.'],
             ['Manejar la frustración ante un reto.', 'Handle frustration with a challenge.']] } },
  { id: 'g5', slug: 'quinto', es: '5.º grado', en: '5th Grade', short_es: '5.º', short_en: '5th', ages: '10-11', age: 10,
    intro: ['El cierre de la primaria: fracciones y decimales, volumen, ecosistemas y escribir con fuentes.',
            'Wrapping up elementary school: fractions and decimals, volume, ecosystems and writing with sources.'],
    goals: {
      math: [['Operaciones con decimales hasta centésimas.', 'Operations with decimals to hundredths.'],
             ['Sumar y restar fracciones con distinto denominador.', 'Add and subtract fractions with unlike denominators.'],
             ['Multiplicar fracciones.', 'Multiply fractions.'],
             ['Calcular volumen.', 'Find volume.'],
             ['Ubicar puntos en el plano cartesiano.', 'Graph points on the coordinate plane.']],
      ela:  [['Citar el texto para apoyar sus ideas.', 'Quote the text to support their ideas.'],
             ['Identificar el tema y el punto de vista.', 'Identify theme and point of view.'],
             ['Escribir textos con investigación y fuentes.', 'Write research-based pieces with sources.']],
      science: [['La materia está hecha de partículas.', 'Matter is made of particles.'],
                ['Ecosistemas y cadenas alimenticias.', 'Ecosystems and food chains.'],
                ['El sistema solar y las estrellas.', 'The solar system and stars.']],
      sel:  [['Organizar su tiempo y sus proyectos.', 'Manage their time and projects.'],
             ['Usar la tecnología con responsabilidad.', 'Use technology responsibly.']] } },
];
const GRADE = Object.fromEntries(GRADES.map(g => [g.id, g]));
const ALL = GRADES.map(g => g.id);

const SUBJECTS = {
  math:    { emoji: '🔢', es: 'Matemáticas',          en: 'Math' },
  ela:     { emoji: '📖', es: 'Lectura y escritura',  en: 'Reading & Writing' },
  science: { emoji: '🔬', es: 'Ciencias',             en: 'Science' },
  logic:   { emoji: '🧩', es: 'Lógica y atención',    en: 'Logic & Focus' },
  art:     { emoji: '🎨', es: 'Arte y motricidad',    en: 'Art & Fine Motor' },
  sel:     { emoji: '🌱', es: 'Hábitos y emociones',  en: 'Habits & Emotions' },
};
function subjectOf(cat) {
  if (cat === 'matematicas' || cat === 'numeros') return 'math';
  if (cat === 'escritura' || cat === 'lectura') return 'ela';
  if (cat === 'ciencias') return 'science';
  if (cat === 'emociones') return 'sel';
  if (cat === 'stem') return 'science';
  if (cat === 'colorear' || cat === 'puntos') return 'art';
  if (cat === 'calendarios' || cat === 'certificados') return 'sel';
  return 'logic';
}

// Grades for one printable: topic rules first (when it is taught), then the
// collection's age range as a fallback.
const BY_AGE = { '3-5': ['prek', 'k'], '4-6': ['k', 'g1'], '6-8': ['g1', 'g2'], '8-12': ['g3', 'g4', 'g5'], '9-12': ['g3', 'g4', 'g5'], '3-12': ALL };
const RULES = {
  matematicas: [
    [/^figuras-planas-4/, ['k']], [/^figuras-planas/, ['prek', 'k']], [/^figuras-solidas/, ['k']],
    [/^tabla-del-100-reto/, ['g1']], [/^tabla-del-100/, ['k', 'g1']], [/^decenas-unidades/, ['g1']], [/^centenas/, ['g2']], [/^forma-desarrollada/, ['g2']],
    [/^problemas-hasta-20/, ['g1']], [/^problemas-hasta-100/, ['g2']], [/^problemas-dos-pasos/, ['g3', 'g4']],
    [/^hora-en-punto/, ['g1']], [/^hora-5-minutos/, ['g2']], [/^hora-al-minuto/, ['g3']], [/^mitades-cuartos/, ['g1', 'g2']],
    [/^dinero/, ['g2']], [/^grupos-iguales/, ['g2', 'g3']], [/^area-perimetro/, ['g3', 'g4']], [/^redondear/, ['g3']],
    [/^division-residuo/, ['g4']], [/^decimales-(operaciones|multiplicar)/, ['g5']], [/^decimales/, ['g4']], [/^angulos/, ['g4']],
    [/^fracciones-equivalentes/, ['g4']], [/^fracciones-sumar/, ['g4']], [/^fracciones-(distinto|multiplicar)/, ['g5']],
    [/^volumen/, ['g5']], [/^plano-cartesiano/, ['g5']],
    [/^contar-hasta-5/, ['prek']], [/^contar-hasta-10/, ['prek', 'k']], [/^mayor-menor/, ['k', 'g1']],
    [/^sumas-dibujos/, ['k']], [/^sumas-hasta-10/, ['k', 'g1']], [/^restas-hasta-10/, ['k']], [/^(sumas|restas)-hasta-20/, ['g1', 'g2']],
    [/^(sumas|restas)-2-cifras/, ['g2']], [/^sumas-3-cifras/, ['g2', 'g3']], [/^series-dificiles/, ['g3', 'g4']],
    [/^series/, ['g1', 'g2']], [/^tabla-del/, ['g3']], [/^multiplicar-2x1/, ['g3', 'g4']], [/^multiplicar-2x2/, ['g4', 'g5']],
    [/^division/, ['g3', 'g4']], [/^fracciones/, ['g3', 'g4']],
    [/^counting-.*-easy/, ['prek', 'k']], [/^counting-.*-medium/, ['k']], [/^counting-.*-hard/, ['k', 'g1']],
    [/^patterns-.*-easy/, ['prek', 'k']], [/^patterns-.*-medium/, ['k']], [/^patterns-.*-hard/, ['g1']],
  ],
  lectura: [
    [/^rimas/, ['prek', 'k']], [/^cuento-secuencia/, ['prek', 'k']], [/^org-cuento-dibujo/, ['k']], [/^trabadas/, ['g1']], [/^prefijos/, ['g2']], [/^lectura-1-/, ['g1']], [/^lectura-2-/, ['g2']], [/^lectura-3-/, ['g3']],
    [/^lectura-4-/, ['g4']], [/^comparar-/, ['g4']], [/^lectura-5-/, ['g5']], [/^org-parrafo/, ['g2']],
    [/^org-(opinion|informativo|narrativo|idea-principal|capitulos)/, ['g3']], [/^org-(resumen|ensayo|investigacion|venn)/, ['g4']], [/^org-(fuentes|evidencia)/, ['g5']],
  ],
  ciencias: [
    [/^sentidos/, ['prek']], [/^vivo-no-vivo/, ['prek', 'k']], [/^empujar-jalar/, ['k']], [/^partes-que-comemos/, ['g1']], [/^cambios-tierra/, ['g2']], [/^agentes-erosion/, ['g2']], [/^tiempo-atmosferico/, ['g3']], [/^energia/, ['g4']], [/^rocas/, ['g4']], [/^cambio-fisico-quimico/, ['g5']], [/^roles-ecosistema/, ['g5']], [/^clima/, ['prek']], [/^estaciones/, ['k']], [/^seres-vivos/, ['k']], [/^luz-y-sonido/, ['g1']], [/^dia-y-noche/, ['g1']], [/^partes-planta/, ['g1']],
    [/^habitats/, ['g2']], [/^estados-materia/, ['g2']], [/^lectura-ciencia-(erosion|habitats)/, ['g2']], [/^imanes/, ['g3']], [/^ciclos-de-vida/, ['g3']],
    [/^estructuras/, ['g4']], [/^lectura-ciencia-(energia|rocas)/, ['g4']], [/^cadenas-alimenticias/, ['g5']], [/^sistema-solar/, ['g5']], [/^lectura-ciencia-(sistema-solar|ecosistemas)/, ['g5']],
  ],
  emociones: [
    [/^caras-emociones/, ['prek']], [/^rutinas/, ['prek', 'k']], [/^reglas-salon/, ['k']], [/^expresar-emociones/, ['g1']], [/^responsabilidades/, ['g1']], [/^organizacion/, ['g2']], [/^habitos-estudio/, ['g3']], [/^plan-de-estudio/, ['g3']], [/^mis-metas/, ['g3']], [/^decisiones-tareas/, ['g4']], [/^lista-pendientes/, ['g4']], [/^frustracion-/, ['g4']], [/^manejo-del-tiempo/, ['g5']], [/^horario-semanal/, ['g5']], [/^ciudadania-digital/, ['g5']], [/^compartir-turnos/, ['prek']], [/^emociones-situaciones/, ['prek', 'k']], [/^trabajo-en-equipo/, ['k']], [/^resolver-conflictos/, ['k', 'g1']],
    [/^mentalidad-crecimiento/, ['g1']], [/^intentar-de-nuevo/, ['g1']], [/^diario-emociones/, ['g1', 'g2']], [/^empatia/, ['g2']], [/^plan-para-calmarme/, ['g2', 'g3']],
    [/^termometro-frustracion/, ['g4']], [/^pantallas-saludables/, ['g5']], [/^acuerdo-pantallas/, ['g5']],
  ],
  escritura: [
    [/^trazos/, ['prek']], [/^numero/, ['prek', 'k']], [/^vocal/, ['prek', 'k']], [/^palabra-/, ['k', 'g1']],
    [/^letra/, ['k']], [/^silabas/, ['k', 'g1']], [/^palabras-/, ['g1', 'g2']], [/^frase/, ['g1', 'g2']],
    [/^trace-/, ['k', 'g1']], [/^wordsearch-.*-easy/, ['g1']], [/^wordsearch-.*-medium/, ['g2']], [/^wordsearch-.*-hard/, ['g3', 'g4']],
  ],
};
const HUB_OF = { trazado: 'escritura', sopas: 'escritura', conteo: 'matematicas', patrones: 'matematicas' };
function gradesOf(cat, item) {
  cat = HUB_OF[cat] || cat;
  for (const [re, g] of RULES[cat] || []) if (re.test(item.slug)) return g;
  return BY_AGE[item.age] || ALL;
}

// Typical milestones by age, in four areas.
const AREAS = {
  lang:   { emoji: '🗣️', es: 'Lenguaje y comunicación', en: 'Language & communication' },
  think:  { emoji: '🧠', es: 'Pensamiento y aprendizaje', en: 'Thinking & learning' },
  move:   { emoji: '🤸', es: 'Movimiento', en: 'Movement' },
  social: { emoji: '💛', es: 'Social y emocional', en: 'Social & emotional' },
};
const AGES = [
  { n: 3, grade: 'prek',
    lang: [['Habla en frases de 3 palabras o más.', 'Talks in sentences of 3 or more words.'], ['Dice su nombre cuando se lo preguntan.', 'Says their name when asked.'], ['Pregunta "¿qué?", "¿dónde?" y "¿por qué?".', 'Asks "what?", "where?" and "why?".'], ['Personas fuera de la familia le entienden casi todo.', 'People outside the family understand most of what they say.']],
    think: [['Copia un círculo con lápiz o crayón.', 'Copies a circle with a pencil or crayon.'], ['Entiende "adentro", "arriba" y "abajo".', 'Understands "in", "on" and "under".'], ['Arma rompecabezas de 3 o 4 piezas.', 'Does 3–4 piece puzzles.'], ['Juega a imaginar (cocinar, ser doctor…).', 'Plays pretend (cooking, being a doctor…).']],
    move: [['Sube escaleras alternando los pies.', 'Climbs stairs alternating feet.'], ['Ensarta cuentas grandes.', 'Strings large beads.'], ['Come con cuchara y tenedor.', 'Eats with a spoon and fork.'], ['Corre y salta con los dos pies.', 'Runs and jumps with both feet.']],
    social: [['Se tranquiliza poco después de separarse de ti.', 'Calms down soon after you leave.'], ['Se fija en otros niños y juega con ellos.', 'Notices other children and joins them to play.'], ['Empieza a esperar su turno con ayuda.', 'Starts taking turns with help.']],
    tips: [['Lean un cuento cada día y pregúntale qué pasó.', 'Read a story every day and ask what happened.'], ['Cuenten juntos escalones, juguetes o frutas.', 'Count stairs, toys or fruit together.'], ['Dale crayones gruesos y hojas grandes para garabatear.', 'Give chunky crayons and big paper for scribbling.']] },
  { n: 4, grade: 'prek',
    lang: [['Dice oraciones de 4 palabras o más.', 'Says sentences of 4 or more words.'], ['Cuenta algo que le pasó durante el día.', 'Tells you something that happened during the day.'], ['Se sabe canciones y rimas.', 'Knows songs and rhymes.'], ['Responde preguntas sencillas sobre un cuento.', 'Answers simple questions about a story.']],
    think: [['Nombra algunos colores.', 'Names a few colors.'], ['Dice qué sigue en un cuento conocido.', 'Tells what comes next in a well-known story.'], ['Dibuja una persona con 3 partes o más.', 'Draws a person with 3 or more body parts.'], ['Cuenta objetos hasta 4 o más.', 'Counts objects up to 4 or more.']],
    move: [['Atrapa una pelota grande casi siempre.', 'Catches a large ball most of the time.'], ['Se sirve comida o agua con ayuda.', 'Serves themselves food or water with help.'], ['Desabrocha algunos botones.', 'Unbuttons some buttons.'], ['Sostiene el crayón entre los dedos y el pulgar.', 'Holds a crayon between fingers and thumb.']],
    social: [['Juega a ser otra persona (mamá, maestro…).', 'Pretends to be something else (a parent, a teacher…).'], ['Pide jugar con otros niños.', 'Asks to play with other children.'], ['Consuela a otros cuando están tristes.', 'Comforts others who are hurt or sad.'], ['Cambia su conducta según el lugar.', 'Changes behavior based on where they are.']],
    tips: [['Jueguen a "veo, veo" con colores y formas.', 'Play "I spy" with colors and shapes.'], ['Usen tijeras de punta redonda para recortar.', 'Use round-tip scissors to cut.'], ['Pídele que te cuente su día antes de dormir.', 'Ask them to tell you about their day at bedtime.']] },
  { n: 5, grade: 'k',
    lang: [['Cuenta un cuento con al menos 2 sucesos.', 'Tells a story with at least 2 events.'], ['Mantiene una conversación de ida y vuelta.', 'Keeps a back-and-forth conversation.'], ['Reconoce y crea rimas sencillas.', 'Recognizes and makes simple rhymes.'], ['Responde preguntas sobre un libro después de leerlo.', 'Answers questions about a book after you read it.']],
    think: [['Cuenta hasta 10.', 'Counts to 10.'], ['Nombra algunos números del 1 al 5 cuando los ves.', 'Names some numbers 1–5 when you point to them.'], ['Usa palabras de tiempo: ayer, mañana, en la mañana.', 'Uses time words: yesterday, tomorrow, morning.'], ['Pone atención 5 a 10 minutos en una actividad.', 'Pays attention for 5–10 minutes during activities.']],
    move: [['Salta en un pie.', 'Hops on one foot.'], ['Escribe algunas letras de su nombre.', 'Writes some letters in their name.'], ['Abotona algunos botones.', 'Buttons some buttons.']],
    social: [['Sigue reglas y espera su turno en juegos.', 'Follows rules and takes turns in games.'], ['Canta, baila o actúa para ti.', 'Sings, dances or acts for you.'], ['Hace tareas sencillas en casa.', 'Does simple chores at home.']],
    tips: [['Busquen letras de su nombre en carteles y empaques.', 'Find the letters of their name on signs and packages.'], ['Jueguen juegos de mesa: enseñan a contar y a perder.', 'Play board games: they teach counting and losing gracefully.'], ['Dale una tarea fija en casa, como poner la mesa.', 'Give them a regular chore, like setting the table.']] },
  { n: 6, grade: 'g1',
    lang: [['Lee palabras sencillas y frases cortas.', 'Reads simple words and short sentences.'], ['Escribe palabras como suenan.', 'Writes words the way they sound.'], ['Cuenta historias en orden.', 'Tells stories in order.']],
    think: [['Suma y resta con objetos o dibujos.', 'Adds and subtracts with objects or drawings.'], ['Conoce los días de la semana.', 'Knows the days of the week.'], ['Clasifica cosas por dos características.', 'Sorts things by two features.']],
    move: [['Su letra es cada vez más clara.', 'Handwriting gets clearer.'], ['Empieza a atarse las agujetas.', 'Starts tying shoelaces.'], ['Anda en bicicleta, con o sin rueditas.', 'Rides a bike, with or without training wheels.']],
    social: [['Tiene amigos y los busca para jugar.', 'Has friends and seeks them out.'], ['Aprende a perder sin enojarse tanto.', 'Learns to lose without getting too upset.'], ['Quiere hacer las cosas solo.', 'Wants to do things on their own.']],
    tips: [['Léanle 15 minutos al día y déjale leer una parte.', 'Read 15 minutes a day and let them read a part.'], ['Jueguen a la tienda con monedas reales.', 'Play store with real coins.'], ['Celebra el esfuerzo, no solo el resultado.', 'Praise effort, not just results.']] },
  { n: 7, grade: 'g2',
    lang: [['Lee con más fluidez y expresión.', 'Reads with more fluency and expression.'], ['Escribe oraciones completas y cuentos cortos.', 'Writes complete sentences and short stories.'], ['Entiende chistes y adivinanzas.', 'Understands jokes and riddles.']],
    think: [['Suma y resta hasta 20 mentalmente.', 'Adds and subtracts within 20 in their head.'], ['Lee la hora en un reloj de manecillas.', 'Reads time on an analog clock.'], ['Piensa antes de actuar y hace planes.', 'Thinks before acting and makes plans.']],
    move: [['Su letra es más pequeña y pareja.', 'Writes smaller, more even letters.'], ['Juega deportes con reglas.', 'Plays sports with rules.']],
    social: [['Le importa lo que piensan sus amigos.', 'Cares what friends think.'], ['Quiere hacer las cosas "bien" y se frustra si no.', 'Wants to do things "right" and gets frustrated if not.'], ['Hace amigos por intereses comunes.', 'Makes friends through shared interests.']],
    tips: [['Hagan recetas juntos: leen, miden y cuentan.', 'Cook together: reading, measuring and counting.'], ['Practiquen la hora con su rutina diaria.', 'Practice telling time with the daily routine.'], ['Ayúdale a ver los errores como parte de aprender.', 'Help them see mistakes as part of learning.']] },
  { n: 8, grade: 'g3',
    lang: [['Lee libros cortos por capítulos.', 'Reads short chapter books.'], ['Escribe párrafos con una idea principal.', 'Writes paragraphs with a main idea.'], ['Explica sus ideas con claridad.', 'Explains their ideas clearly.']],
    think: [['Empieza a multiplicar y dividir.', 'Starts multiplying and dividing.'], ['Entiende el dinero y da cambio.', 'Understands money and making change.'], ['Se concentra 20 a 30 minutos.', 'Focuses for 20–30 minutes.']],
    move: [['Hace manualidades con detalle.', 'Does detailed crafts.'], ['Mejora en deportes y coordinación.', 'Improves at sports and coordination.']],
    social: [['El grupo de amigos es muy importante.', 'Their friend group matters a lot.'], ['Le importan la justicia y las reglas.', 'Cares about fairness and rules.'], ['Maneja algunas emociones por sí solo.', 'Handles some emotions on their own.']],
    tips: [['Practiquen las tablas 5 minutos al día con juegos.', 'Practice times tables 5 minutes a day with games.'], ['Visiten la biblioteca y que elija sus libros.', 'Visit the library and let them pick books.'], ['Usen un chart para tareas y responsabilidades.', 'Use a chart for homework and chores.']] },
  { n: 9, grade: 'g4',
    lang: [['Lee para aprender, no solo aprende a leer.', 'Reads to learn, not just learns to read.'], ['Resume lo que leyó.', 'Summarizes what they read.'], ['Escribe textos de varios párrafos.', 'Writes multi-paragraph texts.']],
    think: [['Domina las tablas de multiplicar.', 'Knows the times tables.'], ['Trabaja con fracciones y decimales.', 'Works with fractions and decimals.'], ['Organiza sus tareas con un poco de ayuda.', 'Organizes homework with a little help.']],
    move: [['Escribe con rapidez y soltura.', 'Writes quickly and smoothly.'], ['Tiene más resistencia y fuerza.', 'Has more stamina and strength.']],
    social: [['Sus amistades son más profundas.', 'Friendships grow deeper.'], ['Siente la presión del grupo.', 'Feels peer pressure.'], ['Puede ser muy crítico consigo mismo.', 'Can be very self-critical.']],
    tips: [['Pregúntale su opinión sobre lo que lee y por qué.', 'Ask their opinion on what they read and why.'], ['Dale un proyecto propio: un experimento o una maqueta.', 'Give them their own project: an experiment or a model.'], ['Hablen de cómo manejar los errores y la presión.', 'Talk about handling mistakes and pressure.']] },
  { n: 10, grade: 'g5',
    lang: [['Comprende textos más complejos.', 'Understands more complex texts.'], ['Da su opinión con argumentos.', 'Gives opinions with reasons.'], ['Usa un vocabulario amplio.', 'Uses a wide vocabulary.']],
    think: [['Empieza a razonar de forma más abstracta.', 'Starts reasoning more abstractly.'], ['Opera con fracciones y decimales.', 'Works with fractions and decimals.'], ['Planea proyectos e investiga.', 'Plans projects and does research.']],
    move: [['Algunos empiezan los cambios de la pubertad.', 'Some begin the changes of puberty.'], ['Perfecciona habilidades deportivas y artísticas.', 'Refines sports and art skills.']],
    social: [['Necesita más privacidad.', 'Needs more privacy.'], ['Forma sus propios valores y opiniones.', 'Forms their own values and opinions.'], ['Aprende a manejar el tiempo y la tecnología.', 'Learns to manage time and technology.']],
    tips: [['Acuerden juntos reglas para pantallas.', 'Agree on screen rules together.'], ['Pídele que te explique algo que aprendió: enseñar refuerza.', 'Ask them to teach you something they learned.'], ['Dale responsabilidades reales, como manejar una mesada.', 'Give real responsibilities, like managing an allowance.']] },
];

module.exports = { GRADES, GRADE, SUBJECTS, subjectOf, gradesOf, AREAS, AGES };
