'use strict';
// printables/gen-stem.js — 50 STEM experiment sheets; the "solution" explains the science.
// Run: node printables/gen-stem.js

const L = require('./lib');
const { W, BODY_TOP, BODY_BOTTOM, BODY_FONT, FONT, EMOJI_FONT, esc } = L;

// [slug, title_es, title_en, area, diff, emoji, adult?, question, materials[], steps[], why]
// area: C ciencia · T tecnología · I ingeniería · M matemáticas
const EXP = [
  ['volcan-bicarbonato', 'Volcán de bicarbonato', 'Baking Soda Volcano', 'C', 'facil', '🌋', false, '¿Qué pasa si mezclamos bicarbonato y vinagre?', ['2 cucharadas de bicarbonato', '1/2 taza de vinagre', 'Un vaso o botella pequeña', 'Colorante rojo (opcional)', 'Una bandeja'], ['Pon el vaso sobre la bandeja.', 'Echa el bicarbonato dentro del vaso.', 'Agrega unas gotas de colorante.', 'Vierte el vinagre poco a poco y ¡observa!'], 'El vinagre (un ácido) y el bicarbonato (una base) reaccionan y producen gas dióxido de carbono. Las burbujas de gas empujan la espuma hacia arriba, como la lava de un volcán.'],
  ['arcoiris-en-vaso', 'Arcoíris en un vaso', 'Rainbow in a Glass', 'C', 'medio', '🌈', false, '¿Pueden los líquidos formar capas?', ['Miel', 'Jabón líquido para trastes', 'Agua con colorante', 'Aceite de cocina', 'Un vaso transparente'], ['Vierte la miel en el fondo del vaso.', 'Agrega despacio el jabón por la orilla.', 'Agrega el agua con colorante, muy despacio.', 'Termina con el aceite y mira las capas.'], 'Cada líquido tiene distinta densidad: la miel es la más pesada para su tamaño y se queda abajo; el aceite es el más ligero y flota arriba. Por eso no se mezclan y forman capas.'],
  ['flor-que-cambia-color', 'La flor que cambia de color', 'Color-Changing Flower', 'C', 'facil', '🌼', false, '¿Las plantas beben agua?', ['Una flor blanca (clavel o margarita)', 'Un vaso con agua', 'Colorante de comida', 'Tijeras (con un adulto)'], ['Pon mucho colorante en el vaso con agua.', 'Pide a un adulto que corte la punta del tallo.', 'Mete la flor en el vaso.', 'Revisa la flor durante 1 o 2 días.'], 'El tallo tiene tubitos muy delgados que suben el agua hasta los pétalos. El colorante viaja con el agua, ¡por eso los pétalos cambian de color!'],
  ['huevo-que-flota', 'El huevo que flota', 'The Floating Egg', 'C', 'medio', '🥚', false, '¿Un huevo puede flotar en el agua?', ['2 vasos con agua', '1 huevo crudo', '6 cucharadas de sal', 'Una cuchara'], ['Mete el huevo en el vaso con agua normal. ¿Flota?', 'En el otro vaso, mezcla la sal con el agua.', 'Mete el huevo en el agua con sal.', 'Compara lo que pasa en los dos vasos.'], 'El agua con sal es más densa que el agua sola. Cuando el agua es más densa que el huevo, lo empuja hacia arriba y el huevo flota.'],
  ['globo-que-se-infla-solo', 'El globo que se infla solo', 'Self-Inflating Balloon', 'C', 'medio', '🎈', false, '¿Podemos inflar un globo sin soplar?', ['Una botella pequeña', '1/2 taza de vinagre', '2 cucharadas de bicarbonato', 'Un globo', 'Un embudo'], ['Echa el vinagre en la botella.', 'Con el embudo, mete el bicarbonato dentro del globo.', 'Coloca la boca del globo en la botella sin tirar el polvo.', 'Levanta el globo para que caiga el bicarbonato.'], 'Al mezclarse, el vinagre y el bicarbonato producen gas. El gas ocupa espacio y no tiene por dónde salir, así que infla el globo.'],
  ['pimienta-que-huye', 'La pimienta que huye', 'Pepper Runs Away', 'C', 'facil', '🧂', false, '¿Qué hace el jabón con el agua?', ['Un plato hondo con agua', 'Pimienta molida', 'Jabón líquido', 'Un cotonete'], ['Espolvorea pimienta sobre el agua.', 'Moja la punta del cotonete en jabón.', 'Toca el centro del agua con el cotonete.', 'Observa hacia dónde se mueve la pimienta.'], 'El agua tiene una "piel" llamada tensión superficial. El jabón la rompe en el centro y la piel que queda tira hacia las orillas, llevándose la pimienta.'],
  ['sombras-del-dia', 'Las sombras del día', 'Shadows Through the Day', 'C', 'medio', '☀️', false, '¿Cambia mi sombra durante el día?', ['Un patio soleado', 'Gises o tiza', 'Un juguete o una botella', 'Un reloj'], ['Pon el juguete en el piso en un lugar con sol.', 'A las 9, dibuja el contorno de su sombra.', 'Repite a las 12 y a las 4.', 'Compara el largo y la dirección de las sombras.'], 'La Tierra gira y el Sol parece moverse por el cielo. Cuando el Sol está bajo, la sombra es larga; al mediodía, con el Sol alto, la sombra es corta.'],
  ['semilla-en-frasco', 'Semilla en un frasco', 'Seed in a Jar', 'C', 'facil', '🌱', false, '¿Qué necesita una semilla para crecer?', ['Un frasco de vidrio', 'Algodón o papel absorbente', 'Frijoles', 'Agua'], ['Llena el frasco con algodón mojado.', 'Pon 3 frijoles entre el algodón y el vidrio.', 'Deja el frasco cerca de una ventana.', 'Mantén el algodón húmedo y observa cada día.'], 'La semilla guarda comida dentro. Con agua y calor despierta: primero sale la raíz hacia abajo y después el tallo hacia la luz.'],
  ['iman-que-atrae', '¿Qué atrae un imán?', 'What Does a Magnet Pick Up?', 'C', 'facil', '🧲', false, '¿Qué cosas se pegan a un imán?', ['Un imán', 'Un clip', 'Una moneda', 'Una goma de borrar', 'Una cuchara', 'Un trozo de papel'], ['Antes de probar, adivina qué cosas se pegarán.', 'Acerca el imán a cada objeto.', 'Separa los objetos en dos grupos: sí y no.', 'Compara tu respuesta con tu predicción.'], 'Los imanes atraen objetos que tienen hierro, como los clips. El papel, el plástico o la goma no tienen hierro, por eso el imán no los atrae.'],
  ['agua-que-camina', 'El agua que camina', 'Walking Water', 'C', 'medio', '💧', false, '¿Puede el agua moverse sola de un vaso a otro?', ['3 vasos', 'Agua', 'Colorante amarillo y azul', '2 tiras de papel absorbente'], ['Pon los vasos en fila: lleno, vacío, lleno.', 'Pinta uno de amarillo y otro de azul.', 'Dobla las tiras y une cada vaso lleno con el vacío.', 'Espera una hora y mira el vaso del centro.'], 'El papel tiene huequitos que chupan el agua hacia arriba (capilaridad). El agua de colores llega al vaso del centro y se mezcla: ¡amarillo y azul hacen verde!'],
  ['hielo-que-se-derrite', '¿Qué derrite más rápido el hielo?', 'What Melts Ice Fastest?', 'C', 'medio', '🧊', false, '¿La sal, el azúcar o nada derrite más rápido el hielo?', ['3 cubos de hielo iguales', '3 platos', 'Sal', 'Azúcar', 'Un reloj'], ['Pon un hielo en cada plato.', 'Echa sal a uno, azúcar a otro y nada al tercero.', 'Mira los hielos cada 5 minutos.', 'Anota cuál se derrite primero.'], 'La sal baja la temperatura a la que el agua se congela. El hielo con sal se derrite más rápido. Por eso echan sal en las calles cuando nieva.'],
  ['cristales-de-sal', 'Cristales de sal', 'Salt Crystals', 'C', 'dificil', '💎', true, '¿Podemos fabricar cristales?', ['Agua caliente (con un adulto)', 'Sal', 'Un frasco', 'Un hilo y un lápiz', 'Una lupa'], ['Con un adulto, disuelve mucha sal en agua caliente.', 'Amarra el hilo al lápiz y cuélgalo dentro del frasco.', 'Deja el frasco quieto en un lugar seguro.', 'Observa el hilo con la lupa durante una semana.'], 'Cuando el agua se evapora, la sal ya no cabe disuelta y sus partículas se acomodan en formas ordenadas que llamamos cristales.'],
  ['tinta-invisible', 'Tinta invisible', 'Invisible Ink', 'C', 'dificil', '🕵️', true, '¿Cómo escribir un mensaje secreto?', ['Jugo de limón', 'Un cotonete', 'Una hoja blanca', 'Una lámpara (con un adulto)'], ['Moja el cotonete en jugo de limón.', 'Escribe un mensaje en la hoja y déjalo secar.', 'Con un adulto, acerca la hoja a la lámpara caliente.', 'Lee tu mensaje secreto.'], 'El jugo de limón se quema más fácil que el papel. Con el calor, el limón se oscurece antes y aparece el mensaje.'],
  ['nube-en-frasco', 'Una nube en un frasco', 'Cloud in a Jar', 'C', 'dificil', '☁️', true, '¿Cómo se forman las nubes?', ['Un frasco con tapa', 'Agua caliente (con un adulto)', 'Cubos de hielo', 'Fijador para el pelo o un cerillo apagado'], ['Un adulto pone agua caliente en el frasco.', 'Echa un poco de fijador dentro.', 'Tapa el frasco y pon hielo encima de la tapa.', 'Mira cómo se forma la nube y luego destápalo.'], 'El agua caliente se vuelve vapor. Arriba, el hielo lo enfría y el vapor se convierte en gotitas pegadas a partículas de polvo o fijador: ¡eso es una nube!'],
  ['luz-que-se-dobla', 'El lápiz roto', 'The Broken Pencil', 'C', 'facil', '✏️', false, '¿Por qué el lápiz parece roto en el agua?', ['Un vaso transparente', 'Agua', 'Un lápiz'], ['Llena el vaso con agua.', 'Mete el lápiz inclinado.', 'Míralo de lado, a la altura del agua.', 'Saca el lápiz: ¿está roto?'], 'La luz cambia de dirección cuando pasa del aire al agua (refracción). Por eso vemos el lápiz como si estuviera partido, aunque está entero.'],
  ['sonido-en-vasos', 'Teléfono de vasos', 'Cup Telephone', 'T', 'facil', '📞', false, '¿El sonido puede viajar por un hilo?', ['2 vasos de papel', 'Un hilo de 3 metros', 'Un lápiz'], ['Haz un agujero en el fondo de cada vaso con el lápiz.', 'Pasa el hilo y haz un nudo dentro de cada vaso.', 'Aléjate hasta que el hilo quede tenso.', 'Uno habla en un vaso y el otro escucha.'], 'Al hablar, el vaso vibra. La vibración viaja por el hilo tenso hasta el otro vaso, que vuelve a vibrar y produce el sonido.'],
  ['circuito-con-limon', 'Pila de limón', 'Lemon Battery', 'T', 'dificil', '🍋', true, '¿Un limón puede dar electricidad?', ['4 limones', '4 clavos galvanizados', '4 monedas de cobre', 'Cables con caimanes', 'Un foquito LED'], ['Mete un clavo y una moneda en cada limón, separados.', 'Une la moneda de un limón con el clavo del siguiente.', 'Conecta los extremos al foquito LED.', 'Si no prende, voltea el LED.'], 'El jugo ácido del limón y los dos metales distintos producen una pequeña corriente eléctrica. Varios limones juntos suman energía para encender el LED.'],
  ['molino-de-viento', 'Molinete de papel', 'Paper Pinwheel', 'T', 'facil', '🌬️', false, '¿Cómo mueve el viento las cosas?', ['Una hoja cuadrada', 'Un lápiz con goma', 'Un alfiler o tachuela (con un adulto)', 'Tijeras'], ['Corta desde cada esquina hacia el centro, sin llegar.', 'Dobla una punta de cada esquina al centro.', 'Un adulto fija el centro a la goma del lápiz.', 'Sopla o sal al viento.'], 'El aire empuja las aspas dobladas y las hace girar. Los molinos de viento usan esta misma idea para producir electricidad.'],
  ['codigo-secreto', 'Código secreto', 'Secret Code', 'T', 'medio', '🔐', false, '¿Cómo enviar mensajes que nadie más entienda?', ['Papel', 'Lápiz', 'Un amigo'], ['Escribe el abecedario y debajo cámbialo 3 letras (A=D, B=E…).', 'Escribe un mensaje usando el código.', 'Dale el mensaje y la clave a tu amigo.', 'Tu amigo lo descifra.'], 'Esto se llama cifrado. Las computadoras usan códigos mucho más difíciles para proteger los mensajes y las contraseñas.'],
  ['robot-de-instrucciones', 'Programa a un robot humano', 'Program a Human Robot', 'T', 'medio', '🤖', false, '¿Qué tan exactas deben ser las instrucciones?', ['Papel', 'Lápiz', 'Un adulto que haga de robot', 'Un juguete escondido'], ['Esconde un juguete en el cuarto.', 'Escribe pasos exactos: "avanza 2 pasos", "gira a la derecha".', 'El "robot" sigue solo tus pasos, sin adivinar.', 'Corrige el programa hasta que encuentre el juguete.'], 'Las computadoras hacen exactamente lo que dice el programa. Si falta un paso, se equivocan. Encontrar y corregir errores se llama depurar.'],
  ['puente-de-papel', 'Puente de papel', 'Paper Bridge', 'I', 'medio', '🌉', false, '¿Qué forma hace más fuerte un puente de papel?', ['3 hojas de papel', '2 libros iguales', 'Monedas'], ['Pon los libros separados 15 cm.', 'Coloca una hoja plana como puente y pon monedas.', 'Dobla otra hoja en acordeón y prueba de nuevo.', 'Cuenta cuántas monedas aguanta cada forma.'], 'Al doblar el papel en acordeón, el peso se reparte y el papel no se dobla fácil. Muchos puentes reales usan formas así para ser más fuertes.'],
  ['torre-de-espaguetis', 'Torre de espaguetis', 'Spaghetti Tower', 'I', 'dificil', '🗼', false, '¿Qué tan alta puedes construir una torre?', ['20 espaguetis crudos', 'Cinta adhesiva', 'Un malvavisco', 'Una regla'], ['Planea tu torre en papel.', 'Construye con espaguetis y cinta.', 'Pon el malvavisco hasta arriba.', 'Mide la altura: ¿se mantiene de pie?'], 'Los triángulos son la figura más fuerte porque no se deforman. Las torres que usan triángulos y una base ancha aguantan mejor.'],
  ['barco-de-aluminio', 'Barco de aluminio', 'Foil Boat', 'I', 'medio', '⛵', false, '¿Cuántas monedas aguanta tu barco?', ['Papel aluminio (20 × 20 cm)', 'Una tina con agua', 'Monedas'], ['Dobla el aluminio en forma de barco.', 'Ponlo a flotar en el agua.', 'Agrega monedas una por una.', 'Cuenta cuántas aguanta antes de hundirse.'], 'Un barco ancho desplaza más agua, y el agua lo empuja hacia arriba con más fuerza. Por eso los barcos grandes de acero pueden flotar.'],
  ['paracaidas', 'Paracaídas', 'Parachute', 'I', 'medio', '🪂', false, '¿Qué paracaídas cae más despacio?', ['Bolsa de plástico', 'Hilo', 'Un muñequito pequeño', 'Tijeras', 'Un reloj'], ['Corta un cuadrado de la bolsa.', 'Amarra un hilo en cada esquina.', 'Une los hilos al muñeco.', 'Suéltalo desde lo alto y mide cuánto tarda en caer.'], 'El paracaídas atrapa mucho aire. El aire frena la caída (resistencia del aire). Un paracaídas más grande cae más lento.'],
  ['carro-de-globo', 'Carro de globo', 'Balloon Car', 'I', 'dificil', '🚗', false, '¿Puede un globo mover un carro?', ['Una caja pequeña o cartón', '4 tapas de botella', '2 popotes y 2 palitos', 'Un globo', 'Cinta'], ['Pega los popotes debajo del cartón.', 'Mete los palitos y pon las tapas como ruedas.', 'Pega un popote al globo y fíjalo arriba.', 'Infla el globo por el popote y suéltalo.'], 'El aire sale del globo hacia atrás y empuja el carro hacia adelante. Es la tercera ley de Newton: toda acción tiene una reacción.'],
  ['catapulta', 'Mini catapulta', 'Mini Catapult', 'I', 'dificil', '🎯', false, '¿Qué tan lejos puedes lanzar un pompón?', ['7 palitos de paleta', 'Ligas', 'Una tapa de botella', 'Pompones', 'Pegamento'], ['Junta 5 palitos con ligas en las puntas.', 'Junta 2 palitos solo de una punta.', 'Mete el grupo de 5 entre los 2 y asegúralo con ligas.', 'Pega la tapa, pon el pompón y presiona.'], 'Al bajar el palito guardas energía elástica. Al soltarlo, esa energía se convierte en movimiento y lanza el pompón.'],
  ['casa-que-resiste', 'Casa contra el viento', 'Windproof House', 'I', 'medio', '🏠', false, '¿Qué casa resiste el viento de un secador?', ['Cartón, palitos y cinta', 'Plastilina', 'Una secadora de pelo (con un adulto)'], ['Construye una casita con los materiales.', 'Un adulto sopla aire con la secadora a 30 cm.', 'Observa qué partes se mueven.', 'Mejora tu casa y vuelve a probar.'], 'Las bases anchas y pesadas, y las paredes bien unidas, hacen que una construcción resista mejor el viento. Así trabajan los ingenieros: prueban y mejoran.'],
  ['filtro-de-agua', 'Filtro de agua', 'Water Filter', 'I', 'dificil', '🚰', false, '¿Podemos limpiar agua sucia?', ['Una botella cortada (con un adulto)', 'Algodón', 'Arena', 'Piedritas', 'Agua con tierra'], ['Pon la botella de cabeza dentro de un vaso.', 'Pon capas: algodón, arena y piedritas.', 'Vierte el agua sucia despacio.', 'Compara el agua de antes y la de después. ¡No la bebas!'], 'Cada capa atrapa partículas de distinto tamaño. Así funcionan los filtros de verdad, aunque el agua necesita más tratamiento para poder beberse.'],
  ['balanza', 'Balanza casera', 'Homemade Balance', 'M', 'medio', '⚖️', false, '¿Qué pesa más?', ['Un gancho de ropa', 'Hilo', '2 vasos de papel', 'Objetos pequeños'], ['Cuelga un vaso en cada lado del gancho.', 'Cuelga el gancho de una perilla.', 'Pon un objeto en cada vaso.', 'El vaso que baja tiene el objeto más pesado.'], 'Una balanza compara masas: el lado con más masa baja. Puedes usar monedas como pesas para medir cuántas "monedas" pesa cada cosa.'],
  ['mide-con-pasos', 'Mide con tus pasos', 'Measure with Your Steps', 'M', 'facil', '👣', false, '¿Cuántos pasos mide tu cuarto?', ['Tus pies', 'Papel y lápiz', 'Una cinta métrica'], ['Cuenta cuántos pasos mide tu cuarto de lado a lado.', 'Pide a un adulto que lo mida con sus pasos.', 'Compara los números.', 'Mídelo con la cinta métrica.'], 'Los pasos de cada persona son distintos, por eso los resultados cambian. Usamos el metro porque es una medida igual para todos.'],
  ['grafica-de-colores', 'Gráfica de colores', 'Color Graph', 'M', 'facil', '📊', false, '¿Qué color hay más en una bolsa de dulces?', ['Una bolsa de dulces de colores', 'Papel cuadriculado', 'Crayones'], ['Separa los dulces por color.', 'Cuenta cuántos hay de cada color.', 'Pinta un cuadrito por cada dulce en la gráfica.', '¿Qué color ganó?'], 'Una gráfica de barras ayuda a comparar cantidades con solo mirarla. La barra más alta es el color que más hay.'],
  ['simetria-mariposa', 'Mariposa simétrica', 'Symmetry Butterfly', 'M', 'facil', '🦋', false, '¿Qué es la simetría?', ['Una hoja', 'Pintura', 'Un pincel'], ['Dobla la hoja a la mitad y ábrela.', 'Pinta media mariposa de un solo lado, junto al doblez.', 'Dobla otra vez y presiona.', 'Abre la hoja: ¡una mariposa completa!'], 'Las dos mitades quedan iguales, como en un espejo. Eso es simetría. Muchas cosas en la naturaleza son simétricas, como las mariposas y las hojas.'],
  ['tangram', 'Figuras con tangram', 'Tangram Shapes', 'M', 'medio', '🧩', false, '¿Cuántas figuras puedes formar con 7 piezas?', ['Una hoja cuadrada', 'Regla', 'Tijeras'], ['Dibuja y corta las 7 piezas del tangram.', 'Forma un cuadrado con todas.', 'Intenta formar un gato, una casa y un barco.', 'Inventa tu propia figura.'], 'El tangram tiene triángulos, un cuadrado y un paralelogramo. Al girarlos y juntarlos aprendes geometría: las piezas cambian de lugar pero el área total es la misma.'],
  ['probabilidad-dados', 'Juego de probabilidad', 'Probability Game', 'M', 'dificil', '🎲', false, '¿Qué suma sale más con dos dados?', ['2 dados', 'Papel y lápiz'], ['Lanza los dos dados y suma.', 'Anota el resultado con una marca.', 'Repite 36 veces.', '¿Qué número salió más veces?'], 'El 7 es la suma más probable porque se puede formar de 6 maneras (1+6, 2+5, 3+4…). El 2 y el 12 solo salen de una manera.'],
  ['reloj-de-sol', 'Reloj de sol', 'Sundial', 'M', 'dificil', '🕰️', false, '¿Podemos saber la hora con el Sol?', ['Un plato de cartón', 'Un lápiz', 'Plastilina', 'Un marcador', 'Un reloj'], ['Pega el lápiz parado en el centro del plato.', 'Pon el plato al sol a las 9 en punto.', 'Marca la sombra y escribe "9".', 'Repite cada hora hasta las 4.'], 'Al girar la Tierra, la sombra del lápiz se mueve como una manecilla. Así medían el tiempo hace miles de años.'],
  ['papel-de-colores', 'Separa los colores', 'Separate the Colors', 'C', 'medio', '🎨', false, '¿De qué colores está hecho un marcador negro?', ['Filtro de café o papel absorbente', 'Marcadores lavables', 'Un vaso con poca agua'], ['Pinta una línea gruesa a 2 cm del borde del papel.', 'Pon el papel en el vaso; el agua no debe tocar la línea.', 'Espera 10 minutos.', 'Observa los colores que aparecen.'], 'Esto es cromatografía. El agua sube por el papel y arrastra los colores; cada color viaja a distinta velocidad y por eso se separan.'],
  ['huevo-sin-cascara', 'Huevo de goma', 'Rubber Egg', 'C', 'dificil', '🥚', false, '¿Qué le hace el vinagre a la cáscara?', ['1 huevo crudo', 'Vinagre', 'Un frasco con tapa'], ['Pon el huevo en el frasco.', 'Cúbrelo con vinagre y tapa.', 'Espera 2 días.', 'Saca el huevo con cuidado y tócalo.'], 'La cáscara está hecha de calcio. El vinagre la disuelve (por eso salen burbujas) y queda solo la piel del huevo, que es elástica como goma.'],
  ['moho-del-pan', 'El moho del pan', 'Bread Mold', 'C', 'dificil', '🍞', false, '¿Dónde crece más rápido el moho?', ['2 rebanadas de pan', '2 bolsas cerradas', 'Agua', 'Una lupa'], ['Moja un poco una rebanada; la otra queda seca.', 'Mete cada una en su bolsa y ciérrala.', 'Déjalas en un lugar oscuro una semana.', 'Obsérvalas con la lupa. ¡No abras las bolsas!'], 'El moho es un hongo que crece mejor con humedad y calor. Por eso guardamos el pan en lugares secos o en el refrigerador.'],
  ['lava-lampara', 'Lámpara de lava', 'Lava Lamp', 'C', 'medio', '🧪', false, '¿Por qué suben y bajan las burbujas?', ['Una botella', 'Agua', 'Aceite', 'Colorante', 'Una pastilla efervescente'], ['Llena 1/4 de la botella con agua.', 'Llena el resto con aceite.', 'Agrega unas gotas de colorante.', 'Echa un pedazo de pastilla efervescente.'], 'El aceite flota sobre el agua. La pastilla hace gas que sube con gotas de agua de color; arriba el gas sale y el agua vuelve a bajar.'],
  ['electricidad-estatica', 'Electricidad estática', 'Static Electricity', 'C', 'facil', '⚡', false, '¿Un globo puede mover papelitos sin tocarlos?', ['Un globo inflado', 'Papelitos picados', 'Tu cabello o un suéter'], ['Frota el globo en tu cabello 20 veces.', 'Acerca el globo a los papelitos.', 'Acércalo a tu cabello.', 'Prueba acercarlo a un chorrito de agua.'], 'Al frotar, el globo se carga de electricidad estática. Esa carga atrae los papelitos, el cabello y hasta el agua.'],
  ['germinacion-luz', 'Plantas y luz', 'Plants and Light', 'C', 'dificil', '🌱', false, '¿Las plantas buscan la luz?', ['Una caja de zapatos', 'Una maceta con una planta pequeña', 'Tijeras', 'Cartón'], ['Haz un agujero en un lado de la caja.', 'Pega pedazos de cartón dentro como laberinto.', 'Mete la planta y cierra la caja.', 'Revisa cada 3 días durante 2 semanas.'], 'Las plantas crecen hacia la luz porque la necesitan para fabricar su alimento (fotosíntesis). El tallo se dobla para buscarla.'],
  ['espejo-infinito', 'Reflejos en espejos', 'Mirror Reflections', 'C', 'medio', '👀', false, '¿Cuántos reflejos ves entre dos espejos?', ['2 espejos pequeños', 'Cinta', 'Un juguete pequeño'], ['Une los espejos con cinta como un libro.', 'Ábrelos y pon el juguete en medio.', 'Cierra un poco los espejos.', 'Cuenta los reflejos en cada ángulo.'], 'La luz rebota de un espejo al otro muchas veces. Mientras más cerrado el ángulo, más reflejos ves.'],
  ['aire-ocupa-espacio', 'El aire ocupa espacio', 'Air Takes Up Space', 'C', 'facil', '🥛', false, '¿El papel se moja dentro del agua?', ['Un vaso', 'Una servilleta de papel', 'Un recipiente hondo con agua'], ['Pega la servilleta arrugada en el fondo del vaso.', 'Voltea el vaso boca abajo.', 'Mételo derecho hasta el fondo del agua.', 'Sácalo derecho y toca la servilleta.'], 'El vaso está lleno de aire. El aire no deja entrar al agua, ¡así que la servilleta sigue seca!'],
  ['sonido-y-agua', 'Música con vasos', 'Water Glass Music', 'C', 'facil', '🎵', false, '¿Cambia el sonido con más agua?', ['5 vasos de vidrio', 'Agua', 'Una cuchara de metal'], ['Pon diferente cantidad de agua en cada vaso.', 'Ordénalos de menos a más agua.', 'Golpéalos suavemente con la cuchara.', 'Toca una canción.'], 'Con más agua el vaso vibra más lento y suena más grave. Con menos agua vibra más rápido y suena más agudo.'],
  ['huellas-digitales', 'Detective de huellas', 'Fingerprint Detective', 'C', 'medio', '🔎', false, '¿Todas las huellas son iguales?', ['Un lápiz suave', 'Cinta adhesiva transparente', 'Hojas blancas', 'Una lupa'], ['Raya con el lápiz un cuadrito oscuro en el papel.', 'Frota tu dedo en el grafito.', 'Pega la cinta en tu dedo y luego en la hoja.', 'Compara tus huellas con las de tu familia.'], 'Las huellas tienen dibujos de arcos, lazos y remolinos. Nadie tiene huellas iguales, ni siquiera los gemelos.'],
  ['densidad-frutas', '¿Flota o se hunde?', 'Sink or Float?', 'C', 'facil', '🍊', false, '¿Qué frutas flotan?', ['Una tina con agua', 'Una naranja', 'Una manzana', 'Una uva', 'Un plátano'], ['Adivina qué fruta flotará.', 'Pon cada fruta en el agua.', 'Pela la naranja y pruébala otra vez.', 'Anota lo que pasó.'], 'Las cosas flotan si son menos densas que el agua. La cáscara de la naranja tiene aire atrapado; sin cáscara, ¡se hunde!'],
  ['brujula-casera', 'Brújula casera', 'Homemade Compass', 'T', 'dificil', '🧭', false, '¿Cómo encontrar el norte?', ['Una aguja (con un adulto)', 'Un imán', 'Un corcho pequeño', 'Un plato con agua'], ['Frota la aguja con el imán 30 veces, siempre igual.', 'Pega la aguja sobre el corcho.', 'Pon el corcho a flotar en el agua.', 'Espera a que se detenga: apunta al norte.'], 'La aguja se convierte en imán. La Tierra es como un imán gigante, así que la aguja gira hasta alinearse con el norte.'],
  ['rampa-y-carros', 'Rampas y carritos', 'Ramps and Cars', 'I', 'facil', '🎢', false, '¿Qué rampa hace ir más lejos al carrito?', ['Un cartón largo', 'Libros', 'Un carrito de juguete', 'Una cinta métrica'], ['Recarga el cartón en 1 libro y suelta el carrito.', 'Mide qué tan lejos llegó.', 'Prueba con 2 y con 3 libros.', 'Compara las distancias.'], 'Mientras más alta la rampa, más energía gana el carrito al bajar y más lejos llega. La gravedad lo jala hacia abajo.'],
  ['cohete-de-popote', 'Cohete de popote', 'Straw Rocket', 'I', 'medio', '🚀', false, '¿Qué forma de cohete vuela más lejos?', ['Papel', 'Un popote', 'Cinta', 'Un lápiz', 'Tijeras'], ['Enrolla papel en el lápiz para hacer un tubo y pégalo.', 'Cierra una punta y ponle aletas.', 'Mete el popote en el tubo y sopla fuerte.', 'Prueba con otras aletas y compara.'], 'Al soplar, el aire empuja el cohete. Las aletas lo mantienen derecho para que vuele más lejos.'],
  ['patrones-naturaleza', 'Números en la naturaleza', 'Numbers in Nature', 'M', 'dificil', '🌻', false, '¿Hay patrones de números en las flores?', ['Flores y piñas (de la calle o del jardín)', 'Una lupa', 'Papel y lápiz'], ['Cuenta los pétalos de varias flores.', 'Anota los números.', 'Busca espirales en una piña o un girasol.', 'Compara: ¿se repiten los números 3, 5, 8, 13?'], 'Muchas plantas siguen la serie de Fibonacci (1, 1, 2, 3, 5, 8, 13…), donde cada número es la suma de los dos anteriores. Así aprovechan mejor el espacio y la luz.'],
];

const AREA = { C: ['Ciencia', '#10b981'], T: ['Tecnología', '#0ea5e9'], I: ['Ingeniería', '#f59e0b'], M: ['Matemáticas', '#a855f7'] };
const AGE = { facil: '3-5', medio: '6-8', dificil: '9-12' };
const ink = '#1e293b';
const EN = require('./textos/stem-en');
const AREA_EN = { C: 'Science', T: 'Technology', I: 'Engineering', M: 'Math' };
const LBL = {
  es: { adult: ' · CON UN ADULTO', mat: 'MATERIALES', steps: 'PASOS', why: '¿POR QUÉ PASA?', pred: 'MI PREDICCIÓN: ¿qué crees que va a pasar?', obs: 'LO QUE OBSERVÉ: dibuja o escribe' },
  en: { adult: ' · WITH AN ADULT', mat: 'MATERIALS', steps: 'STEPS', why: 'WHY DOES IT HAPPEN?', pred: 'MY PREDICTION: what do you think will happen?', obs: 'WHAT I SAW: draw or write' },
};

function wrap(text, max) {
  const out = []; let line = '';
  for (const w of text.split(' ')) {
    if ((line + ' ' + w).trim().length > max) { out.push(line.trim()); line = w; } else line += ' ' + w;
  }
  if (line.trim()) out.push(line.trim());
  return out;
}
function lines(arr, x, y, size, lh, opts = '') {
  return arr.map((l, i) => `<text x="${x}" y="${y + i * lh}" font-family="${BODY_FONT}" font-size="${size}" ${opts} fill="${ink}">${esc(l)}</text>`).join('');
}

function stemBody(e, answer, lang = 'es') {
  let [slug, , , area, , emoji, adult, question, materials, steps, why] = e;
  let [areaName, areaColor] = AREA[area];
  const T = LBL[lang];
  if (lang === 'en') { [question, materials, steps, why] = EN[slug]; areaName = AREA_EN[area]; }
  let y = BODY_TOP + 20, s = '';
  s += `<rect x="40" y="${y}" width="${W - 80}" height="70" rx="14" fill="${areaColor}18" stroke="${areaColor}" stroke-width="2"/>`;
  s += `<text x="70" y="${y + 48}" font-family="${EMOJI_FONT}" font-size="38">${emoji}</text>`;
  s += `<text x="122" y="${y + 28}" font-family="${BODY_FONT}" font-size="14" font-weight="800" fill="${areaColor}" letter-spacing="1">${areaName.toUpperCase()}${adult ? T.adult : ''}</text>`;
  s += lines(wrap(question, 52), 122, y + 52, 20, 22, 'font-weight="800"');
  y += 96;
  // Materials (checklist) and steps side by side
  const colW = (W - 100) / 2;
  s += `<text x="40" y="${y}" font-family="${BODY_FONT}" font-size="18" font-weight="900" fill="${areaColor}">${T.mat}</text>`;
  s += `<text x="${60 + colW}" y="${y}" font-family="${BODY_FONT}" font-size="18" font-weight="900" fill="${areaColor}">${T.steps}</text>`;
  let my = y + 28;
  for (const m of materials) {
    const ls = wrap(m, 30);
    s += `<rect x="40" y="${my - 15}" width="16" height="16" rx="3" fill="#fff" stroke="${ink}" stroke-width="2"/>`;
    s += lines(ls, 66, my, 16, 19);
    my += ls.length * 19 + 8;
  }
  let sy = y + 28;
  steps.forEach((st, i) => {
    const ls = wrap(st, 32);
    s += `<circle cx="${70 + colW}" cy="${sy - 5}" r="11" fill="${areaColor}"/><text x="${70 + colW}" y="${sy}" text-anchor="middle" font-family="${BODY_FONT}" font-size="13" font-weight="900" fill="#fff">${i + 1}</text>`;
    s += lines(ls, 90 + colW, sy, 16, 19);
    sy += ls.length * 19 + 10;
  });
  y = Math.max(my, sy) + 14;
  if (answer) {
    s += `<rect x="40" y="${y}" width="${W - 80}" height="${BODY_BOTTOM - y}" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>`;
    s += `<text x="64" y="${y + 36}" font-family="${BODY_FONT}" font-size="20" font-weight="900" fill="#16a34a">${T.why}</text>`;
    s += lines(wrap(why, 62), 64, y + 70, 19, 27);
    return s;
  }
  const boxH = (BODY_BOTTOM - y - 20) / 2;
  s += `<text x="40" y="${y + 6}" font-family="${BODY_FONT}" font-size="18" font-weight="900" fill="${areaColor}">${T.pred}</text>`;
  for (let k = 1; k <= 3; k++) s += `<line x1="40" y1="${y + 6 + k * 30}" x2="${W - 40}" y2="${y + 6 + k * 30}" stroke="#cbd5e1" stroke-width="1.5"/>`;
  const by = y + 6 + 3 * 30 + 26;
  s += `<text x="40" y="${by}" font-family="${BODY_FONT}" font-size="18" font-weight="900" fill="${areaColor}">${T.obs}</text>`;
  s += `<rect x="40" y="${by + 12}" width="${W - 80}" height="${Math.max(120, BODY_BOTTOM - by - 20)}" rx="14" fill="#fff" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="8 6"/>`;
  return s;
}

function build() {
  const slugs = new Set();
  return EXP.map(e => {
    const [slug, es, en, area, diff, , adult, question] = e;
    if (slugs.has(slug)) throw new Error('dup ' + slug);
    slugs.add(slug);
    if (e[8].length < 2 || e[9].length < 3 || !e[10]) throw new Error(`${slug}: incomplete`);
    const en_ = EN[slug];
    if (!en_ || en_[1].length !== e[8].length || en_[2].length !== e[9].length || !en_[3]) throw new Error(`${slug}: English text missing or does not match`);
    const common = { cat: 'stem', title: es, diff };
    return {
      slug, title_es: es, title_en: en, diff, age: AGE[diff],
      desc_es: `${es}: experimento de ${AREA[area][0].toLowerCase()} para hacer en casa. ${question} Ficha gratis para imprimir con materiales, pasos y explicación.`,
      desc_en: `${en}: a hands-on STEM experiment to do at home. Free printable with materials, steps and the science explained.`,
      tip_es: adult ? 'Este experimento necesita la ayuda de un adulto. Lean juntos los pasos antes de empezar.' : 'Antes de empezar, escribe tu predicción. Después compara: ¿pasó lo que pensabas?',
      tip_en: adult ? 'This experiment needs an adult helper. Read the steps together before you start.' : 'Write your prediction before you start. Then compare: did it happen the way you thought?',
      sheet: L.sheet({ ...common, instruction: 'Haz el experimento y anota lo que descubres', body: stemBody(e, false) }),
      answer: L.sheet({ ...common, instruction: 'La explicación científica', body: stemBody(e, true), answer: '¿POR QUÉ PASA?' }),
      sheet_en: L.sheet({ ...common, title: en, lang: 'en', instruction: 'Do the experiment and write down what you discover', body: stemBody(e, false, 'en') }),
      answer_en: L.sheet({ ...common, title: en, lang: 'en', instruction: 'The science explained', body: stemBody(e, true, 'en'), answer: 'WHY DOES IT HAPPEN?' }),
    };
  });
}

if (require.main === module) {
  const items = build();
  const d = {}; items.forEach(i => { d[i.diff] = (d[i.diff] || 0) + 1; });
  console.log(items.length, 'experimentos', d);
  if (items.length !== 50) throw new Error('expected 50');
  L.writeCategory('stem', items);
}
module.exports = { build };
