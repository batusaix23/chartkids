'use strict';
// Social-emotional content for gen-emociones.js, in Spanish and English.
// sort pools: [emoji, es, en, column]; situations: [emoji, text_es, text_en, answer_es, answer_en];
// circle rows: [emoji, es, en, rightIndex]; sequences: { es, en, steps: [[emoji, es, en]] }.

const FEELINGS = [['😀', 'feliz', 'happy'], ['😢', 'triste', 'sad'], ['😠', 'enojado', 'angry'], ['😨', 'asustado', 'scared'], ['😲', 'sorprendido', 'surprised'], ['😴', 'cansado', 'tired'], ['😳', 'avergonzado', 'embarrassed'], ['🤩', 'emocionado', 'excited'], ['😟', 'preocupado', 'worried'], ['😌', 'tranquilo', 'calm']];

// [emoji, es, en, faceOptions, right]
const FEEL_SITUATIONS = [
  ['🎂', 'Es tu cumpleaños y llegan tus amigos.', 'It is your birthday and your friends arrive.', ['😀', '😢', '😠'], 0], ['🍦', 'Se te cae el helado al piso.', 'Your ice cream falls on the floor.', ['🤩', '😢', '😴'], 1],
  ['⛈️', 'Hay truenos muy fuertes en la noche.', 'There is loud thunder at night.', ['😨', '😀', '😴'], 0], ['🧸', 'Alguien te quita tu juguete sin pedirlo.', 'Someone takes your toy without asking.', ['😀', '🤩', '😠'], 2],
  ['🎁', 'Recibes un regalo que no esperabas.', 'You get a present you did not expect.', ['😢', '😲', '😠'], 1], ['🏃', 'Jugaste todo el día en el parque.', 'You played at the park all day.', ['😴', '😨', '😠'], 0],
  ['🐶', 'Tu perrito se perdió.', 'Your puppy got lost.', ['😀', '😢', '😴'], 1], ['🎢', 'Mañana vas a ir a la feria.', 'Tomorrow you are going to the fair.', ['🤩', '😢', '😠'], 0],
  ['🎤', 'Te equivocas al cantar frente a todos.', 'You make a mistake singing in front of everyone.', ['😳', '🤩', '😴'], 0], ['🌟', 'Tu maestra te felicita por tu trabajo.', 'Your teacher praises your work.', ['😠', '😀', '😨'], 1],
  ['🏥', 'Vas al doctor a ponerte una vacuna.', 'You go to the doctor for a shot.', ['😟', '🤩', '😴'], 0], ['🧩', 'Terminas un rompecabezas difícil.', 'You finish a hard puzzle.', ['😢', '😀', '😨'], 1],
  ['🏫', 'Es tu primer día en una escuela nueva.', 'It is your first day at a new school.', ['😟', '😴', '😠'], 0], ['🛁', 'Tomas un baño tibio antes de dormir.', 'You take a warm bath before bed.', ['😠', '😌', '😨'], 1],
  ['🎮', 'Pierdes un juego por muy poquito.', 'You lose a game by just a little.', ['🤩', '😴', '😠'], 2], ['👵', 'Tu abuela viene de visita.', 'Your grandma comes to visit.', ['😀', '😨', '😢'], 0],
];

const SORTS = {
  compartir: { cols: [['✅', 'Está bien', 'Good choice'], ['❌', 'No está bien', 'Not a good choice']],
    pool: [['🤝', 'prestar mi juguete', 'lend my toy', 0], ['⏳', 'esperar mi turno', 'wait my turn', 0], ['🙋', 'pedir "¿me prestas?"', 'ask "can I borrow it?"', 0], ['🎲', 'jugar por turnos', 'take turns', 0], ['🍪', 'compartir mi galleta', 'share my cookie', 0], ['🙏', 'decir gracias', 'say thank you', 0], ['🧱', 'construir juntos', 'build together', 0], ['🖍️', 'compartir colores', 'share crayons', 0],
      ['😤', 'arrebatar un juguete', 'grab a toy', 1], ['🗣️', 'gritar para ser primero', 'yell to go first', 1], ['🙅', 'no dejar jugar a otros', 'leave others out', 1], ['🚫', 'empujar en la fila', 'push in line', 1], ['😾', 'esconder los juguetes', 'hide the toys', 1], ['💢', 'romper el juego de otro', 'wreck someone’s game', 1], ['🏃', 'quitarle el lugar a otro', 'cut in line', 1], ['🤐', 'no hablar con nadie', 'ignore everyone', 1]] },
  'reglas-salon': { cols: [['👍', 'Sigue la regla', 'Follows the rule'], ['👎', 'No sigue la regla', 'Breaks the rule']],
    pool: [['✋', 'levantar la mano para hablar', 'raise my hand to talk', 0], ['👂', 'escuchar a la maestra', 'listen to the teacher', 0], ['🧹', 'guardar mis materiales', 'put my things away', 0], ['🚶', 'caminar en el salón', 'walk in the classroom', 0], ['🗑️', 'tirar la basura en su lugar', 'throw trash in the bin', 0], ['🤫', 'hablar en voz baja', 'use a quiet voice', 0], ['🧑‍🤝‍🧑', 'ayudar a un compañero', 'help a classmate', 0], ['📚', 'cuidar los libros', 'take care of books', 0],
      ['📣', 'gritar en clase', 'shout in class', 1], ['🏃', 'correr en el salón', 'run in the classroom', 1], ['🗯️', 'interrumpir a otros', 'interrupt others', 1], ['✏️', 'rayar las mesas', 'draw on the desks', 1], ['😤', 'quitar cosas sin pedir', 'take things without asking', 1], ['📱', 'jugar en clase', 'play during the lesson', 1], ['🍬', 'comer en clase', 'eat during class', 1], ['🙉', 'no escuchar', 'not listen', 1]] },
  equipo: { cols: [['🤝', 'Ayuda al equipo', 'Helps the team'], ['🚫', 'No ayuda', 'Does not help']],
    pool: [['👂', 'escucho las ideas de otros', 'I listen to others’ ideas', 0], ['🤲', 'ayudo a un compañero', 'I help a teammate', 0], ['🗳️', 'decidimos juntos', 'we decide together', 0], ['🔄', 'tomamos turnos para hablar', 'we take turns talking', 0], ['🙌', 'celebramos el trabajo de todos', 'we celebrate everyone’s work', 0], ['❓', 'pido ayuda si la necesito', 'I ask for help when I need it', 0], ['📋', 'hago mi parte', 'I do my part', 0], ['💬', 'doy ideas con respeto', 'I share ideas kindly', 0],
      ['🙉', 'no escucho a nadie', 'I don’t listen to anyone', 1], ['🧍', 'hago todo yo solo', 'I do everything alone', 1], ['😒', 'me burlo de una idea', 'I make fun of an idea', 1], ['🛑', 'me rindo y me voy', 'I give up and leave', 1], ['👑', 'siempre quiero mandar', 'I always want to be the boss', 1], ['🤐', 'no ayudo en nada', 'I don’t help at all', 1], ['😤', 'me enojo si no es mi idea', 'I get mad if it’s not my idea', 1], ['🏃', 'me voy a jugar', 'I wander off to play', 1]] },
  responsabilidades: { cols: [['🌟', 'Responsable', 'Responsible'], ['⚠️', 'Hay que mejorar', 'Needs work']],
    pool: [['🛏️', 'tender mi cama', 'make my bed', 0], ['🍽️', 'llevar mi plato al fregadero', 'clear my plate', 0], ['🐶', 'darle de comer a mi mascota', 'feed my pet', 0], ['🎒', 'preparar mi mochila', 'pack my backpack', 0], ['🧸', 'recoger mis juguetes', 'pick up my toys', 0], ['🪴', 'regar las plantas', 'water the plants', 0], ['📝', 'hacer mi tarea', 'do my homework', 0], ['🦷', 'lavarme los dientes', 'brush my teeth', 0],
      ['👕', 'dejar la ropa en el piso', 'leave clothes on the floor', 1], ['📺', 'ver tele sin hacer tarea', 'watch TV instead of homework', 1], ['🥤', 'dejar basura en la mesa', 'leave trash on the table', 1], ['🐕', 'olvidar a mi mascota', 'forget about my pet', 1], ['🧦', 'perder mis cosas', 'lose my things', 1], ['⏰', 'llegar tarde', 'be late', 1], ['🙈', 'culpar a otros', 'blame others', 1], ['🛌', 'no levantarme a tiempo', 'not get up on time', 1]] },
  organizacion: { cols: [['📦', 'Organizado', 'Organized'], ['🌪️', 'Desorganizado', 'Disorganized']],
    pool: [['🎒', 'guardar cada útil en su lugar', 'keep each supply in its place', 0], ['📅', 'anotar la tarea en una agenda', 'write homework in a planner', 0], ['🗂️', 'usar carpetas por materia', 'use a folder per subject', 0], ['✏️', 'sacar punta a los lápices', 'sharpen my pencils', 0], ['🧾', 'revisar la mochila cada noche', 'check my backpack every night', 0], ['🏷️', 'ponerle nombre a mis cosas', 'label my things', 0], ['🗓️', 'preparar la ropa un día antes', 'lay out clothes the night before', 0], ['📋', 'hacer una lista de pendientes', 'make a to-do list', 0],
      ['📄', 'hojas sueltas arrugadas', 'loose crumpled papers', 1], ['🔍', 'buscar todo a última hora', 'search for everything last minute', 1], ['🍌', 'comida vieja en la mochila', 'old food in the backpack', 1], ['❓', 'olvidar qué tarea dejaron', 'forget what the homework is', 1], ['🖍️', 'colores tirados', 'crayons everywhere', 1], ['📕', 'libros sin forrar en el piso', 'books on the floor', 1], ['⌛', 'empezar la tarea muy tarde', 'start homework too late', 1], ['🧦', 'cosas perdidas', 'lost items', 1]] },
  'habitos-estudio': { cols: [['📗', 'Buen hábito', 'Good habit'], ['📕', 'Mal hábito', 'Bad habit']],
    pool: [['🪑', 'estudiar en un lugar tranquilo', 'study in a quiet place', 0], ['⏲️', 'hacer pausas cortas', 'take short breaks', 0], ['💧', 'tomar agua', 'drink water', 0], ['📝', 'repasar un poco cada día', 'review a little every day', 0], ['❓', 'preguntar lo que no entiendo', 'ask about what I don’t understand', 0], ['😴', 'dormir bien', 'get enough sleep', 0], ['🖍️', 'subrayar lo importante', 'underline key ideas', 0], ['🎯', 'empezar por lo más difícil', 'start with the hardest part', 0],
      ['📱', 'estudiar con el celular al lado', 'study next to my phone', 1], ['📺', 'estudiar con la tele prendida', 'study with the TV on', 1], ['🌙', 'estudiar toda la noche antes del examen', 'cram all night before a test', 1], ['🛋️', 'estudiar acostado en el sillón', 'study lying on the couch', 1], ['🍬', 'comer muchos dulces', 'eat lots of candy', 1], ['🙈', 'copiar la tarea', 'copy someone’s homework', 1], ['⏳', 'dejar todo para el final', 'leave everything for last', 1], ['🎮', 'jugar entre cada ejercicio', 'play games between problems', 1]] },
  frustracion: { cols: [['🌈', 'Me ayuda', 'Helps me'], ['🌩️', 'No me ayuda', 'Doesn’t help']],
    pool: [['🌬️', 'respirar profundo 5 veces', 'take 5 deep breaths', 0], ['🔢', 'contar hasta 10', 'count to 10', 0], ['🚶', 'alejarme un momento', 'step away for a moment', 0], ['🗣️', 'decir cómo me siento', 'say how I feel', 0], ['🙋', 'pedir ayuda', 'ask for help', 0], ['💧', 'tomar agua', 'drink some water', 0], ['🧸', 'abrazar mi peluche', 'hug my stuffed animal', 0], ['🔁', 'intentar de otra forma', 'try a different way', 0],
      ['💥', 'aventar cosas', 'throw things', 1], ['📣', 'gritarle a alguien', 'yell at someone', 1], ['🚪', 'azotar la puerta', 'slam the door', 1], ['🗯️', 'decir groserías', 'say mean words', 1], ['🛑', 'rendirme para siempre', 'give up forever', 1], ['👊', 'pegar', 'hit', 1], ['🙊', 'guardármelo todo', 'keep it all inside', 1], ['📄', 'romper mi trabajo', 'rip up my work', 1]] },
  tiempo: { cols: [['⏰', 'Buen uso del tiempo', 'Good use of time'], ['⌛', 'Pierdo el tiempo', 'Wastes time']],
    pool: [['📋', 'hacer una lista de pendientes', 'make a to-do list', 0], ['🗓️', 'usar un horario', 'use a schedule', 0], ['🎯', 'empezar por lo más importante', 'start with what matters most', 0], ['⏲️', 'poner un temporizador', 'set a timer', 0], ['✅', 'terminar una cosa antes de otra', 'finish one thing before the next', 0], ['🌅', 'preparar las cosas un día antes', 'get ready the day before', 0], ['🧩', 'dividir un proyecto en partes', 'break a project into parts', 0], ['🛌', 'dormir a la misma hora', 'go to bed at the same time', 0],
      ['📱', 'revisar el celular cada minuto', 'check my phone every minute', 1], ['⏳', 'dejar todo para el último día', 'leave everything for the last day', 1], ['📺', 'ver videos "solo uno más"', 'watch "just one more" video', 1], ['🔀', 'hacer muchas cosas a la vez', 'do many things at once', 1], ['🤷', 'no saber qué sigue', 'not know what’s next', 1], ['🕛', 'desvelarme', 'stay up too late', 1], ['🔍', 'buscar mis cosas cada mañana', 'hunt for my things every morning', 1], ['💭', 'soñar despierto en clase', 'daydream in class', 1]] },
  pantallas: { cols: [['✅', 'Hábito sano', 'Healthy habit'], ['⚠️', 'Hay que cambiarlo', 'Needs to change']],
    pool: [['📚', 'leer un libro antes de dormir', 'read a book before bed', 0], ['⏰', 'usar un temporizador', 'use a timer', 0], ['🚶', 'hacer pausas para moverme', 'take breaks to move', 0], ['👨‍👩‍👧', 'ver videos con mi familia', 'watch videos with my family', 0], ['🔒', 'no dar mis datos en internet', 'keep personal info private', 0], ['🙋', 'avisar si algo me incomoda', 'tell an adult if something feels wrong', 0], ['🌳', 'jugar afuera', 'play outside', 0], ['💬', 'escribir con respeto', 'write kindly online', 0],
      ['📱', 'usar el celular en la cama', 'use my phone in bed', 1], ['🍽️', 'jugar videojuegos al comer', 'play games during meals', 1], ['🕛', 'ver videos hasta muy noche', 'watch videos late at night', 1], ['🔑', 'compartir mi contraseña', 'share my password', 1], ['👤', 'hablar con desconocidos', 'chat with strangers', 1], ['😡', 'escribir comentarios groseros', 'post mean comments', 1], ['📸', 'subir fotos sin permiso', 'post photos without permission', 1], ['🔗', 'abrir enlaces desconocidos', 'click unknown links', 1]] },
};

// Open situations: [emoji, es, en, answer_es, answer_en]
const SITUATIONS = {
  conflictos: { q: ['¿Cómo lo pueden resolver?', 'How can you solve it?'], list: [
    ['⚽', 'Tú y tu hermano quieren el mismo balón.', 'You and your brother want the same ball.', 'Jugar juntos o tomar turnos de 10 minutos.', 'Play together or take 10-minute turns.'],
    ['🖍️', 'Una amiga rayó tu dibujo sin querer.', 'A friend scribbled on your drawing by accident.', '"Me siento triste. ¿Me ayudas a arreglarlo?"', '"I feel sad. Can you help me fix it?"'],
    ['🎮', 'Tu primo no te deja jugar el videojuego.', 'Your cousin won’t let you play the video game.', 'Respirar, pedir un turno o pedir ayuda a un adulto.', 'Breathe, ask for a turn or ask an adult for help.'],
    ['🏃', 'Dos compañeros quieren ser el capitán.', 'Two classmates both want to be captain.', 'Echar volados, turnarse o votar.', 'Flip a coin, take turns or vote.'],
    ['📚', 'Tu compañero de equipo no hace su parte.', 'Your teammate isn’t doing their part.', '"Necesitamos tu parte. ¿Te ayudo a empezar?"', '"We need your part. Can I help you start?"'],
    ['🍕', 'Queda una rebanada de pizza y la quieren dos.', 'There is one slice of pizza left and two people want it.', 'Partirla a la mitad.', 'Cut it in half.'],
    ['🪑', 'Alguien se sentó en tu lugar.', 'Someone sat in your seat.', 'Pedirle con amabilidad que se cambie o buscar otro lugar.', 'Kindly ask them to move or find another seat.'],
    ['📺', 'Tu hermana y tú quieren ver programas distintos.', 'You and your sister want to watch different shows.', 'Ver uno hoy y otro mañana, o elegir algo juntos.', 'Watch one today and one tomorrow, or choose together.'],
    ['🗣️', 'Un amigo te dijo algo que te dolió.', 'A friend said something that hurt you.', '"Eso me dolió. Por favor no lo vuelvas a decir."', '"That hurt my feelings. Please don’t say it again."'],
    ['🎨', 'Tu amigo usó todo el color rojo.', 'Your friend used up all the red paint.', 'Pedir que la próxima vez lo compartan o mezclar otro color.', 'Ask to share next time or mix another color.'],
    ['🧱', 'Tiraron tu torre de bloques sin querer.', 'Someone knocked over your block tower by accident.', 'Aceptar la disculpa y construirla juntos.', 'Accept the apology and rebuild it together.'],
    ['🎤', 'Todos quieren elegir la canción.', 'Everyone wants to pick the song.', 'Hacer una lista y turnarse.', 'Make a list and take turns.'],
  ] },
  empatia: { q: ['¿Cómo se siente? ¿Qué puedes hacer?', 'How do they feel? What can you do?'], list: [
    ['🧒', 'Un niño nuevo come solo en el recreo.', 'A new kid eats alone at recess.', 'Se siente solo. Invitarlo a comer conmigo.', 'Lonely. Invite them to eat with me.'],
    ['🤕', 'Tu amiga se cayó y se raspó la rodilla.', 'Your friend fell and scraped her knee.', 'Le duele. Preguntar si está bien y avisar a un adulto.', 'Hurt. Ask if she’s OK and tell an adult.'],
    ['😞', 'Tu hermano perdió su partido.', 'Your brother lost his game.', 'Está triste. Decirle que jugó bien y acompañarlo.', 'Sad. Tell him he played well and stay with him.'],
    ['👵', 'Tu abuela carga muchas bolsas.', 'Your grandma is carrying lots of bags.', 'Está cansada. Ayudarle a cargarlas.', 'Tired. Help her carry them.'],
    ['😢', 'Se burlaron de un compañero por su ropa.', 'Kids made fun of a classmate’s clothes.', 'Avergonzado. Defenderlo con respeto y avisar.', 'Embarrassed. Stand up for him kindly and tell a teacher.'],
    ['🐱', 'La mascota de tu vecina está enferma.', 'Your neighbor’s pet is sick.', 'Preocupada. Preguntar cómo sigue y hacerle un dibujo.', 'Worried. Ask how the pet is and make a card.'],
    ['📝', 'Tu amigo sacó mala calificación.', 'Your friend got a bad grade.', 'Desanimado. Ofrecer estudiar juntos.', 'Discouraged. Offer to study together.'],
    ['🎈', 'A una niña se le escapó su globo.', 'A girl’s balloon flew away.', 'Triste. Consolarla o compartir algo.', 'Sad. Comfort her or share something.'],
    ['🏠', 'Un compañero se va a mudar lejos.', 'A classmate is moving far away.', 'Nervioso y triste. Hacerle una tarjeta de despedida.', 'Nervous and sad. Make a goodbye card.'],
    ['🧑‍🦽', 'Un niño en silla de ruedas no alcanza un libro.', 'A boy in a wheelchair can’t reach a book.', 'Frustrado. Preguntarle si quiere ayuda.', 'Frustrated. Ask if he would like help.'],
    ['😰', 'Tu amiga tiene miedo de presentar en clase.', 'Your friend is scared to present in class.', 'Nerviosa. Darle ánimo y practicar con ella.', 'Nervous. Encourage her and practice together.'],
    ['🍞', 'Un compañero olvidó su almuerzo.', 'A classmate forgot their lunch.', 'Tiene hambre. Compartir algo de mi comida.', 'Hungry. Share some of my food.'],
  ] },
  expresar: { q: ['Completa: "Me siento ___ porque ___"', 'Complete: "I feel ___ because ___"'], list: [
    ['🎁', 'Te regalan algo que querías mucho.', 'You get something you really wanted.', 'Me siento feliz porque me regalaron lo que quería.', 'I feel happy because I got what I wanted.'],
    ['🌧️', 'Llueve y no puedes salir a jugar.', 'It’s raining and you can’t go out to play.', 'Me siento triste porque no puedo salir.', 'I feel sad because I can’t go outside.'],
    ['🧩', 'No te sale un rompecabezas.', 'You can’t finish a puzzle.', 'Me siento frustrado porque no me sale.', 'I feel frustrated because I can’t finish it.'],
    ['🌙', 'Escuchas un ruido raro de noche.', 'You hear a strange noise at night.', 'Me siento asustado porque no sé qué es.', 'I feel scared because I don’t know what it is.'],
    ['🏆', 'Ganas una carrera en la escuela.', 'You win a race at school.', 'Me siento orgulloso porque me esforcé.', 'I feel proud because I worked hard.'],
    ['🙊', 'Te equivocas al leer en voz alta.', 'You make a mistake reading aloud.', 'Me siento avergonzado porque todos me escucharon.', 'I feel embarrassed because everyone heard.'],
    ['🎪', 'Mañana vas a un lugar nuevo.', 'Tomorrow you are going somewhere new.', 'Me siento emocionado porque será divertido.', 'I feel excited because it will be fun.'],
    ['🐶', 'Tu perro te recibe en la puerta.', 'Your dog greets you at the door.', 'Me siento feliz porque mi perro me quiere.', 'I feel happy because my dog loves me.'],
    ['😠', 'Tu hermano rompió tu juguete.', 'Your brother broke your toy.', 'Me siento enojado porque rompió algo mío.', 'I feel angry because he broke my toy.'],
    ['🛌', 'Estás enfermo y no puedes ir a la fiesta.', 'You are sick and can’t go to the party.', 'Me siento decepcionado porque quería ir.', 'I feel disappointed because I wanted to go.'],
    ['🤗', 'Tu amiga te abraza cuando estás triste.', 'Your friend hugs you when you are sad.', 'Me siento querido porque mi amiga me cuida.', 'I feel loved because my friend cares.'],
    ['📖', 'Terminas tu primer libro largo.', 'You finish your first long book.', 'Me siento orgulloso porque lo leí todo.', 'I feel proud because I read it all.'],
  ] },
  'intentar-de-nuevo': { q: ['Cámbialo por una frase que crece:', 'Change it to a growth thought:'], list: [
    ['😣', 'Piensas: "No sé leer esta palabra."', 'You think: "I can’t read this word."', '"Todavía no; la voy a separar en sílabas."', '"Not yet; I’ll break it into parts."'],
    ['🚲', 'Piensas: "Nunca voy a aprender a andar en bici."', 'You think: "I’ll never learn to ride a bike."', '"Si practico cada día, lo voy a lograr."', '"If I practice every day, I’ll get it."'],
    ['✖️', 'Piensas: "Me equivoqué, soy un desastre."', 'You think: "I made a mistake, I’m a mess."', '"Me equivoqué y puedo aprender de esto."', '"I made a mistake and I can learn from it."'],
    ['🎹', 'Piensas: "Esta canción es imposible."', 'You think: "This song is impossible."', '"La voy a practicar por partes."', '"I’ll practice it part by part."'],
    ['📝', 'Piensas: "Saqué mala calificación, no sirvo."', 'You think: "I got a bad grade, I’m no good."', '"Voy a revisar qué falló y estudiar distinto."', '"I’ll see what went wrong and study differently."'],
    ['🏊', 'Piensas: "Todos nadan mejor que yo."', 'You think: "Everyone swims better than me."', '"Cada quien aprende a su ritmo; yo voy mejorando."', '"Everyone learns at their own pace; I’m improving."'],
    ['🧮', 'Piensas: "Las divisiones no son para mí."', 'You think: "Division isn’t for me."', '"Voy a pedir ayuda y practicar más."', '"I’ll ask for help and practice more."'],
    ['⚽', 'Piensas: "Fallé el penal, mejor ya no juego."', 'You think: "I missed the goal, I’ll quit."', '"Voy a practicar tiros para la próxima."', '"I’ll practice shooting for next time."'],
    ['🎨', 'Piensas: "Mi dibujo quedó feo."', 'You think: "My drawing is ugly."', '"Puedo intentar otra técnica."', '"I can try a different technique."'],
    ['📖', 'Piensas: "Este libro es muy largo para mí."', 'You think: "This book is too long for me."', '"Leeré un capítulo cada día."', '"I’ll read one chapter a day."'],
  ] },
  'decisiones-tareas': { q: ['¿Qué deberías hacer primero? ¿Por qué?', 'What should you do first? Why?'], list: [
    ['📝', 'Tienes tarea y tus amigos te invitan a jugar.', 'You have homework and friends invite you to play.', 'La tarea primero; luego juego tranquilo.', 'Homework first; then play with no worries.'],
    ['🐶', 'Tu perro tiene hambre y quieres ver la tele.', 'Your dog is hungry and you want to watch TV.', 'Darle de comer; él depende de mí.', 'Feed the dog; he depends on me.'],
    ['🎒', 'Mañana hay excursión y es de noche.', 'There’s a field trip tomorrow and it’s night.', 'Preparar la mochila antes de dormir.', 'Pack my backpack before bed.'],
    ['🧸', 'Tu cuarto está desordenado y viene visita.', 'Your room is messy and guests are coming.', 'Recoger mis cosas sin que me lo pidan.', 'Tidy up without being asked.'],
    ['📚', 'Tienes examen el viernes; hoy es lunes.', 'You have a test Friday; today is Monday.', 'Estudiar un poco cada día.', 'Study a little each day.'],
    ['🍽️', 'Terminas de comer y quieres irte a jugar.', 'You finish eating and want to go play.', 'Llevar mi plato al fregadero.', 'Clear my plate first.'],
    ['🪴', 'Te toca regar las plantas y está empezando tu programa.', 'It’s your turn to water the plants and your show is starting.', 'Regarlas primero; son solo unos minutos.', 'Water them first; it only takes a few minutes.'],
    ['📖', 'La maestra dejó leer 20 minutos y tienes un juego nuevo.', 'You must read for 20 minutes and you have a new game.', 'Leer primero y luego jugar.', 'Read first, then play.'],
    ['🧺', 'Hay ropa limpia en tu cama.', 'There is clean laundry on your bed.', 'Doblarla y guardarla.', 'Fold it and put it away.'],
    ['⏰', 'Suena la alarma y quieres dormir más.', 'Your alarm rings and you want to sleep more.', 'Levantarme para no llegar tarde.', 'Get up so I’m not late.'],
  ] },
  'ciudadania-digital': { q: ['¿Qué es lo correcto hacer?', 'What is the right thing to do?'], list: [
    ['👤', 'Un desconocido te escribe en un juego en línea.', 'A stranger messages you in an online game.', 'No responder y avisar a un adulto.', 'Don’t reply and tell an adult.'],
    ['🔑', 'Tu amigo te pide tu contraseña.', 'Your friend asks for your password.', 'No compartirla, ni con amigos.', 'Don’t share it, not even with friends.'],
    ['😡', 'Ves un comentario cruel sobre un compañero.', 'You see a cruel comment about a classmate.', 'No compartirlo, reportarlo y apoyar al compañero.', 'Don’t share it, report it and support the classmate.'],
    ['📸', 'Quieres subir una foto de tu amiga.', 'You want to post a photo of your friend.', 'Pedirle permiso primero.', 'Ask her permission first.'],
    ['🔗', 'Te llega un enlace que dice "¡Ganaste un premio!".', 'You get a link saying "You won a prize!"', 'No abrirlo; puede ser un engaño.', 'Don’t click it; it may be a scam.'],
    ['🕛', 'Son las 11 de la noche y sigues viendo videos.', 'It’s 11 p.m. and you’re still watching videos.', 'Apagar la pantalla y dormir.', 'Turn off the screen and sleep.'],
    ['📰', 'Lees una noticia increíble en internet.', 'You read an unbelievable story online.', 'Revisar si la fuente es confiable antes de creerla.', 'Check if the source is reliable before believing it.'],
    ['🎮', 'Un juego te pide la tarjeta de tus papás.', 'A game asks for your parents’ card.', 'No darla; preguntar a mis papás.', 'Don’t give it; ask my parents.'],
    ['😟', 'Algo que viste en internet te dio miedo.', 'Something you saw online scared you.', 'Contárselo a un adulto de confianza.', 'Tell a trusted adult.'],
    ['💬', 'Estás enojado y quieres escribir algo feo.', 'You’re angry and want to write something mean.', 'Esperar, calmarme y no escribirlo.', 'Wait, calm down and don’t post it.'],
  ] },
  frustracion: { q: ['¿Qué puedes hacer para calmarte?', 'What can you do to calm down?'], list: [
    ['🧩', 'No te sale un problema de matemáticas.', 'You can’t solve a math problem.', 'Respirar, intentar otra estrategia o pedir ayuda.', 'Breathe, try another strategy or ask for help.'],
    ['🏗️', 'Tu maqueta se cayó dos veces.', 'Your model fell apart twice.', 'Tomar un descanso y reforzar la base.', 'Take a break and make the base stronger.'],
    ['🎮', 'Pierdes el mismo nivel muchas veces.', 'You keep losing the same level.', 'Hacer una pausa y volver más tarde.', 'Take a break and come back later.'],
    ['✏️', 'Se te rompe la punta del lápiz otra vez.', 'Your pencil tip breaks again.', 'Contar hasta 10 y sacarle punta con calma.', 'Count to 10 and sharpen it calmly.'],
    ['⚽', 'Tu equipo pierde el partido.', 'Your team loses the game.', 'Decir "buen juego" y pensar qué mejorar.', 'Say "good game" and think about what to improve.'],
    ['🎹', 'Te equivocas en la misma nota del piano.', 'You keep missing the same piano note.', 'Practicar esa parte despacio.', 'Practice that part slowly.'],
    ['📝', 'La maestra te pide repetir un trabajo.', 'The teacher asks you to redo your work.', 'Ver qué faltó y hacerlo mejor.', 'See what was missing and do it better.'],
    ['🧵', 'No puedes atarte las agujetas.', 'You can’t tie your shoes.', 'Respirar y pedir que te enseñen otra vez.', 'Breathe and ask someone to show you again.'],
  ] },
};

// Short routines to put in order: { es, en, steps: [[emoji, es, en]] }
const ROUTINES = [
  { es: 'Mi mañana', en: 'My morning', steps: [['⏰', 'despertar', 'wake up'], ['🚿', 'bañarme', 'shower'], ['👕', 'vestirme', 'get dressed'], ['🥣', 'desayunar', 'eat breakfast']] },
  { es: 'Antes de dormir', en: 'Bedtime', steps: [['🛁', 'baño', 'bath'], ['🦷', 'lavar dientes', 'brush teeth'], ['📖', 'leer un cuento', 'read a story'], ['😴', 'dormir', 'sleep']] },
  { es: 'Lavarme los dientes', en: 'Brushing my teeth', steps: [['🪥', 'tomar el cepillo', 'get the brush'], ['🧴', 'poner pasta', 'add toothpaste'], ['😁', 'cepillar', 'brush'], ['🚰', 'enjuagar', 'rinse']] },
  { es: 'A la hora de comer', en: 'Mealtime', steps: [['🧼', 'lavar manos', 'wash hands'], ['🍽️', 'poner la mesa', 'set the table'], ['🍲', 'comer', 'eat'], ['🧽', 'llevar mi plato', 'clear my plate']] },
  { es: 'Al llegar de la escuela', en: 'After school', steps: [['🎒', 'guardar mochila', 'put away my bag'], ['🍎', 'merendar', 'have a snack'], ['📝', 'hacer tarea', 'do homework'], ['⚽', 'jugar', 'play']] },
  { es: 'Lavarme las manos', en: 'Washing my hands', steps: [['🚰', 'mojar', 'wet'], ['🧼', 'enjabonar', 'soap'], ['👐', 'tallar 20 segundos', 'scrub 20 seconds'], ['🧻', 'secar', 'dry']] },
  { es: 'Recoger mi cuarto', en: 'Tidying my room', steps: [['🧸', 'juguetes a la caja', 'toys in the box'], ['👕', 'ropa al cesto', 'clothes in the hamper'], ['📚', 'libros al estante', 'books on the shelf'], ['🛏️', 'tender la cama', 'make the bed']] },
  { es: 'Plantar una semilla', en: 'Planting a seed', steps: [['🪴', 'llenar la maceta', 'fill the pot'], ['🌰', 'poner la semilla', 'add the seed'], ['💧', 'regar', 'water'], ['☀️', 'dejar al sol', 'put in the sun']] },
];

// Growth mindset statements: [emoji, es, en, isGrowth]
const GROWTH = [['😣', '"No puedo hacerlo."', '"I can’t do it."', false], ['💪', '"Todavía no puedo, pero voy a practicar."', '"I can’t yet, but I’ll practice."', true], ['😤', '"Es muy difícil, me rindo."', '"It’s too hard, I give up."', false], ['🧠', '"Los errores me ayudan a aprender."', '"Mistakes help me learn."', true],
  ['🙄', '"Soy malo para las matemáticas."', '"I’m bad at math."', false], ['🔁', '"Voy a intentar otra estrategia."', '"I’ll try another strategy."', true], ['😔', '"Ella es más lista, yo nunca podré."', '"She’s smarter, I’ll never get it."', false], ['🌱', '"Si sigo practicando, voy a mejorar."', '"If I keep practicing, I’ll improve."', true],
  ['😑', '"Así está bien, no lo reviso."', '"It’s good enough, I won’t check it."', false], ['🙋', '"Voy a pedir ayuda para entenderlo."', '"I’ll ask for help to understand it."', true], ['😩', '"Nunca me sale nada bien."', '"Nothing ever works for me."', false], ['🏔️', '"Los retos me hacen más fuerte."', '"Challenges make me stronger."', true],
  ['🤷', '"No nací para esto."', '"I wasn’t born for this."', false], ['📈', '"Hoy lo hice mejor que ayer."', '"Today I did better than yesterday."', true], ['😒', '"¿Para qué intento si voy a fallar?"', '"Why try if I’ll fail?"', false], ['🎯', '"Puedo aprender cualquier cosa con esfuerzo."', '"I can learn anything with effort."', true]];

// Organizer templates (box labels [es, en, color, weight]) + prompts [es, en].
const ORGS = {
  'plan-para-calmarme': { t: ['Mi plan para calmarme', 'My Calm-Down Plan'], ins: ['Escribe o dibuja lo que te ayuda', 'Write or draw what helps you'],
    boxes: [['😮‍💨 Cuando me enojo, mi cuerpo…', '😮‍💨 When I get upset, my body…', '#fee2e2'], ['🌬️ Respiro: huelo la flor, soplo la vela (5 veces)', '🌬️ Breathe: smell the flower, blow the candle (5 times)', '#e0f2fe', 0.7], ['🧸 Cosas que me calman', '🧸 Things that calm me', '#dcfce7'], ['🗣️ Palabras que puedo decir', '🗣️ Words I can say', '#fef9c3'], ['🤗 Quién me puede ayudar', '🤗 Who can help me', '#fce7f3', 0.8]],
    prompts: [['en la escuela', 'at school'], ['en casa', 'at home'], ['cuando juego', 'when I play']] },
  'termometro-frustracion': { t: ['Mi termómetro de la frustración', 'My Frustration Thermometer'], ins: ['¿Qué siento y qué hago en cada nivel?', 'What do I feel and do at each level?'],
    boxes: [['🟢 Tranquilo: ¿cómo se siente mi cuerpo?', '🟢 Calm: how does my body feel?', '#dcfce7'], ['🟡 Molesto: ¿qué me pasa? ¿qué hago?', '🟡 Annoyed: what is happening? what do I do?', '#fef9c3'], ['🟠 Frustrado: mis señales de alerta', '🟠 Frustrated: my warning signs', '#ffedd5'], ['🔴 Muy enojado: mi plan (respirar, contar, alejarme)', '🔴 Very angry: my plan (breathe, count, step away)', '#fee2e2', 1.3], ['🧑‍🤝‍🧑 Personas que me ayudan', '🧑‍🤝‍🧑 People who help me', '#e0e7ff', 0.8]],
    prompts: [['con la tarea', 'with homework'], ['con mis hermanos', 'with my siblings'], ['en los deportes', 'in sports']] },
  'diario-emociones': { t: ['Mi diario de emociones', 'My Feelings Journal'], ins: ['Escribe o dibuja cómo te sentiste', 'Write or draw how you felt'],
    boxes: [['📅 Hoy me sentí… (encierra: 😀 😢 😠 😨 😲 😴)', '📅 Today I felt… (circle: 😀 😢 😠 😨 😲 😴)', '#fef9c3', 0.7], ['❓ ¿Por qué me sentí así?', '❓ Why did I feel that way?', '#e0f2fe'], ['💡 ¿Qué hice con esa emoción?', '💡 What did I do with that feeling?', '#dcfce7'], ['🌟 Algo bueno de mi día', '🌟 Something good about my day', '#fce7f3'], ['🎨 Dibujo de mi día', '🎨 Drawing of my day', '#f1f5f9', 1.4]],
    prompts: [['lunes', 'Monday'], ['martes', 'Tuesday'], ['miércoles', 'Wednesday'], ['jueves', 'Thursday'], ['viernes', 'Friday'], ['fin de semana', 'weekend']] },
  'mis-metas': { t: ['Mi meta', 'My Goal'], ins: ['Escribe tu meta y cómo la vas a lograr', 'Write your goal and how you will reach it'],
    boxes: [['🎯 Mi meta es…', '🎯 My goal is…', '#e0e7ff'], ['📅 La quiero lograr para… (fecha)', '📅 I want to reach it by… (date)', '#f1f5f9', 0.6], ['🪜 Pasos que voy a dar', '🪜 Steps I will take', '#dcfce7', 1.4], ['🚧 ¿Qué me puede detener? ¿Qué haré?', '🚧 What could stop me? What will I do?', '#fee2e2'], ['🏁 ¿Cómo sabré que lo logré?', '🏁 How will I know I did it?', '#fef9c3', 0.8]],
    prompts: [['en la escuela', 'at school'], ['en lectura', 'in reading'], ['en matemáticas', 'in math'], ['en un deporte', 'in a sport'], ['en casa', 'at home'], ['con mis amigos', 'with friends'], ['de salud', 'for my health'], ['para este mes', 'for this month'],
      ['para esta semana', 'for this week'], ['de ahorro', 'for saving money'], ['de un talento', 'for a talent'], ['de ayudar a otros', 'for helping others'], ['de lectura del verano', 'for summer reading'], ['de organización', 'for being organized'], ['de algo nuevo que quiero aprender', 'for something new to learn']] },
  'plan-de-estudio': { t: ['Mi plan de estudio', 'My Study Plan'], ins: ['Organiza cómo vas a estudiar', 'Plan how you will study'],
    boxes: [['📚 Materia y tema', '📚 Subject and topic', '#e0e7ff', 0.6], ['📅 Lunes a viernes: ¿qué repaso cada día?', '📅 Monday to Friday: what will I review each day?', '#dcfce7', 1.6], ['🪑 Dónde y a qué hora estudio', '🪑 Where and when I study', '#fef9c3', 0.7], ['❓ Dudas para preguntar', '❓ Questions to ask', '#fee2e2'], ['✅ Cómo me pondré a prueba', '✅ How I will test myself', '#e0f2fe', 0.8]],
    prompts: [['examen de matemáticas', 'math test'], ['examen de ciencias', 'science test'], ['dictado de ortografía', 'spelling test'], ['exposición', 'presentation'], ['tablas de multiplicar', 'times tables']] },
  'horario-semanal': { t: ['Mi semana organizada', 'My Organized Week'], ins: ['Planea tu semana', 'Plan your week'],
    boxes: [['🗓️ Lunes', '🗓️ Monday', '#e0f2fe', 0.8], ['🗓️ Martes', '🗓️ Tuesday', '#dcfce7', 0.8], ['🗓️ Miércoles', '🗓️ Wednesday', '#fef9c3', 0.8], ['🗓️ Jueves', '🗓️ Thursday', '#fee2e2', 0.8], ['🗓️ Viernes', '🗓️ Friday', '#e0e7ff', 0.8], ['🌟 Fin de semana', '🌟 Weekend', '#fce7f3', 0.8]],
    prompts: [['tareas y deporte', 'homework and sports'], ['proyecto de la escuela', 'school project'], ['semana de exámenes', 'test week'], ['vacaciones', 'vacation'], ['tiempo con mi familia', 'family time'], ['mi pasatiempo', 'my hobby'], ['ayudar en casa', 'helping at home']] },
  'lista-pendientes': { t: ['Mi lista de pendientes', 'My To-Do List'], ins: ['Escribe tus pendientes y márcalos al terminar', 'Write your tasks and check them off'],
    boxes: [['⭐ Lo más importante hoy', '⭐ Most important today', '#fee2e2'], ['📝 Tareas de la escuela', '📝 School tasks', '#e0f2fe'], ['🏠 En casa', '🏠 At home', '#dcfce7'], ['🎉 Mi premio al terminar', '🎉 My reward when I finish', '#fef9c3', 0.6]],
    prompts: [['lunes', 'Monday'], ['martes', 'Tuesday'], ['miércoles', 'Wednesday'], ['jueves', 'Thursday'], ['viernes', 'Friday'], ['sábado', 'Saturday'], ['domingo', 'Sunday']] },
  'acuerdo-pantallas': { t: ['Acuerdo familiar de pantallas', 'Family Screen Agreement'], ins: ['Escriban juntos sus reglas', 'Write your rules together'],
    boxes: [['⏰ Cuánto tiempo al día y en qué horario', '⏰ How much time per day, and when', '#e0f2fe'], ['📵 Momentos sin pantallas', '📵 Screen-free times', '#fee2e2'], ['🔒 Reglas de seguridad en internet', '🔒 Online safety rules', '#e0e7ff'], ['✅ Antes de usar pantallas…', '✅ Before screen time…', '#dcfce7'], ['✍️ Firmas', '✍️ Signatures', '#f1f5f9', 0.6]],
    prompts: [['entre semana', 'school days'], ['fines de semana', 'weekends'], ['vacaciones', 'vacations']] },
};

module.exports = { FEELINGS, FEEL_SITUATIONS, SORTS, SITUATIONS, ROUTINES, GROWTH, ORGS };
