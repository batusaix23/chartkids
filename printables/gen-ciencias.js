'use strict';
// printables/gen-ciencias.js — "Ciencias", in Spanish and English: sorting, matching,
// circle-the-answer and ordering sheets built from the topic banks in
// printables/textos/ciencias.js (each sheet draws a different selection), labeled
// diagrams (plant parts, solar system) and science readings. 15+ sheets per science goal.
// Run: node printables/gen-ciencias.js --write

const L = require('./lib');
const { W, BODY_TOP } = L;
const Y = require('./layouts');
const C = require('./textos/ciencias');
const { passageSheet } = require('./gen-lectura');

const li = lang => (lang === 'en' ? 1 : 0);
// n items with every column represented (as evenly as possible).
function pickBalanced(pool, nCols, n, r) {
  const byCol = [...Array(nCols)].map((_, k) => L.shuffle(pool.filter(p => p[3] === k), r));
  const out = [];
  for (let round = 0; out.length < n && round < 20; round++) for (const col of byCol) if (col[round] && out.length < n) out.push(col[round]);
  return out;
}
const sortSheet = (key, lang, n = 8, note) => (r, answer) => {
  const S = C.SORTS[key], i = li(lang);
  const items = pickBalanced(S.pool, S.cols.length, n, r).map(p => [p[0], p[1 + i], p[3]]);
  return Y.sortTable(S.cols.map(c => [c[0], c[1 + i]]), items, r, answer, { note: note && note[i] });
};
const matchSheet = (key, lang, n = 5) => (r, answer) => {
  const i = li(lang), set = L.shuffle(C.MATCHES[key], r).slice(0, n);
  return Y.matchLines(set.map(m => [m[0], m[1 + i], m[3], m[4 + i]]), r, answer);
};
const orderSheet = (list, idx, lang) => (r, answer) => Y.orderBoxes(idx.map(k => ({ title: list[k][lang], steps: list[k].steps.map(s => [s[0], s[1 + li(lang)]]) })), r, answer);
const needsSheet = lang => (r, answer) => Y.circleRows(L.shuffle(C.NEEDS, r).slice(0, 6).map(n => ({ emoji: n.emoji, text: n[lang], opts: n.opts, ans: n.ans })), answer);
const factsSheet = lang => (r, answer) => {
  const i = li(lang), opts = i ? ['True', 'False'] : ['Verdadero', 'Falso'];
  return Y.circleRows(L.shuffle(C.SPACE_FACTS, r).slice(0, 7).map(f => ({ emoji: '🪐', text: f[i], opts, ans: f[2] ? 0 : 1 })), answer, { optSize: 18 });
};

// Planets in order: orbit diagram + word bank + 4 questions.
const PLANETS = [['Mercurio', 'Mercury'], ['Venus', 'Venus'], ['Tierra', 'Earth'], ['Marte', 'Mars'], ['Júpiter', 'Jupiter'], ['Saturno', 'Saturn'], ['Urano', 'Uranus'], ['Neptuno', 'Neptune']];
const planets = lang => (r, answer) => {
  const i = li(lang), names = PLANETS.map(p => p[i]);
  let s = Y.txt(W / 2, BODY_TOP + 36, (i ? 'Word bank: ' : 'Banco: ') + L.shuffle(names, r).join(' · '), { size: 18, anchor: 'middle', color: '#475569' });
  const cy = BODY_TOP + 50, R = [10, 14, 15, 12, 34, 30, 22, 21];
  s += `<circle cx="20" cy="${cy + 250}" r="120" fill="#fde047" stroke="#f59e0b" stroke-width="4"/>` + Y.txt(40, cy + 258, i ? 'Sun' : 'Sol', { size: 26, weight: 900 });
  names.forEach((p, k) => {
    const x = 190 + k * 74, y = cy + 250 + (k % 2 ? -90 : 90);
    s += `<circle cx="${x}" cy="${y}" r="${R[k]}" fill="${['#a8a29e', '#fcd34d', '#60a5fa', '#f87171', '#fdba74', '#fde68a', '#67e8f9', '#818cf8'][k]}" stroke="#334155" stroke-width="2"/>` +
      `<rect x="${x - 36}" y="${y + (k % 2 ? -R[k] - 52 : R[k] + 12)}" width="72" height="36" rx="8" fill="#fff" stroke="#1e293b" stroke-width="2"/>`;
    if (answer) s += Y.txt(x, y + (k % 2 ? -R[k] - 28 : R[k] + 36), p, { size: 13, anchor: 'middle', color: '#dc2626', weight: 900 });
  });
  const qs = i ? [['Which planet is the largest?', 'Jupiter'], ['Which planet has very visible rings?', 'Saturn'], ['What place is Earth from the Sun?', '3rd (third)'], ['Which planet is closest to the Sun?', 'Mercury']]
    : [['¿Cuál es el planeta más grande?', 'Júpiter'], ['¿Qué planeta tiene anillos muy visibles?', 'Saturno'], ['¿En qué lugar está la Tierra desde el Sol?', '3.º (tercero)'], ['¿Cuál es el planeta más cercano al Sol?', 'Mercurio']];
  qs.forEach(([q, a], k) => {
    const y = BODY_TOP + 580 + k * 56;
    s += Y.txt(50, y, `${k + 1}. ${q}`, { size: 19, weight: 800 }) + Y.lineAt(60, W - 60, y + 30);
    if (answer) s += Y.txt(66, y + 25, a, { size: 18, color: '#dc2626' });
  });
  return { body: s, answers: names };
};
// Parts of a plant: label the diagram.
const plantParts = lang => (r, answer) => {
  const i = li(lang);
  const parts = [[['flor', 'flower'], 330, 330], [['hoja', 'leaf'], 520, 500], [['tallo', 'stem'], 520, 640], [['raíz', 'roots'], 520, 850], [['fruto', 'fruit'], 160, 460]];
  let s = Y.txt(W / 2, BODY_TOP + 36, (i ? 'Word bank: ' : 'Banco: ') + L.shuffle(parts.map(p => p[0][i]), r).join(' · '), { size: 20, anchor: 'middle', color: '#475569' }) + '<g transform="translate(0,40)">';
  s += `<line x1="330" y1="330" x2="330" y2="760" stroke="#16a34a" stroke-width="12"/><ellipse cx="400" cy="470" rx="70" ry="26" fill="#86efac" stroke="#15803d" stroke-width="3" transform="rotate(-25 400 470)"/>` +
    `<ellipse cx="260" cy="560" rx="70" ry="26" fill="#86efac" stroke="#15803d" stroke-width="3" transform="rotate(25 260 560)"/><circle cx="330" cy="290" r="40" fill="#facc15" stroke="#a16207" stroke-width="3"/>` +
    [0, 1, 2, 3, 4, 5, 6, 7].map(k => { const px = 330 + 58 * Math.cos(k * Math.PI / 4), py = 290 + 58 * Math.sin(k * Math.PI / 4); return `<ellipse cx="${px}" cy="${py}" rx="26" ry="14" fill="#f472b6" stroke="#be185d" stroke-width="2" transform="rotate(${k * 45} ${px} ${py})"/>`; }).join('') +
    `<circle cx="230" cy="430" r="22" fill="#ef4444" stroke="#991b1b" stroke-width="3"/><line x1="250" y1="440" x2="325" y2="470" stroke="#16a34a" stroke-width="5"/>` +
    `<rect x="160" y="760" width="340" height="12" fill="#a16207"/>` + [-60, -25, 0, 25, 60].map(d => `<path d="M330,770 Q${330 + d},820 ${330 + d * 1.6},880" fill="none" stroke="#92400e" stroke-width="5"/>`).join('') + '</g>';
  parts.forEach(([name, x, y]) => {
    const tx = x > 330 ? x + 60 : x - 150;
    s += `<line x1="${x > 330 ? x : x + 30}" y1="${y}" x2="${x > 330 ? tx : tx + 130}" y2="${y}" stroke="#1e293b" stroke-width="2" stroke-dasharray="5 4"/><rect x="${tx}" y="${y - 24}" width="130" height="42" rx="8" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>`;
    if (answer) s += Y.txt(tx + 65, y + 6, name[i], { size: 22, anchor: 'middle', color: '#dc2626', weight: 900 });
  });
  return { body: s, answers: parts.map(p => p[0][i]) };
};

// Science readings: { slug, lv, es: { t, text, qs }, en: { t, text, qs } } with qs [{ q, ans, opts? }].
const READINGS = [
  { slug: 'erosion', lv: 2,
    es: { t: 'Cómo cambia la Tierra: la erosión', text: 'La Tierra parece quieta, pero cambia todo el tiempo. El viento, el agua y el hielo desgastan las rocas poco a poco y se llevan pedacitos de tierra a otros lugares. A esto se le llama erosión. Un río puede tardar miles de años en formar un cañón profundo. Las olas del mar cambian la forma de las playas. Las raíces de las plantas ayudan a detener la erosión porque sujetan la tierra.',
      qs: [{ q: '¿Qué es la erosión?', ans: 'El desgaste de rocas y tierra por viento, agua y hielo.' }, { q: '¿Qué puede formar un río con el tiempo?', ans: 'Un cañón profundo.' }, { q: '¿Qué cambia la forma de las playas?', opts: ['las olas del mar', 'las nubes', 'los peces'], ans: 0 }, { q: '¿Cómo ayudan las plantas a detener la erosión?', ans: 'Sus raíces sujetan la tierra.' }] },
    en: { t: 'How Earth Changes: Erosion', text: 'Earth seems still, but it changes all the time. Wind, water and ice slowly wear down rocks and carry bits of soil to other places. This is called erosion. A river can take thousands of years to carve a deep canyon. Ocean waves change the shape of beaches. Plant roots help stop erosion because they hold the soil in place.',
      qs: [{ q: 'What is erosion?', ans: 'Rock and soil being worn away by wind, water and ice.' }, { q: 'What can a river form over time?', ans: 'A deep canyon.' }, { q: 'What changes the shape of beaches?', opts: ['ocean waves', 'clouds', 'fish'], ans: 0 }, { q: 'How do plants help stop erosion?', ans: 'Their roots hold the soil.' }] } },
  { slug: 'habitats', lv: 2,
    es: { t: 'Cada animal en su hogar', text: 'Un hábitat es el lugar donde vive un ser vivo y donde encuentra comida, agua y refugio. En el desierto hace mucho calor y llueve poco; el camello guarda grasa en su joroba para aguantar muchos días. En los polos hace un frío extremo; el oso polar tiene pelaje grueso y una capa de grasa. En la selva llueve mucho y hay árboles enormes donde viven monos y guacamayas.',
      qs: [{ q: '¿Qué es un hábitat?', ans: 'El lugar donde un ser vivo encuentra comida, agua y refugio.' }, { q: '¿Cómo aguanta el camello en el desierto?', ans: 'Guarda grasa en su joroba.' }, { q: '¿Qué protege al oso polar del frío?', ans: 'Su pelaje grueso y una capa de grasa.' }, { q: '¿Dónde viven los monos y las guacamayas?', opts: ['en el desierto', 'en la selva', 'en el polo'], ans: 1 }] },
    en: { t: 'Every Animal in Its Home', text: 'A habitat is the place where a living thing lives and finds food, water and shelter. In the desert it is very hot and it rarely rains; a camel stores fat in its hump to last many days. At the poles it is extremely cold; a polar bear has thick fur and a layer of fat. In the rainforest it rains a lot, and monkeys and macaws live in giant trees.',
      qs: [{ q: 'What is a habitat?', ans: 'The place where a living thing finds food, water and shelter.' }, { q: 'How does a camel survive in the desert?', ans: 'It stores fat in its hump.' }, { q: 'What protects a polar bear from the cold?', ans: 'Thick fur and a layer of fat.' }, { q: 'Where do monkeys and macaws live?', opts: ['in the desert', 'in the rainforest', 'at the pole'], ans: 1 }] } },
  { slug: 'energia', lv: 4,
    es: { t: 'La energía cambia de forma', text: 'La energía no se crea ni se destruye: se transforma. Cuando comes, tu cuerpo convierte la energía de los alimentos en movimiento y calor. Un foco transforma la energía eléctrica en luz y también en un poco de calor. Los paneles solares atrapan la energía del Sol y la convierten en electricidad. En un molino de viento, el aire hace girar las aspas y ese giro se convierte en energía eléctrica. Las energías del Sol, el viento o el agua se llaman renovables porque no se acaban.',
      qs: [{ q: '¿Qué quiere decir que la energía "se transforma"?', ans: 'Que cambia de una forma a otra.' }, { q: '¿En qué transforma un foco la energía eléctrica?', ans: 'En luz y un poco de calor.' }, { q: '¿Qué hace un panel solar?', ans: 'Convierte la energía del Sol en electricidad.' }, { q: '¿Por qué la energía del viento es renovable?', ans: 'Porque no se acaba.' }, { q: 'Da un ejemplo de transformación de energía en tu casa.', ans: 'La estufa: gas en calor; la licuadora: electricidad en movimiento.' }] },
    en: { t: 'Energy Changes Form', text: 'Energy is not created or destroyed: it changes form. When you eat, your body turns the energy in food into motion and heat. A light bulb turns electrical energy into light and a little heat. Solar panels capture the Sun’s energy and turn it into electricity. In a wind turbine, moving air spins the blades, and that spinning becomes electrical energy. Energy from the Sun, wind or water is called renewable because it does not run out.',
      qs: [{ q: 'What does it mean that energy "changes form"?', ans: 'It changes from one kind to another.' }, { q: 'What does a light bulb turn electricity into?', ans: 'Light and a little heat.' }, { q: 'What does a solar panel do?', ans: 'It turns the Sun’s energy into electricity.' }, { q: 'Why is wind energy renewable?', ans: 'Because it does not run out.' }, { q: 'Give an example of energy changing form at home.', ans: 'A stove turns gas into heat; a blender turns electricity into motion.' }] } },
  { slug: 'rocas', lv: 4,
    es: { t: 'Las rocas cuentan la historia de la Tierra', text: 'Las rocas se forman de tres maneras. Las rocas ígneas nacen cuando el magma de los volcanes se enfría y se endurece. Las rocas sedimentarias se forman cuando capas de arena, lodo y restos de seres vivos se acumulan durante millones de años y se aprietan; en ellas a veces se encuentran fósiles. Las rocas metamórficas aparecen cuando otras rocas reciben mucho calor y presión bajo la tierra. Al estudiar las capas de roca, los geólogos descubren cómo era la Tierra hace mucho tiempo.',
      qs: [{ q: '¿Cómo se forman las rocas ígneas?', ans: 'Cuando el magma se enfría y se endurece.' }, { q: '¿En qué tipo de roca hay fósiles?', ans: 'En las sedimentarias.' }, { q: '¿Qué necesitan las rocas metamórficas?', ans: 'Mucho calor y presión bajo la tierra.' }, { q: '¿Qué descubren los geólogos?', ans: 'Cómo era la Tierra hace mucho tiempo.' }, { q: '¿Qué significa "se acumulan"?', ans: 'Se juntan unas sobre otras.' }] },
    en: { t: 'Rocks Tell Earth’s Story', text: 'Rocks form in three ways. Igneous rocks form when magma from volcanoes cools and hardens. Sedimentary rocks form when layers of sand, mud and the remains of living things pile up for millions of years and get pressed together; fossils are sometimes found in them. Metamorphic rocks form when other rocks get a lot of heat and pressure deep underground. By studying rock layers, geologists learn what Earth was like long ago.',
      qs: [{ q: 'How do igneous rocks form?', ans: 'When magma cools and hardens.' }, { q: 'Which kind of rock can have fossils?', ans: 'Sedimentary rock.' }, { q: 'What do metamorphic rocks need to form?', ans: 'Lots of heat and pressure underground.' }, { q: 'What do geologists learn from rock layers?', ans: 'What Earth was like long ago.' }, { q: 'What does "pile up" mean?', ans: 'Gather one on top of another.' }] } },
  { slug: 'sistema-solar', lv: 5,
    es: { t: 'Nuestro sistema solar', text: 'El sistema solar está formado por el Sol y todo lo que gira a su alrededor: ocho planetas, sus lunas, asteroides y cometas. El Sol es una estrella, una enorme esfera de gases muy calientes que nos da luz y calor. Los cuatro planetas más cercanos, Mercurio, Venus, la Tierra y Marte, son rocosos. Los cuatro más lejanos, Júpiter, Saturno, Urano y Neptuno, son gigantes formados sobre todo por gases y hielo. La Tierra es el único planeta que conocemos con agua líquida y vida.',
      qs: [{ q: '¿Qué es el Sol?', ans: 'Una estrella: una esfera de gases muy calientes.' }, { q: '¿Cuáles son los planetas rocosos?', ans: 'Mercurio, Venus, la Tierra y Marte.' }, { q: '¿De qué están hechos los planetas gigantes?', ans: 'Sobre todo de gases y hielo.' }, { q: 'Copia la oración que explica qué hace especial a la Tierra.', ans: '"La Tierra es el único planeta que conocemos con agua líquida y vida."' }] },
    en: { t: 'Our Solar System', text: 'The solar system is made up of the Sun and everything that travels around it: eight planets, their moons, asteroids and comets. The Sun is a star, a huge ball of very hot gases that gives us light and heat. The four closest planets, Mercury, Venus, Earth and Mars, are rocky. The four farthest, Jupiter, Saturn, Uranus and Neptune, are giants made mostly of gas and ice. Earth is the only planet we know of with liquid water and life.',
      qs: [{ q: 'What is the Sun?', ans: 'A star: a ball of very hot gases.' }, { q: 'Which planets are rocky?', ans: 'Mercury, Venus, Earth and Mars.' }, { q: 'What are the giant planets made of?', ans: 'Mostly gas and ice.' }, { q: 'Quote the sentence that explains what makes Earth special.', ans: '"Earth is the only planet we know of with liquid water and life."' }] } },
  { slug: 'ecosistemas', lv: 5,
    es: { t: 'Ecosistemas: todos dependemos de todos', text: 'Un ecosistema es un lugar donde los seres vivos se relacionan entre sí y con el agua, el suelo y el aire. Las plantas son productoras: fabrican su alimento con la luz del Sol. Los animales son consumidores: los herbívoros comen plantas y los carnívoros comen otros animales. Los hongos y las bacterias son descomponedores: convierten los restos de seres vivos en nutrientes para el suelo. Si desaparece una especie, toda la cadena se afecta: sin abejas, muchas plantas no darían frutos.',
      qs: [{ q: '¿Qué es un ecosistema?', ans: 'Un lugar donde los seres vivos se relacionan entre sí y con su entorno.' }, { q: '¿Por qué las plantas son productoras?', ans: 'Fabrican su alimento con la luz del Sol.' }, { q: '¿Qué hacen los descomponedores?', ans: 'Convierten restos en nutrientes para el suelo.' }, { q: 'Copia el ejemplo que muestra que todos dependemos de todos.', ans: '"…sin abejas, muchas plantas no darían frutos."' }] },
    en: { t: 'Ecosystems: Everything Is Connected', text: 'An ecosystem is a place where living things interact with each other and with water, soil and air. Plants are producers: they make their own food using sunlight. Animals are consumers: herbivores eat plants and carnivores eat other animals. Fungi and bacteria are decomposers: they turn the remains of living things into nutrients for the soil. If one species disappears, the whole chain is affected: without bees, many plants would not make fruit.',
      qs: [{ q: 'What is an ecosystem?', ans: 'A place where living things interact with each other and their surroundings.' }, { q: 'Why are plants producers?', ans: 'They make their own food using sunlight.' }, { q: 'What do decomposers do?', ans: 'Turn remains into nutrients for the soil.' }, { q: 'Quote the example that shows everything is connected.', ans: '"…without bees, many plants would not make fruit."' }] } },
];

// ── build ────────────────────────────────────────────────────────────────────
function build() {
  const items = [];
  const mk = (slug, t, diff, age, ins, fn, tip) => {
    const seed = L.seedOf('ciencias:' + slug), out = {};
    for (const lang of ['es', 'en']) {
      const f = fn(lang), q = f(L.rng(seed), false), a = f(L.rng(seed), true), i = li(lang);
      if (JSON.stringify(q.answers) !== JSON.stringify(a.answers)) throw new Error(`${slug} (${lang}): answer key differs`);
      const common = { cat: 'ciencias', title: t[i], diff, lang };
      out[lang] = { sheet: L.sheet({ ...common, instruction: ins[i], body: q.body }), answer: L.sheet({ ...common, instruction: i ? 'Answers' : 'Respuestas', body: a.body, answer: true }) };
    }
    items.push({ slug, title_es: t[0], title_en: t[1], diff, age,
      desc_es: `${t[0]}: ficha de ciencias para imprimir gratis, en español e inglés, para niños de ${age} años. Incluye respuestas.`,
      desc_en: `${t[1]}: free printable science worksheet in English and Spanish for kids aged ${age}. Answer key included.`,
      tip_es: tip[0], tip_en: tip[1], sheet: out.es.sheet, answer: out.es.answer, sheet_en: out.en.sheet, answer_en: out.en.answer });
  };
  const many = (n, base, t, diff, age, ins, fn, tip) => { for (let k = 1; k <= n; k++) mk(`${base}-${k}`, [`${t[0]} · Hoja ${k}`, `${t[1]} · Sheet ${k}`], diff, age, ins, fn, tip); };
  const SORT_INS = ['Escribe el número de cada dibujo en su columna', 'Write each picture’s number in the right column'];
  const MATCH_INS = ['Une con una línea', 'Draw a line to match'];

  many(15, 'sentidos', ['Los cinco sentidos', 'The Five Senses'], 'facil', '3-5', ['¿Con qué sentido lo descubres? Escribe el número en su columna', 'Which sense do you use? Write the number in its column'], l => sortSheet('sentidos', l, 10),
    ['Hagan la prueba de verdad: huelan, toquen y prueben cosas de la cocina.', 'Try it for real: smell, touch and taste things from the kitchen.']);
  many(8, 'seres-vivos', ['¿Qué necesitan los seres vivos?', 'What Living Things Need'], 'facil', '4-6', ['Encierra lo que necesita para vivir', 'Circle what it needs to live'], needsSheet,
    ['Cuiden juntos una planta o una mascota y anoten lo que necesita.', 'Care for a plant or pet together and note what it needs.']);
  many(8, 'vivo-no-vivo', ['¿Ser vivo o no vivo?', 'Living or Non-Living?'], 'facil', '4-6', SORT_INS, l => sortSheet('vivo-no-vivo', l),
    ['Pregunta: ¿crece?, ¿come?, ¿respira? Si sí, es un ser vivo.', 'Ask: does it grow, eat, breathe? If yes, it is living.']);
  many(8, 'clima', ['¿Qué usas con este clima?', 'What Do You Use in This Weather?'], 'facil', '3-5', SORT_INS, l => sortSheet('clima', l),
    ['Cada mañana miren por la ventana y decidan juntos qué ropa ponerse.', 'Each morning look outside and decide together what to wear.']);
  many(7, 'clima-ropa', ['El clima y la ropa', 'Weather and Clothes'], 'facil', '3-5', MATCH_INS, l => matchSheet('clima', l),
    ['Jueguen a vestir a un muñeco según el clima del día.', 'Dress a doll for the day’s weather.']);
  many(12, 'estaciones', ['Las cuatro estaciones', 'The Four Seasons'], 'facil', '4-6', SORT_INS, l => sortSheet('estaciones', l),
    ['Hablen de la estación en la que estamos: ¿qué ven afuera?', 'Talk about the current season: what do you see outside?']);
  many(13, 'empujar-jalar', ['Empujar o jalar', 'Push or Pull'], 'facil', '4-6', SORT_INS, l => sortSheet('empujar-jalar', l),
    ['Busquen en casa cosas que se empujan y cosas que se jalan.', 'Find things at home that you push and things that you pull.']);
  many(11, 'luz-y-sonido', ['Luz y sonido', 'Light and Sound'], 'facil', '6-8', SORT_INS, l => sortSheet('luz-y-sonido', l),
    ['Apaguen la luz y usen una linterna; luego busquen cosas que suenen.', 'Turn off the lights and use a flashlight; then find things that make sounds.']);
  many(13, 'dia-y-noche', ['El cielo de día y de noche', 'Day and Night Sky'], 'facil', '6-8', SORT_INS, l => sortSheet('dia-y-noche', l),
    ['Esta noche salgan a ver la Luna y dibujen su forma una semana.', 'Look at the Moon tonight and draw its shape for a week.']);
  many(3, 'partes-planta', ['Partes de la planta', 'Parts of a Plant'], 'facil', '6-8', ['Escribe el nombre de cada parte', 'Label each part'], plantParts,
    ['Desentierren con cuidado una hierbita y observen sus raíces.', 'Gently dig up a weed and look at its roots.']);
  many(12, 'partes-que-comemos', ['¿Qué parte de la planta comemos?', 'Which Plant Part Do We Eat?'], 'medio', '6-8', SORT_INS, l => sortSheet('partes-que-comemos', l),
    ['Revisen el refrigerador: ¿qué parte de la planta es cada verdura?', 'Check the fridge: which plant part is each vegetable?']);
  many(13, 'estados-materia', ['Sólido, líquido o gas', 'Solid, Liquid or Gas'], 'medio', '6-8', SORT_INS, l => sortSheet('estados-materia', l, 9, ['Sólido: forma propia · Líquido: toma la forma del recipiente · Gas: se esparce', 'Solid: keeps its shape · Liquid: takes the container’s shape · Gas: spreads out']),
    ['Derritan un hielo y pongan agua a hervir: verán los tres estados.', 'Melt an ice cube and boil water: you will see all three states.']);
  many(14, 'habitats', ['Animales y sus hábitats', 'Animals and Habitats'], 'medio', '6-8', SORT_INS, l => sortSheet('habitats', l, 10),
    ['Pregunta qué parte del cuerpo ayuda a cada animal en su hábitat.', 'Ask which body part helps each animal live in its habitat.']);
  many(10, 'cambios-tierra', ['Cambios lentos y rápidos de la Tierra', 'Slow and Fast Earth Changes'], 'medio', '6-8', SORT_INS, l => sortSheet('cambios-tierra', l),
    ['Busquen fotos de un cañón y de un volcán: ¿cuál tardó más en formarse?', 'Look at photos of a canyon and a volcano: which took longer to form?']);
  many(4, 'agentes-erosion', ['¿Qué causa la erosión?', 'What Causes Erosion?'], 'medio', '6-8', MATCH_INS, l => matchSheet('agentes-erosion', l),
    ['Hagan un montón de arena y soplen o echen agua: ¡eso es erosión!', 'Make a sand pile and blow or pour water on it: that is erosion!']);
  many(11, 'imanes', ['Imanes: ¿lo atrae o no?', 'Magnets: Yes or No?'], 'medio', '8-12', SORT_INS, l => sortSheet('imanes', l, 8, ['Los imanes atraen objetos de hierro y acero', 'Magnets attract things made of iron and steel']),
    ['Con un imán de refrigerador, prueben objetos antes de contestar.', 'Test objects with a fridge magnet before answering.']);
  many(13, 'ciclos-de-vida', ['Ciclos de vida', 'Life Cycles'], 'medio', '8-12', ['Numera del 1 al 4 en el orden correcto', 'Number 1 to 4 in the right order'], l => (r, a) => orderSheet(C.CYCLES, L.shuffle([...C.CYCLES.keys()], r).slice(0, 2), l)(r, a),
    ['Siembren un frijol en algodón y observen cada etapa.', 'Plant a bean in cotton and watch each stage.']);
  many(12, 'tiempo-atmosferico', ['El tiempo atmosférico', 'Weather'], 'medio', '8-12', MATCH_INS, l => matchSheet('tiempo-atmosferico', l),
    ['Hagan un registro del clima durante una semana con dibujos.', 'Keep a weather log for a week with drawings.']);
  many(11, 'energia', ['Formas de energía', 'Forms of Energy'], 'dificil', '9-12', ['¿Qué energía produce sobre todo? Escribe el número en su columna', 'What energy does it mainly give off? Write the number in its column'], l => sortSheet('energia', l),
    ['Recorran la casa y nombren qué energía da cada aparato.', 'Walk around the house and name the energy each appliance gives off.']);
  many(13, 'rocas', ['Tipos de rocas', 'Types of Rocks'], 'dificil', '9-12', SORT_INS, l => sortSheet('rocas', l, 8, ['Ígnea: magma enfriado · Sedimentaria: capas apretadas · Metamórfica: calor y presión', 'Igneous: cooled magma · Sedimentary: pressed layers · Metamorphic: heat and pressure']),
    ['Junten piedras en un paseo y traten de clasificarlas.', 'Collect rocks on a walk and try to classify them.']);
  many(15, 'estructuras', ['Partes del cuerpo y su función', 'Structures and Functions'], 'dificil', '9-12', ['Une cada parte con lo que le ayuda a hacer', 'Match each part to what it helps do'], l => matchSheet('estructuras', l),
    ['Pregúntale: ¿qué parte de tu cuerpo te ayuda a correr, a ver, a respirar?', 'Ask: which part of your body helps you run, see, breathe?']);
  many(12, 'cambio-fisico-quimico', ['Cambio físico o químico', 'Physical or Chemical Change'], 'dificil', '9-12', SORT_INS, l => sortSheet('cambio-fisico-quimico', l, 8, ['Físico: sigue siendo lo mismo · Químico: se forma algo nuevo', 'Physical: still the same stuff · Chemical: something new forms']),
    ['En la cocina hay muchos cambios químicos: hornear, tostar, freír.', 'The kitchen is full of chemical changes: baking, toasting, frying.']);
  many(6, 'cadenas-alimenticias', ['Cadenas alimenticias', 'Food Chains'], 'dificil', '9-12', ['Numera del 1 al 4: ¿quién se come a quién?', 'Number 1 to 4: who eats whom?'], l => (r, a) => orderSheet(C.CHAINS, L.shuffle([...C.CHAINS.keys()], r).slice(0, 2), l)(r, a),
    ['Recuerden: la cadena empieza siempre con un productor.', 'Remember: a food chain always starts with a producer.']);
  many(6, 'roles-ecosistema', ['Productores, consumidores y descomponedores', 'Producers, Consumers and Decomposers'], 'dificil', '9-12', SORT_INS, l => sortSheet('roles-ecosistema', l, 9),
    ['Busquen hongos o lombrices en el jardín: son descomponedores.', 'Look for mushrooms or worms in the garden: they are decomposers.']);
  many(3, 'sistema-solar', ['El sistema solar', 'The Solar System'], 'dificil', '9-12', ['Escribe los planetas en orden desde el Sol', 'Write the planets in order from the Sun'], planets,
    ['Inventen una frase para recordar el orden de los planetas.', 'Make up a sentence to remember the order of the planets.']);
  many(11, 'sistema-solar-datos', ['Datos del espacio: ¿verdadero o falso?', 'Space Facts: True or False?'], 'dificil', '9-12', ['Encierra verdadero o falso', 'Circle true or false'], factsSheet,
    ['Busquen juntos el dato que más les sorprenda y compártanlo en la cena.', 'Find the most surprising fact together and share it at dinner.']);
  for (const p of READINGS) mk(`lectura-ciencia-${p.slug}`, [p.es.t, p.en.t], p.lv <= 2 ? 'medio' : 'dificil', p.lv <= 2 ? '6-8' : '9-12', ['Lee el texto científico y contesta', 'Read the science text and answer'],
    l => (r, a) => passageSheet({ lv: p.lv, text: p[l].text, qs: p[l].qs }, a), ['Después de leer, busquen un video corto o un libro sobre el tema.', 'After reading, find a short video or book on the topic.']);
  return items;
}

if (require.main === module) {
  const items = build();
  console.log(`${items.length} fichas de ciencias (es + en)`);
  if (process.argv.includes('--write')) L.writeCategory('ciencias', items);
}
module.exports = { build };
