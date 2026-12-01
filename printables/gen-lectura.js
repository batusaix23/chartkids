'use strict';
// printables/gen-lectura.js — "Lectura": reading comprehension by grade (original texts
// with questions and answer keys), rhymes, consonant blends, prefixes/suffixes and
// writing organizers. Covers the reading & writing goals in printables/grados.js.
// Run: node printables/gen-lectura.js --write

const L = require('./lib');
const { W, BODY_TOP, BODY_BOTTOM, BODY_FONT, EMOJI_FONT, esc } = L;
const ink = '#1e293b', red = '#dc2626', soft = '#94a3b8', muted = '#475569';

function txt(x, y, s, { size = 22, anchor = 'start', color = ink, weight = 700, font = BODY_FONT } = {}) {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${color}">${esc(s)}</text>`;
}
function wrap(s, max) {
  const out = [];
  for (const para of String(s).split('\n')) {
    let line = '';
    for (const w of para.split(' ')) { if ((line + ' ' + w).trim().length > max) { out.push(line.trim()); line = w; } else line += ' ' + w; }
    out.push(line.trim());
  }
  return out;
}
const lineAt = (x1, x2, y) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${soft}" stroke-width="1.6"/>`;
const emo = (x, y, e, size) => `<text x="${x}" y="${y}" font-family="${EMOJI_FONT}" font-size="${size}">${e}</text>`;

// ── Reading passages ─────────────────────────────────────────────────────────
// q: { q, ans, opts? } — opts = multiple choice (ans is the right option's index).
const P = [
  // Nivel 1 (1.er grado): quién, qué, dónde, por qué
  { lv: 1, slug: 'perro-de-lia', es: 'El perro de Lía', en: 'Lía’s Dog', text: `Lía tiene un perro café que se llama Toto. Cada mañana, Toto corre al parque con Lía. Un día, Toto encontró una pelota roja debajo de un árbol. Lía y Toto jugaron con la pelota hasta que se puso el sol. Luego regresaron a casa muy cansados y felices.`,
    qs: [{ q: '¿Quién es Toto?', ans: 'Es el perro de Lía.' }, { q: '¿Qué encontró Toto?', ans: 'Una pelota roja.' }, { q: '¿Dónde estaba la pelota?', ans: 'Debajo de un árbol.' }, { q: '¿Por qué regresaron cansados?', ans: 'Porque jugaron hasta que se puso el sol.' }] },
  { lv: 1, slug: 'la-lluvia', es: 'La lluvia', en: 'The Rain', text: `Hoy llueve mucho. Beto mira por la ventana. Ve charcos en la calle y gotas en las hojas. Su mamá le da unas botas amarillas y un paraguas azul. Beto sale al patio y salta en un charco. ¡Splash! Beto se ríe. Le gusta mucho la lluvia.`,
    qs: [{ q: '¿Quién mira por la ventana?', ans: 'Beto.' }, { q: '¿Qué le da su mamá?', ans: 'Unas botas amarillas y un paraguas azul.' }, { q: '¿Dónde salta Beto?', ans: 'En un charco del patio.' }, { q: '¿Cómo se siente Beto con la lluvia?', ans: 'Feliz: le gusta mucho la lluvia.' }] },
  { lv: 1, slug: 'semilla-de-ana', es: 'La semilla de Ana', en: 'Ana’s Seed', text: `Ana puso una semilla en una maceta con tierra. Todos los días le daba un poco de agua y la dejaba cerca de la ventana para que le diera el sol. Después de una semana, salió una plantita verde. Ana estaba muy contenta. ¡Su semilla había crecido!`,
    qs: [{ q: '¿Qué puso Ana en la maceta?', ans: 'Una semilla.' }, { q: '¿Qué le daba todos los días?', ans: 'Un poco de agua.' }, { q: '¿Dónde dejaba la maceta?', ans: 'Cerca de la ventana.' }, { q: '¿Por qué la dejaba ahí?', ans: 'Para que le diera el sol.' }] },
  { lv: 1, slug: 'cumpleanos-de-leo', es: 'El cumpleaños de Leo', en: 'Leo’s Birthday', text: `Hoy es el cumpleaños de Leo. Cumple siete años. Sus abuelos llegan con un regalo grande. Leo lo abre y encuentra una bicicleta verde. En la tarde, todos comen pastel de chocolate en el jardín y cantan. Leo sopla las velas y pide un deseo.`,
    qs: [{ q: '¿Cuántos años cumple Leo?', ans: 'Siete años.' }, { q: '¿Quién le trae un regalo?', ans: 'Sus abuelos.' }, { q: '¿Qué había en el regalo?', ans: 'Una bicicleta verde.' }, { q: '¿Dónde comen el pastel?', ans: 'En el jardín.' }] },
  { lv: 1, slug: 'gato-y-la-luna', es: 'El gato y la luna', en: 'The Cat and the Moon', text: `Por la noche, Michi sube al techo. Desde ahí mira la luna grande y redonda. Michi cree que la luna es una pelota de leche. Estira la pata para alcanzarla, pero está muy lejos. Entonces Michi bosteza, se acurruca y se queda dormido bajo la luz de la luna.`,
    qs: [{ q: '¿Quién sube al techo?', ans: 'Michi, el gato.' }, { q: '¿Qué mira Michi?', ans: 'La luna grande y redonda.' }, { q: '¿Qué cree Michi que es la luna?', ans: 'Una pelota de leche.' }, { q: '¿Por qué no puede alcanzarla?', ans: 'Porque está muy lejos.' }] },
  { lv: 1, slug: 'en-la-granja', es: 'En la granja', en: 'At the Farm', text: `Sofía visita la granja de su tío. Ve vacas, gallinas y un caballo blanco. Su tío le enseña a dar de comer a las gallinas. Sofía junta seis huevos en una canasta. Por la tarde, monta el caballo blanco con mucho cuidado. Fue un día muy divertido.`,
    qs: [{ q: '¿A quién visita Sofía?', ans: 'A su tío, en su granja.' }, { q: '¿Qué animales ve?', ans: 'Vacas, gallinas y un caballo blanco.' }, { q: '¿Cuántos huevos junta?', ans: 'Seis.' }, { q: '¿Qué hace por la tarde?', ans: 'Monta el caballo blanco.' }] },
  // Nivel 2 (2.º grado): idea principal, detalles, vocabulario
  { lv: 2, slug: 'abejas-trabajadoras', es: 'Las abejas trabajadoras', en: 'Busy Bees', text: `Las abejas son insectos muy trabajadores. Viven en colmenas donde cada una tiene una tarea. Algunas cuidan a las crías, otras limpian y otras salen a buscar néctar en las flores. Con el néctar, las abejas hacen miel. Además, cuando vuelan de flor en flor, llevan polen de una planta a otra. Así ayudan a que crezcan frutas y verduras. Sin las abejas, tendríamos mucha menos comida.`,
    qs: [{ q: '¿Cuál es la idea principal?', opts: ['Las abejas pican.', 'Las abejas trabajan mucho y nos ayudan.', 'La miel es dulce.'], ans: 1 }, { q: '¿Qué hacen las abejas con el néctar?', ans: 'Hacen miel.' }, { q: '"Colmena" quiere decir:', opts: ['la casa de las abejas', 'una flor', 'un tipo de miel'], ans: 0 }, { q: '¿Por qué son importantes las abejas para nuestra comida?', ans: 'Llevan polen de planta en planta y ayudan a que crezcan frutas y verduras.' }] },
  { lv: 2, slug: 'campamento', es: 'Un día de campamento', en: 'A Camping Day', text: `Marco y su papá fueron de campamento al bosque. Primero armaron la tienda de campaña junto a un río. Después buscaron ramas secas para hacer una fogata. Cuando oscureció, asaron bombones y miraron las estrellas. Marco vio una estrella fugaz y pidió un deseo. Esa noche escucharon a los grillos cantar hasta quedarse dormidos.`,
    qs: [{ q: '¿De qué trata el texto?', opts: ['Marco y su papá pasan una noche en el bosque.', 'Marco aprende a nadar.', 'Los grillos cantan.'], ans: 0 }, { q: '¿Qué hicieron primero?', ans: 'Armaron la tienda de campaña junto a un río.' }, { q: '¿Para qué buscaron ramas secas?', ans: 'Para hacer una fogata.' }, { q: 'Una estrella "fugaz" es una estrella que:', opts: ['dura muy poco', 'es muy grande', 'es de color rojo'], ans: 0 }] },
  { lv: 2, slug: 'reciclaje', es: 'El reciclaje', en: 'Recycling', text: `Reciclar es volver a usar materiales para hacer cosas nuevas. Las botellas de plástico pueden convertirse en ropa o juguetes. El papel viejo se puede transformar en cuadernos nuevos. Para reciclar, primero separamos la basura: el papel en un bote, el plástico en otro y el vidrio en otro. Cuando reciclamos, cortamos menos árboles y hay menos basura en el planeta.`,
    qs: [{ q: '¿Cuál es la idea principal?', opts: ['Reciclar ayuda al planeta.', 'El vidrio se rompe.', 'Los cuadernos son caros.'], ans: 0 }, { q: '¿En qué se pueden convertir las botellas de plástico?', ans: 'En ropa o juguetes.' }, { q: '¿Qué hacemos primero para reciclar?', ans: 'Separar la basura: papel, plástico y vidrio.' }, { q: '"Transformar" quiere decir:', opts: ['cambiar en otra cosa', 'tirar', 'comprar'], ans: 0 }] },
  { lv: 2, slug: 'carrera-del-caracol', es: 'La carrera del caracol', en: 'The Snail’s Race', text: `Un caracol llamado Lento quería ganar la carrera del jardín. Los otros animales se reían porque era muy despacio. El día de la carrera, el grillo saltó muy rápido, pero se detuvo a cantar. La hormiga se distrajo con una migaja de pan. Lento siguió avanzando sin parar, pasito a pasito. Al final, ¡cruzó la meta primero! Así aprendió que la constancia también gana.`,
    qs: [{ q: '¿Qué enseña el cuento?', opts: ['Ser constante ayuda a lograr metas.', 'Los grillos cantan bonito.', 'Las hormigas comen pan.'], ans: 0 }, { q: '¿Por qué se reían los animales de Lento?', ans: 'Porque era muy despacio.' }, { q: '¿Qué hizo la hormiga durante la carrera?', ans: 'Se distrajo con una migaja de pan.' }, { q: '"Constancia" quiere decir:', opts: ['seguir sin rendirse', 'correr rápido', 'cantar'], ans: 0 }] },
  { lv: 2, slug: 'pinguinos', es: 'Los pingüinos', en: 'Penguins', text: `Los pingüinos son aves, pero no pueden volar. En cambio, son excelentes nadadores. Sus alas funcionan como aletas y les ayudan a moverse rápido bajo el agua para atrapar peces. Muchos pingüinos viven en lugares muy fríos, como la Antártida. Tienen una capa de grasa y plumas apretadas que los protegen del frío. Para calentarse, a veces se juntan en grupos grandes.`,
    qs: [{ q: '¿Cuál es la idea principal?', opts: ['Los pingüinos son aves adaptadas al frío y al agua.', 'Los pingüinos vuelan muy alto.', 'La Antártida es grande.'], ans: 0 }, { q: '¿Para qué usan las alas los pingüinos?', ans: 'Para nadar, como si fueran aletas.' }, { q: '¿Qué los protege del frío?', ans: 'Una capa de grasa y plumas apretadas.' }, { q: '"Excelentes" quiere decir:', opts: ['muy buenos', 'lentos', 'pequeños'], ans: 0 }] },
  // Nivel 3 (3.er grado): idea principal y detalles, secuencia, causa y efecto
  { lv: 3, slug: 'volcanes', es: 'Los volcanes', en: 'Volcanoes', text: `Un volcán es una abertura en la superficie de la Tierra por donde sale roca derretida llamada magma. Cuando el magma sale a la superficie, se llama lava. Debajo de la tierra hay mucho calor y presión. Cuando la presión es demasiada, el volcán hace erupción y lanza lava, cenizas y gases. Algunas erupciones son tranquilas y la lava corre despacio como un río; otras son explosivas y lanzan cenizas muy alto. Aunque los volcanes pueden ser peligrosos, también ayudan: la ceniza vuelve fértil la tierra y, en lugares como Hawái, la lava formó islas nuevas.`,
    qs: [{ q: '¿Cuál es la idea principal del texto?', ans: 'Los volcanes expulsan magma; pueden ser peligrosos, pero también útiles.' }, { q: '¿Cómo se llama el magma cuando sale a la superficie?', ans: 'Lava.' }, { q: '¿Qué causa una erupción?', ans: 'Demasiada presión debajo de la tierra.' }, { q: 'Escribe una forma en que los volcanes ayudan.', ans: 'La ceniza hace fértil la tierra / la lava forma islas nuevas.' }, { q: '¿Qué significa "fértil"?', ans: 'Buena para que crezcan las plantas.' }] },
  { lv: 3, slug: 'llave-misteriosa', es: 'Capítulo 1: La llave misteriosa', en: 'Chapter 1: The Mysterious Key', text: `Mientras ayudaba a su abuela a limpiar el desván, Paola encontró una cajita de madera cubierta de polvo. Dentro había una llave dorada y una nota: "Abre la puerta que nadie ve". Paola recorrió toda la casa buscando una puerta escondida. Revisó el sótano, el jardín y hasta debajo de las escaleras, pero no encontró nada. Ya era de noche cuando notó algo extraño: detrás del librero de la sala salía una corriente de aire frío. Con ayuda de su hermano, movió el librero y descubrió una pequeña puerta de madera. Paola tomó la llave, respiró hondo y la metió en la cerradura…`,
    qs: [{ q: '¿Dónde encontró Paola la cajita?', ans: 'En el desván, mientras limpiaba con su abuela.' }, { q: '¿Qué decía la nota?', ans: '"Abre la puerta que nadie ve".' }, { q: '¿Qué pista la ayudó a encontrar la puerta?', ans: 'Una corriente de aire frío detrás del librero.' }, { q: '¿Qué crees que hay detrás de la puerta? ¿Por qué?', ans: 'Respuesta libre: debe usar pistas del capítulo.' }, { q: '¿Qué es un "desván"?', ans: 'La parte más alta de la casa, bajo el techo.' }] },
  { lv: 3, slug: 'estaciones', es: '¿Por qué cambian las estaciones?', en: 'Why Do Seasons Change?', text: `La Tierra tarda un año en dar una vuelta completa alrededor del Sol. Además, la Tierra está un poco inclinada. Por eso, durante una parte del año, la mitad norte del planeta recibe los rayos del Sol más directos y allí es verano. Al mismo tiempo, en la mitad sur es invierno, porque los rayos llegan más inclinados y calientan menos. Seis meses después, todo cambia: el norte tiene invierno y el sur tiene verano. Entre el verano y el invierno están la primavera y el otoño. En primavera las plantas florecen y en otoño muchos árboles pierden sus hojas.`,
    qs: [{ q: '¿Cuál es la idea principal?', ans: 'Las estaciones cambian porque la Tierra está inclinada mientras gira alrededor del Sol.' }, { q: '¿Cuánto tarda la Tierra en dar la vuelta al Sol?', ans: 'Un año.' }, { q: 'Si en el norte es verano, ¿qué estación hay en el sur?', ans: 'Invierno.' }, { q: '¿Qué pasa con muchos árboles en otoño?', ans: 'Pierden sus hojas.' }, { q: '¿Qué significa "inclinada"?', ans: 'Ladeada, que no está derecha.' }] },
  { lv: 3, slug: 'tomas-y-kai', es: 'Tomás y Kai', en: 'Tomás and Kai', text: `Kai llegó a la escuela a mitad del año. Venía de otro país y casi no hablaba español. En el recreo se sentaba solo con su lonchera. Tomás lo notó y se acercó con un balón. No sabían cómo decirse muchas cosas, pero pronto descubrieron que no necesitaban muchas palabras para jugar futbol. Tomás le enseñó palabras nuevas como "gol" y "portería", y Kai le enseñó a contar hasta diez en japonés. Al terminar el año, Kai hablaba mucho mejor y tenía un mejor amigo. Tomás aprendió que un pequeño gesto puede cambiar el día de alguien.`,
    qs: [{ q: '¿Cuál es la idea principal?', ans: 'Un gesto amable hizo que Tomás y Kai se volvieran amigos.' }, { q: '¿Por qué Kai se sentaba solo?', ans: 'Era nuevo y casi no hablaba español.' }, { q: '¿Qué hizo Tomás?', ans: 'Se acercó con un balón para jugar con él.' }, { q: '¿Qué le enseñó Kai a Tomás?', ans: 'A contar hasta diez en japonés.' }, { q: '¿Qué aprendió Tomás?', ans: 'Que un pequeño gesto puede cambiar el día de alguien.' }] },
  { lv: 3, slug: 'ciclo-del-agua', es: 'El ciclo del agua', en: 'The Water Cycle', text: `El agua de la Tierra está siempre en movimiento. Cuando el Sol calienta los ríos, lagos y mares, una parte del agua se convierte en vapor y sube al cielo. A esto se le llama evaporación. Arriba hace más frío, así que el vapor se enfría y forma gotitas que se juntan en las nubes: es la condensación. Cuando las gotas se vuelven muy pesadas, caen como lluvia, nieve o granizo. Esto se llama precipitación. El agua que cae llega otra vez a ríos y mares, o se filtra en la tierra, y el ciclo vuelve a empezar.`,
    qs: [{ q: '¿Cuál es la idea principal?', ans: 'El agua se mueve en un ciclo: evaporación, condensación y precipitación.' }, { q: 'Escribe los tres pasos en orden.', ans: '1. Evaporación  2. Condensación  3. Precipitación.' }, { q: '¿Qué hace que el agua se evapore?', ans: 'El calor del Sol.' }, { q: '¿Qué es la precipitación?', ans: 'Cuando el agua cae como lluvia, nieve o granizo.' }, { q: '¿Qué significa "se filtra"?', ans: 'Pasa poco a poco hacia adentro de la tierra.' }] },
  // Nivel 4 (4.º grado): inferencias, resumen, causa y efecto
  { lv: 4, slug: 'decision-de-elena', es: 'La decisión de Elena', en: 'Elena’s Decision', text: `Elena había ahorrado durante tres meses para comprar unos audífonos nuevos. Cada semana guardaba en un frasco el dinero que ganaba ayudando a su vecina a regar las plantas. El sábado por fin fue a la tienda con su papá. Cuando estaba a punto de pagar, vio en la entrada a un señor que pedía donaciones para el refugio de animales del barrio. Elena recordó a Canela, la perrita que su familia había adoptado allí el año pasado. Se quedó callada un largo rato, mirando el frasco. Luego le dijo a su papá: "Los audífonos pueden esperar un mes más". Separó la mitad del dinero y lo puso en la caja de donaciones. Esa noche, al acariciar a Canela, Elena sonrió.`,
    qs: [{ q: '¿Por qué Elena se quedó callada mirando el frasco?', ans: 'Estaba decidiendo entre comprar los audífonos o ayudar al refugio.' }, { q: '¿Por qué sonrió al acariciar a Canela?', ans: 'Se sentía bien por ayudar a animales como Canela.' }, { q: '¿Cómo consiguió Elena el dinero?', ans: 'Ayudando a su vecina a regar las plantas.' }, { q: 'Resume la historia en dos oraciones.', ans: 'Elena ahorró para unos audífonos. Al ver al refugio donde adoptaron a Canela, donó la mitad.' }, { q: '¿Qué es un "refugio" de animales?', ans: 'Un lugar que cuida animales sin hogar.' }] },
  { lv: 4, slug: 'arrecifes-de-coral', es: 'Los arrecifes de coral', en: 'Coral Reefs', text: `Los arrecifes de coral parecen jardines de rocas de colores, pero en realidad están formados por millones de animales diminutos llamados pólipos. Cada pólipo construye un pequeño esqueleto de piedra caliza y, con el paso de cientos de años, esos esqueletos forman enormes arrecifes. Aunque ocupan una parte muy pequeña del océano, en ellos vive casi la cuarta parte de las especies marinas, que encuentran ahí comida y refugio. Sin embargo, los arrecifes están en peligro. Cuando el agua del mar se calienta demasiado, los corales expulsan a unas algas que les dan color y alimento, y se vuelven blancos. Si el agua no se enfría pronto, los corales pueden morir.`,
    qs: [{ q: '¿De qué están formados los arrecifes?', ans: 'De millones de animales diminutos llamados pólipos.' }, { q: '¿Qué pasa cuando el agua se calienta demasiado?', ans: 'Los corales expulsan las algas y se vuelven blancos.' }, { q: 'Si los arrecifes mueren, ¿qué les pasaría a muchos peces? ¿Por qué?', ans: 'Estarían en peligro, porque perderían su comida y su refugio.' }, { q: 'Resume el texto en dos oraciones.', ans: 'Los arrecifes están hechos de pólipos y dan hogar a muchas especies. El agua caliente los blanquea y puede matarlos.' }, { q: '¿Qué significa "diminutos"?', ans: 'Muy pequeños.' }] },
  { lv: 4, slug: 'tarde-sin-luz', es: 'Una tarde sin luz', en: 'An Afternoon Without Power', text: `Cuando se fue la luz, la casa quedó en silencio. No había televisión ni internet. Al principio, Diego y su hermana Lupe se quejaron: "¡Qué aburrido!". Su mamá encendió unas velas y sacó una caja vieja del armario. Adentro había un juego de mesa que nadie usaba desde hacía años. Las reglas parecían difíciles, pero después de un rato los tres reían tanto que les dolía la panza. Cuando volvió la luz, Lupe preguntó: "¿Podemos terminar la partida antes de prender la tele?". Su mamá sonrió y guardó el control remoto en un cajón.`,
    qs: [{ q: '¿Cómo cambiaron los sentimientos de Diego y Lupe?', ans: 'Al principio estaban aburridos y al final se divertían mucho.' }, { q: '¿Por qué Lupe quiso terminar la partida?', ans: 'Se divertía más jugando en familia que con la tele.' }, { q: '¿Por qué la mamá guardó el control remoto?', ans: 'Quería que siguieran jugando juntos.' }, { q: 'Resume la historia en dos oraciones.', ans: 'Se fue la luz y la familia jugó un juego de mesa. Se divirtieron tanto que quisieron seguir jugando.' }, { q: 'En este texto, ¿qué significa "partida"?', ans: 'Una ronda de un juego.' }] },
  // Nivel 5 (5.º grado): tema, punto de vista, citar el texto
  { lv: 5, slug: 'ultimo-partido', es: 'El último partido', en: 'The Last Game', text: `Siempre había sido la jugadora más bajita del equipo. Durante toda la temporada, el entrenador me dejó en la banca y yo me convencí de que no era suficientemente buena. En el último partido, a cinco minutos del final, Andrea se torció el tobillo y el entrenador gritó mi nombre. Me temblaban las piernas. El marcador estaba empatado. Recordé todas las tardes que me quedé practicando tiros sola en el patio, aunque nadie me viera. Cuando el balón llegó a mis manos, no lo pensé: lancé. El balón giró en el aro durante un segundo eterno y entró. No ganamos por mi tiro; ganamos por todos los que había practicado antes. Ese día aprendí que el esfuerzo que nadie ve también cuenta.`,
    qs: [{ q: '¿Quién narra la historia? ¿En qué persona está escrita?', ans: 'La jugadora más bajita del equipo; en primera persona.' }, { q: '¿Cuál es el tema de la historia?', ans: 'El esfuerzo constante da frutos, aunque nadie lo vea.' }, { q: 'Copia la oración que muestra que estaba nerviosa.', ans: '"Me temblaban las piernas."' }, { q: 'Copia la parte que demuestra que practicaba aunque no jugara.', ans: '"…practicando tiros sola en el patio, aunque nadie me viera."' }, { q: '¿Qué quiere decir "un segundo eterno"?', ans: 'Que ese momento se sintió muy largo por la emoción.' }] },
  { lv: 5, slug: 'plastico-en-el-mar', es: 'Plástico en el mar', en: 'Plastic in the Ocean', text: `Cada año, millones de toneladas de plástico terminan en los océanos. Botellas, bolsas y popotes viajan por los ríos hasta el mar, donde pueden tardar cientos de años en desintegrarse. Muchas tortugas confunden las bolsas con medusas y se las comen. Las aves marinas llevan pedacitos de plástico a sus crías pensando que es comida. Algunas personas piensan que el problema es tan grande que no vale la pena hacer nada. Sin embargo, los científicos señalan que reducir el plástico de un solo uso sí hace una diferencia. Países que prohibieron las bolsas de plástico redujeron mucho la basura en sus playas. Llevar tu propia botella y tu bolsa reutilizable parece poco, pero si millones de personas lo hacen, el océano lo nota.`,
    qs: [{ q: '¿Cuál es la idea central del texto?', ans: 'El plástico daña el océano, pero reducirlo sí ayuda.' }, { q: '¿Qué piensa el autor de la idea de que "no vale la pena hacer nada"?', ans: 'No está de acuerdo: cree que reducir el plástico sí hace una diferencia.' }, { q: 'Copia una evidencia de que reducir el plástico funciona.', ans: '"Países que prohibieron las bolsas de plástico redujeron mucho la basura en sus playas."' }, { q: '¿Por qué las tortugas se comen las bolsas?', ans: 'Porque las confunden con medusas.' }, { q: '¿Qué significa "desintegrarse"?', ans: 'Deshacerse en pedazos muy pequeños.' }] },
  { lv: 5, slug: 'abuela-y-el-telefono', es: 'La abuela y el teléfono', en: 'Grandma and the Phone', text: `Para su cumpleaños número setenta, la abuela Rosa recibió un teléfono inteligente. Sus nietos estaban emocionados: "¡Ahora podremos mandarte fotos y hacer videollamadas!". Pero la abuela miraba la pantalla como si fuera un rompecabezas imposible. Cada vez que tocaba algo, aparecía una ventana nueva. Una tarde, su nieto Iván, de once años, se sentó con ella. En lugar de hacerlo todo por ella, le explicó paso a paso y la dejó equivocarse. Al principio la abuela se desesperaba, pero Iván le decía: "Así aprendí yo también, abuela". Dos semanas después, el teléfono de Iván vibró durante el recreo. Era una foto de la abuela con un pastel recién horneado y un mensaje: "¿Quién viene a merendar?". Iván sonrió: su alumna había aprendido.`,
    qs: [{ q: '¿Quién narra la historia? ¿En qué persona?', ans: 'Un narrador externo, en tercera persona.' }, { q: 'Copia la frase que muestra que la abuela estaba confundida.', ans: '"…miraba la pantalla como si fuera un rompecabezas imposible."' }, { q: '¿Por qué Iván no hacía todo por ella?', ans: 'Quería que ella aprendiera a usarlo sola.' }, { q: '¿Cuál es el tema de la historia?', ans: 'Con paciencia, cualquier persona puede aprender.' }, { q: '¿Por qué el texto llama a la abuela "su alumna"?', ans: 'Porque Iván fue quien le enseñó.' }] },
];
// Paired texts (4.º grado): compare two texts on the same topic.
const PAIRS = [
  { slug: 'comparar-monarcas', es: 'Comparar textos: la mariposa monarca', en: 'Compare Texts: Monarch Butterflies',
    a: ['Texto A: Un viaje increíble', `Cada otoño, millones de mariposas monarca viajan desde Canadá y Estados Unidos hasta los bosques de México. Recorren más de 4,000 kilómetros, un viaje enorme para un insecto tan pequeño. Pasan el invierno agrupadas en los árboles de oyamel para protegerse del frío. En primavera regresan al norte, pero ninguna mariposa hace el viaje completo de ida y vuelta: sus hijas y nietas continúan el camino.`],
    b: ['Texto B: El viaje de Mona', `Mona abrió las alas por primera vez en un campo de Canadá. Una mañana fría sintió que tenía que volar hacia el sur. No sabía por qué, pero miles de mariposas naranjas volaban con ella. Cruzaron ríos, ciudades y montañas. Mona se cansaba, descansaba en las flores y seguía. Después de muchas semanas llegó a un bosque en México lleno de mariposas como ella, y por fin se sintió en casa.`],
    qs: [{ q: '¿Qué tema comparten los dos textos?', ans: 'El viaje de la mariposa monarca hasta México.' }, { q: '¿Cuál es informativo y cuál es un cuento?', ans: 'El texto A es informativo; el texto B es un cuento.' }, { q: 'Escribe un dato que solo aparece en el texto A.', ans: 'Recorren más de 4,000 km / ninguna hace el viaje completo.' }, { q: '¿Qué muestra el texto B que el texto A no muestra?', ans: 'Lo que siente una mariposa durante el viaje.' }] },
  { slug: 'comparar-agua', es: 'Comparar textos: cuidar el agua', en: 'Compare Texts: Saving Water',
    a: ['Texto A: Cada gota cuenta', `Solo una pequeña parte del agua del planeta es dulce y se puede beber. La mayoría está en los océanos y es salada, y otra gran parte está congelada en los polos. Por eso es importante no desperdiciarla. Una llave que gotea puede tirar más de 30 litros al día. Cerrar la llave al lavarse los dientes, tomar duchas cortas y reparar fugas son acciones sencillas que ahorran mucha agua.`],
    b: ['Texto B: Carta al alcalde', `Querido señor alcalde: me llamo Ximena y tengo nueve años. En el parque de mi colonia hay una fuente con una fuga que tira agua todo el día. Mis amigos y yo vimos que el charco crece cada semana. Creo que deberían repararla pronto, porque el agua es muy valiosa y hay familias que no tienen suficiente. También propongo poner letreros para que todos cuiden el agua. Atentamente, Ximena.`],
    qs: [{ q: '¿Qué tema comparten los dos textos?', ans: 'Cuidar el agua y no desperdiciarla.' }, { q: '¿Qué propósito tiene cada texto?', ans: 'El A informa; el B pide algo y quiere convencer.' }, { q: '¿Qué dato del texto A apoya la petición de Ximena?', ans: 'Una fuga puede tirar más de 30 litros al día.' }, { q: '¿Qué propone Ximena?', ans: 'Reparar la fuga y poner letreros.' }] },
];
const LV = { 1: { grade: '1.er grado', age: '6-8', diff: 'facil', size: 23, max: 62 }, 2: { grade: '2.º grado', age: '6-8', diff: 'medio', size: 21, max: 68 }, 3: { grade: '3.er grado', age: '8-12', diff: 'medio', size: 19, max: 72 }, 4: { grade: '4.º grado', age: '9-12', diff: 'dificil', size: 18, max: 75 }, 5: { grade: '5.º grado', age: '9-12', diff: 'dificil', size: 18, max: 75 } };

function questionsBlock(qs, top, answer, lineSpace) {
  let s = '', y = top;
  qs.forEach((q, i) => {
    wrap(`${i + 1}. ${q.q}`, 74).forEach(ln => { s += txt(50, y, ln, { size: 19, weight: 800 }); y += 24; });
    if (q.opts) {
      q.opts.forEach((o, k) => {
        s += `<circle cx="70" cy="${y - 6}" r="9" fill="#fff" stroke="${ink}" stroke-width="2"/>` + txt(88, y, `${'abc'[k]}) ${o}`, { size: 18, weight: 600 });
        if (answer && k === q.ans) s += `<circle cx="70" cy="${y - 6}" r="5" fill="${red}"/><circle cx="70" cy="${y - 6}" r="13" fill="none" stroke="${red}" stroke-width="2.5"/>`;
        y += 25;
      });
      y += 8;
    } else {
      const lines = Math.min(3, Math.max(lineSpace, wrap(q.ans, 80).length));
      for (let k = 0; k < lines; k++) s += lineAt(60, W - 50, y + 12 + k * 30);
      if (answer) wrap(q.ans, 80).slice(0, lines).forEach((ln, k) => { s += txt(64, y + 6 + k * 28, ln, { size: 17, color: red, weight: 700 }); });
      y += lines * 30 + 16;
    }
  });
  return { s, y };
}
function passageSheet(p, answer) {
  const lv = LV[p.lv];
  const lines = wrap(p.text, lv.max), lh = lv.size + 7;
  const boxH = lines.length * lh + 28;
  let s = `<rect x="36" y="${BODY_TOP + 6}" width="${W - 72}" height="${boxH}" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>`;
  lines.forEach((ln, k) => { s += txt(56, BODY_TOP + 34 + k * lh, ln, { size: lv.size, weight: 600 }); });
  const top = BODY_TOP + boxH + 44;
  // As many writing lines per question as fit (3, 2 or 1).
  let qb;
  for (const lineSpace of [3, 2, 1]) { qb = questionsBlock(p.qs, top, answer, lineSpace); if (qb.y <= BODY_BOTTOM + 10) break; }
  if (qb.y > BODY_BOTTOM + 30) throw new Error(`${p.slug}: does not fit (${Math.round(qb.y)})`);
  return { body: s + qb.s, answers: p.qs.map(q => q.ans) };
}
function pairSheet(p, answer) {
  const colW = (W - 90) / 2, max = 40, size = 17, lh = 23;
  let s = '', maxH = 0;
  [p.a, p.b].forEach(([title, text], k) => {
    const x = 36 + k * (colW + 18), lines = wrap(text, max);
    const h = lines.length * lh + 60;
    maxH = Math.max(maxH, h);
    s += `<rect x="${x}" y="${BODY_TOP + 6}" width="${colW}" height="${h}" rx="14" fill="${k ? '#fef3c7' : '#e0f2fe'}" stroke="#cbd5e1" stroke-width="2"/>` + txt(x + 16, BODY_TOP + 34, title, { size: 18, weight: 900 });
    lines.forEach((ln, j) => { s += txt(x + 16, BODY_TOP + 62 + j * lh, ln, { size, weight: 600 }); });
  });
  const qb = questionsBlock(p.qs, BODY_TOP + maxH + 40, answer, 2);
  if (qb.y > BODY_BOTTOM + 30) throw new Error(`${p.slug}: does not fit`);
  return { body: s + qb.s, answers: p.qs.map(q => q.ans) };
}

// ── Rhymes (Pre-K / Kínder) ──────────────────────────────────────────────────
const RHYMES = [['🐱', 'gato', '🦆', 'pato'], ['☀️', 'sol', '🐌', 'caracol'], ['🐭', 'ratón', '🚚', 'camión'], ['🍓', 'fresa', '👸', 'princesa'], ['🌙', 'luna', '🫒', 'aceituna'],
  ['🐑', 'oveja', '🐝', 'abeja'], ['🐳', 'ballena', '🧜', 'sirena'], ['❤️', 'corazón', '⚽', 'balón'], ['🐟', 'pez', '🌰', 'nuez'], ['🐸', 'rana', '🍎', 'manzana'], ['🌸', 'flor', '🥁', 'tambor'],
  ['🛏️', 'cama', '🦙', 'llama'], ['🏠', 'casa', '☕', 'taza'], ['🐶', 'perro', '⛰️', 'cerro'], ['👞', 'zapato', '🍽️', 'plato'], ['⭐', 'estrella', '🍾', 'botella'], ['🤴', 'rey', '🐂', 'buey']];
function rhymes(r, answer) {
  const set = L.shuffle(RHYMES, r).slice(0, 5), right = L.shuffle(set.map((_, i) => i), r);
  const top = BODY_TOP + 40, h = (BODY_BOTTOM - top) / 5;
  let s = '';
  set.forEach((p, i) => {
    const y = top + i * h + h / 2, q = set[right[i]];
    s += emo(90, y + 26, p[0], 64) + txt(180, y + 12, p[1], { size: 30, weight: 800 }) + `<circle cx="330" cy="${y}" r="9" fill="${ink}"/>`;
    s += `<circle cx="480" cy="${y}" r="9" fill="${ink}"/>` + emo(520, y + 26, q[2], 64) + txt(610, y + 12, q[3], { size: 30, weight: 800 });
  });
  if (answer) set.forEach((p, i) => { const j = right.indexOf(i); s += `<line x1="330" y1="${top + i * h + h / 2}" x2="480" y2="${top + j * h + h / 2}" stroke="${red}" stroke-width="5"/>`; });
  return { body: s, answers: set.map(p => `${p[1]}-${p[3]}`) };
}

// ── Consonant blends (1.er grado) ────────────────────────────────────────────
const BLENDS = [['🐉', 'dragón', 'dr'], ['🌸', 'flor', 'fl'], ['🚂', 'tren', 'tr'], ['🍽️', 'plato', 'pl'], ['🐊', 'cocodrilo', 'dr'], ['📕', 'libro', 'br'], ['🧱', 'bloque', 'bl'], ['🍓', 'fresa', 'fr'],
  ['🐯', 'tigre', 'gr'], ['🎈', 'globo', 'gl'], ['⭐', 'estrella', 'tr'], ['🎺', 'trompeta', 'tr'], ['🖍️', 'crayón', 'cr'], ['🥦', 'brócoli', 'br'], ['🪶', 'pluma', 'pl'], ['🏆', 'trofeo', 'tr'],
  ['🦓', 'cebra', 'br'], ['🦗', 'grillo', 'gr'], ['🐐', 'cabra', 'br'], ['🦩', 'flamenco', 'fl'], ['🦀', 'cangrejo', 'gr'], ['📏', 'regla', 'gl'], ['🚲', 'bicicleta', 'cl'], ['⚓', 'ancla', 'cl'], ['🎤', 'micrófono', 'cr']];
function blends(r, answer) {
  const set = L.shuffle(BLENDS, r).slice(0, 8), top = BODY_TOP + 80, h = (BODY_BOTTOM - top) / 4;
  let s = txt(W / 2, BODY_TOP + 44, 'bl   br   cl   cr   dr   fl   fr   gl   gr   pl   tr', { size: 26, anchor: 'middle', color: '#2563eb', weight: 900 });
  set.forEach((p, i) => {
    const x = 60 + (i % 2) * 360, y = top + Math.floor(i / 2) * h;
    const at = p[1].indexOf(p[2]), before = p[1].slice(0, at), after = p[1].slice(at + 2);
    s += `<rect x="${x - 14}" y="${y + 6}" width="340" height="${h - 14}" rx="14" fill="none" stroke="#e2e8f0" stroke-width="2"/>` + emo(x + 4, y + h / 2 + 24, p[0], 64);
    let tx = x + 100;
    if (before) { s += txt(tx, y + h / 2 + 12, before, { size: 34, weight: 800 }); tx += before.length * 19 + 4; }
    s += `<rect x="${tx}" y="${y + h / 2 - 24}" width="56" height="48" rx="8" fill="#fff" stroke="${ink}" stroke-width="2.5"/>`;
    if (answer) s += txt(tx + 28, y + h / 2 + 12, p[2], { size: 30, anchor: 'middle', color: red, weight: 900 });
    s += txt(tx + 62, y + h / 2 + 12, after, { size: 34, weight: 800 });
  });
  return { body: s, answers: set.map(p => p[1]) };
}

// ── Prefixes and suffixes (2.º grado) ────────────────────────────────────────
const PREFIX = [['des', 'atar'], ['des', 'hacer'], ['re', 'leer'], ['re', 'hacer'], ['in', 'feliz'], ['im', 'posible'], ['des', 'ordenar'], ['pre', 'calentar'], ['re', 'escribir'], ['in', 'útil'], ['des', 'conectar'], ['re', 'construir']];
const SUFFIX = [['gato', 'ito', 'gatito'], ['casa', 'ita', 'casita'], ['zapato', 'ero', 'zapatero'], ['miedo', 'oso', 'miedoso'], ['jardín', 'ero', 'jardinero'], ['flor', 'ero', 'florero'],
  ['libro', 'ería', 'librería'], ['pan', 'adero', 'panadero'], ['cariño', 'oso', 'cariñoso'], ['rápido', 'mente', 'rápidamente'], ['fácil', 'mente', 'fácilmente'], ['pelota', 'ita', 'pelotita']];
function affixes(r, answer) {
  const pre = L.shuffle(PREFIX, r).slice(0, 5), suf = L.shuffle(SUFFIX, r).slice(0, 5);
  const row = (y, a, b, ans) => txt(70, y, `${a} + ${b} =`, { size: 28, weight: 800 }) + lineAt(380, W - 70, y + 6) + (answer ? txt(392, y, ans, { size: 28, color: red, weight: 800 }) : '');
  let s = txt(50, BODY_TOP + 40, 'A. Prefijos: van ANTES de la palabra (des = lo contrario, re = otra vez, in/im = no)', { size: 17, color: muted });
  pre.forEach((p, i) => { s += row(BODY_TOP + 90 + i * 62, p[0], p[1], p[0] + p[1]); });
  s += txt(50, BODY_TOP + 430, 'B. Sufijos: van DESPUÉS (ito/ita = pequeño, ero = oficio u objeto, oso = que tiene)', { size: 17, color: muted });
  suf.forEach((p, i) => { s += row(BODY_TOP + 480 + i * 62, p[0], p[1], p[2]); });
  return { body: s, answers: pre.map(p => p[0] + p[1]).concat(suf.map(p => p[2])) };
}

// ── Writing organizers (no answer key) ───────────────────────────────────────
function boxWithLines(x, y, w, h, label, color, nLines) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${color}" stroke="#94a3b8" stroke-width="2"/>` + txt(x + 16, y + 28, label, { size: 18, weight: 900, color: '#334155' });
  for (let k = 0; k < nLines; k++) s += lineAt(x + 16, x + w - 16, y + 62 + k * 30);
  return s;
}
function stacked(blocks) {
  const top = BODY_TOP + 14, gap = 12, total = BODY_BOTTOM - top, unit = (total - gap * (blocks.length - 1)) / blocks.reduce((n, b) => n + (b[2] || 1), 0);
  let y = top, s = '';
  blocks.forEach(([label, color, weight = 1]) => { const h = unit * weight; s += boxWithLines(40, y, W - 80, h, label, color, Math.max(1, Math.floor((h - 50) / 30))); y += h + gap; });
  return s;
}
const ORGS = {
  'org-parrafo': ['Mi párrafo (hamburguesa)', 'Paragraph Planner', 'Planea tu párrafo: idea principal, detalles y cierre', () => stacked([['🍞 Oración principal: ¿de qué trata tu párrafo?', '#fde68a'], ['🥬 Detalle 1', '#dcfce7'], ['🍅 Detalle 2', '#fee2e2'], ['🧀 Detalle 3', '#fef9c3'], ['🍞 Oración de cierre', '#fde68a']])],
  'org-opinion': ['Texto de opinión', 'Opinion Writing Planner', 'Di lo que piensas y explica por qué', () => stacked([['💬 Mi opinión: yo creo que…', '#e0e7ff'], ['1️⃣ Razón 1 y un ejemplo', '#dcfce7'], ['2️⃣ Razón 2 y un ejemplo', '#fef9c3'], ['3️⃣ Razón 3 y un ejemplo', '#fee2e2'], ['✅ Conclusión: por eso pienso que…', '#e0e7ff']])],
  'org-informativo': ['Texto informativo', 'Informative Writing Planner', 'Explica un tema con datos', () => stacked([['📌 Tema e introducción', '#e0f2fe'], ['🔎 Dato importante 1', '#dcfce7'], ['🔎 Dato importante 2', '#fef9c3'], ['🔎 Dato importante 3', '#fee2e2'], ['🏁 Cierre: lo más importante es…', '#e0f2fe']])],
  'org-narrativo': ['Mi cuento', 'Story Planner', 'Planea tu historia antes de escribirla', () => stacked([['👤 Personajes y 🗺️ lugar', '#fce7f3', 0.8], ['🌅 Inicio: ¿cómo empieza?', '#e0f2fe'], ['⚡ Problema: ¿qué sale mal?', '#fee2e2'], ['🧩 Desarrollo: ¿qué hacen los personajes?', '#fef9c3'], ['🌈 Final: ¿cómo se resuelve?', '#dcfce7']])],
  'org-idea-principal': ['Idea principal y detalles', 'Main Idea and Details', 'Lee un texto y completa', () => stacked([['📖 Título del texto', '#f1f5f9', 0.5], ['⭐ Idea principal: ¿de qué trata sobre todo?', '#e0e7ff', 1.2], ['🔹 Detalle que la apoya', '#dcfce7'], ['🔹 Detalle que la apoya', '#fef9c3'], ['🔹 Detalle que la apoya', '#fee2e2']])],
  'org-capitulos': ['Registro de lectura por capítulos', 'Chapter Book Reading Log', 'Escribe lo más importante de cada capítulo', () => stacked([['📚 Libro: ____________________   Autor: ______________', '#f1f5f9', 0.5], ['Capítulo ___: ¿qué pasó?', '#e0f2fe'], ['Capítulo ___: ¿qué pasó?', '#dcfce7'], ['Capítulo ___: ¿qué pasó?', '#fef9c3'], ['Capítulo ___: ¿qué pasó?', '#fee2e2'], ['🔮 ¿Qué crees que pasará después?', '#fce7f3', 0.8]])],
  'org-resumen': ['Resumen', 'Summary Planner', 'Resume un texto en pocas palabras', () => stacked([['👤 ¿Quién?', '#e0f2fe', 0.7], ['🎯 ¿Qué quería?', '#dcfce7', 0.7], ['⚡ ¿Pero qué pasó?', '#fee2e2', 0.7], ['🧩 ¿Entonces qué hizo?', '#fef9c3', 0.7], ['🏁 ¿Cómo terminó?', '#e0e7ff', 0.7], ['✍️ Mi resumen en 2 o 3 oraciones', '#f1f5f9', 1.3]])],
  'org-ensayo': ['Ensayo de varios párrafos', 'Multi-Paragraph Essay', 'Organiza tu ensayo: introducción, desarrollo y conclusión', () => stacked([['🎯 Introducción: tema y tu idea central', '#e0e7ff'], ['¶ Párrafo 1: primera idea + ejemplos', '#dcfce7'], ['¶ Párrafo 2: segunda idea + ejemplos', '#fef9c3'], ['¶ Párrafo 3: tercera idea + ejemplos', '#fee2e2'], ['🏁 Conclusión: repite tu idea con otras palabras', '#e0e7ff']])],
  'org-investigacion': ['Mi investigación', 'My Research Project', 'Investiga un tema y presenta lo que aprendiste', () => stacked([['❓ Mi pregunta de investigación', '#e0e7ff', 0.7], ['📚 Dónde busqué (libros, sitios, personas)', '#f1f5f9', 0.8], ['📝 Notas: lo que encontré', '#dcfce7', 1.6], ['💡 Lo que aprendí', '#fef9c3'], ['🎤 Cómo lo voy a presentar (cartel, exposición, maqueta)', '#fee2e2', 0.7]])],
  'org-fuentes': ['Investigación con fuentes', 'Research with Sources', 'Anota cada fuente y lo que aprendiste de ella', () => stacked([['❓ Tema o pregunta', '#e0e7ff', 0.6], ['📗 Fuente 1 (título, autor o sitio) y dato o cita', '#dcfce7'], ['📘 Fuente 2 (título, autor o sitio) y dato o cita', '#e0f2fe'], ['📙 Fuente 3 (título, autor o sitio) y dato o cita', '#fef9c3'], ['✍️ Mi conclusión con mis propias palabras', '#fee2e2']])],
  'org-evidencia': ['Afirmación y evidencia', 'Claim and Evidence', 'Apoya tus ideas citando el texto', () => stacked([['📖 Texto que leí', '#f1f5f9', 0.5], ['💬 Mi afirmación: yo pienso que…', '#e0e7ff'], ['🔎 Evidencia 1: "cita del texto" (página __)', '#dcfce7'], ['🔎 Evidencia 2: "cita del texto" (página __)', '#fef9c3'], ['🧠 Explicación: esta evidencia demuestra que…', '#fee2e2']])],
  'org-venn': ['Comparar dos textos', 'Compare Two Texts', 'Escribe en qué se parecen y en qué se diferencian', () => {
    const cy = BODY_TOP + 330, R = 250;
    return txt(50, BODY_TOP + 40, 'Texto A: ____________', { size: 20, weight: 900 }) + txt(W - 50, BODY_TOP + 40, 'Texto B: ____________', { size: 20, weight: 900, anchor: 'end' }) +
      `<circle cx="${W / 2 - 140}" cy="${cy}" r="${R}" fill="#e0f2fe" fill-opacity=".6" stroke="#0284c7" stroke-width="3"/><circle cx="${W / 2 + 140}" cy="${cy}" r="${R}" fill="#fef3c7" fill-opacity=".6" stroke="#d97706" stroke-width="3"/>` +
      txt(W / 2, cy - R + 50, 'Los dos', { size: 20, anchor: 'middle', weight: 900 }) + txt(170, cy - R + 70, 'Solo A', { size: 20, weight: 900 }) + txt(W - 170, cy - R + 70, 'Solo B', { size: 20, weight: 900, anchor: 'end' }) +
      boxWithLines(40, BODY_BOTTOM - 180, W - 80, 170, '🏆 ¿Cuál te gustó más y por qué?', '#f1f5f9', 3);
  }],
};

// ── build ────────────────────────────────────────────────────────────────────
function build() {
  const items = [];
  const mk = (slug, title_es, title_en, diff, age, ins, fn, { tip_es, tip_en, answer = true } = {}) => {
    const seed = L.seedOf('lectura:' + slug);
    const q = fn(L.rng(seed), false), a = answer ? fn(L.rng(seed), true) : null;
    if (a && JSON.stringify(q.answers) !== JSON.stringify(a.answers)) throw new Error(`${slug}: answer key differs`);
    const common = { cat: 'lectura', title: title_es, diff };
    items.push({ slug, title_es, title_en, diff, age,
      desc_es: `${title_es}: ficha de lectura para imprimir gratis, para niños de ${age} años.${answer ? ' Incluye respuestas.' : ''}`,
      desc_en: `${title_en}: free printable reading worksheet for kids aged ${age}.${answer ? ' Answer key included.' : ''}`,
      tip_es: tip_es || 'Lean el texto juntos en voz alta antes de contestar. Luego que vuelva al texto a buscar las respuestas.',
      tip_en: tip_en || 'Read the text aloud together before answering. Then have them look back in the text for the answers.',
      sheet: L.sheet({ ...common, instruction: ins, body: q.body }),
      answer: a ? L.sheet({ ...common, instruction: 'Respuestas', body: a.body, answer: true }) : undefined });
  };
  for (const p of P) mk(`lectura-${p.lv}-${p.slug}`, p.es, p.en, LV[p.lv].diff, LV[p.lv].age, `Comprensión lectora · ${LV[p.lv].grade}`, (r, a) => passageSheet(p, a));
  for (const p of PAIRS) mk(p.slug, p.es, p.en, 'dificil', '9-12', 'Lee los dos textos y compáralos', (r, a) => pairSheet(p, a),
    { tip_es: 'Pídele que subraye con un color lo que se parece y con otro lo que es diferente.', tip_en: 'Have them underline what is alike in one color and what is different in another.' });
  for (let i = 1; i <= 4; i++) mk(`rimas-${i}`, `Rimas · Hoja ${i}`, `Rhymes · Sheet ${i}`, 'facil', '3-5', 'Une con una línea las palabras que riman', rhymes,
    { tip_es: 'Digan las palabras en voz alta y exageren el final: gaTO, paTO.', tip_en: 'Say the words aloud and stretch the ending: gaTO, paTO.' });
  for (let i = 1; i <= 4; i++) mk(`trabadas-${i}`, `Sílabas trabadas · Hoja ${i}`, `Consonant Blends · Sheet ${i}`, 'medio', '6-8', 'Escribe las dos letras que faltan', blends,
    { tip_es: 'Que diga la palabra despacio y escuche las dos consonantes juntas: t-r-en.', tip_en: 'Have them say the word slowly and hear the two consonants together.' });
  for (let i = 1; i <= 3; i++) mk(`prefijos-sufijos-${i}`, `Prefijos y sufijos · Hoja ${i}`, `Prefixes and Suffixes · Sheet ${i}`, 'medio', '6-8', 'Forma palabras nuevas', affixes,
    { tip_es: 'Después de formar cada palabra, pídele que diga qué significa.', tip_en: 'After building each word, ask them what it means.' });
  const ORG_AGE = { 'org-parrafo': ['medio', '6-8'], 'org-opinion': ['medio', '8-12'], 'org-informativo': ['medio', '8-12'], 'org-narrativo': ['medio', '8-12'], 'org-idea-principal': ['medio', '8-12'], 'org-capitulos': ['medio', '8-12'],
    'org-resumen': ['dificil', '9-12'], 'org-ensayo': ['dificil', '9-12'], 'org-investigacion': ['dificil', '9-12'], 'org-venn': ['dificil', '9-12'], 'org-fuentes': ['dificil', '9-12'], 'org-evidencia': ['dificil', '9-12'] };
  for (const [slug, [es, en, ins, fn]] of Object.entries(ORGS)) mk(slug, es, en, ORG_AGE[slug][0], ORG_AGE[slug][1], ins, () => ({ body: fn(), answers: [] }),
    { answer: false, tip_es: 'Primero hablen de la idea en voz alta; luego escriban en el organizador y al final pasen el texto en limpio.', tip_en: 'Talk the idea through out loud first; then fill in the organizer and finally write the clean copy.' });
  return items;
}

if (require.main === module) {
  const items = build();
  const d = {}; items.forEach(i => { d[i.diff] = (d[i.diff] || 0) + 1; });
  console.log('niveles:', d);
  if (process.argv.includes('--write')) L.writeCategory('lectura', items);
  else console.log(`${items.length} fichas listas (usa --write para escribirlas)`);
}
module.exports = { build, passageSheet, stacked, boxWithLines };
