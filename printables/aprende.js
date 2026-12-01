'use strict';
// printables/aprende.js — the educational layer of ChartKids.
//
//  SKILLS  the skills a child practices on the site (used by /aprender.html).
//  LEARN   per category (keys of lib.CATS): skills + what the child learns + a tip
//          for parents, in Spanish and English. `groups` overrides it for a
//          sub-topic, matched by slug prefix (e.g. matematicas/sumas-…).
//  learnBox(cat, slug?)  static "¿Qué aprende?" block for hub and item pages.
//
// Text is bilingual through data-es / data-en (the page scripts swap textContent),
// so every element carrying them must hold plain text only.

const SKILLS = {
  numeros:     { emoji: '🔢', es: 'Números y conteo',        en: 'Numbers & counting',
    d_es: 'Reconocer los números, contar objetos uno a uno y comparar cantidades. Es la base de todas las matemáticas.',
    d_en: 'Recognizing numbers, counting objects one by one and comparing amounts. The foundation of all math.' },
  operaciones: { emoji: '➕', es: 'Operaciones',             en: 'Math operations',
    d_es: 'Sumar, restar, multiplicar, dividir y entender fracciones, primero con dibujos y luego con números.',
    d_en: 'Adding, subtracting, multiplying, dividing and understanding fractions, first with pictures and then with numbers.' },
  lectoescritura: { emoji: '✏️', es: 'Lectura y escritura',  en: 'Reading & writing',
    d_es: 'Del trazo a la letra, de la sílaba a la palabra y de la palabra a la frase: el camino para leer y escribir.',
    d_en: 'From strokes to letters, syllables to words, and words to sentences: the path to reading and writing.' },
  motricidad:  { emoji: '✋', es: 'Motricidad fina',         en: 'Fine motor skills',
    d_es: 'Controlar el lápiz, colorear dentro de las líneas, recortar y unir puntos. Prepara la mano para escribir.',
    d_en: 'Controlling the pencil, coloring inside the lines, cutting and joining dots. It gets the hand ready to write.' },
  logica:      { emoji: '🧩', es: 'Lógica y razonamiento',   en: 'Logic & reasoning',
    d_es: 'Encontrar patrones, descartar opciones y planear antes de actuar. Ayuda a resolver problemas en cualquier materia.',
    d_en: 'Finding patterns, ruling out options and planning ahead. It helps solve problems in every subject.' },
  atencion:    { emoji: '🔍', es: 'Atención y observación',  en: 'Attention & focus',
    d_es: 'Mirar con calma, fijarse en los detalles y mantener la concentración hasta terminar.',
    d_en: 'Looking calmly, noticing details and staying focused until the task is done.' },
  espacial:    { emoji: '🔷', es: 'Pensamiento espacial',    en: 'Spatial thinking',
    d_es: 'Entender formas, direcciones y cómo encajan las piezas. Es clave para la geometría y la lectura de mapas.',
    d_en: 'Understanding shapes, directions and how pieces fit together. Key for geometry and reading maps.' },
  ciencia:     { emoji: '🔬', es: 'Ciencia y curiosidad',    en: 'Science & curiosity',
    d_es: 'Hacer preguntas, predecir, experimentar y anotar lo que pasa: el método científico en casa.',
    d_en: 'Asking questions, predicting, experimenting and recording what happens: the scientific method at home.' },
  creatividad: { emoji: '🎨', es: 'Creatividad y arte',      en: 'Creativity & art',
    d_es: 'Elegir colores, inventar y expresarse. El arte también enseña paciencia y a terminar lo que se empieza.',
    d_en: 'Choosing colors, inventing and expressing ideas. Art also teaches patience and finishing what you start.' },
  habitos:     { emoji: '🌱', es: 'Hábitos y emociones',     en: 'Habits & emotions',
    d_es: 'Seguir rutinas, organizar el tiempo, reconocer emociones y celebrar el esfuerzo.',
    d_en: 'Following routines, organizing time, naming emotions and celebrating effort.' },
  ingles:      { emoji: '🗣️', es: 'Vocabulario en inglés',   en: 'English vocabulary',
    d_es: 'Aprender y escribir palabras en inglés sobre animales, comida, oficios y más.',
    d_en: 'Learning and writing English words about animals, food, jobs and more.' },
};

// Age bands used on /aprender.html. Manifest ages vary by collection
// ('3-5', '4-6', '8-12', '3-12'…); each maps to the band it starts in.
const BANDS = [
  { id: '3-5', es: '3 a 5 años', en: 'Ages 3–5' },
  { id: '6-8', es: '6 a 8 años', en: 'Ages 6–8' },
  { id: '9-12', es: '9 a 12 años', en: 'Ages 9–12' },
];
function bandsOf(age) {
  const [a, b] = String(age).split('-').map(Number);
  if (!a || !b || (a <= 3 && b >= 12)) return BANDS.map(x => x.id);
  if (a <= 5) return ['3-5'];
  if (a <= 7) return ['6-8'];
  return ['9-12'];
}

const LEARN = {
  laberintos: { skills: ['espacial', 'motricidad', 'logica'],
    es: ['Planear un camino antes de trazarlo y corregir cuando llega a un callejón sin salida.', 'Controlar el lápiz por pasillos estrechos sin tocar las paredes.', 'Paciencia y tolerancia a la frustración: equivocarse es parte del juego.'],
    en: ['Planning a route before drawing it, and correcting course at dead ends.', 'Steering the pencil through narrow paths without touching the walls.', 'Patience and frustration tolerance: mistakes are part of the game.'],
    tip_es: 'Pídele que primero recorra el laberinto con el dedo y luego con el lápiz. Si se atora, pregúntale "¿por dónde no has probado?" en vez de darle la respuesta.',
    tip_en: 'Ask them to trace the maze with a finger first, then with the pencil. If they get stuck, ask "which way haven’t you tried?" instead of giving the answer.' },
  puntos: { skills: ['numeros', 'motricidad', 'atencion'],
    es: ['Repasar la secuencia de los números en orden (1, 2, 3… hasta 60).', 'Trazar líneas rectas de un punto a otro con control.', 'Anticipar qué dibujo va a aparecer mientras avanza.'],
    en: ['Practicing number order (1, 2, 3… up to 60).', 'Drawing straight lines from dot to dot with control.', 'Predicting which picture will appear as they go.'],
    tip_es: 'Antes de empezar, pregúntale qué cree que es el dibujo. Al terminar, puede colorearlo: así trabaja dos habilidades con una sola ficha.',
    tip_en: 'Before starting, ask what they think the picture is. When done, they can color it in: two skills with one worksheet.' },
  colorear: { skills: ['motricidad', 'creatividad', 'atencion'],
    es: ['Fortalecer la mano y la pinza del lápiz, la base para escribir bien.', 'Respetar los contornos y controlar la presión del color.', 'Elegir colores, combinar y expresar ideas propias.'],
    en: ['Strengthening the hand and pencil grip, the base for good handwriting.', 'Staying inside the outlines and controlling coloring pressure.', 'Choosing and combining colors and expressing their own ideas.'],
    tip_es: 'Conversa sobre el dibujo: "¿de qué color es en la vida real?", "¿dónde vive?". Colorear también es un buen momento para ampliar vocabulario.',
    tip_en: 'Talk about the picture: "what color is it in real life?", "where does it live?". Coloring is a great moment to build vocabulary too.' },
  numeros: { skills: ['numeros', 'atencion', 'motricidad'],
    es: ['Reconocer números y relacionarlos con un color de la clave.', 'Seguir instrucciones de varios pasos sin perder el orden.', 'Concentrarse en zonas pequeñas y terminar el trabajo completo.'],
    en: ['Recognizing numbers and matching each to a color in the key.', 'Following multi-step instructions in order.', 'Focusing on small areas and finishing the whole picture.'],
    tip_es: 'Que coloree primero todas las zonas de un mismo número y luego pase al siguiente. Al final, comparen con la imagen terminada.',
    tip_en: 'Have them color every area of one number before moving to the next. At the end, compare with the finished picture.' },
  busca: { skills: ['atencion', 'numeros', 'lectoescritura'],
    es: ['Observar con detalle una escena llena de objetos.', 'Contar cuántos hay de cada uno y anotar el número.', 'Nombrar objetos y ampliar vocabulario por temas (granja, océano, espacio…).'],
    en: ['Looking carefully at a busy scene.', 'Counting how many of each object and writing the number.', 'Naming objects and building vocabulary by theme (farm, ocean, space…).'],
    tip_es: 'Jueguen a "veo, veo" con la misma ficha. Para los mayores, cronometren cuánto tardan en encontrarlo todo.',
    tip_en: 'Play "I spy" with the same sheet. For older kids, time how long it takes to find everything.' },
  matematicas: { skills: ['numeros', 'operaciones', 'logica'],
    es: ['Practicar matemáticas por niveles, de contar a fracciones.', 'Resolver con dibujos primero y con números después.', 'Revisar su propio trabajo con la hoja de respuestas.'],
    en: ['Practicing math by level, from counting to fractions.', 'Solving with pictures first and numbers later.', 'Checking their own work with the answer key.'],
    tip_es: 'Pocas operaciones bien hechas valen más que muchas a la carrera. Usa objetos reales (botones, frijoles) si se le complica.',
    tip_en: 'A few problems done well beat many rushed ones. Use real objects (buttons, beans) if it gets hard.',
    groups: {
      contar: { skills: ['numeros', 'atencion'], es: ['Contar objetos uno a uno sin saltarse ninguno.', 'Relacionar la cantidad con el número escrito.', 'Escribir los números del 1 al 10.'], en: ['Counting objects one by one without skipping.', 'Matching an amount to the written number.', 'Writing numbers 1 to 10.'],
        tip_es: 'Que toque cada dibujo con el dedo mientras cuenta en voz alta: así no cuenta dos veces el mismo.', tip_en: 'Have them touch each picture while counting out loud so nothing is counted twice.' },
      counting: { skills: ['numeros', 'atencion'], es: ['Contar objetos uno a uno sin saltarse ninguno.', 'Relacionar la cantidad con el número escrito.', 'Comparar grupos: ¿dónde hay más?'], en: ['Counting objects one by one without skipping.', 'Matching an amount to the written number.', 'Comparing groups: which has more?'],
        tip_es: 'Que toque cada dibujo con el dedo mientras cuenta en voz alta: así no cuenta dos veces el mismo.', tip_en: 'Have them touch each picture while counting out loud so nothing is counted twice.' },
      mayor: { skills: ['numeros', 'logica'], es: ['Comparar números y cantidades: mayor, menor o igual.', 'Usar los signos >, < e =.', 'Ordenar números de menor a mayor.'], en: ['Comparing numbers and amounts: greater, less or equal.', 'Using the >, < and = signs.', 'Ordering numbers from least to greatest.'],
        tip_es: 'El truco del cocodrilo: la boca abierta siempre se come al número más grande.', tip_en: 'The alligator trick: the open mouth always eats the bigger number.' },
      sumas: { skills: ['operaciones', 'numeros'], es: ['Entender sumar como "juntar" cantidades.', 'Sumar con dibujos y luego con números.', 'Ganar rapidez con las sumas básicas.'], en: ['Understanding addition as "putting together".', 'Adding with pictures and then with numbers.', 'Getting faster with basic addition facts.'],
        tip_es: 'Si se traba, que empiece a contar desde el número más grande y siga con los dedos.', tip_en: 'If stuck, have them start from the bigger number and count on with their fingers.' },
      restas: { skills: ['operaciones', 'numeros'], es: ['Entender restar como "quitar".', 'Relacionar la resta con la suma.', 'Resolver restas sin y con llevar, según el nivel.'], en: ['Understanding subtraction as "taking away".', 'Connecting subtraction with addition.', 'Solving subtraction with and without regrouping, by level.'],
        tip_es: 'Comprueben juntos: si 9 − 4 = 5, entonces 5 + 4 debe dar 9.', tip_en: 'Check together: if 9 − 4 = 5, then 5 + 4 must make 9.' },
      tabla: { skills: ['operaciones', 'logica'], es: ['Memorizar las tablas de multiplicar.', 'Descubrir patrones (la tabla del 5 termina en 0 o 5).', 'Usar las tablas para resolver más rápido.'], en: ['Memorizing the times tables.', 'Finding patterns (the 5s always end in 0 or 5).', 'Using the tables to solve problems faster.'],
        tip_es: 'Una tabla por semana, 5 minutos al día, funciona mejor que estudiar todas de golpe.', tip_en: 'One table a week, 5 minutes a day, works better than cramming them all.' },
      multiplicar: { skills: ['operaciones', 'logica'], es: ['Entender multiplicar como sumar grupos iguales.', 'Practicar las tablas en operaciones reales.', 'Resolver problemas de varios pasos.'], en: ['Understanding multiplication as adding equal groups.', 'Practicing the times tables in real problems.', 'Solving multi-step problems.'],
        tip_es: 'Dibujen grupos: 3 × 4 son 3 platos con 4 galletas cada uno.', tip_en: 'Draw groups: 3 × 4 is 3 plates with 4 cookies each.' },
      division: { skills: ['operaciones', 'logica'], es: ['Entender dividir como repartir en partes iguales.', 'Relacionar la división con la multiplicación.', 'Interpretar el residuo.'], en: ['Understanding division as sharing equally.', 'Connecting division with multiplication.', 'Making sense of remainders.'],
        tip_es: 'Repartan objetos reales entre varios platos antes de hacerlo en papel.', tip_en: 'Share real objects between plates before doing it on paper.' },
      fracciones: { skills: ['operaciones', 'espacial'], es: ['Entender una fracción como partes de un entero.', 'Leer y representar fracciones con dibujos.', 'Comparar fracciones sencillas.'], en: ['Understanding a fraction as parts of a whole.', 'Reading and drawing fractions.', 'Comparing simple fractions.'],
        tip_es: 'Una pizza o una tortilla partida en trozos es la mejor forma de explicar fracciones.', tip_en: 'A pizza or a tortilla cut into slices is the best way to explain fractions.' },
      series: { skills: ['logica', 'numeros'], es: ['Descubrir la regla de una serie de números.', 'Contar de 2 en 2, de 5 en 5 y de 10 en 10.', 'Completar los números que faltan.'], en: ['Finding the rule in a number sequence.', 'Skip counting by 2s, 5s and 10s.', 'Filling in missing numbers.'],
        tip_es: 'Pregúntale "¿cuánto sube cada vez?" para que descubra la regla por sí solo.', tip_en: 'Ask "how much does it go up each time?" so they find the rule themselves.' },
      patterns: { skills: ['logica', 'atencion'], es: ['Reconocer y continuar patrones de figuras y colores.', 'Predecir qué viene después.', 'Bases del pensamiento algebraico.'], en: ['Recognizing and continuing shape and color patterns.', 'Predicting what comes next.', 'Early foundations of algebraic thinking.'],
        tip_es: 'Hagan patrones con objetos de casa (tenedor, cuchara, tenedor…) y que adivine el siguiente.', tip_en: 'Make patterns with things at home (fork, spoon, fork…) and let them guess the next one.' },
    } },
  escritura: { skills: ['lectoescritura', 'motricidad'],
    es: ['Avanzar paso a paso: trazos, letras, sílabas, palabras y frases.', 'Controlar el tamaño y la dirección de las letras.', 'Relacionar cada letra con su sonido.'],
    en: ['Going step by step: strokes, letters, syllables, words and sentences.', 'Controlling letter size and direction.', 'Linking each letter with its sound.'],
    tip_es: 'Cuida la postura y la forma de tomar el lápiz. Es mejor una línea bien hecha que una hoja completa con prisa.',
    tip_en: 'Watch posture and pencil grip. One careful line is better than a rushed full page.',
    groups: {
      trazos: { skills: ['motricidad', 'lectoescritura'], es: ['Hacer líneas rectas, curvas, zigzag y espirales.', 'Fortalecer la mano antes de escribir letras.', 'Trazar de izquierda a derecha y de arriba abajo.'], en: ['Drawing straight, curved, zigzag and spiral lines.', 'Strengthening the hand before writing letters.', 'Tracing left to right and top to bottom.'],
        tip_es: 'Que primero repase el trazo con el dedo en el aire o en arena; luego en papel.', tip_en: 'Have them trace the line with a finger in the air or in sand first, then on paper.' },
      numero: { skills: ['numeros', 'motricidad'], es: ['Escribir cada número con el trazo correcto.', 'Relacionar el número con su cantidad.', 'Mejorar la legibilidad de los números.'], en: ['Writing each number with the correct strokes.', 'Linking the number to its amount.', 'Making numbers easy to read.'],
        tip_es: 'Fíjate en la dirección: muchos niños escriben el 3 o el 7 al revés al principio, y es normal.', tip_en: 'Watch the direction: many kids write 3 or 7 backwards at first, and that’s normal.' },
      vocal: { skills: ['lectoescritura', 'motricidad'], es: ['Reconocer y escribir las cinco vocales.', 'Escuchar el sonido de cada vocal en palabras.', 'Primer paso para leer sílabas.'], en: ['Recognizing and writing the five vowels.', 'Hearing each vowel sound in words.', 'The first step toward reading syllables.'],
        tip_es: 'Busquen juntos palabras que empiecen con la vocal de la ficha.', tip_en: 'Look for words together that start with the sheet’s vowel.' },
      letra: { skills: ['lectoescritura', 'motricidad'], es: ['Escribir la letra en mayúscula y minúscula.', 'Asociar la letra con su sonido y con palabras.', 'Respetar el renglón y el tamaño.'], en: ['Writing the letter in upper and lower case.', 'Linking the letter with its sound and with words.', 'Staying on the line and keeping size even.'],
        tip_es: 'Di el sonido de la letra (no su nombre) mientras la escribe: "mmm" en vez de "eme".', tip_en: 'Say the letter’s sound (not its name) while they write it.' },
      silabas: { skills: ['lectoescritura'], es: ['Unir consonante y vocal para formar sílabas.', 'Leer sílabas en voz alta.', 'Formar palabras sencillas.'], en: ['Joining consonants and vowels into syllables.', 'Reading syllables out loud.', 'Building simple words.'],
        tip_es: 'Aplaudan cada sílaba de su nombre: ayuda a "escuchar" cómo se divide una palabra.', tip_en: 'Clap each syllable of their name: it helps them hear how words split.' },
      palabra: { skills: ['lectoescritura'], es: ['Leer y escribir palabras completas.', 'Relacionar la palabra con su dibujo.', 'Ampliar vocabulario.'], en: ['Reading and writing whole words.', 'Matching words with pictures.', 'Building vocabulary.'],
        tip_es: 'Pídele que use cada palabra en una oración dicha en voz alta.', tip_en: 'Ask them to use each word in a sentence out loud.' },
      palabras: { skills: ['lectoescritura'], es: ['Leer y escribir palabras completas.', 'Relacionar la palabra con su dibujo.', 'Ampliar vocabulario.'], en: ['Reading and writing whole words.', 'Matching words with pictures.', 'Building vocabulary.'],
        tip_es: 'Pídele que use cada palabra en una oración dicha en voz alta.', tip_en: 'Ask them to use each word in a sentence out loud.' },
      frase: { skills: ['lectoescritura'], es: ['Copiar frases completas con espacios entre palabras.', 'Usar mayúscula al inicio y punto al final.', 'Leer con fluidez y comprender lo que dice.'], en: ['Copying full sentences with spaces between words.', 'Using a capital letter at the start and a period at the end.', 'Reading fluently and understanding the meaning.'],
        tip_es: 'Después de copiarla, que la lea en voz alta y te explique qué significa.', tip_en: 'After copying it, have them read it aloud and explain what it means.' },
      trace: { skills: ['ingles', 'lectoescritura', 'motricidad'], es: ['Escribir palabras en inglés con guías de trazado.', 'Aprender vocabulario en inglés por temas.', 'Practicar letras mayúsculas.'], en: ['Writing English words with tracing guides.', 'Learning English vocabulary by theme.', 'Practicing capital letters.'],
        tip_es: 'Digan la palabra en inglés y en español en voz alta antes de trazarla.', tip_en: 'Say the word out loud in English and Spanish before tracing it.' },
      wordsearch: { skills: ['lectoescritura', 'atencion', 'ingles'], es: ['Reconocer palabras escritas entre muchas letras.', 'Revisar la ortografía letra por letra.', 'Ampliar vocabulario por temas.'], en: ['Spotting written words among many letters.', 'Checking spelling letter by letter.', 'Building vocabulary by theme.'],
        tip_es: 'Que tache cada palabra de la lista al encontrarla: así lleva la cuenta solo.', tip_en: 'Have them cross each word off the list when found so they keep track.' },
    } },
  stem: { skills: ['ciencia', 'logica', 'numeros'],
    es: ['Hacer una predicción antes de experimentar.', 'Observar, medir y anotar resultados en la hoja de registro.', 'Explicar con sus palabras por qué pasó.'],
    en: ['Making a prediction before experimenting.', 'Observing, measuring and recording results on the record sheet.', 'Explaining in their own words why it happened.'],
    tip_es: 'No le des la explicación al principio: pregunta "¿qué crees que va a pasar?" y deja que el experimento responda. Siempre con un adulto cerca.',
    tip_en: 'Don’t explain at the start: ask "what do you think will happen?" and let the experiment answer. Always with an adult nearby.' },
  certificados: { skills: ['habitos'],
    es: ['Reconocer el esfuerzo, no solo el resultado.', 'Reforzar hábitos y conductas positivas.', 'Fortalecer la autoestima y la motivación.'],
    en: ['Recognizing effort, not just results.', 'Reinforcing good habits and behavior.', 'Building self-esteem and motivation.'],
    tip_es: 'Entrega el certificado diciendo exactamente qué hizo bien: "por leer 10 minutos cada día esta semana".',
    tip_en: 'Hand over the certificate saying exactly what they did well: "for reading 10 minutes every day this week".' },
  calendarios: { skills: ['habitos', 'numeros'],
    es: ['Conocer los días, semanas y meses.', 'Seguir rutinas y organizar tareas.', 'Hacerse responsable de sus propias metas.'],
    en: ['Learning days, weeks and months.', 'Following routines and organizing chores.', 'Taking responsibility for their own goals.'],
    tip_es: 'Pónganlo a la altura de sus ojos y dejen que el niño marque lo que va cumpliendo.',
    tip_en: 'Hang it at their eye level and let them mark off what they complete.' },
  sudoku: { skills: ['logica', 'numeros', 'atencion'],
    es: ['Razonar por eliminación: qué número puede ir y cuál no.', 'Concentrarse y revisar antes de escribir.', 'Perseverar ante un reto difícil.'],
    en: ['Reasoning by elimination: which number can go where.', 'Focusing and checking before writing.', 'Persevering through a hard challenge.'],
    tip_es: 'Usen lápiz y goma. Empiecen por la fila o el cuadro al que le faltan menos números.',
    tip_en: 'Use pencil and eraser. Start with the row or box missing the fewest numbers.' },
  secuencias: { skills: ['logica', 'atencion'],
    es: ['Descubrir la regla que sigue una secuencia.', 'Predecir qué viene después.', 'Base del pensamiento matemático y la programación.'],
    en: ['Finding the rule behind a sequence.', 'Predicting what comes next.', 'A foundation for math and coding.'],
    tip_es: 'Pídele que explique la regla en voz alta: "va rojo, azul, rojo…". Si la puede decir, la entendió.',
    tip_en: 'Ask them to say the rule out loud: "red, blue, red…". If they can say it, they get it.' },
  intruso: { skills: ['logica', 'lectoescritura'],
    es: ['Clasificar objetos por categorías.', 'Encontrar qué tienen en común y qué no.', 'Explicar su razonamiento con palabras.'],
    en: ['Sorting objects into categories.', 'Finding what they share and what they don’t.', 'Explaining their reasoning in words.'],
    tip_es: 'Lo importante es el "¿por qué?". A veces hay más de una respuesta válida si la sabe explicar.',
    tip_en: 'The "why" matters most. Sometimes more than one answer works if they can explain it.' },
  colores: { skills: ['logica', 'espacial'],
    es: ['Planear rutas sin cruzar caminos.', 'Probar, equivocarse y corregir.', 'Pensar en todo el tablero a la vez.'],
    en: ['Planning paths that don’t cross.', 'Trying, making mistakes and fixing them.', 'Thinking about the whole board at once.'],
    tip_es: 'Empiecen por los pares que están cerca o en las orillas: suelen tener un solo camino posible.',
    tip_en: 'Start with pairs that are close together or on the edges: they usually have only one possible path.' },
  figuras: { skills: ['espacial', 'motricidad', 'logica'],
    es: ['Girar y acomodar piezas mentalmente.', 'Recortar con tijeras siguiendo la línea.', 'Reconocer figuras geométricas.'],
    en: ['Turning and fitting pieces in their head.', 'Cutting along the line with scissors.', 'Recognizing geometric shapes.'],
    tip_es: 'Usen tijeras de punta redonda. Si se frustra, coloca una pieza como pista.',
    tip_en: 'Use round-tip scissors. If they get frustrated, place one piece as a hint.' },
  diferencias: { skills: ['atencion', 'espacial'],
    es: ['Comparar dos imágenes con detalle.', 'Entrenar la memoria visual.', 'Buscar de forma ordenada, por zonas.'],
    en: ['Comparing two pictures in detail.', 'Training visual memory.', 'Searching in an orderly way, area by area.'],
    tip_es: 'Enséñale a revisar por partes: arriba, en medio y abajo. Así no se le escapa nada.',
    tip_en: 'Teach them to check section by section: top, middle and bottom. Nothing slips by.' },
};
// Older collections (own folders, shown inside a hub) reuse their sub-topic text.
LEARN.trazado = Object.assign({}, LEARN.escritura, LEARN.escritura.groups.trace, { groups: null });
LEARN.sopas = Object.assign({}, LEARN.escritura, LEARN.escritura.groups.wordsearch, { groups: null });
LEARN.conteo = Object.assign({}, LEARN.matematicas, LEARN.matematicas.groups.counting, { groups: null });
LEARN.patrones = Object.assign({}, LEARN.matematicas, LEARN.matematicas.groups.patterns, { groups: null });

// Sub-topics shown as their own resource on /aprender.html (slug prefix → name).
const GROUPS = {
  matematicas: {
    contar: ['Contar del 1 al 10', 'Counting 1 to 10'], counting: ['Conteo con dibujos', 'Picture counting'],
    mayor: ['Mayor, menor o igual', 'Greater, less or equal'], series: ['Series numéricas', 'Number sequences'],
    patterns: ['Patrones', 'Patterns'], sumas: ['Sumas', 'Addition'], restas: ['Restas', 'Subtraction'],
    tabla: ['Tablas de multiplicar', 'Times tables'], multiplicar: ['Multiplicación', 'Multiplication'],
    division: ['División', 'Division'], fracciones: ['Fracciones', 'Fractions'],
  },
  escritura: {
    trazos: ['Trazos', 'Pre-writing strokes'], numero: ['Escribir números', 'Writing numbers'],
    vocal: ['Vocales', 'Vowels'], letra: ['Letras', 'Letters'], silabas: ['Sílabas', 'Syllables'],
    palabra: ['Palabras', 'Words'], frase: ['Frases', 'Sentences'],
    trace: ['Palabras en inglés', 'English word tracing'], wordsearch: ['Sopas de letras', 'Word searches'],
  },
};
const groupOf = (cat, slug) => Object.keys(GROUPS[cat] || {}).find(k => slug.startsWith(k));

// Learning content for one item: its sub-topic when there is one, else the category.
function learnFor(cat, slug) {
  const L = LEARN[cat];
  if (!L) return null;
  if (slug && L.groups) {
    const key = Object.keys(L.groups).find(k => slug === k || slug.startsWith(k + '-'));
    if (key) return Object.assign({}, L, L.groups[key]);
  }
  return L;
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
const T = (es, en, tag = 'span', attrs = '') => `<${tag}${attrs} data-es="${esc(es)}" data-en="${esc(en)}">${esc(es)}</${tag}>`;

// "Grado: Kínder · 1.er grado" with links to the grade pages.
function gradeLine(cat, slug, age) {
  const G = require('./grados');
  const ids = G.gradesOf(cat, { slug, age });
  if (ids.length === G.GRADES.length) return '';
  const links = ids.map(id => { const g = G.GRADE[id];
    return `<a class="ckl-grade" href="/grado/${g.slug}/" data-es="${esc(g.es)}" data-en="${esc(g.en)}">${esc(g.es)}</a>`; }).join('');
  return `<p class="ckl-grades">${T('📚 Grado recomendado:', '📚 Recommended grade:')} ${links}</p>`;
}

// The "¿Qué aprende?" block, wrapped in markers so build-aprende.js can refresh it
// in pages that are not regenerated. `slug` given → item page (sub-topic aware).
function learnBox(cat, slug, age) {
  const L = learnFor(cat, slug);
  if (!L) return '';
  const skills = L.skills.map(id => {
    const s = SKILLS[id], es = s.emoji + ' ' + s.es, en = s.emoji + ' ' + s.en;
    return `<a class="ckl-skill" href="/aprender.html#${id}" data-es="${esc(es)}" data-en="${esc(en)}">${esc(es)}</a>`;
  }).join('');
  return `<!--aprende--><section class="ckl">
  ${T(slug ? '🎓 ¿Qué aprende con esta ficha?' : '🎓 ¿Qué aprende tu hijo?', slug ? '🎓 What does this worksheet teach?' : '🎓 What does your child learn?', 'h2', ' class="ckl-title"')}
  <div class="ckl-skills">${skills}</div>
  ${slug ? gradeLine(cat, slug, age) : ''}
  <ul class="ckl-list">${L.es.map((x, i) => T(x, L.en[i], 'li')).join('')}</ul>
  ${T('👨‍👩‍👧 Consejo para papás: ' + L.tip_es, '👨‍👩‍👧 Tip for parents: ' + L.tip_en, 'p', ' class="ckl-tip"')}
  ${T('Explorar por habilidad y edad →', 'Explore by skill and age →', 'a', ' class="ckl-more" href="/aprender.html"')}
</section><!--/aprende-->`;
}

// Insert or refresh the block in an existing page, before the first anchor found.
function injectBox(html, box, anchors) {
  const re = /<!--aprende-->[\s\S]*?<!--\/aprende-->/;
  if (re.test(html)) return html.replace(re, () => box);
  for (const a of anchors) {
    const i = html.indexOf(a);
    if (i !== -1) return html.slice(0, i) + box + '\n' + html.slice(i);
  }
  throw new Error('no insertion point');
}

module.exports = { SKILLS, BANDS, LEARN, GROUPS, groupOf, bandsOf, learnFor, learnBox, injectBox, esc };
