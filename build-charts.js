'use strict';
// build-charts.js — one static landing page per thing families search for ("chart de
// recompensas", "chart de tareas 5 años", "chart para dejar el pañal"…): /charts/<slug>/.
// Each page has its own title/description, useful text, a printable weekly chart (SVG,
// US Letter), "✏️ Personalízalo" (opens it in the app: /index.html?plantilla=<slug>),
// FAQ + Breadcrumb JSON-LD and one ad slot. Also writes the hub /charts.html and
// /data/charts.json (read by index.html for ?plantilla=). No AI.
// Run: node build-charts.js   (it also adds new URLs to sitemap.xml)
const fs = require('fs');
const path = require('path');

const SITE = 'https://www.chartkids.com';
const AD_CLIENT = 'ca-pub-3864436143903858', AD_SLOT = '8040423908';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const t = (icon, name) => ({ icon, name });

// ── The charts (Spanish; the site's main audience) ──
const CHARTS = [
  { slug: 'chart-de-recompensas-para-ninos', emoji: '⭐', h1: 'Chart de recompensas para niños', age: '3 a 12 años', theme: 'general', goal: 'Una salida especial en familia',
    intro: 'Un chart de recompensas es una tabla semanal donde tu peque gana una estrella cada vez que cumple una tarea o un buen hábito. Al juntar estrellas llega a un premio que eligieron juntos. Es simple, visual y funciona porque convierte el esfuerzo de cada día en algo que se puede ver y celebrar.',
    tasks: [t('🛏️', 'Tender mi cama'), t('🦷', 'Lavarme los dientes'), t('🧸', 'Guardar mis juguetes'), t('📚', 'Hacer la tarea'), t('🍽️', 'Comer bien'), t('🙏', 'Decir por favor y gracias'), t('😴', 'Dormir a tiempo')],
    tips: ['Empieza con pocas tareas (4 a 7) que tu peque sí pueda lograr.', 'Pega el chart a la altura de sus ojos y marquen las estrellas juntos.', 'Celebra el esfuerzo, no solo el resultado: "¡lo intentaste aunque estabas cansado!".'] },
  { slug: 'tabla-de-recompensas-imprimible', emoji: '🖨️', h1: 'Tabla de recompensas imprimible', age: '3 a 12 años', theme: 'nature', goal: 'Elegir la película del viernes',
    intro: 'Esta tabla de recompensas está lista para imprimir en tamaño carta: siete días, siete hábitos y un espacio para el premio. Imprímela, pégala en el refrigerador y deja que tu peque coloree o pegue una estrella cada vez que cumpla. Si quieres cambiar las tareas, personalízala en un clic.',
    tasks: [t('⏰', 'Levantarme a la primera'), t('👕', 'Vestirme solito'), t('🎒', 'Preparar mi mochila'), t('📖', 'Leer 15 minutos'), t('🧹', 'Ayudar en casa'), t('🚿', 'Bañarme'), t('😊', 'Portarme bien')],
    tips: ['Imprímela en papel grueso o enmícala para usar plumón borrable.', 'Usa stickers o sellos: a los niños les encanta pegarlos.', 'Al terminar la semana, guárdala: ver el progreso de varias semanas motiva mucho.'] },
  { slug: 'chart-de-tareas-para-ninos', emoji: '🧹', h1: 'Chart de tareas para niños', age: '4 a 12 años', theme: 'lego', goal: 'Tiempo extra de juego el sábado',
    intro: 'Ayudar en casa enseña responsabilidad y hace sentir a los niños parte del equipo familiar. Este chart de tareas reúne responsabilidades sencillas y claras para que tu peque sepa qué le toca cada día y gane estrellas al cumplir.',
    tasks: [t('🛏️', 'Tender mi cama'), t('🧺', 'Ropa sucia al cesto'), t('🍽️', 'Llevar mi plato'), t('🧸', 'Ordenar mi cuarto'), t('🐶', 'Dar de comer a la mascota'), t('🪴', 'Regar las plantas'), t('🗑️', 'Ayudar con la basura')],
    tips: ['Enséñale cada tarea paso a paso la primera vez.', 'Si queda "suficientemente bien", no la rehagas: celebra el esfuerzo.', 'Rota las tareas cada mes para que no se aburra.'] },
  { slug: 'chart-de-tareas-3-4-anos', emoji: '👶', h1: 'Chart de tareas para niños de 3 y 4 años', age: '3 y 4 años', theme: 'unicorn', goal: 'Un sticker especial',
    intro: 'A los 3 y 4 años los niños quieren ayudar y sentirse grandes. Este chart tiene tareas muy sencillas, con dibujos que entienden aunque todavía no lean, para empezar a formar hábitos jugando.',
    tasks: [t('🧸', 'Guardar juguetes'), t('🦷', 'Lavarme los dientes'), t('🧺', 'Ropa al cesto'), t('🍽️', 'Llevar mi plato'), t('🙌', 'Lavarme las manos'), t('📖', 'Ver un cuento')],
    tips: ['Usa solo 4 a 6 tareas y muchas felicitaciones.', 'Premios pequeños y rápidos funcionan mejor a esta edad (al final del día o de la semana).', 'Hagan las tareas juntos al principio: imitar es su forma de aprender.'] },
  { slug: 'chart-de-tareas-5-6-anos', emoji: '🧒', h1: 'Chart de tareas para niños de 5 y 6 años', age: '5 y 6 años', theme: 'space', goal: 'Un paseo al parque',
    intro: 'A los 5 y 6 años los niños ya pueden con responsabilidades diarias y les encanta ver su progreso. Este chart combina hábitos de cuidado personal, escuela y casa para una semana equilibrada.',
    tasks: [t('🛏️', 'Tender mi cama'), t('👕', 'Vestirme solito'), t('🦷', 'Lavarme los dientes'), t('🎒', 'Preparar mi mochila'), t('🧸', 'Ordenar juguetes'), t('🍽️', 'Poner la mesa'), t('📖', 'Leer un cuento')],
    tips: ['Deja que elija el premio al inicio de la semana.', 'Marquen las estrellas a la misma hora cada día, por ejemplo antes de cenar.', 'Si un día falla, no lo regañes: mañana hay otra oportunidad.'] },
  { slug: 'chart-de-tareas-7-8-anos', emoji: '🧑', h1: 'Chart de tareas para niños de 7 y 8 años', age: '7 y 8 años', theme: 'sports', goal: 'Invitar a un amigo a jugar',
    intro: 'Entre los 7 y 8 años los niños pueden organizarse mejor y asumir tareas más completas. Este chart les da autonomía: saben qué hacer sin que se les recuerde y ganan estrellas por cumplir.',
    tasks: [t('🛏️', 'Tender mi cama'), t('📚', 'Tarea sin que me lo digan'), t('🧹', 'Barrer mi cuarto'), t('🍽️', 'Poner y quitar la mesa'), t('🎒', 'Mochila lista'), t('📖', 'Leer 20 minutos'), t('🚿', 'Bañarme solito')],
    tips: ['Puedes sumar puntos extra por tareas especiales.', 'Pídele que marque él mismo las estrellas: fomenta la honestidad.', 'Revisen juntos el chart el domingo y elijan una meta nueva.'] },
  { slug: 'chart-de-tareas-9-12-anos', emoji: '🧑‍🎓', h1: 'Chart de tareas para niños de 9 a 12 años', age: '9 a 12 años', theme: 'gaming', goal: 'Una hora extra de videojuegos',
    intro: 'De los 9 a los 12 años los niños buscan independencia. Un chart con responsabilidades reales —estudiar, ayudar a cocinar, cuidar sus cosas— les da esa independencia con reglas claras y metas que ellos mismos ayudan a elegir.',
    tasks: [t('📚', 'Estudiar 30 minutos'), t('🍳', 'Ayudar a cocinar'), t('👕', 'Doblar mi ropa'), t('🗑️', 'Sacar la basura'), t('🧽', 'Lavar los platos'), t('📵', 'Pantallas solo 1 hora'), t('🏃', 'Hacer ejercicio')],
    tips: ['A esta edad funcionan bien los premios en dinero o privilegios.', 'Negocien juntos las tareas y el premio: se comprometen más.', 'Usa el chart para enseñar a organizar su tiempo.'] },
  { slug: 'chart-de-conducta', emoji: '😊', h1: 'Chart de conducta para niños', age: '3 a 12 años', theme: 'park', goal: 'Elegir el plan del sábado',
    intro: 'Un chart de conducta ayuda a reforzar los comportamientos positivos en lugar de solo corregir los negativos. Cada vez que tu peque comparte, respeta turnos o controla su enojo gana una estrella, y aprende qué se espera de él de forma clara y amable.',
    tasks: [t('🤝', 'Compartir'), t('🙏', 'Decir por favor y gracias'), t('👂', 'Escuchar a la primera'), t('😌', 'Calmarme cuando me enojo'), t('🚫', 'No pelear con mis hermanos'), t('🗣️', 'Hablar sin gritar'), t('💛', 'Ayudar a alguien')],
    tips: ['Describe las conductas en positivo: "hablar con voz suave" en lugar de "no gritar".', 'Elogia en el momento: "¡qué bien compartiste tu juguete!".', 'No quites estrellas ganadas: el chart es para sumar, no para castigar.'] },
  { slug: 'chart-rutina-de-manana', emoji: '🌅', h1: 'Chart de rutina de mañana para niños', age: '3 a 10 años', theme: 'nature', goal: 'Elegir el desayuno del sábado',
    intro: 'Las mañanas con prisa son más fáciles cuando los niños saben qué sigue. Este chart de rutina de mañana pone los pasos en orden para que tu peque se prepare con más autonomía y lleguen a tiempo sin estrés.',
    tasks: [t('⏰', 'Levantarme a la primera'), t('🛏️', 'Tender mi cama'), t('🚿', 'Lavarme la cara'), t('👕', 'Vestirme solito'), t('🥣', 'Desayunar'), t('🦷', 'Lavarme los dientes'), t('🎒', 'Llevar mi mochila')],
    tips: ['Prepara la ropa y la mochila desde la noche anterior.', 'Pega el chart cerca del baño o del cuarto.', 'Usa un temporizador para convertir la rutina en un juego.'] },
  { slug: 'chart-rutina-de-noche', emoji: '🌙', h1: 'Chart de rutina de noche para niños', age: '3 a 10 años', theme: 'space', goal: 'Un cuento extra antes de dormir',
    intro: 'Una rutina de noche tranquila ayuda a los niños a dormir mejor. Este chart ordena los pasos —baño, pijama, dientes, cuento— para que la hora de dormir sea predecible y sin peleas.',
    tasks: [t('🧸', 'Guardar mis juguetes'), t('🛁', 'Bañarme'), t('👕', 'Ponerme la pijama'), t('🦷', 'Lavarme los dientes'), t('🎒', 'Preparar la mochila'), t('📖', 'Leer un cuento'), t('😴', 'A la cama a tiempo')],
    tips: ['Empiecen la rutina siempre a la misma hora.', 'Apaguen pantallas una hora antes de dormir.', 'Un cuento personalizado es un gran premio para cerrar el día.'] },
  { slug: 'chart-para-dejar-el-panal', emoji: '🚽', h1: 'Chart para dejar el pañal (ir al baño)', age: '2 a 4 años', theme: 'unicorn', goal: 'Elegir calzones nuevos',
    intro: 'Dejar el pañal es un gran paso y un chart lo hace más divertido. Cada vez que tu peque avisa o usa el baño gana una estrella: así ve su avance y se siente orgulloso. Lo importante es la paciencia y celebrar cada intento.',
    tasks: [t('🗣️', 'Avisar que quiero ir'), t('🚽', 'Hacer pipí en el baño'), t('💩', 'Hacer popó en el baño'), t('🧻', 'Limpiarme'), t('🙌', 'Lavarme las manos'), t('🌙', 'Amanecer seco')],
    tips: ['Celebra también los intentos, aunque no salga nada.', 'Nunca regañes los accidentes: son parte del proceso.', 'Premios inmediatos (un sticker al momento) funcionan mejor a esta edad.'] },
  { slug: 'chart-para-lavarse-los-dientes', emoji: '🦷', h1: 'Chart para lavarse los dientes', age: '2 a 8 años', theme: 'general', goal: 'Un cepillo de su personaje favorito',
    intro: 'Lavarse los dientes dos veces al día es un hábito clave que muchos niños olvidan o evitan. Este chart marca la mañana y la noche para que tu peque lo convierta en rutina y gane estrellas por cuidar su sonrisa.',
    tasks: [t('🌅', 'Dientes en la mañana'), t('🌙', 'Dientes en la noche'), t('⏱️', 'Cepillar 2 minutos'), t('🦷', 'Usar hilo dental'), t('💧', 'Enjuagarme bien'), t('🍬', 'Pocos dulces hoy')],
    tips: ['Usa una canción de 2 minutos como temporizador.', 'Cepíllense los dientes juntos: los niños imitan.', 'Deja que elija su pasta y su cepillo.'] },
  { slug: 'chart-de-lectura', emoji: '📚', h1: 'Chart de lectura para niños', age: '4 a 12 años', theme: 'art', goal: 'Un libro nuevo',
    intro: 'Leer todos los días mejora el vocabulario, la atención y el gusto por aprender. Este chart de lectura ayuda a que tu peque lea un poco cada día y vea cuánto avanza, ya sea solo o leyendo juntos.',
    tasks: [t('📖', 'Leer 15 minutos'), t('🗣️', 'Contar de qué trató'), t('🔤', 'Aprender una palabra nueva'), t('👨‍👩‍👧', 'Leer en familia'), t('🎨', 'Dibujar mi parte favorita'), t('📚', 'Terminar un libro')],
    tips: ['Deja que elija sus libros: leer lo que le gusta motiva más.', 'Lean juntos en voz alta aunque ya sepa leer.', 'Visiten la biblioteca como premio.'] },
  { slug: 'chart-de-tareas-escolares', emoji: '✏️', h1: 'Chart de tareas escolares (hacer la tarea)', age: '6 a 12 años', theme: 'space', goal: 'Una tarde de juegos de mesa',
    intro: 'Hacer la tarea sin batallas es posible con una rutina clara. Este chart ayuda a tu peque a organizar el estudio: a qué hora, en qué lugar y qué revisar, para que la tarea deje de ser una pelea diaria.',
    tasks: [t('🕓', 'Empezar a la hora'), t('📚', 'Hacer la tarea solito'), t('✅', 'Revisar que esté completa'), t('🎒', 'Guardar todo en la mochila'), t('📖', 'Leer 20 minutos'), t('📝', 'Estudiar para el examen')],
    tips: ['Elijan un lugar fijo, sin pantallas, para la tarea.', 'Divide las tareas largas en partes con descansos cortos.', 'Felicita la constancia, no solo las calificaciones.'] },
  { slug: 'chart-para-comer-bien', emoji: '🥦', h1: 'Chart para que los niños coman bien', age: '3 a 10 años', theme: 'nature', goal: 'Cocinar juntos su receta favorita',
    intro: 'Probar verduras y comer sin pelear se logra mejor con motivación que con presión. Este chart premia los pequeños avances en la mesa, como probar algo nuevo o terminar la fruta.',
    tasks: [t('🥦', 'Probar una verdura'), t('🍎', 'Comer fruta'), t('💧', 'Tomar agua'), t('🍽️', 'Comer sentado en la mesa'), t('🙅', 'Sin quejarme de la comida'), t('🥛', 'Tomar mi leche')],
    tips: ['Ofrece el alimento nuevo varias veces: pueden necesitar 10 intentos.', 'Involúcralo en cocinar: lo que preparan, lo comen más.', 'Nunca uses dulces como premio por comer verduras.'] },
  { slug: 'chart-para-dormir-solo', emoji: '😴', h1: 'Chart para que los niños duerman solos', age: '3 a 8 años', theme: 'space', goal: 'Un peluche nuevo para dormir',
    intro: 'Aprender a dormir en su propia cama da seguridad e independencia. Este chart celebra cada noche que tu peque se queda en su cama, con pasos pequeños para que el cambio sea tranquilo.',
    tasks: [t('🛏️', 'Dormirme en mi cama'), t('🌙', 'Quedarme toda la noche'), t('🧸', 'Abrazar a mi peluche'), t('🔦', 'Usar mi lucecita'), t('😌', 'Respirar tranquilo si despierto'), t('☀️', 'Despertar contento')],
    tips: ['Haz el cambio poco a poco y con una rutina fija.', 'Una lucecita de noche y su peluche dan seguridad.', 'Celebra cada noche lograda en el desayuno.'] },
  { slug: 'chart-de-mesada', emoji: '💰', h1: 'Chart de mesada para niños (tareas y dinero)', age: '7 a 12 años', theme: 'money', goal: 'Ahorrar para algo especial', money: 100,
    intro: 'Un chart de mesada enseña el valor del dinero: cada tarea cumplida suma a su mesada semanal. Así tu peque aprende a ganar, ahorrar y decidir en qué gastar, una habilidad para toda la vida.',
    tasks: [t('🛏️', 'Tender mi cama'), t('🍽️', 'Lavar los platos'), t('🧹', 'Barrer'), t('🗑️', 'Sacar la basura'), t('🐶', 'Cuidar a la mascota'), t('📚', 'Hacer la tarea'), t('🐷', 'Ahorrar una parte')],
    tips: ['Divide la mesada en tres: gastar, ahorrar y compartir.', 'Paga siempre el mismo día de la semana.', 'Ayúdale a fijar una meta de ahorro con foto o dibujo.'] },
  { slug: 'chart-para-hermanos', emoji: '👫', h1: 'Chart para hermanos (en equipo)', age: '3 a 12 años', theme: 'park', goal: 'Una salida especial en familia',
    intro: 'Cuando hay varios hermanos, un chart en equipo reduce las comparaciones y fomenta la cooperación. Cada uno suma estrellas para una meta común, así se ayudan en lugar de competir.',
    tasks: [t('🤝', 'Ayudar a mi hermano'), t('🧸', 'Compartir juguetes'), t('🧹', 'Ordenar juntos'), t('🚫', 'Resolver sin pelear'), t('🍽️', 'Poner la mesa juntos'), t('💛', 'Decir algo bonito')],
    tips: ['Usa metas en equipo además de metas individuales.', 'Adapta las tareas a la edad de cada hermano.', 'Celebren juntos cuando logren la meta.'] },
  { slug: 'chart-de-autonomia', emoji: '🙋', h1: 'Chart de autonomía: lo hago solito', age: '3 a 7 años', theme: 'lego', goal: 'Elegir su ropa del fin de semana',
    intro: 'Vestirse, servirse agua o guardar sus cosas sin ayuda hace que los niños se sientan capaces. Este chart celebra cada cosa que tu peque logra hacer solito.',
    tasks: [t('👕', 'Vestirme solito'), t('👟', 'Ponerme los zapatos'), t('🥤', 'Servirme agua'), t('🧴', 'Lavarme las manos'), t('🎒', 'Guardar mis cosas'), t('🧥', 'Colgar mi chamarra')],
    tips: ['Ten paciencia: al principio tardará más, y está bien.', 'Pon sus cosas a su altura para que pueda alcanzarlas.', 'Dile "tú puedes" antes de ayudarle.'] },
  { slug: 'chart-de-buenos-modales', emoji: '🎩', h1: 'Chart de buenos modales', age: '3 a 10 años', theme: 'general', goal: 'Una merienda especial',
    intro: 'Saludar, pedir por favor y dar las gracias se aprende con práctica y ejemplo. Este chart de buenos modales premia esas pequeñas acciones que hacen la convivencia más amable.',
    tasks: [t('👋', 'Saludar'), t('🙏', 'Decir por favor'), t('💛', 'Dar las gracias'), t('🤫', 'Esperar mi turno para hablar'), t('🍽️', 'Comer con buenos modales'), t('🙇', 'Pedir perdón')],
    tips: ['Sé el ejemplo: usa "por favor" y "gracias" con tu peque.', 'Practiquen jugando a la tiendita o a los invitados.', 'Elogia en público y corrige en privado.'] },
  { slug: 'chart-de-pantallas', emoji: '📵', h1: 'Chart para menos tiempo de pantalla', age: '5 a 12 años', theme: 'nature', goal: 'Una tarde en el parque',
    intro: 'Reducir el tiempo de pantalla es más fácil cuando hay alternativas divertidas. Este chart premia los días con pantallas limitadas y las actividades sin pantalla, como jugar afuera o leer.',
    tasks: [t('📵', 'Pantallas solo 1 hora'), t('🌳', 'Jugar afuera'), t('📖', 'Leer un rato'), t('🎨', 'Dibujar o crear'), t('🧩', 'Juego de mesa'), t('🍽️', 'Comer sin celular')],
    tips: ['Pongan juntos las reglas de pantalla y escríbanlas.', 'Ten a mano juegos y materiales sin pantalla.', 'Los adultos también: apaguen el celular en la mesa.'] },
  { slug: 'chart-de-ejercicio', emoji: '🏃', h1: 'Chart de ejercicio y actividad física', age: '4 a 12 años', theme: 'sports', goal: 'Un balón nuevo',
    intro: 'Moverse cada día ayuda a dormir mejor, concentrarse y estar de buen humor. Este chart de ejercicio propone actividades divertidas para que tu peque sume minutos de movimiento toda la semana.',
    tasks: [t('🏃', 'Correr o jugar 30 minutos'), t('🚴', 'Andar en bici'), t('⚽', 'Jugar con la pelota'), t('🤸', 'Estirarme'), t('💃', 'Bailar'), t('💧', 'Tomar agua')],
    tips: ['Hagan ejercicio en familia: es más divertido.', 'Varía las actividades para que no se aburra.', 'Celebra la constancia más que la velocidad.'] },
  { slug: 'chart-para-ordenar-el-cuarto', emoji: '🧸', h1: 'Chart para ordenar el cuarto', age: '3 a 10 años', theme: 'lego', goal: 'Elegir un juguete nuevo',
    intro: 'Un cuarto ordenado se logra con pasos pequeños cada día, no con una gran limpieza el fin de semana. Este chart divide el orden en tareas claras que tu peque puede hacer en pocos minutos.',
    tasks: [t('🛏️', 'Tender mi cama'), t('🧸', 'Guardar juguetes'), t('👕', 'Ropa en su lugar'), t('📚', 'Acomodar mis libros'), t('🧺', 'Ropa sucia al cesto'), t('🗑️', 'Tirar la basura')],
    tips: ['Ten cajas con dibujos para cada tipo de juguete.', 'Pon música y hagan el orden en 10 minutos.', 'Menos juguetes a la vista = más fácil de ordenar.'] },
  { slug: 'chart-de-higiene-personal', emoji: '🧼', h1: 'Chart de higiene personal para niños', age: '3 a 10 años', theme: 'general', goal: 'Un jabón o champú divertido',
    intro: 'Lavarse las manos, bañarse y cortarse las uñas son hábitos que cuidan la salud. Este chart de higiene ayuda a tu peque a recordarlos y a hacerlos por sí mismo.',
    tasks: [t('🙌', 'Lavarme las manos'), t('🦷', 'Lavarme los dientes'), t('🛁', 'Bañarme'), t('💇', 'Peinarme'), t('👕', 'Ropa limpia'), t('🧻', 'Ir al baño y lavarme')],
    tips: ['Explica por qué: "lavarnos las manos aleja los gérmenes".', 'Canten una canción mientras se lavan las manos.', 'Ten todo a su alcance: banquito, toalla, jabón.'] },
  { slug: 'chart-de-vacaciones', emoji: '🏖️', h1: 'Chart de vacaciones para niños', age: '4 a 12 años', theme: 'travel', goal: 'Una excursión especial',
    intro: 'En vacaciones es fácil perder las rutinas. Este chart mantiene algo de orden —leer, ayudar, moverse— sin quitar la diversión, para que el regreso a clases sea más fácil.',
    tasks: [t('📖', 'Leer 20 minutos'), t('🧹', 'Ayudar en casa'), t('🌳', 'Jugar afuera'), t('🎨', 'Hacer una manualidad'), t('📵', 'Pantallas con límite'), t('😴', 'Dormir a buena hora')],
    tips: ['Mantengan horarios de dormir parecidos a los de clases.', 'Alterna días de paseo con días tranquilos en casa.', 'Usa el chart para planear juntos las actividades.'] },
];

const DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const COLORS = { general: '#7c3aed', nature: '#16a34a', lego: '#dc2626', space: '#1d4ed8', unicorn: '#db2777', sports: '#ea580c', gaming: '#7c3aed', park: '#0891b2', art: '#c026d3', money: '#15803d', travel: '#0284c7' };

// Printable weekly chart, US Letter 816×1056.
function chartSvg(c) {
  const col = COLORS[c.theme] || '#7c3aed', n = c.tasks.length;
  const top = 250, left = 40, taskW = 290, dayW = 62, rowH = Math.min(92, Math.floor(580 / n));   // leaves room for the reward box
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 816 1056" width="816" height="1056" font-family="Nunito, Arial, sans-serif">
<rect width="816" height="1056" fill="#fff"/>
<rect x="24" y="24" width="768" height="1008" rx="28" fill="none" stroke="${col}" stroke-width="6"/>
<text x="408" y="110" text-anchor="middle" font-size="64">${c.emoji}</text>
<text x="408" y="168" text-anchor="middle" font-size="34" font-weight="900" fill="${col}">${esc(c.h1.replace(/ \(.*\)$/, ''))}</text>
<text x="60" y="222" font-size="20" font-weight="800" fill="#334155">Nombre: ______________________</text>
<text x="756" y="222" text-anchor="end" font-size="20" font-weight="800" fill="#334155">Semana: ___________</text>`;
  DAYS.forEach((d, i) => { s += `<rect x="${left + taskW + i * dayW}" y="${top}" width="${dayW}" height="44" fill="${col}"/><text x="${left + taskW + i * dayW + dayW / 2}" y="${top + 30}" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">${d}</text>`; });
  s += `<rect x="${left}" y="${top}" width="${taskW}" height="44" fill="${col}"/><text x="${left + 16}" y="${top + 30}" font-size="22" font-weight="900" fill="#fff">Tarea</text>`;
  c.tasks.forEach((tk, r) => {
    const y = top + 44 + r * rowH;
    s += `<rect x="${left}" y="${y}" width="${taskW + 7 * dayW}" height="${rowH}" fill="${r % 2 ? '#f8fafc' : '#fff'}" stroke="#cbd5e1"/>`;
    s += `<text x="${left + 14}" y="${y + rowH / 2 + 11}" font-size="30">${tk.icon}</text><text x="${left + 60}" y="${y + rowH / 2 + 7}" font-size="${tk.name.length > 22 ? 16 : tk.name.length > 18 ? 18 : 21}" font-weight="800" fill="#1e293b">${esc(tk.name)}</text>`;
    for (let i = 0; i < 7; i++) s += `<rect x="${left + taskW + i * dayW + 10}" y="${y + rowH / 2 - 21}" width="42" height="42" rx="10" fill="none" stroke="${col}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
  });
  const by = top + 44 + n * rowH + 30;
  s += `<rect x="60" y="${by}" width="696" height="110" rx="20" fill="${col}" fill-opacity=".08" stroke="${col}" stroke-width="2"/>
<text x="90" y="${by + 46}" font-size="24" font-weight="900" fill="${col}">🏆 Mi premio:</text>
<text x="90" y="${by + 86}" font-size="22" font-weight="700" fill="#334155">${esc(c.goal)}</text>
<text x="408" y="1022" text-anchor="middle" font-size="15" fill="#94a3b8">Imprimible gratis · chartkids.com</text>
</svg>`;
  return s;
}

const CSS = `:root{--bg:#0f0f1a;--surface:#1a1a2e;--surface2:#232340;--border:#2e2e50;--accent:#7c3aed;--accent2:#06b6d4;--text:#f1f5f9;--muted:#94a3b8}
*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Nunito',sans-serif;background:var(--bg);color:var(--text);line-height:1.7}
.wrap{max-width:860px;margin:0 auto;padding:18px 16px 40px}
.crumbs{font-size:.82rem;font-weight:700;color:#64748b;margin-bottom:14px}.crumbs a{color:var(--muted);text-decoration:none}
h1{font-family:'Fredoka One',cursive;font-size:2.1rem;line-height:1.2;margin-bottom:10px}
.lead{color:#cbd5e1;font-size:1.05rem;margin-bottom:16px}
.tags{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px}.tag{font-size:.78rem;font-weight:800;padding:3px 11px;border-radius:50px;background:var(--surface2);border:1px solid var(--border);color:var(--muted)}
.btns{display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 18px}
.btn{font:800 .95rem 'Nunito',sans-serif;padding:11px 20px;border-radius:50px;border:none;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:6px}
.b1{background:linear-gradient(135deg,var(--accent),var(--accent2));color:#fff}.b2{background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff}
.sheet{background:#fff;border-radius:12px;padding:10px;box-shadow:0 8px 30px rgba(0,0,0,.35);margin-bottom:22px}.sheet svg{display:block;width:100%;height:auto}
h2{font-family:'Fredoka One',cursive;font-size:1.4rem;margin:26px 0 10px}
p,li{color:#cbd5e1}ul,ol{padding-left:22px}li{margin-bottom:6px}
.faq details{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:12px 16px;margin-bottom:8px}.faq summary{font-weight:800;cursor:pointer}
.more{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px}.more a{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:12px;color:var(--text);text-decoration:none;font-weight:800;font-size:.9rem}
.ad-wrap{margin:28px 0;min-height:100px}
.ck-footer{border-top:1px solid #2e2e50;margin-top:40px;padding:24px 16px 32px;text-align:center;color:#94a3b8;font-size:.86rem}.ck-footer a{color:#a78bfa;text-decoration:none;margin:0 8px;font-weight:700}
@page{size:letter portrait;margin:0}
@media print{body{background:#fff}body *{visibility:hidden}.sheet,.sheet *{visibility:visible}.sheet{position:absolute;left:0;top:0;width:8.5in;height:11in;padding:0;margin:0;box-shadow:none;border-radius:0}}`;

function head(title, desc, url, ld) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="google-adsense-account" content="${AD_CLIENT}">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}/img/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap" rel="stylesheet">
<script>/* Premium = sin anuncios */try{if(localStorage.getItem('chartkids_premium')==='true'){(window.adsbygoogle=window.adsbygoogle||[]).pauseAdRequests=1;document.documentElement.classList.add('ck-premium');}}catch(e){}</script><style>.ck-premium ins.adsbygoogle,.ck-premium .google-auto-placed,.ck-premium .ad-wrap{display:none!important}</style>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CLIENT}" crossorigin="anonymous"></script>
<script src="/ck-nav.js" defer></script>
<style>${CSS}</style>
</head>
<body>
<div id="ck-nav"></div>`;
}
const FOOT = `<footer class="ck-footer"><nav><a href="/index.html">Inicio</a><a href="/charts.html">Charts</a><a href="/juegos.html">Juegos</a><a href="/imprime-y-juega.html">Imprime y Juega</a><a href="/blog.html">Blog</a></nav><nav><a href="/acerca.html">Acerca de</a><a href="/privacy.html">Privacidad</a><a href="/support.html">Soporte</a></nav><div>© <span class="ck-year">2026</span> ChartKids</div></footer>`;
const AD = `<div class="ad-wrap"><ins class="adsbygoogle" style="display:block" data-ad-client="${AD_CLIENT}" data-ad-slot="${AD_SLOT}" data-ad-format="auto" data-full-width-responsive="true"></ins><script>(adsbygoogle = window.adsbygoogle || []).push({});</script></div>`;

function chartPage(c, i) {
  const url = `${SITE}/charts/${c.slug}/`;
  const title = `${c.h1} — Gratis para imprimir | ChartKids`;
  const desc = `${c.h1} gratis: imprímelo o personalízalo en segundos. ${c.tasks.length} tareas para ${c.age}, estrellas por día y un premio. Con consejos para que funcione.`;
  const faq = [
    [`¿Cómo uso el ${c.h1.charAt(0).toLowerCase() + c.h1.slice(1)}?`, 'Imprímelo o ábrelo en el celular, elijan juntos el premio y marquen una estrella cada día que tu peque cumpla una tarea. Al final de la semana cuenten las estrellas y celebren.'],
    ['¿Puedo cambiar las tareas?', 'Sí. Toca "✏️ Personalízalo" y el chart se abre en ChartKids, donde puedes editar las tareas, el nombre, el premio y los colores, gratis y sin registro.'],
    ['¿Para qué edad es?', `Está pensado para niños de ${c.age}, pero puedes adaptar las tareas a la edad y el ritmo de tu peque.`],
  ];
  const others = CHARTS.filter(x => x.slug !== c.slug);
  const more = [...new Set([0, 1, 2, 3, 4, 5].map(k => others[(i * 3 + k * 4) % others.length]))];
  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebPage', name: c.h1, description: desc, url, inLanguage: 'es', isAccessibleForFree: true, image: `${SITE}/img/og-image.png` },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ChartKids', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Charts para imprimir', item: `${SITE}/charts.html` },
      { '@type': 'ListItem', position: 3, name: c.h1, item: url }] },
  ];
  return head(title, desc, url, ld) + `
<main class="wrap">
  <nav class="crumbs"><a href="/index.html">Inicio</a> › <a href="/charts.html">Charts para imprimir</a> › ${esc(c.h1)}</nav>
  <h1>${c.emoji} ${esc(c.h1)}</h1>
  <div class="tags"><span class="tag">${esc(c.age)}</span><span class="tag">${c.tasks.length} tareas</span><span class="tag">Gratis</span><span class="tag">Sin registro</span></div>
  <p class="lead">${esc(c.intro)}</p>
  <div class="btns">
    <button class="btn b1" type="button" onclick="window.print()">🖨️ Imprimir</button>
    <a class="btn b2" href="/index.html?plantilla=${c.slug}">✏️ Personalízalo</a>
  </div>
  <div class="sheet">${chartSvg(c)}</div>
  <h2>Qué incluye este chart</h2>
  <ul>${c.tasks.map(tk => `<li>${tk.icon} <strong>${esc(tk.name)}</strong></li>`).join('')}</ul>
  <p>Premio sugerido: <strong>${esc(c.goal)}</strong>. Puedes cambiarlo por cualquier premio que motive a tu peque; los de tiempo juntos suelen funcionar mejor que los juguetes.</p>
  <h2>Cómo usarlo paso a paso</h2>
  <ol>
    <li>Imprímelo o ábrelo en el celular con "✏️ Personalízalo".</li>
    <li>Lean juntos las tareas y elijan el premio de la semana.</li>
    <li>Cada día, marquen una estrella ⭐ por cada tarea cumplida.</li>
    <li>El fin de semana cuenten las estrellas y celebren el esfuerzo.</li>
  </ol>
  <h2>Consejos para que funcione</h2>
  <ul>${c.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
  ${AD}
  <h2>Preguntas frecuentes</h2>
  <div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  <h2>Más charts</h2>
  <div class="more">${more.map(o => `<a href="/charts/${o.slug}/">${o.emoji} ${esc(o.h1)}</a>`).join('')}</div>
</main>
${FOOT}
</body>
</html>
`;
}

function hubPage() {
  const url = `${SITE}/charts.html`;
  const title = 'Charts para niños gratis: recompensas, tareas, conducta y rutinas | ChartKids';
  const desc = `${CHARTS.length} charts para niños listos para imprimir o personalizar: chart de recompensas, de tareas por edad, de conducta, rutina de mañana y noche, dejar el pañal y más. Gratis.`;
  const ld = [
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Charts para niños', description: desc, url, inLanguage: 'es',
      mainEntity: { '@type': 'ItemList', numberOfItems: CHARTS.length, itemListElement: CHARTS.map((c, k) => ({ '@type': 'ListItem', position: k + 1, name: c.h1, url: `${SITE}/charts/${c.slug}/` })) } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ChartKids', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Charts para imprimir', item: url }] },
  ];
  return head(title, desc, url, ld) + `
<main class="wrap">
  <nav class="crumbs"><a href="/index.html">Inicio</a> › Charts para imprimir</nav>
  <h1>⭐ Charts para niños gratis</h1>
  <p class="lead">Elige un chart, imprímelo o personalízalo en segundos. Hay charts de recompensas, de tareas por edad, de conducta, de rutinas y para metas especiales como dejar el pañal o leer más. Todos son gratis y sin registro.</p>
  <div class="btns"><a class="btn b2" href="/index.html">✨ Crear uno a mi medida con IA</a></div>
  <div class="more">${CHARTS.map(c => `<a href="/charts/${c.slug}/">${c.emoji} ${esc(c.h1)}</a>`).join('')}</div>
  <h2>¿Qué es un chart de recompensas?</h2>
  <p>Es una tabla semanal con tareas o hábitos. Cada vez que tu peque cumple, gana una estrella; al juntar estrellas llega a un premio que eligieron juntos. Ayuda a formar rutinas, motiva el esfuerzo y hace visible el progreso.</p>
  ${AD}
</main>
${FOOT}
</body>
</html>
`;
}

// ── write ──
for (const [i, c] of CHARTS.entries()) {
  const dir = path.join(__dirname, 'charts', c.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), chartPage(c, i));
}
fs.writeFileSync(path.join(__dirname, 'charts.html'), hubPage());
// Data for index.html (?plantilla=<slug>): same shape the app's chart builder uses.
fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'data', 'charts.json'), JSON.stringify(CHARTS.map(c => ({
  slug: c.slug, title: `${c.emoji} ${c.h1.replace(/ \(.*\)$/, '')}`, goal: c.goal, goalType: c.money ? 'money' : 'toy', goalAmount: c.money || 0,
  days: 7, theme: c.theme, tasks: c.tasks.map(tk => ({ icon: tk.icon, name: tk.name, category: 'general' })),
}))));
// Sitemap: hub + pages (build-hubs.js keeps lines it does not own).
const smPath = path.join(__dirname, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8');
const crlf = sm.includes('\r\n'); sm = sm.replace(/\r\n/g, '\n');
const urls = [`${SITE}/charts.html`, ...CHARTS.map(c => `${SITE}/charts/${c.slug}/`)].filter(u => !sm.includes(`<loc>${u}</loc>`));
if (urls.length) sm = sm.replace('</urlset>', urls.map(u => `  <url><loc>${u}</loc><lastmod>2026-11-29</lastmod><changefreq>monthly</changefreq><priority>${u.endsWith('charts.html') ? '0.9' : '0.8'}</priority></url>\n`).join('') + '</urlset>');
fs.writeFileSync(smPath, crlf ? sm.replace(/\n/g, '\r\n') : sm);
console.log(`✓ charts: ${CHARTS.length} páginas + charts.html · sitemap +${urls.length}`);
