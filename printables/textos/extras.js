'use strict';
// Language-specific word lists and writing prompts for gen-lectura.js.
// Rhymes and blends use real words of each language (not translations).

const RHYMES = {
  es: [['🐱', 'gato', '🦆', 'pato'], ['☀️', 'sol', '🐌', 'caracol'], ['🐭', 'ratón', '🚚', 'camión'], ['🍓', 'fresa', '👸', 'princesa'], ['🌙', 'luna', '🫒', 'aceituna'],
    ['🐑', 'oveja', '🐝', 'abeja'], ['🐳', 'ballena', '🧜', 'sirena'], ['❤️', 'corazón', '⚽', 'balón'], ['🐟', 'pez', '🌰', 'nuez'], ['🐸', 'rana', '🍎', 'manzana'], ['🌸', 'flor', '🥁', 'tambor'],
    ['🛏️', 'cama', '🦙', 'llama'], ['🏠', 'casa', '☕', 'taza'], ['🐶', 'perro', '⛰️', 'cerro'], ['👞', 'zapato', '🍽️', 'plato'], ['⭐', 'estrella', '🍾', 'botella'], ['🤴', 'rey', '🐂', 'buey']],
  en: [['🐱', 'cat', '🎩', 'hat'], ['☀️', 'sun', '🍔', 'bun'], ['🐸', 'frog', '🪵', 'log'], ['🐻', 'bear', '🍐', 'pear'], ['🐭', 'mouse', '🏠', 'house'], ['🦆', 'duck', '🚚', 'truck'],
    ['⭐', 'star', '🚗', 'car'], ['🐝', 'bee', '🌳', 'tree'], ['🐐', 'goat', '⛵', 'boat'], ['🦊', 'fox', '📦', 'box'], ['🐟', 'fish', '🍽️', 'dish'], ['🔔', 'bell', '🐚', 'shell'],
    ['🐌', 'snail', '🪣', 'pail'], ['🌙', 'moon', '🥄', 'spoon'], ['🐛', 'bug', '☕', 'mug'], ['🐶', 'dog', '🌫️', 'fog'], ['👑', 'king', '💍', 'ring']],
};

const BLENDS = {
  es: { bank: 'bl   br   cl   cr   dr   fl   fr   gl   gr   pl   tr', words: [['🐉', 'dragón', 'dr'], ['🌸', 'flor', 'fl'], ['🚂', 'tren', 'tr'], ['🍽️', 'plato', 'pl'], ['🐊', 'cocodrilo', 'dr'], ['📕', 'libro', 'br'], ['🧱', 'bloque', 'bl'], ['🍓', 'fresa', 'fr'],
    ['🐯', 'tigre', 'gr'], ['🎈', 'globo', 'gl'], ['⭐', 'estrella', 'tr'], ['🎺', 'trompeta', 'tr'], ['🖍️', 'crayón', 'cr'], ['🥦', 'brócoli', 'br'], ['🪶', 'pluma', 'pl'], ['🏆', 'trofeo', 'tr'],
    ['🦓', 'cebra', 'br'], ['🦗', 'grillo', 'gr'], ['🐐', 'cabra', 'br'], ['🦩', 'flamenco', 'fl'], ['🦀', 'cangrejo', 'gr'], ['📏', 'regla', 'gl'], ['🚲', 'bicicleta', 'cl'], ['⚓', 'ancla', 'cl'], ['🎤', 'micrófono', 'cr']] },
  en: { bank: 'bl  br  cl  cr  dr  fl  fr  gl  gr  pl  sl  sn  sp  st  sw  tr', words: [['🐸', 'frog', 'fr'], ['🌳', 'tree', 'tr'], ['🚂', 'train', 'tr'], ['⭐', 'star', 'st'], ['🦀', 'crab', 'cr'], ['🍇', 'grapes', 'gr'], ['🌸', 'flower', 'fl'],
    ['🧱', 'block', 'bl'], ['🍽️', 'plate', 'pl'], ['🐍', 'snake', 'sn'], ['🥁', 'drum', 'dr'], ['🌍', 'globe', 'gl'], ['🖍️', 'crayon', 'cr'], ['🍞', 'bread', 'br'], ['🧹', 'broom', 'br'], ['🛝', 'slide', 'sl'],
    ['☃️', 'snowman', 'sn'], ['🕷️', 'spider', 'sp'], ['🥄', 'spoon', 'sp'], ['👗', 'dress', 'dr'], ['🐉', 'dragon', 'dr'], ['🏊', 'swim', 'sw'], ['🛷', 'sled', 'sl'], ['🎺', 'trumpet', 'tr'], ['🧤', 'gloves', 'gl'],
    ['🚩', 'flag', 'fl'], ['☁️', 'cloud', 'cl'], ['🕐', 'clock', 'cl'], ['🤡', 'clown', 'cl'], ['🐊', 'crocodile', 'cr']] },
};

const AFFIXES = {
  es: { preNote: 'A. Prefijos: van ANTES de la palabra (des = lo contrario, re = otra vez, in/im = no)', sufNote: 'B. Sufijos: van DESPUÉS (ito/ita = pequeño, ero = oficio u objeto, oso = que tiene)',
    pre: [['des', 'atar'], ['des', 'hacer'], ['re', 'leer'], ['re', 'hacer'], ['in', 'feliz'], ['im', 'posible'], ['des', 'ordenar'], ['pre', 'calentar'], ['re', 'escribir'], ['in', 'útil'], ['des', 'conectar'], ['re', 'construir']],
    suf: [['gato', 'ito', 'gatito'], ['casa', 'ita', 'casita'], ['zapato', 'ero', 'zapatero'], ['miedo', 'oso', 'miedoso'], ['jardín', 'ero', 'jardinero'], ['flor', 'ero', 'florero'],
      ['libro', 'ería', 'librería'], ['pan', 'adero', 'panadero'], ['cariño', 'oso', 'cariñoso'], ['rápido', 'mente', 'rápidamente'], ['fácil', 'mente', 'fácilmente'], ['pelota', 'ita', 'pelotita']] },
  en: { preNote: 'A. Prefixes go BEFORE the word (un/dis = not, re = again, pre = before, mis = wrongly)', sufNote: 'B. Suffixes go AFTER (ful = full of, less = without, ly = in a way, er = a person who, ness = state of)',
    pre: [['un', 'happy'], ['re', 'read'], ['un', 'lock'], ['re', 'play'], ['pre', 'heat'], ['dis', 'like'], ['un', 'kind'], ['re', 'write'], ['mis', 'spell'], ['dis', 'agree'], ['re', 'build'], ['un', 'safe']],
    suf: [['help', 'ful', 'helpful'], ['care', 'less', 'careless'], ['quick', 'ly', 'quickly'], ['teach', 'er', 'teacher'], ['dark', 'ness', 'darkness'], ['play', 'ful', 'playful'],
      ['fear', 'less', 'fearless'], ['slow', 'ly', 'slowly'], ['paint', 'er', 'painter'], ['kind', 'ness', 'kindness'], ['hope', 'ful', 'hopeful'], ['farm', 'er', 'farmer']] },
};

// Short picture stories to put in order (Pre-K / Kindergarten): [emoji, es, en]
const STORIES = [
  { es: 'Hacer un pastel', en: 'Baking a Cake', steps: [['🛒', 'comprar', 'shop'], ['🥣', 'mezclar', 'mix'], ['🔥', 'hornear', 'bake'], ['🎂', 'comer', 'eat']] },
  { es: 'Plantar una flor', en: 'Planting a Flower', steps: [['🌰', 'semilla', 'seed'], ['💧', 'regar', 'water'], ['🌱', 'brota', 'sprout'], ['🌻', 'flor', 'bloom']] },
  { es: 'Bañar al perro', en: 'Washing the Dog', steps: [['🐶', 'perro sucio', 'muddy dog'], ['🛁', 'a la tina', 'into the tub'], ['🧽', 'tallar', 'scrub'], ['✨', '¡limpio!', 'clean!']] },
  { es: 'Mi mañana', en: 'My Morning', steps: [['⏰', 'despertar', 'wake up'], ['🪥', 'lavar dientes', 'brush teeth'], ['👕', 'vestirse', 'get dressed'], ['🎒', 'a la escuela', 'go to school']] },
  { es: 'El muñeco de nieve', en: 'The Snowman', steps: [['❄️', 'nieva', 'it snows'], ['⚪', 'hacer bolas', 'roll balls'], ['⛄', 'armar', 'build'], ['🥕', 'ponerle nariz', 'add a nose']] },
  { es: 'Nace un pollito', en: 'A Chick Hatches', steps: [['🥚', 'huevo', 'egg'], ['🐣', 'sale', 'hatches'], ['🐥', 'pollito', 'chick'], ['🐔', 'gallina', 'hen']] },
  { es: 'Un sándwich', en: 'A Sandwich', steps: [['🍞', 'pan', 'bread'], ['🧀', 'queso', 'cheese'], ['🍅', 'tomate', 'tomato'], ['🥪', '¡listo!', 'ready!']] },
  { es: 'Después de la lluvia', en: 'After the Rain', steps: [['☁️', 'nubes', 'clouds'], ['🌧️', 'llueve', 'rain'], ['☀️', 'sale el sol', 'sun comes out'], ['🌈', 'arcoíris', 'rainbow']] },
  { es: 'Una carta', en: 'A Letter', steps: [['✏️', 'escribir', 'write'], ['✉️', 'sobre', 'envelope'], ['📮', 'buzón', 'mailbox'], ['📬', 'llega', 'arrives']] },
  { es: 'Mi cumpleaños', en: 'My Birthday', steps: [['🎈', 'decorar', 'decorate'], ['🎁', 'regalos', 'gifts'], ['🎂', 'pastel', 'cake'], ['🕯️', 'soplar velas', 'blow candles']] },
  { es: 'Lavarse las manos', en: 'Washing Hands', steps: [['🚰', 'agua', 'water'], ['🧼', 'jabón', 'soap'], ['👐', 'tallar', 'scrub'], ['🧻', 'secar', 'dry']] },
  { es: 'La mariposa', en: 'The Butterfly', steps: [['🥚', 'huevo', 'egg'], ['🐛', 'oruga', 'caterpillar'], ['🫘', 'capullo', 'cocoon'], ['🦋', 'mariposa', 'butterfly']] },
];

// Writing organizers: box labels [es, en] and topic prompts [es, en] (one sheet per prompt).
const ORGS = {
  'org-parrafo': { t: ['Mi párrafo (hamburguesa)', 'Paragraph Burger'], ins: ['Planea tu párrafo: idea principal, detalles y cierre', 'Plan your paragraph: main idea, details and closing'],
    boxes: [['🍞 Oración principal: ¿de qué trata?', '🍞 Topic sentence: what is it about?', '#fde68a'], ['🥬 Detalle 1', '🥬 Detail 1', '#dcfce7'], ['🍅 Detalle 2', '🍅 Detail 2', '#fee2e2'], ['🧀 Detalle 3', '🧀 Detail 3', '#fef9c3'], ['🍞 Oración de cierre', '🍞 Closing sentence', '#fde68a']],
    prompts: [['Mi animal favorito', 'My favorite animal'], ['Un día en el parque', 'A day at the park'], ['Mi comida favorita', 'My favorite food'], ['Mi mejor amigo o amiga', 'My best friend'], ['Lo que me gusta de mi escuela', 'What I like about my school'],
      ['Mi juguete favorito', 'My favorite toy'], ['Cómo cuidar una mascota', 'How to take care of a pet'], ['Mi estación del año favorita', 'My favorite season'], ['Un lugar especial para mí', 'A special place for me'], ['Cuando sea grande quiero ser…', 'When I grow up I want to be…'],
      ['Mi familia', 'My family'], ['Un deporte que me gusta', 'A sport I like'], ['Mi superhéroe inventado', 'My made-up superhero'], ['El mejor día de mi vida', 'The best day of my life'], ['Cómo ayudo en casa', 'How I help at home']] },
  'org-opinion': { t: ['Texto de opinión', 'Opinion Writing'], ins: ['Di lo que piensas y explica por qué', 'Say what you think and explain why'],
    boxes: [['💬 Mi opinión: yo creo que…', '💬 My opinion: I think that…', '#e0e7ff'], ['1️⃣ Razón 1 y un ejemplo', '1️⃣ Reason 1 and an example', '#dcfce7'], ['2️⃣ Razón 2 y un ejemplo', '2️⃣ Reason 2 and an example', '#fef9c3'], ['3️⃣ Razón 3 y un ejemplo', '3️⃣ Reason 3 and an example', '#fee2e2'], ['✅ Conclusión: por eso pienso que…', '✅ Conclusion: that is why I think…', '#e0e7ff']],
    prompts: [['¿Perros o gatos?', 'Dogs or cats?'], ['¿Debería haber más recreo?', 'Should recess be longer?'], ['¿Cuál es la mejor estación del año?', 'What is the best season?'], ['¿Los niños deberían tener celular?', 'Should kids have phones?'], ['¿Libro o película?', 'Book or movie?']] },
  'org-informativo': { t: ['Texto informativo', 'Informative Writing'], ins: ['Explica un tema con datos', 'Explain a topic with facts'],
    boxes: [['📌 Tema e introducción', '📌 Topic and introduction', '#e0f2fe'], ['🔎 Dato importante 1', '🔎 Key fact 1', '#dcfce7'], ['🔎 Dato importante 2', '🔎 Key fact 2', '#fef9c3'], ['🔎 Dato importante 3', '🔎 Key fact 3', '#fee2e2'], ['🏁 Cierre: lo más importante es…', '🏁 Closing: the most important thing is…', '#e0f2fe']],
    prompts: [['Un animal increíble', 'An amazing animal'], ['Un planeta del sistema solar', 'A planet in the solar system'], ['Cómo se hace el pan', 'How bread is made'], ['Un país que me gustaría conocer', 'A country I would like to visit'], ['Un invento importante', 'An important invention']] },
  'org-narrativo': { t: ['Mi cuento', 'Story Planner'], ins: ['Planea tu historia antes de escribirla', 'Plan your story before you write it'],
    boxes: [['👤 Personajes y 🗺️ lugar', '👤 Characters and 🗺️ setting', '#fce7f3', 0.8], ['🌅 Inicio: ¿cómo empieza?', '🌅 Beginning: how does it start?', '#e0f2fe'], ['⚡ Problema: ¿qué sale mal?', '⚡ Problem: what goes wrong?', '#fee2e2'], ['🧩 Desarrollo: ¿qué hacen?', '🧩 Middle: what do they do?', '#fef9c3'], ['🌈 Final: ¿cómo se resuelve?', '🌈 Ending: how is it solved?', '#dcfce7']],
    prompts: [['Un dragón que tenía miedo', 'A dragon who was scared'], ['La puerta secreta', 'The secret door'], ['Un día sin gravedad', 'A day without gravity'], ['Mi mascota habla', 'My pet can talk'], ['Perdidos en el bosque', 'Lost in the forest']] },
  'org-cuento-dibujo': { t: ['Mi cuento en dibujos', 'My Picture Story'], ins: ['Dibuja el inicio, el medio y el final', 'Draw the beginning, middle and end'],
    boxes: [['1️⃣ Inicio', '1️⃣ Beginning', '#e0f2fe'], ['2️⃣ Medio', '2️⃣ Middle', '#fef9c3'], ['3️⃣ Final', '3️⃣ End', '#dcfce7']],
    prompts: [['Mi día favorito', 'My favorite day'], ['Un animal perdido', 'A lost animal'], ['La fiesta', 'The party']] },
  'org-idea-principal': { t: ['Idea principal y detalles', 'Main Idea and Details'], ins: ['Lee un texto y completa', 'Read a text and fill in'],
    boxes: [['📖 Título del texto', '📖 Title of the text', '#f1f5f9', 0.5], ['⭐ Idea principal', '⭐ Main idea', '#e0e7ff', 1.2], ['🔹 Detalle que la apoya', '🔹 Supporting detail', '#dcfce7'], ['🔹 Detalle que la apoya', '🔹 Supporting detail', '#fef9c3'], ['🔹 Detalle que la apoya', '🔹 Supporting detail', '#fee2e2']],
    prompts: [['Un texto de ciencias', 'A science text'], ['Una noticia', 'A news article'], ['Un capítulo de tu libro', 'A chapter of your book']] },
  'org-capitulos': { t: ['Registro de lectura por capítulos', 'Chapter Book Reading Log'], ins: ['Escribe lo más importante de cada capítulo', 'Write the most important part of each chapter'],
    boxes: [['📚 Libro y autor', '📚 Book and author', '#f1f5f9', 0.5], ['Capítulo ___: ¿qué pasó?', 'Chapter ___: what happened?', '#e0f2fe'], ['Capítulo ___: ¿qué pasó?', 'Chapter ___: what happened?', '#dcfce7'], ['Capítulo ___: ¿qué pasó?', 'Chapter ___: what happened?', '#fef9c3'], ['Capítulo ___: ¿qué pasó?', 'Chapter ___: what happened?', '#fee2e2'], ['🔮 ¿Qué crees que pasará?', '🔮 What do you think will happen?', '#fce7f3', 0.8]],
    prompts: [['Semana 1', 'Week 1'], ['Semana 2', 'Week 2'], ['Semana 3', 'Week 3']] },
  'org-resumen': { t: ['Resumen', 'Summary'], ins: ['Resume un texto en pocas palabras', 'Summarize a text in a few words'],
    boxes: [['👤 ¿Quién?', '👤 Somebody', '#e0f2fe', 0.7], ['🎯 ¿Qué quería?', '🎯 Wanted', '#dcfce7', 0.7], ['⚡ ¿Pero qué pasó?', '⚡ But', '#fee2e2', 0.7], ['🧩 ¿Entonces qué hizo?', '🧩 So', '#fef9c3', 0.7], ['🏁 ¿Cómo terminó?', '🏁 Then', '#e0e7ff', 0.7], ['✍️ Mi resumen en 2 o 3 oraciones', '✍️ My summary in 2–3 sentences', '#f1f5f9', 1.3]],
    prompts: [['Un cuento', 'A story'], ['Una película', 'A movie'], ['Un capítulo', 'A chapter']] },
  'org-ensayo': { t: ['Ensayo de varios párrafos', 'Multi-Paragraph Essay'], ins: ['Introducción, desarrollo y conclusión', 'Introduction, body and conclusion'],
    boxes: [['🎯 Introducción: tema e idea central', '🎯 Introduction: topic and main idea', '#e0e7ff'], ['¶ Párrafo 1: idea + ejemplos', '¶ Paragraph 1: idea + examples', '#dcfce7'], ['¶ Párrafo 2: idea + ejemplos', '¶ Paragraph 2: idea + examples', '#fef9c3'], ['¶ Párrafo 3: idea + ejemplos', '¶ Paragraph 3: idea + examples', '#fee2e2'], ['🏁 Conclusión', '🏁 Conclusion', '#e0e7ff']],
    prompts: [['¿Por qué es importante leer?', 'Why is reading important?'], ['Cómo cuidar el planeta', 'How to take care of the planet'], ['Mi héroe o heroína', 'My hero'], ['Los beneficios del deporte', 'The benefits of sports'], ['Un problema de mi comunidad y su solución', 'A problem in my community and its solution'],
      ['¿Deberían los niños tener tarea?', 'Should kids have homework?'], ['La tecnología en la escuela', 'Technology at school'], ['Por qué debemos proteger a los animales', 'Why we should protect animals'], ['El valor de la amistad', 'The value of friendship'], ['Cómo ahorrar agua en casa', 'How to save water at home'],
      ['Mi lugar favorito del mundo', 'My favorite place in the world'], ['Lo que aprendí de un error', 'What I learned from a mistake'], ['¿Por qué estudiar otro idioma?', 'Why learn another language?'], ['Ventajas y desventajas de los videojuegos', 'Pros and cons of video games'], ['Una persona que admiro', 'A person I admire']] },
  'org-investigacion': { t: ['Mi investigación', 'My Research Project'], ins: ['Investiga un tema y presenta lo que aprendiste', 'Research a topic and present what you learned'],
    boxes: [['❓ Mi pregunta de investigación', '❓ My research question', '#e0e7ff', 0.7], ['📚 Dónde busqué', '📚 Where I looked', '#f1f5f9', 0.8], ['📝 Notas: lo que encontré', '📝 Notes: what I found', '#dcfce7', 1.6], ['💡 Lo que aprendí', '💡 What I learned', '#fef9c3'], ['🎤 Cómo lo voy a presentar', '🎤 How I will present it', '#fee2e2', 0.7]],
    prompts: [['Los dinosaurios', 'Dinosaurs'], ['Los volcanes', 'Volcanoes'], ['Un animal en peligro de extinción', 'An endangered animal'], ['El cuerpo humano', 'The human body'], ['Los planetas', 'The planets'], ['Una civilización antigua', 'An ancient civilization'], ['Los océanos', 'The oceans'],
      ['Un inventor famoso', 'A famous inventor'], ['El reciclaje', 'Recycling'], ['Las abejas', 'Bees'], ['Un país del mundo', 'A country of the world'], ['Las tormentas', 'Storms'], ['Los insectos', 'Insects'], ['Las pirámides', 'The pyramids'], ['La Luna', 'The Moon']] },
  'org-fuentes': { t: ['Investigación con fuentes', 'Research with Sources'], ins: ['Anota cada fuente y lo que aprendiste de ella', 'Write down each source and what you learned from it'],
    boxes: [['❓ Tema o pregunta', '❓ Topic or question', '#e0e7ff', 0.6], ['📗 Fuente 1 (título, autor o sitio) y dato o cita', '📗 Source 1 (title, author or site) and fact or quote', '#dcfce7'], ['📘 Fuente 2 y dato o cita', '📘 Source 2 and fact or quote', '#e0f2fe'], ['📙 Fuente 3 y dato o cita', '📙 Source 3 and fact or quote', '#fef9c3'], ['✍️ Mi conclusión con mis palabras', '✍️ My conclusion in my own words', '#fee2e2']],
    prompts: [['El cambio climático', 'Climate change'], ['La historia de mi ciudad', 'The history of my city'], ['Un científico famoso', 'A famous scientist'], ['Los arrecifes de coral', 'Coral reefs'], ['La exploración espacial', 'Space exploration'], ['Las energías renovables', 'Renewable energy'],
      ['Una especie invasora', 'An invasive species'], ['Los terremotos', 'Earthquakes'], ['La alimentación saludable', 'Healthy eating'], ['Una mujer que cambió la historia', 'A woman who changed history'], ['Los pueblos indígenas de mi país', 'Indigenous peoples of my country'],
      ['El agua en el planeta', 'Water on Earth'], ['Los inventos de la antigua China', 'Inventions of ancient China'], ['La migración de los animales', 'Animal migration'], ['Internet: cómo funciona', 'How the internet works']] },
  'org-evidencia': { t: ['Afirmación y evidencia', 'Claim and Evidence'], ins: ['Apoya tus ideas citando el texto', 'Support your ideas by quoting the text'],
    boxes: [['📖 Texto que leí', '📖 Text I read', '#f1f5f9', 0.5], ['💬 Mi afirmación: yo pienso que…', '💬 My claim: I think that…', '#e0e7ff'], ['🔎 Evidencia 1: "cita" (página __)', '🔎 Evidence 1: "quote" (page __)', '#dcfce7'], ['🔎 Evidencia 2: "cita" (página __)', '🔎 Evidence 2: "quote" (page __)', '#fef9c3'], ['🧠 Explicación: esto demuestra que…', '🧠 Explanation: this shows that…', '#fee2e2']],
    prompts: [['Un cuento', 'A story'], ['Un texto informativo', 'An informational text'], ['Un poema', 'A poem']] },
  'org-venn': { t: ['Comparar dos textos', 'Compare Two Texts'], ins: ['¿En qué se parecen y en qué se diferencian?', 'How are they alike and different?'], venn: true,
    prompts: [['Dos cuentos', 'Two stories'], ['Un cuento y su película', 'A book and its movie'], ['Dos textos de animales', 'Two texts about animals'], ['Una leyenda y un texto informativo', 'A legend and an informational text'], ['Dos personajes', 'Two characters'], ['Dos poemas', 'Two poems'], ['Dos noticias', 'Two news articles']] },
};

module.exports = { RHYMES, BLENDS, AFFIXES, STORIES, ORGS };
