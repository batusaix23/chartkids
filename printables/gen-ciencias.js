'use strict';
// printables/gen-ciencias.js — "Ciencias": science worksheets for every science goal in
// printables/grados.js (senses, weather and seasons, living things, habitats, states of
// matter, magnets, light and sound, life cycles, structures, food chains, the solar
// system, erosion) plus short science readings with questions. Answer keys included.
// Run: node printables/gen-ciencias.js --write

const L = require('./lib');
const { W, BODY_TOP, BODY_BOTTOM } = L;
const Y = require('./layouts');
const { passageSheet } = require('./gen-lectura');

// ── content ──────────────────────────────────────────────────────────────────
const SENSES = [['👁️', 'ver'], ['👂', 'oír'], ['👃', 'oler'], ['👅', 'saborear'], ['✋', 'tocar']];
const SENSE_THINGS = [[['🌈', 'arcoíris'], ['🎵', 'música'], ['🌹', 'una rosa'], ['🍦', 'helado'], ['🧸', 'un peluche']],
  [['⭐', 'estrellas'], ['🔔', 'campana'], ['🍞', 'pan recién hecho'], ['🍋', 'limón'], ['🧊', 'hielo frío']],
  [['📖', 'un libro'], ['🐶', 'un ladrido'], ['🌸', 'flores'], ['🍫', 'chocolate'], ['🐇', 'un conejo suave']]];
const WEATHER = [[['☀️', 'soleado', '🕶️', 'lentes de sol'], ['🌧️', 'lluvioso', '☔', 'paraguas'], ['❄️', 'nevado', '🧣', 'bufanda'], ['💨', 'ventoso', '🪁', 'papalote'], ['🥵', 'caluroso', '🩳', 'shorts']],
  [['☀️', 'soleado', '🧢', 'gorra'], ['🌧️', 'lluvioso', '🥾', 'botas'], ['❄️', 'frío', '🧤', 'guantes'], ['⛈️', 'tormenta', '🏠', 'quedarse en casa'], ['🌤️', 'templado', '👕', 'playera']]];
const SEASONS = [['🌸', 'Primavera'], ['☀️', 'Verano'], ['🍂', 'Otoño'], ['❄️', 'Invierno']];
const SEASON_ITEMS = [[['🌷', 'flores nuevas', 0], ['🦋', 'mariposas', 0], ['🌱', 'brotes', 0], ['🏖️', 'playa', 1], ['🍉', 'sandía', 1], ['🍦', 'helado', 1], ['🍁', 'hojas secas', 2], ['🎃', 'calabazas', 2], ['⛄', 'muñeco de nieve', 3], ['🧤', 'guantes', 3], ['🔥', 'chimenea', 3], ['🌬️', 'viento y hojas', 2]],
  [['🐣', 'pollitos', 0], ['🌼', 'campo florido', 0], ['🌦️', 'lluvias suaves', 0], ['🩱', 'traje de baño', 1], ['🌞', 'días largos', 1], ['🏊', 'nadar', 1], ['🍎', 'cosecha', 2], ['🍂', 'árboles sin hojas', 2], ['🧥', 'chamarra', 2], ['❄️', 'nieve', 3], ['☕', 'chocolate caliente', 3], ['🌙', 'noches largas', 3]]];
const NEEDS = [
  { emoji: '🌻', text: 'Una planta necesita…', opts: ['💧', '📺', '🍕'], ans: 0 }, { emoji: '🌻', text: 'Una planta necesita…', opts: ['🧸', '☀️', '👟'], ans: 1 },
  { emoji: '🐶', text: 'Un perro necesita…', opts: ['🍖', '📱', '🎸'], ans: 0 }, { emoji: '🐶', text: 'Un perro necesita…', opts: ['🚗', '🎮', '💧'], ans: 2 },
  { emoji: '🐟', text: 'Un pez necesita…', opts: ['🏜️', '🌊', '🔥'], ans: 1 }, { emoji: '👧', text: 'Una persona necesita…', opts: ['🍎', '💎', '🎈'], ans: 0 },
];
const HABITATS = [[['🐪', 'camello', '🏜️', 'desierto'], ['🐻‍❄️', 'oso polar', '🧊', 'polo'], ['🐒', 'mono', '🌴', 'selva'], ['🐠', 'pez payaso', '🌊', 'océano'], ['🦌', 'venado', '🌲', 'bosque']],
  [['🦂', 'alacrán', '🏜️', 'desierto'], ['🐧', 'pingüino', '🧊', 'polo'], ['🦜', 'guacamaya', '🌴', 'selva'], ['🐙', 'pulpo', '🌊', 'océano'], ['🦉', 'búho', '🌲', 'bosque']],
  [['🦎', 'lagartija', '🏜️', 'desierto'], ['🦭', 'foca', '🧊', 'polo'], ['🐆', 'jaguar', '🌴', 'selva'], ['🐋', 'ballena', '🌊', 'océano'], ['🐿️', 'ardilla', '🌲', 'bosque']]];
const MATTER = [['🧱', 'Sólido'], ['💧', 'Líquido'], ['💨', 'Gas']];
const MATTER_ITEMS = [[['🧊', 'hielo', 0], ['🪨', 'piedra', 0], ['🪵', 'madera', 0], ['🥄', 'cuchara', 0], ['🥛', 'leche', 1], ['🧃', 'jugo', 1], ['🍯', 'miel', 1], ['🌊', 'agua de mar', 1], ['♨️', 'vapor', 2], ['🎈', 'aire del globo', 2], ['🫧', 'aire de burbujas', 2], ['🌬️', 'viento', 2]],
  [['📕', 'libro', 0], ['🧸', 'peluche', 0], ['🍎', 'manzana', 0], ['🪙', 'moneda', 0], ['☕', 'café', 1], ['🛢️', 'aceite', 1], ['🥤', 'refresco', 1], ['🚿', 'agua de la regadera', 1], ['💨', 'humo', 2], ['🫖', 'vapor de la tetera', 2], ['🎈', 'helio', 2], ['🌫️', 'neblina de vapor', 2]]];
const MAGNET = [['🧲', 'Sí lo atrae'], ['🚫', 'No lo atrae']];
const MAGNET_ITEMS = [['📎', 'clip', 0], ['🔩', 'tornillo', 0], ['🧷', 'seguro', 0], ['🥫', 'lata de acero', 0], ['🔨', 'cabeza de martillo', 0], ['🪛', 'desarmador', 0], ['✏️', 'lápiz', 1], ['🧽', 'esponja', 1], ['🪵', 'madera', 1], ['📄', 'papel', 1], ['🧸', 'peluche', 1], ['🪨', 'piedra', 1]];
const LIGHT_SOUND = [['💡', 'Da luz'], ['🔊', 'Hace sonido']];
const LS_ITEMS = [['☀️', 'Sol', 0], ['🔦', 'linterna', 0], ['🕯️', 'vela', 0], ['💡', 'foco', 0], ['🔥', 'fogata', 0], ['🚦', 'semáforo', 0], ['🥁', 'tambor', 1], ['🔔', 'campana', 1], ['🎺', 'trompeta', 1], ['📯', 'corneta', 1], ['🐶', 'ladrido', 1], ['🎤', 'canción', 1]];
const SKY = [['☀️', 'De día'], ['🌙', 'De noche']];
const SKY_ITEMS = [['☀️', 'el Sol', 0], ['🌈', 'arcoíris', 0], ['🐓', 'el gallo canta', 0], ['🏫', 'ir a la escuela', 0], ['🌅', 'amanecer', 0], ['🕶️', 'lentes de sol', 0], ['🌙', 'la Luna', 1], ['⭐', 'estrellas', 1], ['🦉', 'búho despierto', 1], ['🛌', 'dormir', 1], ['🌌', 'cielo oscuro', 1], ['🦇', 'murciélagos', 1]];
const CYCLES = [{ title: 'Ciclo de vida de la mariposa', steps: [['🥚', 'huevo'], ['🐛', 'oruga'], ['🫘', 'crisálida'], ['🦋', 'mariposa']] },
  { title: 'Ciclo de vida de la rana', steps: [['🥚', 'huevos'], ['〰️', 'renacuajo'], ['🐸', 'rana joven'], ['🐸', 'rana adulta']] },
  { title: 'Ciclo de vida de la planta', steps: [['🌰', 'semilla'], ['🌱', 'brote'], ['🪴', 'planta'], ['🌻', 'flor y semillas']] },
  { title: 'Ciclo de vida de la gallina', steps: [['🥚', 'huevo'], ['🐣', 'pollito sale'], ['🐥', 'pollito'], ['🐔', 'gallina']] }];
const CHAINS = [{ title: 'Cadena alimenticia del campo', steps: [['🌾', 'pasto'], ['🐭', 'ratón'], ['🐍', 'serpiente'], ['🦅', 'águila']] },
  { title: 'Cadena alimenticia del jardín', steps: [['🌿', 'hoja'], ['🐛', 'oruga'], ['🐦', 'pájaro'], ['🐱', 'gato']] },
  { title: 'Cadena alimenticia del mar', steps: [['🦠', 'plancton'], ['🦐', 'camarón'], ['🐟', 'pez'], ['🦈', 'tiburón']] },
  { title: 'Cadena alimenticia del bosque', steps: [['🌰', 'bellotas'], ['🐿️', 'ardilla'], ['🦊', 'zorro'], ['🐺', 'lobo']] }];
const STRUCTURES = [[['🦆', 'patas palmeadas', '🏊', 'nadar'], ['🦅', 'garras', '🪝', 'atrapar presas'], ['🐘', 'trompa', '💧', 'beber y agarrar'], ['🌵', 'espinas', '🛡️', 'protegerse'], ['🐟', 'branquias', '🫧', 'respirar en el agua']],
  [['🦒', 'cuello largo', '🌳', 'alcanzar hojas altas'], ['🐢', 'caparazón', '🛡️', 'protegerse'], ['🌳', 'raíces', '💧', 'absorber agua'], ['🦇', 'orejas grandes', '👂', 'oír en la oscuridad'], ['🐻‍❄️', 'pelaje grueso', '🧣', 'no tener frío']]];
const PLANETS = ['Mercurio', 'Venus', 'Tierra', 'Marte', 'Júpiter', 'Saturno', 'Urano', 'Neptuno'];
const READINGS = [
  { lv: 2, slug: 'erosion', es: 'Cómo cambia la Tierra: la erosión', en: 'How Earth Changes: Erosion', text: `La Tierra parece quieta, pero cambia todo el tiempo. El viento, el agua y el hielo desgastan las rocas poco a poco y se llevan pedacitos de tierra a otros lugares. A esto se le llama erosión. Un río puede tardar miles de años en formar un cañón profundo. Las olas del mar cambian la forma de las playas. Las raíces de las plantas ayudan a detener la erosión porque sujetan la tierra.`,
    qs: [{ q: '¿Qué es la erosión?', ans: 'El desgaste de rocas y tierra por el viento, el agua y el hielo.' }, { q: '¿Qué puede formar un río con el paso del tiempo?', ans: 'Un cañón profundo.' }, { q: '¿Qué cambia la forma de las playas?', opts: ['las olas del mar', 'las nubes', 'los peces'], ans: 0 }, { q: '¿Cómo ayudan las plantas a detener la erosión?', ans: 'Sus raíces sujetan la tierra.' }] },
  { lv: 2, slug: 'habitats', es: 'Cada animal en su hogar', en: 'Every Animal in Its Home', text: `Un hábitat es el lugar donde vive un ser vivo y donde encuentra comida, agua y refugio. En el desierto hace mucho calor y llueve poco; el camello guarda grasa en su joroba para aguantar muchos días. En los polos hace un frío extremo; el oso polar tiene pelaje grueso y una capa de grasa. En la selva llueve mucho y hay árboles enormes donde viven monos y guacamayas. Cada animal tiene partes de su cuerpo que le ayudan a vivir en su hábitat.`,
    qs: [{ q: '¿Qué es un hábitat?', ans: 'El lugar donde vive un ser vivo y encuentra comida, agua y refugio.' }, { q: '¿Cómo aguanta el camello muchos días en el desierto?', ans: 'Guarda grasa en su joroba.' }, { q: '¿Qué protege al oso polar del frío?', ans: 'Su pelaje grueso y una capa de grasa.' }, { q: '¿Dónde viven los monos y las guacamayas?', opts: ['en el desierto', 'en la selva', 'en el polo'], ans: 1 }] },
  { lv: 4, slug: 'energia', es: 'La energía cambia de forma', en: 'Energy Changes Form', text: `La energía no se crea ni se destruye: se transforma. Cuando comes, tu cuerpo convierte la energía de los alimentos en movimiento y calor. Un foco transforma la energía eléctrica en luz y también en un poco de calor. Los paneles solares atrapan la energía del Sol y la convierten en electricidad. En un molino de viento, el aire en movimiento hace girar las aspas, y ese giro se convierte en energía eléctrica. Las energías que vienen del Sol, el viento o el agua se llaman renovables porque no se acaban.`,
    qs: [{ q: '¿Qué quiere decir que la energía "se transforma"?', ans: 'Que cambia de una forma a otra.' }, { q: '¿En qué transforma un foco la energía eléctrica?', ans: 'En luz y un poco de calor.' }, { q: '¿Qué hace un panel solar?', ans: 'Convierte la energía del Sol en electricidad.' }, { q: '¿Por qué la energía del viento es renovable?', ans: 'Porque no se acaba.' }, { q: 'Da un ejemplo de transformación de energía en tu casa.', ans: 'Ejemplo: la estufa convierte gas en calor; la licuadora, electricidad en movimiento.' }] },
  { lv: 4, slug: 'rocas', es: 'Las rocas cuentan la historia de la Tierra', en: 'Rocks Tell Earth’s Story', text: `Las rocas se forman de tres maneras. Las rocas ígneas nacen cuando el magma de los volcanes se enfría y se endurece. Las rocas sedimentarias se forman cuando capas de arena, lodo y restos de seres vivos se acumulan durante millones de años y se aprietan. En ellas a veces se encuentran fósiles. Las rocas metamórficas aparecen cuando otras rocas reciben mucho calor y presión bajo la tierra. Al estudiar las capas de roca, los geólogos descubren cómo era la Tierra hace mucho tiempo.`,
    qs: [{ q: '¿Cómo se forman las rocas ígneas?', ans: 'Cuando el magma se enfría y se endurece.' }, { q: '¿En qué tipo de roca se encuentran fósiles?', ans: 'En las rocas sedimentarias.' }, { q: '¿Qué necesitan las rocas metamórficas para formarse?', ans: 'Mucho calor y presión bajo la tierra.' }, { q: '¿Qué descubren los geólogos al estudiar capas de roca?', ans: 'Cómo era la Tierra hace mucho tiempo.' }, { q: '¿Qué significa "se acumulan"?', ans: 'Se juntan unas sobre otras.' }] },
  { lv: 5, slug: 'sistema-solar', es: 'Nuestro sistema solar', en: 'Our Solar System', text: `El sistema solar está formado por el Sol y todo lo que gira a su alrededor: ocho planetas, sus lunas, asteroides y cometas. El Sol es una estrella, una enorme esfera de gases muy calientes que nos da luz y calor. Los cuatro planetas más cercanos, Mercurio, Venus, la Tierra y Marte, son rocosos. Los cuatro más lejanos, Júpiter, Saturno, Urano y Neptuno, son gigantes formados sobre todo por gases y hielo. La Tierra es el único planeta que conocemos con agua líquida y vida. Las estrellas que vemos de noche son soles muy lejanos.`,
    qs: [{ q: '¿Qué es el Sol?', ans: 'Una estrella: una esfera enorme de gases muy calientes.' }, { q: '¿Cuáles son los planetas rocosos?', ans: 'Mercurio, Venus, la Tierra y Marte.' }, { q: '¿De qué están hechos los planetas gigantes?', ans: 'Sobre todo de gases y hielo.' }, { q: 'Copia la oración que explica qué hace especial a la Tierra.', ans: '"La Tierra es el único planeta que conocemos con agua líquida y vida."' }, { q: '¿Qué son las estrellas que vemos de noche?', ans: 'Soles muy lejanos.' }] },
  { lv: 5, slug: 'ecosistemas', es: 'Ecosistemas: todos dependemos de todos', en: 'Ecosystems: Everything Is Connected', text: `Un ecosistema es un lugar donde los seres vivos se relacionan entre sí y con el agua, el suelo y el aire. Las plantas son productoras: fabrican su alimento con la luz del Sol. Los animales son consumidores: los herbívoros comen plantas y los carnívoros comen otros animales. Los hongos y las bacterias son descomponedores: transforman los restos de seres vivos en nutrientes para el suelo. Si desaparece una especie, toda la cadena se afecta. Por ejemplo, si no hubiera abejas, muchas plantas no darían frutos y faltaría comida para otros animales.`,
    qs: [{ q: '¿Qué es un ecosistema?', ans: 'Un lugar donde los seres vivos se relacionan entre sí y con el agua, el suelo y el aire.' }, { q: '¿Por qué las plantas son productoras?', ans: 'Porque fabrican su alimento con la luz del Sol.' }, { q: '¿Qué hacen los descomponedores?', ans: 'Transforman restos de seres vivos en nutrientes para el suelo.' }, { q: 'Copia el ejemplo que muestra que todos dependemos de todos.', ans: '"…si no hubiera abejas, muchas plantas no darían frutos y faltaría comida…"' }] },
];

// Planets in order: blank orbit diagram + word bank.
function planets(r, answer) {
  const bank = L.shuffle(PLANETS, r);
  let s = Y.txt(W / 2, BODY_TOP + 36, 'Banco: ' + bank.join(' · '), { size: 18, anchor: 'middle', color: '#475569' });
  const cy = BODY_TOP + 50;
  s += `<circle cx="20" cy="${cy + 250}" r="120" fill="#fde047" stroke="#f59e0b" stroke-width="4"/>` + Y.txt(40, cy + 258, 'Sol', { size: 26, weight: 900 });
  const R = [10, 14, 15, 12, 34, 30, 22, 21];
  PLANETS.forEach((p, i) => {
    const x = 190 + i * 74, y = cy + 250 + (i % 2 ? -150 : 150) * 0.6;
    s += `<circle cx="${x}" cy="${y}" r="${R[i]}" fill="${['#a8a29e', '#fcd34d', '#60a5fa', '#f87171', '#fdba74', '#fde68a', '#67e8f9', '#818cf8'][i]}" stroke="#334155" stroke-width="2"/>` +
      `<rect x="${x - 36}" y="${y + (i % 2 ? -R[i] - 52 : R[i] + 12)}" width="72" height="36" rx="8" fill="#fff" stroke="#1e293b" stroke-width="2"/>` +
      Y.txt(x, y + (i % 2 ? -R[i] - 60 : R[i] + 66), String(i + 1), { size: 16, anchor: 'middle', color: '#94a3b8' });
    if (answer) s += Y.txt(x, y + (i % 2 ? -R[i] - 28 : R[i] + 36), p, { size: 13, anchor: 'middle', color: '#dc2626', weight: 900 });
  });
  const qs = [['¿Cuál es el planeta más grande?', 'Júpiter'], ['¿Qué planeta tiene anillos muy visibles?', 'Saturno'], ['¿En qué lugar está la Tierra desde el Sol?', '3.º (tercero)'], ['¿Cuál es el planeta más cercano al Sol?', 'Mercurio']];
  qs.forEach(([q, a], k) => {
    const y = BODY_TOP + 580 + k * 56;
    s += Y.txt(50, y, `${k + 1}. ${q}`, { size: 19, weight: 800 }) + Y.lineAt(60, W - 60, y + 30);
    if (answer) s += Y.txt(66, y + 25, a, { size: 18, color: '#dc2626' });
  });
  return { body: s, answers: PLANETS };
}
// Parts of a plant: label the diagram.
function plantParts(r, answer) {
  const parts = [['flor', 330, 330], ['hoja', 520, 500], ['tallo', 520, 640], ['raíz', 520, 850], ['fruto', 160, 460]];
  let s = Y.txt(W / 2, BODY_TOP + 36, 'Banco: ' + L.shuffle(parts.map(p => p[0]), r).join(' · '), { size: 20, anchor: 'middle', color: '#475569' }) + '<g transform="translate(0,40)">';
  s += `<line x1="330" y1="330" x2="330" y2="760" stroke="#16a34a" stroke-width="12"/><ellipse cx="400" cy="470" rx="70" ry="26" fill="#86efac" stroke="#15803d" stroke-width="3" transform="rotate(-25 400 470)"/>` +
    `<ellipse cx="260" cy="560" rx="70" ry="26" fill="#86efac" stroke="#15803d" stroke-width="3" transform="rotate(25 260 560)"/><circle cx="330" cy="290" r="40" fill="#facc15" stroke="#a16207" stroke-width="3"/>` +
    [0, 1, 2, 3, 4, 5, 6, 7].map(k => `<ellipse cx="${330 + 58 * Math.cos(k * Math.PI / 4)}" cy="${290 + 58 * Math.sin(k * Math.PI / 4)}" rx="26" ry="14" fill="#f472b6" stroke="#be185d" stroke-width="2" transform="rotate(${k * 45} ${330 + 58 * Math.cos(k * Math.PI / 4)} ${290 + 58 * Math.sin(k * Math.PI / 4)})"/>`).join('') +
    `<circle cx="230" cy="430" r="22" fill="#ef4444" stroke="#991b1b" stroke-width="3"/><line x1="250" y1="440" x2="325" y2="470" stroke="#16a34a" stroke-width="5"/>` +
    `<rect x="160" y="760" width="340" height="12" fill="#a16207"/>` + [-60, -25, 0, 25, 60].map(d => `<path d="M330,770 Q${330 + d},820 ${330 + d * 1.6},880" fill="none" stroke="#92400e" stroke-width="5"/>`).join('') + '</g>';
  parts.forEach(([name, x, y]) => {
    const tx = x > 330 ? x + 60 : x - 150;
    s += `<line x1="${x > 330 ? x : x + 30}" y1="${y}" x2="${x > 330 ? tx : tx + 130}" y2="${y}" stroke="#1e293b" stroke-width="2" stroke-dasharray="5 4"/>` +
      `<rect x="${tx}" y="${y - 24}" width="130" height="42" rx="8" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>`;
    if (answer) s += Y.txt(tx + 65, y + 6, name, { size: 22, anchor: 'middle', color: '#dc2626', weight: 900 });
  });
  return { body: s, answers: parts.map(p => p[0]) };
}

// ── build ────────────────────────────────────────────────────────────────────
function build() {
  const items = [];
  const mk = (slug, title_es, title_en, diff, age, ins, fn, tip) => {
    const seed = L.seedOf('ciencias:' + slug), q = fn(L.rng(seed), false), a = fn(L.rng(seed), true);
    if (JSON.stringify(q.answers) !== JSON.stringify(a.answers)) throw new Error(`${slug}: answer key differs`);
    const common = { cat: 'ciencias', title: title_es, diff };
    items.push({ slug, title_es, title_en, diff, age,
      desc_es: `${title_es}: ficha de ciencias para imprimir gratis, para niños de ${age} años. Incluye respuestas.`,
      desc_en: `${title_en}: free printable science worksheet for kids aged ${age}. Answer key included.`,
      tip_es: tip[0], tip_en: tip[1],
      sheet: L.sheet({ ...common, instruction: ins, body: q.body }), answer: L.sheet({ ...common, instruction: 'Respuestas', body: a.body, answer: true }) });
  };
  SENSE_THINGS.forEach((set, i) => mk(`sentidos-${i + 1}`, `Los cinco sentidos · Hoja ${i + 1}`, `The Five Senses · Sheet ${i + 1}`, 'facil', '3-5', '¿Con qué sentido lo descubres? Une con una línea',
    (r, a) => Y.matchLines(set.map((t, k) => [t[0], t[1], SENSES[k][0], SENSES[k][1]]), r, a), ['Hagan la prueba de verdad: huelan, toquen y prueben cosas de la cocina.', 'Try it for real: smell, touch and taste things from the kitchen.']));
  WEATHER.forEach((set, i) => mk(`clima-${i + 1}`, `El clima y la ropa · Hoja ${i + 1}`, `Weather and Clothes · Sheet ${i + 1}`, 'facil', '3-5', '¿Qué usas con cada clima? Une con una línea',
    (r, a) => Y.matchLines(set, r, a), ['Cada mañana miren por la ventana y decidan juntos qué ropa ponerse.', 'Each morning look out the window and decide together what to wear.']));
  SEASON_ITEMS.forEach((set, i) => mk(`estaciones-${i + 1}`, `Las cuatro estaciones · Hoja ${i + 1}`, `The Four Seasons · Sheet ${i + 1}`, 'facil', '4-6', 'Escribe el número de cada dibujo en su estación',
    (r, a) => Y.sortTable(SEASONS, set, r, a), ['Hablen de la estación en la que estamos: ¿qué ven afuera que lo demuestre?', 'Talk about the current season: what do you see outside that shows it?']));
  [0, 1].forEach(i => mk(`seres-vivos-${i + 1}`, `¿Qué necesitan los seres vivos? · Hoja ${i + 1}`, `What Living Things Need · Sheet ${i + 1}`, 'facil', '4-6', 'Encierra lo que necesita para vivir',
    (r, a) => Y.circleRows(L.shuffle(NEEDS, r), a), ['Cuiden juntos una planta o una mascota y anoten lo que necesita cada día.', 'Care for a plant or pet together and note what it needs each day.']));
  HABITATS.forEach((set, i) => mk(`habitats-${i + 1}`, `Animales y sus hábitats · Hoja ${i + 1}`, `Animals and Habitats · Sheet ${i + 1}`, 'medio', '6-8', 'Une cada animal con el lugar donde vive',
    (r, a) => Y.matchLines(set, r, a), ['Pregúntale qué parte del cuerpo ayuda a cada animal a vivir en su hábitat.', 'Ask which body part helps each animal live in its habitat.']));
  MATTER_ITEMS.forEach((set, i) => mk(`estados-materia-${i + 1}`, `Sólido, líquido o gas · Hoja ${i + 1}`, `Solid, Liquid or Gas · Sheet ${i + 1}`, 'medio', '6-8', 'Escribe el número de cada cosa en su estado',
    (r, a) => Y.sortTable(MATTER, set, r, a, { note: 'Sólido: tiene forma propia · Líquido: toma la forma del recipiente · Gas: se esparce' }), ['Derritan un hielo y pongan agua a hervir: verán los tres estados.', 'Melt an ice cube and boil water: you will see all three states.']));
  mk('imanes-1', 'Imanes: ¿lo atrae o no?', 'Magnets: Yes or No?', 'medio', '8-12', 'Escribe el número de cada objeto en su columna',
    (r, a) => Y.sortTable(MAGNET, MAGNET_ITEMS, r, a, { note: 'Los imanes atraen objetos de hierro y acero' }), ['Con un imán de refrigerador, prueben objetos de la casa antes de contestar.', 'Use a fridge magnet to test household objects before answering.']);
  mk('luz-y-sonido-1', 'Luz y sonido', 'Light and Sound', 'facil', '6-8', 'Escribe el número de cada cosa: ¿da luz o hace sonido?',
    (r, a) => Y.sortTable(LIGHT_SOUND, LS_ITEMS, r, a), ['Apaguen la luz y usen una linterna; luego busquen cosas que suenen en casa.', 'Turn off the lights and use a flashlight; then find things that make sounds.']);
  mk('dia-y-noche-1', 'El cielo de día y de noche', 'Day and Night Sky', 'facil', '6-8', 'Escribe el número de cada dibujo: ¿de día o de noche?',
    (r, a) => Y.sortTable(SKY, SKY_ITEMS, r, a), ['Esta noche salgan a ver la Luna y dibujen su forma una semana.', 'Go out tonight to see the Moon and draw its shape for a week.']);
  mk('partes-planta-1', 'Partes de la planta', 'Parts of a Plant', 'facil', '6-8', 'Escribe el nombre de cada parte de la planta', plantParts,
    ['Desentierren con cuidado una hierbita y observen sus raíces.', 'Gently dig up a small weed and look at its roots.']);
  [[0, 1], [2, 3]].forEach((pair, i) => mk(`ciclos-de-vida-${i + 1}`, `Ciclos de vida · Hoja ${i + 1}`, `Life Cycles · Sheet ${i + 1}`, 'medio', '8-12', 'Numera del 1 al 4 en el orden correcto',
    (r, a) => Y.orderBoxes(pair.map(k => CYCLES[k]), r, a), ['Siembren un frijol en algodón y observen cada etapa.', 'Plant a bean in cotton and watch each stage.']));
  STRUCTURES.forEach((set, i) => mk(`estructuras-${i + 1}`, `Partes del cuerpo y su función · Hoja ${i + 1}`, `Structures and Functions · Sheet ${i + 1}`, 'dificil', '9-12', 'Une cada parte con lo que le ayuda a hacer',
    (r, a) => Y.matchLines(set, r, a), ['Pregúntale: ¿qué parte de tu cuerpo te ayuda a correr, a ver, a respirar?', 'Ask: which part of your body helps you run, see, breathe?']));
  [[0, 1], [2, 3]].forEach((pair, i) => mk(`cadenas-alimenticias-${i + 1}`, `Cadenas alimenticias · Hoja ${i + 1}`, `Food Chains · Sheet ${i + 1}`, 'dificil', '9-12', 'Numera del 1 al 4: ¿quién se come a quién?',
    (r, a) => Y.orderBoxes(pair.map(k => CHAINS[k]), r, a), ['Recuerden: la cadena empieza siempre con una planta (productor).', 'Remember: a food chain always starts with a plant (producer).']));
  [1, 2].forEach(i => mk(`sistema-solar-${i}`, `El sistema solar · Hoja ${i}`, `The Solar System · Sheet ${i}`, 'dificil', '9-12', 'Escribe el nombre de cada planeta en orden desde el Sol', planets,
    ['Inventen una frase para recordar el orden: "Mi Vieja Tía María Jamás Supo Usar Nada".', 'Make up a sentence to remember the order of the planets.']));
  for (const p of READINGS) mk(`lectura-ciencia-${p.slug}`, p.es, p.en, p.lv <= 2 ? 'medio' : 'dificil', p.lv <= 2 ? '6-8' : '9-12', 'Lee el texto científico y contesta', (r, a) => passageSheet(p, a),
    ['Después de leer, busquen un video corto o un libro sobre el tema para saber más.', 'After reading, find a short video or book on the topic to learn more.']);
  return items;
}

if (require.main === module) {
  const items = build();
  console.log(`${items.length} fichas de ciencias`);
  if (process.argv.includes('--write')) L.writeCategory('ciencias', items);
}
module.exports = { build };
