// blog-articles.js — ChartKids blog content
// 17 articles | Bilingual: content (EN) + content_es (ES)
const BLOG_ARTICLES = [

  // ── CHARTS & PARENTING ──

  {
    id: 'science-reward-charts',
    category: 'Reward Charts', category_es: 'Charts de Recompensas',
    emoji: '🧠',
    title: 'The Science Behind Reward Charts: Why They Work',
    title_es: 'La Ciencia detrás de los Charts de Recompensas',
    summary: 'Discover the psychological principles that make reward charts so effective for children ages 3–12.',
    summary_es: 'Descubre los principios psicológicos que hacen tan efectivos los charts de recompensas para niños de 3 a 12 años.',
    date: 'Mayo 2025',
    readTime: '8 min',
    featured: true,
    content_es: `
      <p>Los charts de recompensas son una de las herramientas de crianza más populares — y la ciencia explica exactamente por qué funcionan tan bien. Entender la psicología detrás de ellos ayuda a usarlos con más eficacia y evitar errores comunes.</p>

      <h2>La Conexión con la Dopamina</h2>
      <p>Cada vez que un niño pone una pegatina en un chart o marca una tarea completada, su cerebro libera una pequeña dosis de dopamina — el neurotransmisor del "bienestar". Esta recompensa neuroquímica refuerza el comportamiento que la provocó, haciendo que el niño quiera repetirlo.</p>
      <p>El progreso visual — ver cómo se va llenando el chart — crea lo que los psicólogos llaman el "principio del progreso": las personas se motivan más cuando pueden ver que avanzan, incluso en pequeños pasos.</p>

      <h2>El Condicionamiento Operante: La Base Científica</h2>
      <p>La investigación de B.F. Skinner demostró que los comportamientos seguidos de consecuencias positivas tienden a aumentar su frecuencia. Los charts son una aplicación directa y amigable de este principio para niños.</p>
      <ul>
        <li><strong>Refuerzo positivo:</strong> pegatina = sensación positiva = repetición del comportamiento</li>
        <li><strong>Retroalimentación inmediata:</strong> el chart se actualiza en el momento de completar la tarea</li>
        <li><strong>Visualización del objetivo:</strong> los niños ven lo cerca que están de su recompensa</li>
      </ul>

      <h2>Por Qué lo Visual es Fundamental para los Niños</h2>
      <p>Los niños menores de 10 años piensan de forma concreta, no abstracta. Una promesa de "ya me lo agradecerás" no significa nada para un niño de 5 años. Un chart que muestra "3 pegatinas más hasta la noche de cine" es un lenguaje que comprenden de forma natural. Las representaciones visuales del progreso hacen tangibles conceptos abstractos como el tiempo, el esfuerzo y el logro.</p>

      <h2>Formando Hábitos, No Solo Obediencia</h2>
      <p>El objetivo de un chart nunca es la obediencia a corto plazo: es la formación de hábitos. Los neurocientíficos estiman que se necesitan entre 21 y 66 días para crear un nuevo hábito. Un chart bien estructurado y usado con consistencia durante 4-8 semanas reconfigura realmente los circuitos neuronales, haciendo que el comportamiento deseado se vuelva automático y natural.</p>

      <h2>La Edad Adecuada para los Charts</h2>
      <ul>
        <li><strong>2-3 años:</strong> Charts simples con 1-2 comportamientos, recompensas pequeñas e inmediatas</li>
        <li><strong>4-6 años:</strong> Hasta 5 comportamientos, charts de pegatinas, recompensas semanales</li>
        <li><strong>7-10 años:</strong> Sistemas de puntos, objetivos a corto y largo plazo</li>
        <li><strong>11+ años:</strong> Más autonomía — déjalos diseñar su propio chart</li>
      </ul>

      <h2>Errores Comunes que Evitar</h2>
      <ul>
        <li>Establecer demasiados objetivos a la vez — máximo 2-3 comportamientos</li>
        <li>Hacer las recompensas demasiado lejanas — los niños necesitan victorias en días, no semanas</li>
        <li>Usar el chart de forma punitiva — nunca quites pegatinas ganadas como castigo</li>
        <li>Elogiar solo la recompensa, no el esfuerzo — "estoy orgulloso de que lo intentaste" importa más que "conseguiste la pegatina"</li>
      </ul>

      <h2>Conclusión</h2>
      <p>Los charts de recompensas funcionan porque se alinean perfectamente con cómo el cerebro de los niños procesa la motivación. Usados de forma reflexiva, no solo cambian el comportamiento a corto plazo: construyen la base neurológica para hábitos de autodisciplina y logro que duran toda la vida.</p>
    `,
    content: `
      <p>Reward charts are one of the most popular parenting tools — and science tells us exactly why they work so well. Understanding the psychology behind them helps you use them more effectively and avoid common pitfalls.</p>

      <h2>The Dopamine Connection</h2>
      <p>Every time a child places a sticker on a chart or checks off a completed task, their brain releases a small burst of dopamine — the "feel-good" neurotransmitter. This neurochemical reward reinforces the behavior that caused it, making the child want to repeat that behavior again.</p>
      <p>Visual progress — seeing a chart fill up — creates what psychologists call a "progress principle": people are more motivated when they can see that they are moving forward, even in small steps.</p>

      <h2>Operant Conditioning: The Foundation</h2>
      <p>B.F. Skinner's research on operant conditioning showed that behaviors followed by positive consequences tend to increase in frequency. Reward charts are a direct, child-friendly application of this principle.</p>
      <ul>
        <li><strong>Positive reinforcement</strong> — sticker = good feeling = repeat the behavior</li>
        <li><strong>Immediate feedback</strong> — the chart updates the moment the task is done</li>
        <li><strong>Goal visualization</strong> — children can see how close they are to a reward</li>
      </ul>

      <h2>Why Visual Matters for Kids</h2>
      <p>Children under 10 think concretely, not abstractly. A promise of "you'll thank me later" means nothing to a 5-year-old. A chart that shows "3 more stars until movie night" is a language they naturally understand.</p>

      <h2>Building Habits, Not Just Compliance</h2>
      <p>The goal of a reward chart is never just compliance — it's habit formation. Neuroscientists estimate it takes 21–66 days to form a new habit. A well-structured chart used consistently over 4–8 weeks actually rewires neural pathways, making the desired behavior feel automatic and natural over time.</p>

      <h2>The Right Age for Reward Charts</h2>
      <ul>
        <li><strong>Ages 2–3:</strong> Simple charts with 1–2 behaviors, immediate small rewards</li>
        <li><strong>Ages 4–6:</strong> Up to 5 behaviors, sticker-based charts, weekly rewards</li>
        <li><strong>Ages 7–10:</strong> Point systems, short-term and long-term goals</li>
        <li><strong>Ages 11+:</strong> More autonomy — let them design their own chart</li>
      </ul>

      <h2>Common Mistakes to Avoid</h2>
      <ul>
        <li>Setting too many goals at once — focus on 2–3 behaviors maximum</li>
        <li>Making rewards too distant — children need wins within days, not weeks</li>
        <li>Using charts punitively — never remove earned stickers as punishment</li>
        <li>Praising only the reward, not the effort</li>
      </ul>

      <h2>Conclusion</h2>
      <p>Reward charts work because they align perfectly with how children's brains develop and process motivation. When used thoughtfully, they lay the neurological foundation for lifelong habits of self-discipline and achievement.</p>
    `
  },

  {
    id: 'morning-routines',
    category: 'Morning Routines', category_es: 'Rutinas Matutinas',
    emoji: '🌅',
    title: '5 Tips for Stress-Free Morning Routines',
    title_es: '5 Consejos para Mañanas sin Estrés',
    summary: 'Transform chaotic mornings into smooth sailing with these proven strategies that work for any family.',
    summary_es: 'Convierte las mañanas caóticas en algo fluido con estas estrategias comprobadas que funcionan para cualquier familia.',
    date: 'Abril 2025',
    readTime: '5 min',
    content_es: `
      <p>Las mañanas marcan el tono de todo el día — tanto para los niños como para los padres. Un inicio agitado y caótico genera un estrés que puede prolongarse durante horas. La buena noticia: con el sistema adecuado, las mañanas tranquilas son completamente posibles.</p>

      <h2>1. Prepara la Noche Anterior</h2>
      <p>El secreto de una buena mañana es una buena tarde. Establece una rutina de 10 minutos antes de dormir: mochila junto a la puerta, ropa elegida y preparada, autorizaciones firmadas. Cuando todo está listo de antemano, las decisiones matutinas se reducen a casi cero.</p>
      <ul>
        <li>Elige la ropa la noche anterior — deja que los niños escojan entre 2 opciones</li>
        <li>Prepara la mochila y la merienda después de cenar</li>
        <li>Establece una hora de levantarse consistente — incluso los fines de semana — para regular el ciclo del sueño</li>
      </ul>

      <h2>2. Usa un Chart Visual de Mañana</h2>
      <p>Los niños prosperan con listas visuales. Un chart matutino con dibujos (para los más pequeños) o casillas (para los mayores) elimina la necesidad de recordatorios repetidos. En lugar de decir "¿te lavaste los dientes?" cuatro veces, el niño consulta el chart.</p>
      <p>Elementos típicos: levantarse → baño → vestirse → desayuno → cepillado → mochila → salir. Plastifícalo y usa un rotulador de pizarra para que se reinicie cada día.</p>

      <h2>3. Planifica de Atrás hacia Adelante</h2>
      <p>Calcula tu hora de salida y cuenta hacia atrás. Si el autobús pasa a las 7:45 y salir de casa lleva 10 minutos, las mochilas deberían estar en la puerta a las 7:35. El desayuno debería terminar a las 7:25, y así sucesivamente. Los niños se sienten más tranquilos cuando saben qué viene después.</p>

      <h2>4. Automatiza el Desayuno</h2>
      <p>La fatiga de decisión es real, incluso para los niños. Ten un menú semanal rotativo de desayunos — "el lunes es porridge, el martes tostadas, el miércoles huevos". Los niños saben qué esperar, el tiempo de preparación cae drásticamente y eliminas la negociación diaria.</p>

      <h2>5. Celebra las Mañanas que Salen Bien</h2>
      <p>Cuando la familia llega puntual y tranquila, reconócelo. Un simple "¡lo hicimos genial esta mañana!" o una pegatina en el chart refuerza la rutina de forma positiva. Con el tiempo, las mañanas tranquilas se convierten en la norma, no en la excepción.</p>

      <h2>El Período de Adaptación</h2>
      <p>Date 2-3 semanas al introducir un nuevo sistema matutino. Los niños (y los padres) necesitan tiempo para adaptarse. Mantén la consistencia, la paciencia, y confía en el proceso. La inversión en construir esta rutina rinde beneficios durante todo el año escolar.</p>
    `,
    content: `
      <p>Mornings set the tone for the entire day — for both kids and parents. A rushed, chaotic start creates stress that can linger for hours. The good news? With the right system, calm mornings are completely achievable.</p>

      <h2>1. Design the Night Before</h2>
      <p>The secret to a great morning is a great evening. Build a 10-minute "launch pad" routine before bed: backpack by the door, outfit chosen and laid out, permission slips signed. When everything is ready the night before, morning decisions drop to near zero.</p>
      <ul>
        <li>Lay out clothes the night before — let kids choose from 2 options</li>
        <li>Pack backpacks and lunch bags after dinner</li>
        <li>Set a consistent wake time — even weekends — to regulate sleep cycles</li>
      </ul>

      <h2>2. Use a Visual Morning Chart</h2>
      <p>Children thrive with visual checklists. A morning chart with pictures (for young kids) or checkboxes (for older ones) removes the need for repeated reminders. Instead of you saying "did you brush your teeth?" four times, your child checks the chart.</p>

      <h2>3. Build Backwards from the Bus</h2>
      <p>Work out your departure time, then count backwards. If the bus comes at 7:45 and getting out the door takes 10 minutes, backpacks should be at the door by 7:35. Post this schedule where everyone can see it — children feel calmer when they know what comes next.</p>

      <h2>4. Automate Breakfast</h2>
      <p>Decision fatigue is real, even for kids. Have a rotating weekly breakfast menu. Kids know what to expect, prep time drops dramatically, and you eliminate the daily negotiation.</p>

      <h2>5. Celebrate Smooth Mornings</h2>
      <p>When the family makes it out the door on time and calmly, acknowledge it. A simple "we did great this morning!" or a sticker on a chart reinforces the routine positively. Over time, smooth mornings become the norm, not the exception.</p>
    `
  },

  {
    id: 'money-skills',
    category: 'Money Skills', category_es: 'Habilidades Financieras',
    emoji: '💰',
    title: 'Teaching Kids About Money with Reward Charts',
    title_es: 'Enseñar a los Niños sobre el Dinero con Charts',
    summary: 'How to use allowance-based reward charts to teach financial literacy from an early age.',
    summary_es: 'Cómo usar charts de recompensas para enseñar educación financiera desde una edad temprana.',
    date: 'Abril 2025',
    readTime: '7 min',
    content_es: `
      <p>La educación financiera es una de las habilidades más importantes para la vida — y una de las menos enseñadas en la escuela. Los charts de recompensas ofrecen una forma natural y apropiada para la edad de introducir los conceptos de ganar, ahorrar y gastar.</p>

      <h2>El Modelo Ganar → Ahorrar → Gastar</h2>
      <p>Conecta el chart directamente a un sistema financiero simple. En lugar de una paga automática, los niños ganan puntos o fichas completando tareas. Estos puntos se convierten en una pequeña paga. Introduce tres sobres o tarros: <strong>Ahorrar</strong>, <strong>Gastar</strong> y <strong>Dar</strong>.</p>
      <ul>
        <li><strong>Ahorrar (40%):</strong> Para un objetivo mayor que ellos eligen</li>
        <li><strong>Gastar (50%):</strong> Libre para pequeños caprichos o juguetes</li>
        <li><strong>Dar (10%):</strong> Donado a una causa que les importe</li>
      </ul>

      <h2>Lecciones de Dinero por Edad</h2>
      <p><strong>4-6 años:</strong> El concepto de intercambiar esfuerzo por recompensa. Usa monedas físicas o fichas que puedan ver y tocar.</p>
      <p><strong>7-10 años:</strong> Introduce la gratificación diferida. Un juguete que cuesta 20 fichas y ganan 3 por día — ¿cuántos días hasta comprarlo? Son multiplicaciones disfrazadas de ahorro.</p>
      <p><strong>11+ años:</strong> Añade un sistema de "bonus" por tareas extra. Introduce el concepto de "trabajar más para ganar más".</p>

      <h2>La Práctica Real en la Tienda</h2>
      <p>Lleva a los niños de compras y déjalos hacer una compra con su dinero de "Gastar". La experiencia de entregar su propio dinero ganado — y ver cómo disminuye — es infinitamente más educativa que cualquier charla sobre presupuestos.</p>

      <h2>El Objetivo a Largo Plazo</h2>
      <p>El objetivo final no es la paga — es la mentalidad. Los niños que aprenden a conectar el esfuerzo, la paciencia y las decisiones de gasto desde pequeños desarrollan relaciones más saludables con el dinero a lo largo de su vida.</p>
    `,
    content: `
      <p>Financial literacy is one of the most important life skills — and one of the least taught in schools. Reward charts offer a natural, age-appropriate way to introduce earning, saving, and spending concepts to children.</p>

      <h2>The Earn → Save → Spend Model</h2>
      <p>Connect your reward chart directly to a simple financial system. Instead of automatic pocket money, children earn points by completing tasks. Introduce three jars: <strong>Save</strong>, <strong>Spend</strong>, and <strong>Give</strong>.</p>
      <ul>
        <li><strong>Save (40%):</strong> Goes toward a bigger goal they choose</li>
        <li><strong>Spend (50%):</strong> Free to use on small treats or toys</li>
        <li><strong>Give (10%):</strong> Donated to a cause they care about</li>
      </ul>

      <h2>Age-Appropriate Money Lessons</h2>
      <p><strong>Ages 4–6:</strong> Focus on the concept of exchanging effort for reward. Use physical coins or tokens they can see and touch.</p>
      <p><strong>Ages 7–10:</strong> Introduce delayed gratification. A toy that costs 20 tokens, and they earn 3 per day — how many days until they can buy it?</p>
      <p><strong>Ages 11+:</strong> Add a "bonus" system for extra tasks. Introduce the concept of "working more to earn more."</p>

      <h2>Real-World Shopping Practice</h2>
      <p>Take children shopping and let them make a purchase with their "Spend" money. The experience of handing over their own earned money is far more educational than any lecture on budgeting.</p>
    `
  },

  {
    id: 'toddler-charts',
    category: 'Age 3–5', category_es: 'Edad 3–5',
    emoji: '👶',
    title: 'Reward Charts for Toddlers: A Beginner\'s Guide',
    title_es: 'Charts de Recompensas para Niños Pequeños: Guía para Principiantes',
    summary: 'Simple, visual charts that work for even the youngest children. Start building good habits early!',
    summary_es: 'Charts simples y visuales que funcionan incluso para los niños más pequeños. ¡Empieza a construir buenos hábitos desde temprano!',
    date: 'Marzo 2025',
    readTime: '4 min',
    content_es: `
      <p>Los niños pequeños no son demasiado jóvenes para los charts — simplemente necesitan una versión diseñada para su etapa de desarrollo. Un chart para un niño de 3-4 años bien diseñado es una herramienta joyosa y efectiva que hace sonreír a padres e hijos por igual.</p>

      <h2>Lo que los Niños Pequeños Pueden (y no Pueden) Entender</h2>
      <p>Los niños de 2-4 años viven en el presente. No comprenden recompensas que lleguen "al final de la semana". Entienden: hago la cosa → recibo la pegatina ahora mismo. El propio chart ES la recompensa a esta edad — la alegría de pegar una pegatina y ver cómo se llena el chart es intrínsecamente motivadora.</p>

      <h2>Las Reglas de Oro para Charts de Niños Pequeños</h2>
      <ul>
        <li><strong>Solo 1-2 comportamientos.</strong> Nunca más. Elige el hábito más importante que quieras construir ahora.</li>
        <li><strong>Imágenes grandes y coloridas.</strong> Usa dibujos, no palabras. Un dibujo de un cepillo de dientes para "lavarse los dientes".</li>
        <li><strong>Pegatinas inmediatas.</strong> Da la pegatina en el momento en que se completa la tarea, no más tarde.</li>
        <li><strong>Hazlo divertido.</strong> Deja que elijan sus propias pegatinas — dinosaurios, estrellas, corazones.</li>
        <li><strong>Celebra cada pegatina.</strong> Aplaude, abraza, choca los cinco. El calor emocional es parte de la recompensa.</li>
      </ul>

      <h2>Los Mejores Comportamientos para Empezar</h2>
      <ul>
        <li>Cepillarse los dientes mañana y noche</li>
        <li>Usar el orinal (¡excelente para el control de esfínteres!)</li>
        <li>Vestirse de forma independiente</li>
        <li>Recoger los juguetes antes de dormir</li>
        <li>Sentarse en la mesa para las comidas</li>
      </ul>

      <h2>Cuando Tienen un Mal Día</h2>
      <p>Nunca quites pegatinas del chart. Si tu hijo no se cepilló los dientes esta noche, mañana es un nuevo comienzo. Los espacios en blanco no son fracasos — son oportunidades para mañana. Mantén el chart positivo siempre.</p>

      <h2>Cómo Dejar el Chart Gradualmente</h2>
      <p>Después de 4-6 semanas de éxito consistente, el hábito se está formando. Empieza a retirar el chart poco a poco. Sabrás que funciona cuando tu hijo te recuerde a TI que tienes que poner la pegatina.</p>
    `,
    content: `
      <p>Toddlers are not too young for reward charts — they just need a version designed for their developmental stage. Done right, a toddler chart is a joyful, effective tool that makes both parent and child smile.</p>

      <h2>What Toddlers Can (and Can't) Understand</h2>
      <p>Children ages 2–4 live in the present. They can't grasp rewards that come "at the end of the week." They understand: do the thing → get the sticker right now.</p>

      <h2>The Golden Rules for Toddler Charts</h2>
      <ul>
        <li><strong>1–2 behaviors only.</strong> Never more.</li>
        <li><strong>Big, colorful visuals.</strong> Use pictures, not words.</li>
        <li><strong>Immediate stickers.</strong> Give the sticker the moment the task is done.</li>
        <li><strong>Make it fun.</strong> Let them choose their own stickers.</li>
        <li><strong>Celebrate every sticker.</strong> Clap, cheer, high-five.</li>
      </ul>

      <h2>Best Behaviors to Start With</h2>
      <ul>
        <li>Brushing teeth morning and night</li>
        <li>Using the potty (excellent for potty training!)</li>
        <li>Getting dressed independently</li>
        <li>Putting toys away before bed</li>
      </ul>

      <h2>When They Have a Bad Day</h2>
      <p>Never remove stickers from the chart. Blank spaces are fine — they're not failures, they're tomorrow's opportunities.</p>
    `
  },

  {
    id: 'homework-motivation',
    category: 'Homework', category_es: 'Tareas Escolares',
    emoji: '📚',
    title: 'Motivating Kids to Do Homework Without Tears',
    title_es: 'Motivar a los Niños a Hacer la Tarea sin Conflictos',
    summary: 'Proven strategies to make homework time productive and conflict-free using positive reinforcement.',
    summary_es: 'Estrategias comprobadas para hacer el tiempo de tarea productivo y libre de conflictos usando refuerzo positivo.',
    date: 'Marzo 2025',
    readTime: '6 min',
    content_es: `
      <p>Las batallas por los deberes son uno de los desafíos más comunes y agotadores para los padres. La buena noticia: con el entorno, la rutina y la estructura de incentivos adecuados, el tiempo de tareas puede transformarse de una guerra nocturna a una experiencia manejable e incluso positiva.</p>

      <h2>El Entorno lo Cambia Todo</h2>
      <p>Antes de cualquier chart o sistema de recompensas, revisa el entorno de estudio. Un espacio con distracciones es el enemigo de la concentración. Condiciones ideales:</p>
      <ul>
        <li>El mismo sitio cada día — la rutina reduce la resistencia</li>
        <li>Todos los dispositivos apagados o en otra habitación durante los deberes</li>
        <li>Merienda y agua listos — los niños con hambre o sed no pueden concentrarse</li>
        <li>15 minutos de juego libre nada más llegar del colegio, antes de empezar</li>
      </ul>

      <h2>El Poder de "Primero los Deberes"</h2>
      <p>Muchos padres usan el tiempo de pantalla como recompensa por los deberes completados: "termina la tarea y luego puedes jugar". Esto funciona mejor que hacerlos antes de dormir porque los niños tienen más energía cognitiva por la tarde, la recompensa llega inmediatamente después de la tarea, y elimina la negociación de "solo 10 minutos más" a la hora de acostarse.</p>

      <h2>Diseñando el Chart de Tareas</h2>
      <p>Crea un chart simple con dos columnas: <strong>Deberes hechos</strong> y <strong>Sin quejas</strong>. Ganar una pegatina en ambas equivale al doble de puntos. Después de 5 días exitosos, el niño elige una actividad familiar — noche de cine, un juego de mesa, una cena especial.</p>

      <h2>Dividirlo en Partes Pequeñas</h2>
      <p>Para los niños que se sienten superados, usa la técnica Pomodoro: 15 minutos de trabajo concentrado, 5 minutos de descanso, repetir. Un temporizador de cocina lo hace concreto y elimina la pregunta "¿cuánto falta?".</p>

      <h2>El Objetivo a Largo Plazo</h2>
      <p>El objetivo es que los deberes se vuelvan automáticos — algo que simplemente ocurre a las 4pm cada día, sin negociación. La mayoría de las familias llegan a este punto en 6-8 semanas de rutina consistente.</p>
    `,
    content: `
      <p>Homework battles are one of the most common and exhausting challenges parents face. With the right environment, routine, and incentive structure, homework time can shift from a nightly war to a manageable, even positive, experience.</p>

      <h2>The Environment Makes All the Difference</h2>
      <ul>
        <li>Same spot every day — routine reduces resistance</li>
        <li>All devices off or in another room during homework time</li>
        <li>Snack and water ready — hungry or thirsty kids can't focus</li>
        <li>15 minutes of free play immediately after school before starting</li>
      </ul>

      <h2>Designing the Homework Reward Chart</h2>
      <p>Create a simple chart with two columns: <strong>Homework done</strong> and <strong>No complaining</strong>. Track it weekly. After 5 successful days, the child chooses a family activity.</p>

      <h2>Breaking It Into Chunks</h2>
      <p>For children who get overwhelmed, use the Pomodoro technique: 15 minutes of focused work, 5-minute break, repeat.</p>

      <h2>Long-Term: Building the Homework Habit</h2>
      <p>The goal is for homework to become automatic — just something that happens at 4pm every day, no negotiation needed. Most families reach this point within 6–8 weeks of consistent routine.</p>
    `
  },

  {
    id: 'troubleshooting-charts',
    category: 'Behavior', category_es: 'Comportamiento',
    emoji: '😤',
    title: 'When Reward Charts Don\'t Work: Troubleshooting Guide',
    title_es: 'Cuando los Charts no Funcionan: Guía de Soluciones',
    summary: 'Common mistakes parents make and how to adjust your approach for better results.',
    summary_es: 'Errores comunes que cometen los padres y cómo ajustar tu enfoque para obtener mejores resultados.',
    date: 'Febrero 2025',
    readTime: '8 min',
    content_es: `
      <p>Configuraste un chart de recompensas. Tu hijo estaba emocionado los primeros dos días. Ahora ha perdido completamente el interés. ¿Te suena? No estás solo — y el chart no es el culpable. Hay razones específicas y solucionables por las que los charts pierden su eficacia.</p>

      <h2>Problema 1: Demasiados Comportamientos a la Vez</h2>
      <p><strong>Síntoma:</strong> El chart tiene 8-10 elementos, el niño se siente superado y deja de intentarlo.</p>
      <p><strong>Solución:</strong> Reduce a 2-3 comportamientos como máximo. Elige los más importantes ahora mismo. Añade más solo cuando los primeros sean hábitos establecidos (normalmente 4-6 semanas).</p>

      <h2>Problema 2: La Recompensa Está Demasiado Lejos</h2>
      <p><strong>Síntoma:</strong> El niño necesita llenar un chart entero durante 30 días antes de recibir una recompensa. Abandona al día 5.</p>
      <p><strong>Solución:</strong> Crea ciclos más cortos. Una semana es el máximo para niños menores de 8 años. Para los más pequeños, una recompensa después de 3-5 momentos exitosos funciona mejor.</p>

      <h2>Problema 3: El Chart es Demasiado Difícil</h2>
      <p><strong>Solución:</strong> Baja el listón — al menos al principio. Un niño debería estar ganando pegatinas el 70-80% de las veces. Construye la confianza primero con objetivos más fáciles, luego sube el listón gradualmente.</p>

      <h2>Problema 4: Seguimiento Inconsistente</h2>
      <p><strong>Solución:</strong> La consistencia lo es todo. Establece un momento específico cada día (justo después de la tarea, o a la hora de dormir) cuando ambos se sientan con el chart. Hazlo un ritual.</p>

      <h2>Problema 5: Tipo de Recompensa Equivocado</h2>
      <p><strong>Solución:</strong> Deja que el niño elija sus propias recompensas. Para muchos niños, las experiencias (elegir la película, quedarse despierto 30 minutos más, una salida especial) son más motivadoras que los juguetes. Actualiza las recompensas cada pocas semanas para que no pierdan atractivo.</p>

      <h2>Problema 6: Usar el Chart de Forma Punitiva</h2>
      <p><strong>Solución:</strong> Nunca quites pegatinas ganadas. El chart es solo una herramienta positiva. El mal comportamiento debe tener su propia consecuencia separada.</p>

      <h2>Empezar de Nuevo</h2>
      <p>Si un chart ha fracasado completamente, no tengas miedo de empezar de cero con uno nuevo. Llámalo "Chart Versión 2.0" e involucra a tu hijo en su diseño. Los niños que co-crean el sistema tienen un nivel de compromiso drásticamente mayor.</p>
    `,
    content: `
      <p>You set up a beautiful reward chart. Your child was excited for the first two days. Now they've completely lost interest. Sound familiar? There are specific, fixable reasons charts lose their power.</p>

      <h2>Problem 1: Too Many Behaviors at Once</h2>
      <p><strong>Fix:</strong> Reduce to 2–3 behaviors maximum. Add more only after the first ones are established habits.</p>

      <h2>Problem 2: The Reward Is Too Far Away</h2>
      <p><strong>Fix:</strong> Create shorter cycles. A week is the maximum for children under 8.</p>

      <h2>Problem 3: The Chart Is Too Hard</h2>
      <p><strong>Fix:</strong> Lower the bar initially. A child should be earning stickers 70–80% of the time.</p>

      <h2>Problem 4: Inconsistent Follow-Through</h2>
      <p><strong>Fix:</strong> Consistency is everything. Set a specific time each day when you both sit down with the chart.</p>

      <h2>Problem 5: Wrong Type of Reward</h2>
      <p><strong>Fix:</strong> Let the child choose their own rewards. Experiences are often more motivating than toys.</p>

      <h2>Starting Over</h2>
      <p>If a chart has completely failed, start fresh with a new one and involve your child in designing it. Children who co-create the system have dramatically higher buy-in.</p>
    `
  },

  {
    id: 'sibling-systems',
    category: 'Multiple Kids', category_es: 'Varios Hijos',
    emoji: '👧👦',
    title: 'Fair Reward Systems for Siblings',
    title_es: 'Sistemas de Recompensas Justos para Hermanos',
    summary: 'How to create charts that motivate all your children without causing competition or jealousy.',
    summary_es: 'Cómo crear charts que motiven a todos tus hijos sin generar competencia ni celos.',
    date: 'Febrero 2025',
    readTime: '5 min',
    content_es: `
      <p>Gestionar charts de recompensas con varios hijos es uno de los desafíos más complicados de la crianza. Hazlos por separado y pasas el doble de tiempo. Hazlos juntos y la rivalidad puede arruinarlo todo. Así es como funciona para todos.</p>

      <h2>Charts Individuales, Objetivos Individuales</h2>
      <p>El principio más importante: cada hijo compite solo contra sí mismo, nunca contra un hermano. Un niño de 9 años y uno de 5 no pueden tener el mismo chart. Los charts individuales con tareas apropiadas para la edad evitan el resentimiento de la comparación injusta.</p>
      <p>Explícaselo a tus hijos: "Tu hermana tiene tareas diferentes porque es más pequeña. Tu chart es solo para ti."</p>

      <h2>El Chart del Equipo Familiar</h2>
      <p>Además de los charts individuales, crea un chart compartido con objetivos colectivos. Tareas que requieren cooperación:</p>
      <ul>
        <li>Todos en la mesa a cenar a tiempo — 1 punto del equipo</li>
        <li>Todos los juguetes recogidos antes de dormir — 1 punto</li>
        <li>Viaje en coche sin peleas — 1 punto</li>
      </ul>
      <p>Cuando el equipo gana suficientes puntos: una recompensa familiar que todos disfrutan (noche de pizza, un juego de mesa, una excursión). Esto construye cooperación en lugar de competencia.</p>

      <h2>Gestionando el "¡No es Justo!"</h2>
      <p>Cuando un hijo mayor dice "¡ella recibió una pegatina solo por cepillarse los dientes y yo tuve que hacer tres cosas!" — es un momento de aprendizaje. Explica que "justo" no significa "igual". Justo significa que cada uno recibe lo que necesita.</p>

      <h2>El Gran Objetivo</h2>
      <p>Los hermanos que crecen con sistemas de recompensas bien gestionados aprenden algo valioso: que el esfuerzo se recompensa, que la justicia no es el tratamiento idéntico, y que el trabajo en equipo crea victorias compartidas.</p>
    `,
    content: `
      <p>Managing reward charts with multiple children is one of parenting's trickier challenges. Here's how to make it work for everyone.</p>

      <h2>Individual Charts, Individual Goals</h2>
      <p>Each child competes only against themselves, never against a sibling. Individual charts with age-appropriate tasks prevent the resentment of unfair comparison.</p>

      <h2>The Family Team Chart</h2>
      <p>Create a shared family team chart with collective goals that require cooperation. When the team earns enough points: a family reward everyone enjoys.</p>

      <h2>Handling "That's Not Fair!"</h2>
      <p>Explain that "fair" doesn't mean "the same." Fair means everyone gets what they need. A 4-year-old needs different things than a 9-year-old.</p>

      <h2>Let Them Help Each Other</h2>
      <p>Consider adding bonus points when one child helps a sibling succeed. This shifts the dynamic from competition to collaboration.</p>
    `
  },

  // ── ACTIVIDADES & CREATIVIDAD ──

  {
    id: 'colorear-desarrollo',
    category: 'Art & Creativity', category_es: 'Arte y Creatividad',
    emoji: '🎨',
    title: 'Why Coloring Is Good for Kids: 7 Proven Benefits',
    title_es: 'Por Qué Colorear es Bueno para los Niños: 7 Beneficios Comprobados',
    summary: 'Coloring is far more than entertainment — it develops fine motor skills, concentration, creativity and emotional wellbeing.',
    summary_es: 'Colorear es mucho más que entretenimiento — desarrolla la motricidad fina, la concentración, la creatividad y el bienestar emocional.',
    date: 'Mayo 2025',
    readTime: '6 min',
    content_es: `
      <p>Colorear es mucho más que una actividad de entretenimiento para los niños. Los expertos en desarrollo infantil confirman que esta práctica aporta beneficios reales y medibles que acompañan al niño durante toda su etapa de crecimiento.</p>

      <h2>1. Fortalece la Motricidad Fina</h2>
      <p>Al colorear, los niños practican el control del lápiz, el crayón o el rotulador, lo que desarrolla la musculatura de los dedos y la muñeca. Este desarrollo es esencial para una habilidad más compleja que viene después: la escritura. Los niños que colorean con regularidad tienden a aprender a escribir con más facilidad y precisión.</p>

      <h2>2. Mejora la Concentración</h2>
      <p>Completar una lámina para colorear requiere que el niño mantenga el foco durante un período sostenido de tiempo. Esta práctica entrena la capacidad de atención de forma natural y lúdica. Con el tiempo, los niños transfieren esta habilidad a otras actividades, como la lectura y las matemáticas.</p>

      <h2>3. Enseña el Respeto por los Límites</h2>
      <p>Intentar "no salirse de las líneas" enseña a los niños a respetar límites y a trabajar con precisión. Aunque la perfección no es el objetivo, el esfuerzo consciente de mantenerse dentro del contorno desarrolla el control voluntario de los movimientos, una habilidad cognitiva y motriz fundamental.</p>

      <h2>4. Estimula la Creatividad</h2>
      <p>¿Un elefante puede ser morado? ¿El cielo puede ser verde? En el papel de colorear, todo es posible. Elegir los colores, decidir cómo aplicarlos y crear combinaciones únicas estimula el pensamiento creativo y la imaginación. Los niños aprenden que no existe una única respuesta correcta.</p>

      <h2>5. Facilita la Expresión Emocional</h2>
      <p>Los colores que un niño elige al colorear pueden reflejar su estado emocional. Los psicólogos infantiles utilizan el dibujo y el coloreado como herramientas terapéuticas porque permiten que los niños expresen sentimientos que todavía no pueden verbalizar. Colorear puede ser una actividad relajante y un canal de expresión saludable.</p>

      <h2>6. Desarrolla el Sentido del Logro</h2>
      <p>Terminar una lámina produce una satisfacción genuina en los niños. Ver el resultado de su trabajo — algo que estaba vacío y ahora está lleno de color — genera autoconfianza y motivación para seguir creando. Esta experiencia de "yo lo hice" es poderosa para el desarrollo de la autoestima.</p>

      <h2>7. Reduce la Ansiedad y el Estrés</h2>
      <p>Al igual que el mindfulness para adultos, colorear tiene un efecto calmante en los niños. El movimiento rítmico del lápiz o crayón, combinado con la concentración en la tarea, reduce los niveles de cortisol y ayuda a los niños a regular sus emociones. Es una herramienta especialmente útil antes de dormir o después de una situación estresante.</p>

      <h2>¿Con Qué Frecuencia Deben Colorear?</h2>
      <p>Los expertos recomiendan incorporar el coloreado en la rutina al menos tres veces por semana, con sesiones de 15 a 30 minutos según la edad. Para niños de 2 a 4 años, diseños simples con pocos elementos. A partir de los 5 años, láminas más detalladas, mandalas y escenas con personajes. Lo más importante es que sea una actividad libre de presión: el proceso importa más que el resultado.</p>
    `,
    content: `
      <p>Coloring is far more than entertainment. Child development experts confirm that this practice provides real, measurable benefits that accompany children throughout their growth stage.</p>

      <h2>1. Strengthens Fine Motor Skills</h2>
      <p>Coloring develops the muscles of the fingers and wrist, which is essential for a more complex skill that comes later: writing. Children who color regularly tend to learn to write more easily and accurately.</p>

      <h2>2. Improves Concentration</h2>
      <p>Completing a coloring page requires the child to maintain focus for a sustained period of time. This naturally trains attention capacity in a playful way.</p>

      <h2>3. Stimulates Creativity</h2>
      <p>Can an elephant be purple? Can the sky be green? On the coloring page, anything is possible. Choosing colors and creating unique combinations stimulates creative thinking and imagination.</p>

      <h2>4. Facilitates Emotional Expression</h2>
      <p>Child psychologists use drawing and coloring as therapeutic tools because they allow children to express feelings they cannot yet verbalize.</p>

      <h2>5. Develops a Sense of Achievement</h2>
      <p>Finishing a page produces genuine satisfaction in children. Seeing the result of their work builds self-confidence and motivation to keep creating.</p>

      <h2>6. Reduces Anxiety and Stress</h2>
      <p>Like mindfulness for adults, coloring has a calming effect on children. The rhythmic movement of the pencil or crayon reduces cortisol levels and helps children regulate their emotions.</p>

      <h2>How Often Should They Color?</h2>
      <p>Experts recommend incorporating coloring into the routine at least three times a week, with sessions of 15 to 30 minutes depending on age. The most important thing is that it is a pressure-free activity: the process matters more than the result.</p>
    `
  },

  {
    id: 'actividades-casa',
    category: 'Activities', category_es: 'Actividades',
    emoji: '🏠',
    title: '10 Creative Activities to Do at Home with Kids',
    title_es: '10 Actividades Creativas para Hacer en Casa con Niños',
    summary: 'Keep kids engaged and learning all day with these 10 activities — no special materials needed.',
    summary_es: 'Mantén a los niños entretenidos y aprendiendo todo el día con estas 10 actividades sin materiales especiales.',
    date: 'Mayo 2025',
    readTime: '7 min',
    content_es: `
      <p>Tener niños en casa sin plan puede ser un desafío, pero también es una oportunidad de oro para conectar y estimular su desarrollo de formas que ninguna pantalla puede igualar. Estas 10 actividades no requieren materiales complicados ni mucho tiempo de preparación.</p>

      <h2>1. Slime Casero</h2>
      <p>Mezcla pegamento blanco con activador (solución de lentes de contacto o agua con bicarbonato) para crear slime. La textura es fascinante para los niños y el proceso es muy sencillo. Añade colorante alimentario para crear slime de colores. Esta actividad trabaja la motricidad fina y la química básica de forma lúdica.</p>

      <h2>2. Volcán de Bicarbonato</h2>
      <p>Construye un volcán con plastilina y dale forma. Llena el cráter con bicarbonato, añade colorante rojo, y vierte vinagre para la erupción. Es el experimento clásico que nunca falla y que introduce a los niños a reacciones químicas básicas de forma espectacular.</p>

      <h2>3. Teatro de Títeres</h2>
      <p>Usa calcetines viejos, rotuladores y restos de tela para crear personajes de títeres. Improvisa un teatro con una caja grande o con una sábana colgada entre dos sillas. Los niños inventan historias, practican el lenguaje y desarrollan su imaginación narrativa.</p>

      <h2>4. Jardín en Botes</h2>
      <p>Planta semillas de rábanos, lechugas o hierbas aromáticas en botes de yogur o latas lavadas. Colócalos en la ventana y establece una rutina de riego diario. Ver crecer las plantas propias genera responsabilidad, paciencia y conexión con la naturaleza.</p>

      <h2>5. Pintura con Materiales Naturales</h2>
      <p>Recoge hojas, flores y hierbas. Úsalos como sellos con pintura lavable, o simplemente estúmpelos sobre papel. El resultado es sorprendentemente bonito y el proceso conecta a los niños con el entorno natural.</p>

      <h2>6. Origami Fácil</h2>
      <p>El arte japonés del plegado de papel no requiere materiales especiales. Empieza con figuras simples: un barco, una rana, una mariposa. El origami desarrolla la concentración, la motricidad fina y la paciencia.</p>

      <h2>7. Cocina Juntos</h2>
      <p>Involucrar a los niños en la cocina les enseña matemáticas (medir cantidades), química (hornear) y la satisfacción de crear algo comestible. Empieza con recetas simples: galletas, pizza casera o muffins.</p>

      <h2>8. Construcción con Reciclaje</h2>
      <p>Guarda cajas de cereales, rollos de papel higiénico y botellas durante una semana. Luego da a los niños tiempo libre para construir lo que quieran: casas, robots, cohetes, ciudades. Esta actividad fomenta la creatividad y la resolución de problemas de forma natural.</p>

      <h2>9. Mini Olimpiadas en Casa</h2>
      <p>Diseña 5-8 pruebas: salto de longitud, equilibrio sobre una línea de cinta adhesiva, lanzamiento de calcetines a un cubo. Crea medallas con cartón y da una ceremonia de entrega al final. Es ejercicio físico disfrazado de juego.</p>

      <h2>10. Diario Ilustrado</h2>
      <p>Cada día, el niño dibuja una cosa que pasó y escribe (o dicta) una frase sobre ella. A final de mes, tienen un libro de su propia vida. Esta actividad combina escritura, dibujo, memoria y autoexpresión en una sola práctica.</p>
    `,
    content: `
      <p>Having kids at home without a plan can be a challenge, but it's also a golden opportunity. These 10 activities require no special materials and no long prep time.</p>

      <h2>1. Homemade Slime</h2>
      <p>Mix white glue with an activator to create slime. Add food coloring for colorful results. This activity works fine motor skills and basic chemistry in a playful way.</p>

      <h2>2. Baking Soda Volcano</h2>
      <p>Build a volcano with modeling clay, fill the crater with baking soda, add red food coloring, and pour in vinegar for the eruption. A classic experiment that introduces kids to acid-base reactions.</p>

      <h2>3. Puppet Theater</h2>
      <p>Use old socks, markers and fabric scraps to create puppet characters. Improvise a theater with a big box. Kids invent stories and develop narrative imagination.</p>

      <h2>4. Pot Garden</h2>
      <p>Plant seeds of radishes or herbs in yogurt containers. Place by the window and establish a daily watering routine. Watching their own plants grow builds responsibility and patience.</p>

      <h2>5. Easy Origami</h2>
      <p>Japanese paper folding requires no special materials. Start with simple figures: a boat, a frog, a butterfly. Origami develops concentration and fine motor skills.</p>

      <h2>6. Cook Together</h2>
      <p>Involving kids in cooking teaches mathematics (measuring), chemistry (baking) and the satisfaction of creating something edible. Start with simple recipes: cookies, homemade pizza or muffins.</p>

      <h2>7. Recycling Construction</h2>
      <p>Collect cereal boxes, toilet rolls and bottles. Give kids free time to build whatever they want: houses, robots, rockets. This activity fosters creativity and problem-solving naturally.</p>

      <h2>8. Illustrated Journal</h2>
      <p>Each day, the child draws one thing that happened and writes one sentence about it. At the end of the month, they have a book of their own life.</p>
    `
  },

  {
    id: 'experimentos-ninos',
    category: 'Science', category_es: 'Ciencia',
    emoji: '🔬',
    title: '5 Easy Science Experiments to Do at Home',
    title_es: '5 Experimentos de Ciencia Fáciles para Hacer en Casa',
    summary: 'Spectacular science experiments with everyday household items that teach real scientific concepts.',
    summary_es: 'Experimentos de ciencia espectaculares con materiales de casa que enseñan conceptos científicos reales.',
    date: 'Abril 2025',
    readTime: '7 min',
    content_es: `
      <p>La ciencia no necesita laboratorio. Con materiales que hay en cualquier casa, los niños pueden descubrir principios de química, física y biología de forma práctica y emocionante. Estos cinco experimentos son seguros, fáciles y producen resultados espectaculares.</p>

      <h2>1. Volcán de Bicarbonato y Vinagre</h2>
      <p><strong>Materiales:</strong> Bicarbonato de sodio, vinagre blanco, colorante alimentario rojo, un vaso.</p>
      <p>Pon tres cucharadas de bicarbonato en el vaso con unas gotas de colorante rojo. Vierte vinagre y observa la erupción. La reacción entre el ácido acético del vinagre y el bicarbonato produce dióxido de carbono, que crea las burbujas características. Una introducción perfecta a las reacciones ácido-base.</p>

      <h2>2. Arcoíris en un Vaso</h2>
      <p><strong>Materiales:</strong> Azúcar, agua, colorantes alimentarios (4 colores), vasos pequeños.</p>
      <p>Prepara soluciones de agua con diferente cantidad de azúcar: sin azúcar, 1, 2 y 3 cucharadas. Colorea cada solución de un color diferente. Añade las soluciones al vaso empezando por la más densa. Los colores no se mezclan porque tienen densidades distintas. Una forma visual e impactante de explicar la densidad.</p>

      <h2>3. Globo que se Infla Solo</h2>
      <p><strong>Materiales:</strong> Una botella de plástico, un globo, bicarbonato, vinagre.</p>
      <p>Pon vinagre en la botella (hasta la mitad). Mete bicarbonato dentro del globo. Coloca la boca del globo sobre la boca de la botella y levanta el globo para que el bicarbonato caiga. El CO2 producido infla el globo. Introduce gases, reacciones y presión de forma tangible.</p>

      <h2>4. Barquito de Jabón</h2>
      <p><strong>Materiales:</strong> Un trozo de cartón (5x3 cm), una bandeja con agua, una gota de jabón.</p>
      <p>Recorta un barquito con una muesca en la parte trasera. Colócalo sobre el agua. Pon una gota de jabón en la muesca. El barco avanzará solo — el jabón reduce la tensión superficial detrás del barco y la mayor tensión delante lo empuja hacia adelante. Una demostración espectacular de tensión superficial.</p>

      <h2>5. Cristales de Sal</h2>
      <p><strong>Materiales:</strong> Sal gruesa, agua caliente, un vaso, un hilo, un lápiz.</p>
      <p>Disuelve toda la sal posible en agua muy caliente. Ata un hilo a un lápiz y suspéndelo sobre el vaso para que quede sumergido. Deja en reposo 24-48 horas sin mover. Aparecerán cristales de sal creciendo en el hilo. Introduce la cristalización y las soluciones saturadas de forma visual.</p>

      <h2>Consejos para Experimentar en Casa</h2>
      <p>Protege siempre la superficie de trabajo con periódico o un mantel plástico. Involucra a los niños en todas las etapas: preparar los materiales, predecir qué va a pasar, observar el resultado y discutir por qué ocurrió. La conversación científica es tan valiosa como el experimento en sí. Anima a los niños a registrar sus observaciones en un "cuaderno de científico".</p>
    `,
    content: `
      <p>Science doesn't need a laboratory. With materials found in any home, children can discover principles of chemistry, physics, and biology in a practical and exciting way.</p>

      <h2>1. Baking Soda Volcano</h2>
      <p>Put three tablespoons of baking soda in a glass with red food coloring. Pour in vinegar and watch the eruption. The reaction between acetic acid and baking soda produces carbon dioxide. A perfect introduction to acid-base reactions.</p>

      <h2>2. Rainbow in a Glass</h2>
      <p>Prepare water solutions with different amounts of sugar (0, 1, 2, 3 tablespoons), each dyed a different color. Add from most dense to least dense — the colors don't mix because they have different densities.</p>

      <h2>3. Self-Inflating Balloon</h2>
      <p>Pour vinegar into a bottle. Load baking soda into a balloon. Seal the balloon over the bottle mouth and lift. The CO2 produced inflates the balloon.</p>

      <h2>4. Soap Boat</h2>
      <p>Cut a small cardboard boat with a notch at the back. Place it on water. Add a drop of soap to the notch. The boat moves forward as soap reduces surface tension behind it.</p>

      <h2>5. Salt Crystals</h2>
      <p>Dissolve as much salt as possible in very hot water. Hang a string into the solution from a pencil. Leave undisturbed for 24-48 hours. Salt crystals will grow on the string.</p>
    `
  },

  {
    id: 'manualidades-reciclaje',
    category: 'Crafts', category_es: 'Manualidades',
    emoji: '♻️',
    title: 'Creative Crafts with Recycled Materials',
    title_es: 'Manualidades Creativas con Materiales Reciclados',
    summary: 'Turn household waste into toys, instruments, and art projects — teaching kids that trash is a resource.',
    summary_es: 'Convierte los residuos del hogar en juguetes, instrumentos y obras de arte — enseñando a los niños que la basura es un recurso.',
    date: 'Abril 2025',
    readTime: '6 min',
    content_es: `
      <p>El reciclaje creativo enseña a los niños uno de los valores más importantes del siglo XXI: que los residuos son recursos. Con materiales que normalmente van a la basura, se pueden crear juguetes, instrumentos musicales, decoraciones y herramientas de aprendizaje únicas.</p>

      <h2>Por Qué Usar Material Reciclado en las Manualidades</h2>
      <p>Más allá del valor medioambiental, las manualidades con reciclaje desarrollan la creatividad de una forma que los kits comprados no pueden. Cuando no hay instrucciones ni piezas predefinidas, los niños tienen que imaginar, planificar y resolver problemas por sí mismos. El resultado siempre es único, y eso desarrolla el orgullo por la propia creación.</p>

      <h2>1. Títeres de Calcetín</h2>
      <p><strong>Necesitas:</strong> Calcetines sin pareja, botones, fieltro, pegamento de silicona.</p>
      <p>Mete la mano en el calcetín y marca dónde quedan los "ojos" y la "boca". Pega botones para los ojos, recorta y pega orejas, pelo o cuernos de fieltro. En 15 minutos tienes un personaje listo para el teatro. Los niños pueden crear familias enteras de personajes.</p>

      <h2>2. Terrario en Botella</h2>
      <p><strong>Necesitas:</strong> Botella de plástico grande (2 litros), tierra, musgo, piedras pequeñas, plantas pequeñas.</p>
      <p>Corta la botella por la mitad. En la parte inferior, pon primero piedras para el drenaje, luego tierra. Planta musgo o suculentas pequeñas. Coloca la parte superior como tapa. El terrario es casi autosuficiente en humedad e introduce ecología y ciclos del agua de forma práctica.</p>

      <h2>3. Instrumentos Musicales Caseros</h2>
      <p><strong>Maracas:</strong> Botellas de plástico llenas de arroz, selladas con cinta. Decora con papeles de colores.</p>
      <p><strong>Guitarra:</strong> Una caja de zapatos con gomas elásticas de diferentes grosores tensadas sobre la abertura. Cada goma produce un tono diferente.</p>
      <p><strong>Tambor:</strong> Latas de conserva con la parte superior cubierta por un globo estirado y fijado con una goma.</p>

      <h2>4. Robot de Cajas</h2>
      <p><strong>Necesitas:</strong> Cajas de cereales y zapatos, rollos de papel, tapas de botellas, cinta adhesiva, pintura.</p>
      <p>El cuerpo puede ser una caja de cereales grande. La cabeza, una caja pequeña. Los brazos, rollos de papel de cocina. Fíjalo todo con cinta y deja que los niños pinten y decoren su robot. Esta actividad puede ocupar toda una mañana.</p>

      <h2>5. Jardín de Semillas en Envases</h2>
      <p><strong>Necesitas:</strong> Botes de yogur o tetrabricks cortados, tierra, semillas de rábano o lechuga, rotuladores.</p>
      <p>Pinta y decora los botes para identificar qué hay plantado en cada uno. Siembra las semillas, riega cada día y observa el crecimiento. Cuando las plantas estén grandes, puedes trasplantarlas a una maceta mayor o al jardín.</p>

      <h2>El Rincón del Reciclaje Creativo</h2>
      <p>Dedica una caja en casa para guardar materiales de reciclaje: rollos, cajas, botes, retales, tapas... Los niños aprenderán a ver el potencial creativo en cada objeto antes de tirarlo. Ese cambio de perspectiva — de "basura" a "recurso" — es una de las mentalidades más valiosas que pueden desarrollar.</p>
    `,
    content: `
      <p>Creative recycling teaches children one of the most important values of the 21st century: that waste is a resource. With materials that normally go in the bin, you can create unique toys, musical instruments and art projects.</p>

      <h2>1. Sock Puppets</h2>
      <p>Use mismatched socks, buttons, felt and glue. Put your hand in the sock, mark where the eyes and mouth go, and glue on features. In 15 minutes you have a character ready for the puppet theater.</p>

      <h2>2. Bottle Terrarium</h2>
      <p>Cut a large plastic bottle in half. Add stones for drainage, then soil, then small plants or moss. Use the top as a lid. The terrarium is nearly self-sufficient in moisture.</p>

      <h2>3. Homemade Musical Instruments</h2>
      <p>Maracas from rice-filled bottles, a guitar from a shoebox with rubber bands, a drum from a tin can with a stretched balloon as the drum head.</p>

      <h2>4. Box Robot</h2>
      <p>Cereal boxes and cardboard rolls become a full robot with a little tape and paint. This activity can fill an entire rainy morning.</p>

      <h2>The Creative Recycling Corner</h2>
      <p>Dedicate a box at home to storing recyclable materials. Children will learn to see the creative potential in every object before throwing it away.</p>
    `
  },

  {
    id: 'juego-aprendizaje',
    category: 'Development', category_es: 'Desarrollo',
    emoji: '🧩',
    title: 'Free Play: The Most Powerful Learning Tool',
    title_es: 'El Juego Libre: La Herramienta de Aprendizaje más Poderosa',
    summary: 'Neuroscientists agree: unstructured free play is the most important learning activity for children. Here\'s why — and how to protect it.',
    summary_es: 'Los neurocientíficos lo confirman: el juego libre no estructurado es la actividad de aprendizaje más importante para los niños. Por qué — y cómo protegerlo.',
    date: 'Marzo 2025',
    readTime: '7 min',
    content_es: `
      <p>En una era dominada por apps educativas y actividades estructuradas, el juego libre — sin instrucciones, sin pantalla, sin objetivo definido — se ha convertido en una rareza. Y sin embargo, los neurocientíficos y psicólogos del desarrollo afirman que es el mejor método de aprendizaje que existe para los niños.</p>

      <h2>Qué es el Juego Libre</h2>
      <p>El juego libre es cualquier actividad que el niño elige, controla y dirige por sí mismo, sin que un adulto guíe el proceso. Puede ser construir con bloques sin instrucciones, inventar juegos de rol, explorar el jardín o simplemente correr sin ningún objetivo. La clave es que el niño decide qué, cómo y cuándo.</p>

      <h2>Lo que el Cerebro Aprende Jugando</h2>
      <p>Durante el juego libre, el cerebro infantil trabaja a un nivel que rara vez alcanza en actividades dirigidas. Los niños desarrollan:</p>
      <ul>
        <li><strong>Resolución de problemas:</strong> "El castillo se cae, ¿cómo lo hago más estable?"</li>
        <li><strong>Regulación emocional:</strong> Gestionar la frustración cuando algo no funciona como querían</li>
        <li><strong>Creatividad:</strong> Inventar reglas, personajes, mundos y soluciones originales</li>
        <li><strong>Habilidades sociales:</strong> Negociar, ceder, liderar, cooperar con otros niños</li>
        <li><strong>Automotivación:</strong> Perseverar en una tarea porque ellos han decidido hacerla</li>
      </ul>

      <h2>El Juego de Rol: Un Laboratorio Social</h2>
      <p>Cuando los niños juegan a "médicos", "casitas" o "superhéroes", están haciendo algo cognitivamente sofisticado: toman la perspectiva de personajes distintos a ellos, practican vocabulario emocional, resuelven conflictos imaginarios y experimentan con roles sociales en un entorno seguro. Es un ensayo para la vida real.</p>

      <h2>El Aburrimiento es el Punto de Partida</h2>
      <p>Muchos padres sienten el impulso de llenar cada momento de aburrimiento con actividades. Pero el aburrimiento es el estado previo al juego creativo. Cuando un niño dice "me aburro", su cerebro está buscando algo que hacer por sí mismo. Si siempre intervenimos, impedimos que desarrollen esa capacidad de auto-entretenimiento y creatividad.</p>
      <p>La investigadora Sandi Mann describe el aburrimiento como "la sala de espera de la creatividad". Dale a tu hijo 20 minutos sin sugerencias. Probablemente descubras algo que nunca habrías imaginado.</p>

      <h2>Cómo Fomentar el Juego Libre en Casa</h2>
      <ul>
        <li>Reserva bloques de tiempo sin actividad programada (1-2 horas mínimo)</li>
        <li>Ten materiales abiertos disponibles: bloques, arcilla, papel, cajas, telas</li>
        <li>Resiste el impulso de resolver los conflictos antes de que ellos lo intenten</li>
        <li>Di "sí" más: sí a ensuciarse, sí a desmontar juguetes, sí a construir fuertes con almohadas</li>
        <li>Únete cuando te inviten, pero sin tomar el control del juego</li>
      </ul>

      <h2>Cuánto Tiempo de Juego Libre es Suficiente</h2>
      <p>La Academia Americana de Pediatría recomienda al menos 60 minutos de actividad física al día para niños en edad escolar, incluyendo tiempo de juego libre no estructurado. Para niños menores de 6 años, el juego libre debería ser la actividad principal de su día. La infancia tiene prisa; el tiempo de juego sin estructura no se recupera.</p>
    `,
    content: `
      <p>In an era dominated by educational apps and structured activities, free play — without instructions, without a screen, without a defined goal — has become a rarity. And yet, neuroscientists and developmental psychologists say it is the best learning method that exists for children.</p>

      <h2>What Is Free Play</h2>
      <p>Free play is any activity that the child chooses, controls and directs themselves, without an adult guiding the process. The key is that the child decides what, how and when.</p>

      <h2>What the Brain Learns While Playing</h2>
      <ul>
        <li><strong>Problem solving:</strong> "The castle keeps falling — how do I make it more stable?"</li>
        <li><strong>Emotional regulation:</strong> Managing frustration when things don't work as planned</li>
        <li><strong>Creativity:</strong> Inventing rules, characters, worlds and original solutions</li>
        <li><strong>Social skills:</strong> Negotiating, yielding, leading, cooperating with other children</li>
        <li><strong>Self-motivation:</strong> Persevering in a task because they decided to do it</li>
      </ul>

      <h2>Boredom Is the Starting Point</h2>
      <p>Many parents feel the urge to fill every moment of boredom with activities. But boredom is the state before creative play. When a child says "I'm bored," their brain is looking for something to do on its own.</p>

      <h2>How to Encourage Free Play at Home</h2>
      <ul>
        <li>Reserve blocks of time with no scheduled activity (at least 1-2 hours)</li>
        <li>Have open-ended materials available: blocks, clay, paper, boxes, fabric</li>
        <li>Resist the urge to solve conflicts before they try</li>
        <li>Say "yes" more: yes to getting dirty, yes to taking apart toys, yes to building forts</li>
      </ul>
    `
  },

  {
    id: 'musica-ninos',
    category: 'Music', category_es: 'Música',
    emoji: '🎵',
    title: 'Music and Child Development: Why Every Child Should Learn Music',
    title_es: 'Música y Desarrollo Infantil: Por Qué Todos los Niños Deberían Aprender Música',
    summary: 'Music activates every area of the brain simultaneously. The research on its benefits for children is extraordinary.',
    summary_es: 'La música activa todas las áreas del cerebro simultáneamente. La investigación sobre sus beneficios para los niños es extraordinaria.',
    date: 'Marzo 2025',
    readTime: '6 min',
    content_es: `
      <p>La música es el único estímulo conocido que activa todas las áreas del cerebro simultáneamente. Científicos de instituciones como el MIT y Oxford han documentado durante décadas los beneficios del aprendizaje musical en el desarrollo infantil. Y lo mejor: no hace falta un piano ni un profesor para empezar.</p>

      <h2>Qué Hace la Música en el Cerebro</h2>
      <p>Cuando un niño escucha música, su corteza auditiva, motora, visual, límbica y prefrontal trabajan al unísono. Cuando toca un instrumento o canta, este efecto se multiplica: la música requiere que el cerebro coordine la percepción, el movimiento, la memoria y la emoción al mismo tiempo. Esta "gimnasia cerebral" tiene efectos medibles en el desarrollo cognitivo general.</p>

      <h2>Beneficios Comprobados del Aprendizaje Musical</h2>
      <ul>
        <li><strong>Lenguaje y lectura:</strong> Los niños con formación musical reconocen los patrones del lenguaje con mayor facilidad. El ritmo musical y el ritmo del lenguaje comparten los mismos circuitos neurales.</li>
        <li><strong>Matemáticas:</strong> La música es matemática aplicada: fracciones (el tiempo), secuencias (melodía), patrones (ritmo). Los niños con educación musical obtienen mejores resultados en matemáticas en promedio.</li>
        <li><strong>Memoria:</strong> Memorizar melodías y letras entrena la memoria de trabajo, fundamental para el aprendizaje académico.</li>
        <li><strong>Disciplina y perseverancia:</strong> Aprender un instrumento enseña que la maestría requiere práctica consistente.</li>
        <li><strong>Autoexpresión:</strong> La música ofrece un canal de expresión emocional que no requiere palabras.</li>
      </ul>

      <h2>No Necesitas un Instrumento para Empezar</h2>
      <p>El primer instrumento de todo niño es el cuerpo. Antes de comprar nada, explora:</p>
      <ul>
        <li><strong>Palmadas y percusión corporal:</strong> Palmas, rodillas, pecho, pies — todo el cuerpo puede hacer ritmo</li>
        <li><strong>La voz:</strong> Cantar en casa, con frecuencia y sin vergüenza, es la base de toda educación musical</li>
        <li><strong>Instrumentos caseros:</strong> Maracas con botellas de arroz, tambores con latas, xilófonos con vasos de agua</li>
      </ul>

      <h2>La Edad Ideal para Empezar</h2>
      <p>No existe una edad ideal: existe una adecuada para cada instrumento. El oído musical se forma desde el nacimiento. A los 3-4 años, la percusión y el canto son perfectos. De los 5-6 en adelante, el piano o la guitarra son accesibles. Lo más importante no es el instrumento: es la exposición temprana a la música de calidad, el movimiento rítmico y el canto.</p>

      <h2>Cómo Integrar la Música en el Día a Día</h2>
      <ul>
        <li>Canta con tus hijos: en el coche, en el baño, mientras cocinas</li>
        <li>Pon música variada en casa: clásica, jazz, flamenco — no solo música infantil</li>
        <li>Baila juntos con regularidad — el movimiento refuerza la percepción rítmica</li>
        <li>Asiste a conciertos en vivo, incluso gratuitos al aire libre</li>
        <li>Lleva a tus hijos a percibir los sonidos del entorno: ¿qué ritmo hacen las ruedas del tren? ¿qué melodía hace la lluvia?</li>
      </ul>

      <h2>Recursos Gratuitos para Empezar</h2>
      <p>YouTube ofrece miles de clases de iniciación musical para niños. Busca tutoriales de percusión corporal, clases de piano para principiantes o métodos de solfeo visual. Muchas bibliotecas ofrecen talleres de música gratuitos. El coste de inicio en la educación musical puede ser cero — lo que requiere es tiempo y constancia.</p>
    `,
    content: `
      <p>Music is the only known stimulus that activates all areas of the brain simultaneously. Scientists have documented for decades the benefits of musical learning in child development. And the best part: you don't need a piano or a teacher to start.</p>

      <h2>What Music Does to the Brain</h2>
      <p>When a child listens to music, their auditory, motor, visual, limbic and prefrontal cortex all work in unison. When they play an instrument or sing, this effect multiplies: music requires the brain to coordinate perception, movement, memory and emotion simultaneously.</p>

      <h2>Proven Benefits of Musical Learning</h2>
      <ul>
        <li><strong>Language and reading:</strong> Children with musical training recognize language patterns more easily</li>
        <li><strong>Mathematics:</strong> Music is applied mathematics: fractions (time), sequences (melody), patterns (rhythm)</li>
        <li><strong>Memory:</strong> Memorizing melodies and lyrics trains working memory</li>
        <li><strong>Discipline and perseverance:</strong> Learning an instrument teaches that mastery requires consistent practice</li>
      </ul>

      <h2>You Don't Need an Instrument to Start</h2>
      <ul>
        <li>Body percussion: claps, knees, chest, feet — the whole body can make rhythm</li>
        <li>The voice: singing at home frequently is the foundation of all musical education</li>
        <li>Homemade instruments: rice-bottle maracas, tin-can drums, water-glass xylophones</li>
      </ul>

      <h2>How to Integrate Music into Daily Life</h2>
      <ul>
        <li>Sing with your children: in the car, in the bathroom, while cooking</li>
        <li>Play varied music at home: classical, jazz, world music — not just children's music</li>
        <li>Dance together regularly — movement reinforces rhythmic perception</li>
      </ul>
    `
  },

  // ── JUEGOS Y CUENTOS ──

  {
    id: 'juegos-mentales-ninos',
    category: 'Brain Games', category_es: 'Juegos Mentales',
    emoji: '🧠',
    title: '10 Free Brain Games for Kids: Memory, Logic and Focus',
    title_es: '10 Juegos Mentales Gratis para Niños: Memoria, Lógica y Atención',
    summary: 'Which skills does each brain game train, how long to play, and how to choose the right level for ages 3 to 12.',
    summary_es: 'Qué habilidad entrena cada juego mental, cuánto tiempo jugar y cómo elegir el nivel correcto de 3 a 12 años.',
    date: 'Noviembre 2026',
    readTime: '6 min',
    featured: false,
    content_es: `
      <p>Los juegos mentales son una forma divertida de entrenar habilidades que los niños usan todos los días en la escuela: recordar instrucciones, encontrar patrones, concentrarse y resolver problemas. Lo mejor: bastan 10 minutos al día.</p>

      <h2>Qué entrena cada juego</h2>
      <ul>
        <li><strong>🃏 Memorama:</strong> memoria de trabajo. Recordar dónde estaba cada carta es la misma habilidad que recordar los pasos de una tarea.</li>
        <li><strong>🔁 ¿Qué sigue?:</strong> razonamiento lógico. Descubrir patrones es la base de las matemáticas.</li>
        <li><strong>🧩 Sudoku infantil:</strong> pensamiento ordenado y paciencia. Empieza con 4×4 y frutas en lugar de números.</li>
        <li><strong>🎵 Simón dice:</strong> atención y memoria de secuencias.</li>
        <li><strong>👀 ¿Qué falta?:</strong> memoria visual y observación.</li>
        <li><strong>⚡ Cálculo rápido:</strong> agilidad con sumas, restas y tablas.</li>
        <li><strong>🎈 Palabra escondida:</strong> ortografía y vocabulario, con pista en dibujo.</li>
        <li><strong>🔍 Encuentra al intruso:</strong> clasificar y explicar por qué algo no pertenece.</li>
        <li><strong>🎨 Une los colores:</strong> planear antes de actuar: cada línea afecta a las demás.</li>
        <li><strong>🔷 Arma la figura:</strong> razonamiento espacial: girar piezas en la mente.</li>
      </ul>

      <h2>¿Qué nivel elegir?</h2>
      <p>Una buena regla: el nivel correcto es el que tu peque termina con algo de esfuerzo, pero sin frustrarse. Si gana 3 estrellas fácilmente, sube de nivel; si no logra terminar, baja uno. En ChartKids cada juego tiene <strong>5 niveles: Fácil, Medio, Difícil, Experto y Maestro</strong> (los dos últimos se abren al ganar estrellas), y las estrellas ayudan a ver el progreso.</p>

      <h2>Consejos para que funcione</h2>
      <ul>
        <li><strong>Poco y seguido:</strong> 10 a 15 minutos al día valen más que una hora el fin de semana.</li>
        <li><strong>Pregunta "¿cómo lo pensaste?":</strong> explicar su estrategia refuerza lo aprendido.</li>
        <li><strong>Celebra el esfuerzo,</strong> no solo el resultado.</li>
        <li><strong>Combina pantalla y papel:</strong> los sudokus, "¿Qué sigue?" y "Encuentra el intruso" también existen como fichas para imprimir.</li>
      </ul>

      <p>👉 <a href="/juegos.html">Prueba los 10 juegos mentales gratis</a> o <a href="/sudoku.html">imprime sudokus para niños</a>.</p>
    `,
    content: `
      <p>Brain games are a fun way to train skills kids use every day at school: remembering instructions, spotting patterns, focusing and solving problems. Best of all: 10 minutes a day is enough.</p>

      <h2>What each game trains</h2>
      <ul>
        <li><strong>🃏 Memory:</strong> working memory, the same skill used to remember the steps of a task.</li>
        <li><strong>🔁 What comes next?:</strong> logical reasoning. Spotting patterns is the basis of math.</li>
        <li><strong>🧩 Kids Sudoku:</strong> orderly thinking and patience. Start with 4×4 and fruit instead of numbers.</li>
        <li><strong>🎵 Simon says:</strong> attention and sequence memory.</li>
        <li><strong>👀 What's missing?:</strong> visual memory and observation.</li>
        <li><strong>⚡ Quick math:</strong> speed with addition, subtraction and times tables.</li>
        <li><strong>🎈 Hidden word:</strong> spelling and vocabulary, with a picture hint.</li>
        <li><strong>🔍 Odd one out:</strong> classifying and explaining why something doesn't belong.</li>
        <li><strong>🎨 Link the colors:</strong> planning ahead: every line affects the others.</li>
        <li><strong>🔷 Build the shape:</strong> spatial reasoning: turning pieces in your head.</li>
      </ul>

      <h2>Which level?</h2>
      <p>A good rule: the right level is the one your kid finishes with some effort but without frustration. Three easy stars? Move up. Can't finish? Go down one. Every ChartKids game has <strong>5 levels: Easy, Medium, Hard, Expert and Master</strong> (the last two unlock with stars), and the stars show progress.</p>

      <h2>Tips that work</h2>
      <ul>
        <li><strong>Little and often:</strong> 10–15 minutes a day beats an hour on the weekend.</li>
        <li><strong>Ask "how did you figure it out?":</strong> explaining a strategy reinforces it.</li>
        <li><strong>Praise the effort,</strong> not just the result.</li>
        <li><strong>Mix screen and paper:</strong> sudokus, "What comes next?" and "Odd one out" also come as printable sheets.</li>
      </ul>

      <p>👉 <a href="/juegos.html">Try the 10 free brain games</a> or <a href="/sudoku.html">print sudokus for kids</a>.</p>
    `
  },

  {
    id: 'cuentos-para-dormir-ia',
    category: 'Stories', category_es: 'Cuentos',
    emoji: '📖',
    title: 'Personalized Bedtime Stories: Why They Help Kids (and How to Make One)',
    title_es: 'Cuentos para Dormir Personalizados: Por Qué Ayudan (y Cómo Crear Uno)',
    summary: 'Stories where your kid is the hero build reading habits, vocabulary and calm bedtimes. How to create one in seconds.',
    summary_es: 'Los cuentos donde tu peque es el héroe crean hábito de lectura, vocabulario y noches tranquilas. Cómo crear uno en segundos.',
    date: 'Noviembre 2026',
    readTime: '5 min',
    featured: false,
    content_es: `
      <p>Leer un cuento antes de dormir es uno de los hábitos más valiosos de la infancia: amplía el vocabulario, mejora la atención y crea un momento de calma y cercanía. Cuando el protagonista es tu propio hijo o hija, el efecto se multiplica.</p>

      <h2>Por qué funcionan los cuentos personalizados</h2>
      <ul>
        <li><strong>Más atención:</strong> los niños escuchan con más interés cuando el cuento habla de ellos.</li>
        <li><strong>Refuerzan hábitos:</strong> si el héroe del cuento se lava los dientes o comparte, tu peque quiere imitarlo.</li>
        <li><strong>Lecciones sin sermones:</strong> el valor (ser valiente, decir la verdad) se aprende con lo que pasa en la historia.</li>
        <li><strong>Rutina de sueño:</strong> un cuento corto y tranquilo ayuda a pasar del juego al descanso.</li>
      </ul>

      <h2>Cómo crear uno en segundos</h2>
      <ol>
        <li>Entra a <a href="/historias.html">Crea tu historia</a>.</li>
        <li>Escribe el nombre y la edad, elige un compañero de aventura (un dragón, un perrito…) y un lugar.</li>
        <li>Si quieres, elige una lección: compartir, ser valiente, dormir temprano.</li>
        <li>La IA escribe el cuento y lo <strong>lee en voz alta</strong>, resaltando cada frase para seguir la lectura.</li>
      </ol>

      <h2>Consejos</h2>
      <ul>
        <li>Elige "corto" (1 minuto) para los más pequeños y "mediano" (3 minutos) desde los 6 años.</li>
        <li>Pausa y pregunta: "¿Qué crees que pasará?". Predecir mejora la comprensión.</li>
        <li>¿Ya tienes un cuento favorito? Pégalo o sube el PDF en el <strong>lector de cuentos</strong> y escúchalo en voz alta.</li>
      </ul>

      <p>👉 <a href="/historias.html">Crea un cuento con tu peque como protagonista</a>.</p>
    `,
    content: `
      <p>Reading a story at bedtime is one of the most valuable childhood habits: it grows vocabulary, improves attention and creates a calm, close moment. When the hero is your own child, the effect multiplies.</p>

      <h2>Why personalized stories work</h2>
      <ul>
        <li><strong>More attention:</strong> kids listen more closely when the story is about them.</li>
        <li><strong>They build habits:</strong> if the hero brushes their teeth or shares, your kid wants to copy them.</li>
        <li><strong>Lessons without lectures:</strong> values like bravery or honesty are learned through what happens.</li>
        <li><strong>Sleep routine:</strong> a short, calm story helps move from play to rest.</li>
      </ul>

      <h2>How to make one in seconds</h2>
      <ol>
        <li>Go to <a href="/historias.html">Make your story</a>.</li>
        <li>Write the name and age, pick an adventure buddy (a dragon, a puppy…) and a place.</li>
        <li>Optionally pick a lesson: sharing, being brave, going to bed early.</li>
        <li>AI writes the story and <strong>reads it aloud</strong>, highlighting each sentence so kids can follow along.</li>
      </ol>

      <h2>Tips</h2>
      <ul>
        <li>Choose "short" (1 minute) for little ones and "medium" (3 minutes) from age 6.</li>
        <li>Pause and ask: "What do you think will happen?". Predicting improves comprehension.</li>
        <li>Have a favorite story already? Paste it or upload the PDF in the <strong>story reader</strong> and listen to it aloud.</li>
      </ul>

      <p>👉 <a href="/historias.html">Create a story starring your kid</a>.</p>
    `
  },

  {
    id: 'tareas-del-hogar-por-edad',
    category: 'Reward Charts', category_es: 'Charts de Recompensas',
    emoji: '🧹',
    title: 'Chores by Age: What Kids Can Do from 3 to 12',
    title_es: 'Tareas del Hogar por Edad: Qué Pueden Hacer los Niños de 3 a 12 Años',
    summary: 'A simple list of age-appropriate chores, how to teach them step by step and how to turn them into a weekly chart.',
    summary_es: 'Una lista sencilla de tareas adecuadas para cada edad, cómo enseñarlas paso a paso y cómo convertirlas en un chart semanal.',
    date: 'Noviembre 2026',
    readTime: '6 min',
    featured: false,
    content_es: `
      <p>Ayudar en casa enseña responsabilidad, organización y la sensación de "yo puedo". La clave es elegir tareas que tu peque <strong>sí pueda lograr</strong> a su edad, para que termine con orgullo y no con frustración.</p>

      <h2>De 3 a 5 años</h2>
      <ul>
        <li>Guardar sus juguetes en una caja</li>
        <li>Poner la ropa sucia en el cesto</li>
        <li>Llevar su plato a la cocina</li>
        <li>Ayudar a poner las servilletas en la mesa</li>
        <li>Dar de comer a la mascota (con ayuda)</li>
        <li>Lavarse los dientes y las manos solito</li>
      </ul>

      <h2>De 6 a 8 años</h2>
      <ul>
        <li>Tender su cama</li>
        <li>Preparar su mochila para el día siguiente</li>
        <li>Poner y quitar la mesa</li>
        <li>Regar las plantas</li>
        <li>Separar la ropa limpia por colores o por persona</li>
        <li>Hacer la tarea a la misma hora cada día</li>
      </ul>

      <h2>De 9 a 12 años</h2>
      <ul>
        <li>Barrer o aspirar su cuarto</li>
        <li>Doblar y guardar su ropa</li>
        <li>Ayudar a preparar una comida sencilla</li>
        <li>Sacar la basura y el reciclaje</li>
        <li>Lavar los platos o cargar el lavavajillas</li>
        <li>Organizar su tiempo de estudio con una lista</li>
      </ul>

      <h2>Cómo enseñarlas sin pelear</h2>
      <ol>
        <li><strong>Hazla juntos la primera vez.</strong> Mostrar es mejor que explicar.</li>
        <li><strong>Divide en pasos pequeños:</strong> "tender la cama" = estirar la sábana, acomodar la almohada, poner el peluche.</li>
        <li><strong>No la rehagas.</strong> Si queda "suficientemente bien", celebra el esfuerzo.</li>
        <li><strong>Pocas tareas a la vez:</strong> 3 a 5 por semana es ideal para empezar.</li>
      </ol>

      <h2>Conviértelas en un chart</h2>
      <p>Un chart semanal hace visible el progreso: cada tarea cumplida es una estrella. En ChartKids puedes crear uno en segundos, con una mascota que crece con cada estrella y un premio al final de la semana.</p>

      <p>👉 <a href="/index.html">Crea un chart de tareas gratis</a> o mira <a href="/actividades.html">actividades para hacer en casa</a>.</p>
    `,
    content: `
      <p>Helping at home teaches responsibility, organization and a sense of "I can do it". The key is to choose chores your kid <strong>can actually do</strong> at their age, so they finish proud instead of frustrated.</p>

      <h2>Ages 3 to 5</h2>
      <ul>
        <li>Put toys away in a box</li>
        <li>Put dirty clothes in the hamper</li>
        <li>Carry their plate to the kitchen</li>
        <li>Help put napkins on the table</li>
        <li>Feed the pet (with help)</li>
        <li>Brush teeth and wash hands on their own</li>
      </ul>

      <h2>Ages 6 to 8</h2>
      <ul>
        <li>Make their bed</li>
        <li>Pack their backpack for the next day</li>
        <li>Set and clear the table</li>
        <li>Water the plants</li>
        <li>Sort clean laundry by color or by person</li>
        <li>Do homework at the same time every day</li>
      </ul>

      <h2>Ages 9 to 12</h2>
      <ul>
        <li>Sweep or vacuum their room</li>
        <li>Fold and put away their clothes</li>
        <li>Help cook a simple meal</li>
        <li>Take out the trash and recycling</li>
        <li>Wash dishes or load the dishwasher</li>
        <li>Plan their study time with a list</li>
      </ul>

      <h2>How to teach them without fights</h2>
      <ol>
        <li><strong>Do it together the first time.</strong> Showing beats explaining.</li>
        <li><strong>Break it into small steps:</strong> "make the bed" = smooth the sheet, fluff the pillow, place the stuffed animal.</li>
        <li><strong>Don't redo it.</strong> If it's "good enough", praise the effort.</li>
        <li><strong>A few chores at a time:</strong> 3 to 5 per week is ideal to start.</li>
      </ol>

      <h2>Turn them into a chart</h2>
      <p>A weekly chart makes progress visible: every chore done is a star. On ChartKids you can make one in seconds, with a pet that grows with every star and a reward at the end of the week.</p>

      <p>👉 <a href="/index.html">Make a free chore chart</a> or see <a href="/actividades.html">activities to do at home</a>.</p>
    `
  },

  {
    id: 'premios-sin-dinero',
    category: 'Reward Charts', category_es: 'Charts de Recompensas',
    emoji: '🎁',
    title: '30 Rewards for Kids That Cost No Money',
    title_es: '30 Premios para Niños que No Cuestan Dinero',
    summary: 'Time together, small privileges and fun experiences: rewards that motivate more than toys and teach what really matters.',
    summary_es: 'Tiempo juntos, pequeños privilegios y experiencias divertidas: premios que motivan más que los juguetes y enseñan lo que de verdad importa.',
    date: 'Noviembre 2026',
    readTime: '5 min',
    featured: false,
    content_es: `
      <p>Un buen premio no tiene que costar. De hecho, los premios de <strong>tiempo y experiencias</strong> suelen motivar más que los juguetes, porque lo que los niños más quieren es atención y sentirse importantes.</p>

      <h2>Tiempo juntos</h2>
      <ul>
        <li>Elegir el juego de mesa de la noche</li>
        <li>Una tarde de picnic en la sala</li>
        <li>Cocinar juntos su receta favorita</li>
        <li>Paseo en bici o al parque solo con mamá o papá</li>
        <li>Construir un fuerte con cobijas</li>
        <li>Noche de cine en casa con palomitas</li>
        <li>Leer un cuento extra antes de dormir</li>
        <li>Hacer una manualidad juntos</li>
        <li>Bailar su canción favorita a todo volumen</li>
        <li>Una "cita" de 30 minutos a solas con un papá</li>
      </ul>

      <h2>Pequeños privilegios</h2>
      <ul>
        <li>Elegir qué se cena un día</li>
        <li>Dormirse 15 minutos más tarde el fin de semana</li>
        <li>Sentarse en el asiento "especial" de la mesa</li>
        <li>Elegir la música del coche</li>
        <li>Ser "el jefe" del plan del sábado</li>
        <li>Usar la taza o el plato especial</li>
        <li>Una pijamada de peluches</li>
        <li>Saltarse una tarea pequeña un día (pase libre)</li>
        <li>Elegir la película familiar</li>
        <li>Invitar a un amigo a jugar</li>
      </ul>

      <h2>Experiencias y reconocimiento</h2>
      <ul>
        <li>Un certificado impreso de "Campeón de la semana"</li>
        <li>Su dibujo pegado en el refrigerador como en un museo</li>
        <li>Llamar a los abuelos para contarles su logro</li>
        <li>Una búsqueda del tesoro en casa</li>
        <li>Acampar en el jardín o en la sala</li>
        <li>Día de "sí" (dentro de reglas claras)</li>
        <li>Plantar una semilla y cuidarla</li>
        <li>Hacer un experimento de ciencia</li>
        <li>Desayuno en pijama a la hora que quiera el fin de semana</li>
        <li>Elegir el próximo paseo familiar</li>
      </ul>

      <h2>Consejos</h2>
      <ul>
        <li><strong>Que tu peque elija</strong> el premio al empezar la semana: así se esfuerza por algo que de verdad quiere.</li>
        <li><strong>Cumple siempre</strong> lo prometido; si no, el chart pierde valor.</li>
        <li><strong>Celebra el esfuerzo</strong> además del resultado.</li>
      </ul>

      <p>👉 <a href="/index.html">Crea un chart con su premio</a> o imprime un <a href="/certificados.html">certificado gratis</a>.</p>
    `,
    content: `
      <p>A good reward doesn't have to cost anything. In fact, rewards of <strong>time and experiences</strong> often motivate more than toys, because what kids want most is attention and to feel important.</p>

      <h2>Time together</h2>
      <ul>
        <li>Pick tonight's board game</li>
        <li>A picnic in the living room</li>
        <li>Cook their favorite recipe together</li>
        <li>A bike ride or park trip with just mom or dad</li>
        <li>Build a blanket fort</li>
        <li>Movie night at home with popcorn</li>
        <li>An extra bedtime story</li>
        <li>Do a craft together</li>
        <li>Dance to their favorite song at full volume</li>
        <li>A 30-minute one-on-one "date" with a parent</li>
      </ul>

      <h2>Small privileges</h2>
      <ul>
        <li>Choose dinner one day</li>
        <li>Stay up 15 minutes later on the weekend</li>
        <li>Sit in the "special" seat at the table</li>
        <li>Pick the music in the car</li>
        <li>Be "the boss" of Saturday's plan</li>
        <li>Use the special cup or plate</li>
        <li>A stuffed-animal sleepover</li>
        <li>Skip one small chore for a day (free pass)</li>
        <li>Choose the family movie</li>
        <li>Invite a friend over to play</li>
      </ul>

      <h2>Experiences and recognition</h2>
      <ul>
        <li>A printed "Champion of the week" certificate</li>
        <li>Their drawing on the fridge like in a museum</li>
        <li>Call the grandparents to share the achievement</li>
        <li>A treasure hunt at home</li>
        <li>Camp in the yard or the living room</li>
        <li>A "yes day" (with clear rules)</li>
        <li>Plant a seed and take care of it</li>
        <li>Do a science experiment</li>
        <li>Pajama breakfast at the time they choose on the weekend</li>
        <li>Choose the next family outing</li>
      </ul>

      <h2>Tips</h2>
      <ul>
        <li><strong>Let your kid choose</strong> the reward at the start of the week, so they work for something they really want.</li>
        <li><strong>Always keep</strong> your promise, or the chart loses its value.</li>
        <li><strong>Praise the effort</strong> as well as the result.</li>
      </ul>

      <p>👉 <a href="/index.html">Make a chart with their reward</a> or print a <a href="/certificados.html">free certificate</a>.</p>
    `
  },

  // ── LEARNING AT HOME (Dec 2026) ──

  {
    id: 'aprender-a-leer-en-casa',
    category: 'Learning at Home', category_es: 'Aprender en Casa',
    emoji: '📖',
    title: 'How to Help Your Child Learn to Read at Home (Pre-K to 1st Grade)',
    title_es: 'Cómo Ayudar a tu Hijo a Aprender a Leer en Casa (Preescolar a 1.º)',
    summary: 'Letter sounds, 15 minutes a day and lots of stories: a step-by-step plan for parents, plus the signs that mean it is time to ask for help.',
    summary_es: 'Sonidos de las letras, 15 minutos al día y muchos cuentos: un plan paso a paso para papás y las señales de que conviene pedir ayuda.',
    date: 'Diciembre 2026',
    readTime: '7 min',
    featured: false,
    content_es: `
      <p>Aprender a leer no ocurre de un día para otro: es una cadena de pequeñas habilidades que se construyen una sobre otra. La buena noticia es que casi todas se pueden practicar en casa, en ratos cortos y jugando. Esta guía resume qué practicar en cada etapa y cómo hacerlo sin presión.</p>

      <h2>1. Antes de leer: escuchar los sonidos (3–5 años)</h2>
      <p>El primer paso no tiene letras. Se llama <strong>conciencia fonológica</strong>: darse cuenta de que las palabras están hechas de sonidos. Un niño que puede decir que "sol" y "col" riman, o que "mamá" empieza con /m/, está listo para las letras.</p>
      <ul>
        <li><strong>Rimas en el coche:</strong> "¿Qué rima con gato? ¡Pato, zapato!".</li>
        <li><strong>Aplaudir sílabas:</strong> ma-ri-po-sa son 4 aplausos.</li>
        <li><strong>Veo, veo con sonidos:</strong> "Veo algo que empieza con /p/…".</li>
      </ul>

      <h2>2. Letras y sus sonidos (4–6 años)</h2>
      <p>Más que el nombre de la letra ("eme"), importa su sonido (/m/). Enseña pocas letras a la vez, empezando por las de su nombre y las más frecuentes: m, p, s, l, t y las vocales. En español, las vocales casi siempre suenan igual, lo que facilita mucho el camino.</p>
      <ul>
        <li>Traza la letra con el dedo en arena, harina o en la espalda del niño.</li>
        <li>Busca la letra del día en etiquetas, cajas de cereal y letreros.</li>
        <li>Usa <a href="/escritura.html">fichas de trazado</a>: ver, decir y escribir la letra a la vez ayuda a recordarla.</li>
      </ul>

      <h2>3. Juntar sonidos: las primeras palabras (5–6 años)</h2>
      <p>Cuando conoce varias letras, el siguiente paso es <strong>unirlas</strong>: m + a = ma; ma + má = mamá. Empieza con sílabas abiertas (ma, pe, si) y palabras cortas que el niño ya conoce. Si se atora, no le des la palabra: pídele que diga cada sonido despacio y luego "más rápido".</p>

      <h2>4. Leer con fluidez y entender (6–7 años)</h2>
      <p>Leer bien no es solo decir las palabras: es entender lo que dicen. Después de cada página, haz una sola pregunta sencilla: "¿Qué pasó?", "¿Por qué crees que el perro estaba triste?". Releer el mismo cuento varias veces no es aburrido para ellos: les da seguridad y velocidad.</p>

      <h2>La regla de los 15 minutos</h2>
      <p>Quince minutos al día valen más que una hora el domingo. Un buen reparto:</p>
      <ul>
        <li><strong>5 minutos</strong> de sonidos o letras (un juego).</li>
        <li><strong>5 minutos</strong> en que el niño lee o "lee" contigo.</li>
        <li><strong>5 minutos</strong> en que tú le lees un cuento que le guste, aunque sea difícil para él.</li>
      </ul>
      <p>Leerle en voz alta sigue siendo importante incluso cuando ya lee solo: así escucha palabras nuevas y ve que leer es un placer, no una tarea.</p>

      <h2>Errores comunes de los papás</h2>
      <ul>
        <li><strong>Corregir cada palabra.</strong> Si el error no cambia el sentido, déjalo pasar y celebra que siguió leyendo.</li>
        <li><strong>Comparar con hermanos o primos.</strong> Entre los 4 y los 7 años hay mucha variación normal.</li>
        <li><strong>Usar la lectura como castigo.</strong> Leer debe sentirse como un momento juntos.</li>
      </ul>

      <h2>Cuándo pedir ayuda</h2>
      <p>Habla con su maestra o su pediatra si a los 5 años no reconoce ninguna rima, si a mitad de 1.º grado todavía no une sonidos para leer palabras sencillas, o si hay antecedentes de dislexia en la familia. Detectarlo temprano hace una gran diferencia.</p>

      <p>👉 Mira <a href="/grado/kinder/">qué se aprende en Kínder</a> y en <a href="/grado/primero/">1.º grado</a>, haz la <a href="/prueba-nivel.html">prueba de nivel gratis</a> o practica con las <a href="/practica.html?area=ela">rondas de lectura</a>.</p>
    `,
    content: `
      <p>Learning to read does not happen overnight: it is a chain of small skills, each built on the one before. The good news is that almost all of them can be practiced at home, in short sessions and through play. This guide sums up what to practice at each stage and how to do it without pressure.</p>

      <h2>1. Before reading: hearing the sounds (ages 3–5)</h2>
      <p>The first step has no letters at all. It is called <strong>phonological awareness</strong>: noticing that words are made of sounds. A child who can tell you that "cat" and "hat" rhyme, or that "mom" starts with /m/, is ready for letters.</p>
      <ul>
        <li><strong>Rhymes in the car:</strong> "What rhymes with dog? Log, frog!"</li>
        <li><strong>Clap the syllables:</strong> but-ter-fly is 3 claps.</li>
        <li><strong>I spy with sounds:</strong> "I spy something that starts with /b/…"</li>
      </ul>

      <h2>2. Letters and their sounds (ages 4–6)</h2>
      <p>More than the letter's name ("em"), what matters is its sound (/m/). Teach a few letters at a time, starting with the ones in their name and the most common ones: m, s, a, t, p, i, n. In English some letters make more than one sound, so start with the most common sound of each.</p>
      <ul>
        <li>Trace the letter with a finger in sand, flour or on your child's back.</li>
        <li>Hunt for the letter of the day on labels, cereal boxes and signs.</li>
        <li>Use <a href="/escritura.html">tracing worksheets</a>: seeing, saying and writing the letter at the same time helps them remember it.</li>
      </ul>

      <h2>3. Blending sounds: the first words (ages 5–6)</h2>
      <p>Once they know several letters, the next step is <strong>blending</strong> them: /c/ /a/ /t/ = cat. Start with short three-letter words they already know. If they get stuck, don't give them the word: ask them to say each sound slowly and then "faster".</p>

      <h2>4. Reading fluently and understanding (ages 6–7)</h2>
      <p>Reading well is not only saying the words: it is understanding them. After each page, ask just one simple question: "What happened?", "Why do you think the dog was sad?" Rereading the same book many times is not boring for them: it builds confidence and speed.</p>

      <h2>The 15-minute rule</h2>
      <p>Fifteen minutes a day is worth more than an hour on Sunday. A good split:</p>
      <ul>
        <li><strong>5 minutes</strong> of sounds or letters (a game).</li>
        <li><strong>5 minutes</strong> of your child reading, or "reading", with you.</li>
        <li><strong>5 minutes</strong> of you reading them a story they love, even if it is hard for them.</li>
      </ul>
      <p>Reading aloud to them still matters after they read alone: they hear new words and see that reading is a pleasure, not a chore.</p>

      <h2>Common parent mistakes</h2>
      <ul>
        <li><strong>Correcting every word.</strong> If the mistake doesn't change the meaning, let it go and celebrate that they kept reading.</li>
        <li><strong>Comparing with siblings or cousins.</strong> Between ages 4 and 7 there is a lot of normal variation.</li>
        <li><strong>Using reading as a punishment.</strong> Reading should feel like time together.</li>
      </ul>

      <h2>When to ask for help</h2>
      <p>Talk to their teacher or pediatrician if at age 5 they cannot recognize any rhyme, if by the middle of 1st grade they still cannot blend sounds to read simple words, or if dyslexia runs in the family. Catching it early makes a big difference.</p>

      <p>👉 See <a href="/grado/kinder/">what kids learn in Kindergarten</a> and in <a href="/grado/primero/">1st grade</a>, take the <a href="/prueba-nivel.html">free level test</a> or practice with the <a href="/practica.html?area=ela">reading rounds</a>.</p>
    `
  },

  {
    id: 'matematicas-en-casa-por-grado',
    category: 'Learning at Home', category_es: 'Aprender en Casa',
    emoji: '🔢',
    title: 'Math at Home by Grade: What to Practice from Pre-K to 5th Grade',
    title_es: 'Matemáticas en Casa por Grado: Qué Practicar de Preescolar a 5.º',
    summary: 'The key math goal of each school year and an everyday activity to practice it with things you already have at home.',
    summary_es: 'La meta de matemáticas más importante de cada año escolar y una actividad cotidiana para practicarla con cosas que ya tienes en casa.',
    date: 'Diciembre 2026',
    readTime: '8 min',
    featured: false,
    content_es: `
      <p>Las matemáticas de la escuela se entienden mejor cuando el niño las ve en su vida diaria. No necesitas ser maestro ni comprar materiales: la cocina, el supermercado y los juguetes bastan. Aquí tienes la meta central de cada grado según el programa escolar de Estados Unidos y una forma sencilla de practicarla.</p>

      <h2>Preescolar (3–4 años): contar de verdad</h2>
      <p><strong>Meta:</strong> contar objetos hasta 10, tocando uno por uno, y saber que el último número dice cuántos hay.</p>
      <p><strong>En casa:</strong> al poner la mesa, pídele que cuente los platos. Pregunta "¿cuántos hay?" al final: si vuelve a contar desde el principio, todavía está aprendiendo esa idea, y es normal.</p>

      <h2>Kínder (5–6 años): sumar y restar con objetos</h2>
      <p><strong>Meta:</strong> contar hasta 100 y resolver sumas y restas hasta 10 con objetos o con los dedos.</p>
      <p><strong>En casa:</strong> "Tienes 6 uvas y te comes 2, ¿cuántas quedan?". Deja que use las uvas de verdad. La comida es el mejor material de matemáticas.</p>

      <h2>1.º grado (6–7 años): sumar y restar hasta 20</h2>
      <p><strong>Meta:</strong> sumar y restar hasta 20 con soltura y entender decenas y unidades.</p>
      <p><strong>En casa:</strong> juego de dados: tiren dos dados y sumen; quien diga el resultado primero gana. Para las decenas, agrupen palitos o lápices en grupos de 10 con una liga.</p>

      <h2>2.º grado (7–8 años): números hasta 1,000 y dinero</h2>
      <p><strong>Meta:</strong> sumar y restar hasta 100, entender centenas y contar dinero.</p>
      <p><strong>En casa:</strong> denle monedas reales para "pagar" algo en una tiendita de juego. Contar 25¢ + 10¢ + 5¢ es práctica de suma con sentido.</p>

      <h2>3.º grado (8–9 años): multiplicar y dividir</h2>
      <p><strong>Meta:</strong> entender la multiplicación como grupos iguales, saber las tablas hasta el 10 y comenzar con fracciones.</p>
      <p><strong>En casa:</strong> "Hay 4 bolsas con 3 galletas cada una, ¿cuántas galletas hay?". Para fracciones, corten una pizza o tortilla en partes iguales. Las tablas se aprenden mejor con 5 minutos diarios que con una hora antes del examen.</p>

      <h2>4.º grado (9–10 años): números grandes y fracciones equivalentes</h2>
      <p><strong>Meta:</strong> multiplicar números de varias cifras, dividir con residuo y reconocer fracciones equivalentes.</p>
      <p><strong>En casa:</strong> al cocinar, dupliquen una receta: si lleva 3/4 de taza, ¿cuánto lleva el doble? Al repartir algo entre la familia, hablen del residuo: "sobran 2".</p>

      <h2>5.º grado (10–11 años): decimales y volumen</h2>
      <p><strong>Meta:</strong> operar con decimales y fracciones, y calcular volumen.</p>
      <p><strong>En casa:</strong> en el supermercado, que compare precios: ¿qué es más barato por pieza? Midan una caja de zapatos y calculen cuántos cubos de 1 cm cabrían.</p>

      <h2>Tres consejos que sirven en todos los grados</h2>
      <ul>
        <li><strong>Pregunta "¿cómo lo supiste?"</strong> Explicar su razonamiento ayuda más que la respuesta correcta.</li>
        <li><strong>Celebra el esfuerzo y los errores.</strong> Un error bien revisado enseña más que un acierto por suerte.</li>
        <li><strong>Evita decir "yo era malo en matemáticas".</strong> Los niños copian esa idea.</li>
      </ul>

      <p>👉 Cada <a href="/grado/primero/">página de grado</a> tiene un camino de 12 semanas con práctica en línea y fichas para imprimir. También puedes empezar con la <a href="/prueba-nivel.html">prueba de nivel gratis</a>.</p>
    `,
    content: `
      <p>School math makes more sense when children see it in their daily life. You don't need to be a teacher or buy materials: the kitchen, the grocery store and toys are enough. Here is the core goal of each grade in the US school curriculum and a simple way to practice it.</p>

      <h2>Pre-K (ages 3–4): counting for real</h2>
      <p><strong>Goal:</strong> count objects up to 10, touching one at a time, and know that the last number tells how many there are.</p>
      <p><strong>At home:</strong> when setting the table, ask them to count the plates. Ask "how many are there?" at the end: if they count again from the start, they are still learning that idea, and that's normal.</p>

      <h2>Kindergarten (ages 5–6): adding and subtracting with objects</h2>
      <p><strong>Goal:</strong> count to 100 and solve additions and subtractions within 10 with objects or fingers.</p>
      <p><strong>At home:</strong> "You have 6 grapes and eat 2. How many are left?" Let them use real grapes. Food is the best math material.</p>

      <h2>1st grade (ages 6–7): adding and subtracting within 20</h2>
      <p><strong>Goal:</strong> add and subtract within 20 fluently and understand tens and ones.</p>
      <p><strong>At home:</strong> a dice game: roll two dice and add; whoever says the total first wins. For tens, bundle sticks or pencils in groups of 10 with a rubber band.</p>

      <h2>2nd grade (ages 7–8): numbers to 1,000 and money</h2>
      <p><strong>Goal:</strong> add and subtract within 100, understand hundreds and count money.</p>
      <p><strong>At home:</strong> give them real coins to "pay" in a pretend store. Counting 25¢ + 10¢ + 5¢ is addition practice with meaning.</p>

      <h2>3rd grade (ages 8–9): multiplying and dividing</h2>
      <p><strong>Goal:</strong> understand multiplication as equal groups, know the times tables to 10 and start fractions.</p>
      <p><strong>At home:</strong> "There are 4 bags with 3 cookies each. How many cookies?" For fractions, cut a pizza or tortilla into equal parts. Times tables stick better with 5 minutes a day than with an hour before the test.</p>

      <h2>4th grade (ages 9–10): big numbers and equivalent fractions</h2>
      <p><strong>Goal:</strong> multiply multi-digit numbers, divide with remainders and recognize equivalent fractions.</p>
      <p><strong>At home:</strong> when cooking, double a recipe: if it needs 3/4 of a cup, how much does double need? When sharing something with the family, talk about the remainder: "2 are left over."</p>

      <h2>5th grade (ages 10–11): decimals and volume</h2>
      <p><strong>Goal:</strong> compute with decimals and fractions, and find volume.</p>
      <p><strong>At home:</strong> at the store, have them compare prices: which is cheaper per item? Measure a shoebox and work out how many 1 cm cubes would fit.</p>

      <h2>Three tips for every grade</h2>
      <ul>
        <li><strong>Ask "how did you know?"</strong> Explaining their thinking helps more than the right answer.</li>
        <li><strong>Celebrate effort and mistakes.</strong> A mistake that gets reviewed teaches more than a lucky right answer.</li>
        <li><strong>Avoid saying "I was bad at math."</strong> Kids copy that idea.</li>
      </ul>

      <p>👉 Every <a href="/grado/primero/">grade page</a> has a 12-week path with online practice and printable sheets. You can also start with the <a href="/prueba-nivel.html">free level test</a>.</p>
    `
  },

  {
    id: 'cuando-tu-hijo-se-equivoca',
    category: 'Learning at Home', category_es: 'Aprender en Casa',
    emoji: '💪',
    title: 'When Your Child Makes a Mistake: Turning Errors into Learning',
    title_es: 'Cuando tu Hijo se Equivoca: Cómo Convertir los Errores en Aprendizaje',
    summary: 'What to say (and what not to say) after a mistake, why praising effort works better than praising intelligence, and how to raise a child who doesn\'t give up.',
    summary_es: 'Qué decir (y qué no) después de un error, por qué elogiar el esfuerzo funciona mejor que elogiar la inteligencia y cómo formar un niño que no se rinde.',
    date: 'Diciembre 2026',
    readTime: '6 min',
    featured: false,
    content_es: `
      <p>Un niño que tiene miedo a equivocarse deja de intentar. Y un niño que deja de intentar deja de aprender. Por eso, la forma en que reaccionamos ante sus errores importa tanto como lo que les enseñamos.</p>

      <h2>Elogiar el esfuerzo, no la inteligencia</h2>
      <p>Decir "¡qué inteligente eres!" parece un regalo, pero tiene un costo: el niño aprende que equivocarse significa no ser inteligente, y empieza a evitar los retos. En cambio, frases como "lo pensaste con calma", "probaste otra forma" o "no te rendiste" le enseñan que la habilidad crece con la práctica. Esto es lo que los investigadores llaman <strong>mentalidad de crecimiento</strong>.</p>

      <h2>Qué decir después de un error</h2>
      <ul>
        <li>"Buen intento. ¿Qué podrías probar ahora?"</li>
        <li>"Los errores nos dicen qué practicar."</li>
        <li>"Todavía no te sale… <strong>todavía</strong>."</li>
        <li>"Explícame cómo lo hiciste." (A menudo encuentran el error solos.)</li>
      </ul>

      <h2>Qué evitar</h2>
      <ul>
        <li><strong>Dar la respuesta de inmediato.</strong> Quita la oportunidad de pensar. Mejor da una pista.</li>
        <li><strong>Suspirar, poner caras o decir "es facilísimo".</strong> Si es fácil y no le sale, el niño concluye que él es el problema.</li>
        <li><strong>Hacer la tarea por él.</strong> Aprende que, si espera, alguien lo resolverá.</li>
      </ul>

      <h2>La pista antes que la respuesta</h2>
      <p>Una buena pista no dice la respuesta: dice <em>cómo buscarla</em>. Por ejemplo, ante 8 + 5, en lugar de "es 13", prueba "empieza en el 8 y cuenta 5 más con los dedos". Así el niño hace el último paso y siente que lo logró él.</p>
      <p>En la <a href="/practica.html">práctica de ChartKids</a> funciona igual: si el niño se equivoca, recibe una pista y un segundo intento antes de ver la respuesta. Y cuando acierta en el segundo intento, se celebra que no se rindió.</p>

      <h2>Cuando la frustración aparece</h2>
      <p>Si llora o se enoja, para. Ningún aprendizaje ocurre en medio de un berrinche. Nombra la emoción ("te frustra que no salga"), respiren juntos y vuelvan más tarde. Terminar con un ejercicio que sí le salga ayuda a cerrar con buen sabor.</p>

      <h2>Tú también te equivocas</h2>
      <p>Deja que te vean equivocarte y corregirte: "Uy, me equivoqué en la receta; vamos a arreglarlo". Es la lección más poderosa: los adultos también se equivocan, y no pasa nada.</p>

      <p>👉 Practica con <a href="/practica.html">rondas cortas con pistas</a> o imprime fichas de <a href="/emociones.html">emociones y valores</a> sobre intentar de nuevo.</p>
    `,
    content: `
      <p>A child who is afraid of making mistakes stops trying. And a child who stops trying stops learning. That is why the way we react to their mistakes matters as much as what we teach them.</p>

      <h2>Praise effort, not intelligence</h2>
      <p>Saying "you're so smart!" feels like a gift, but it has a cost: the child learns that a mistake means not being smart, and starts avoiding challenges. Instead, phrases like "you thought it through", "you tried another way" or "you didn't give up" teach that ability grows with practice. Researchers call this a <strong>growth mindset</strong>.</p>

      <h2>What to say after a mistake</h2>
      <ul>
        <li>"Good try. What could you try now?"</li>
        <li>"Mistakes tell us what to practice."</li>
        <li>"You can't do it… <strong>yet</strong>."</li>
        <li>"Show me how you did it." (They often find the mistake themselves.)</li>
      </ul>

      <h2>What to avoid</h2>
      <ul>
        <li><strong>Giving the answer right away.</strong> It takes away the chance to think. Give a hint instead.</li>
        <li><strong>Sighing, making faces or saying "it's so easy".</strong> If it's easy and they can't do it, they conclude they are the problem.</li>
        <li><strong>Doing the homework for them.</strong> They learn that if they wait, someone will solve it.</li>
      </ul>

      <h2>The hint before the answer</h2>
      <p>A good hint doesn't give the answer: it shows <em>how to find it</em>. For 8 + 5, instead of "it's 13", try "start at 8 and count 5 more on your fingers". That way your child takes the last step and feels they did it.</p>
      <p>ChartKids <a href="/practica.html">practice</a> works the same way: after a mistake, the child gets a hint and a second try before seeing the answer. When they get it on the second try, we celebrate that they didn't give up.</p>

      <h2>When frustration shows up</h2>
      <p>If they cry or get angry, stop. No learning happens in the middle of a meltdown. Name the feeling ("it's frustrating when it doesn't work"), breathe together and come back later. Ending with a problem they can solve helps them finish on a good note.</p>

      <h2>You make mistakes too</h2>
      <p>Let them see you make a mistake and fix it: "Oops, I got the recipe wrong; let's fix it." It's the most powerful lesson of all: adults make mistakes too, and that's okay.</p>

      <p>👉 Practice with <a href="/practica.html">short rounds with hints</a> or print <a href="/emociones.html">emotions and values worksheets</a> about trying again.</p>
    `
  },

  {
    id: 'pantallas-y-aprendizaje',
    category: 'Learning at Home', category_es: 'Aprender en Casa',
    emoji: '📱',
    title: 'Screens and Learning: How Much Time and How to Use It Well',
    title_es: 'Pantallas y Aprendizaje: Cuánto Tiempo y Cómo Usarlas Bien',
    summary: 'What pediatric guidelines recommend by age, the difference between active and passive screen time, and a simple family plan.',
    summary_es: 'Qué recomiendan las guías de pediatría por edad, la diferencia entre pantalla activa y pasiva, y un plan familiar sencillo.',
    date: 'Diciembre 2026',
    readTime: '6 min',
    featured: false,
    content_es: `
      <p>Las pantallas no son buenas ni malas por sí mismas: depende de cuánto tiempo, qué contenido y si hay un adulto cerca. Esta guía resume lo que recomiendan las organizaciones de pediatría y cómo aplicarlo sin pelear todos los días.</p>

      <h2>Lo que recomiendan por edad</h2>
      <ul>
        <li><strong>Menores de 2 años:</strong> evitar las pantallas, salvo videollamadas con la familia.</li>
        <li><strong>2 a 5 años:</strong> como máximo alrededor de 1 hora al día, de contenido de calidad y, mejor, acompañados por un adulto que comente lo que ven.</li>
        <li><strong>6 años o más:</strong> límites constantes que no quiten tiempo al sueño, al juego físico, a las comidas en familia ni a la tarea.</li>
      </ul>
      <p>Estas recomendaciones vienen de la Academia Americana de Pediatría y la Organización Mundial de la Salud. Son una guía, no una regla exacta: lo importante es el equilibrio.</p>

      <h2>Pantalla activa y pantalla pasiva</h2>
      <p>No es lo mismo ver videos uno tras otro que resolver un problema, crear un cuento o practicar lectura. La <strong>pantalla activa</strong> pide al niño pensar, elegir y crear. La <strong>pasiva</strong> solo pide mirar. Si van a usar pantalla, que la mayor parte sea activa.</p>

      <h2>Señales de que es demasiado</h2>
      <ul>
        <li>Berrinches fuertes cada vez que se apaga.</li>
        <li>Duerme menos o le cuesta dormirse.</li>
        <li>Pierde interés en jugar fuera, dibujar o estar con amigos.</li>
      </ul>

      <h2>Un plan familiar sencillo</h2>
      <ul>
        <li><strong>Lugares sin pantallas:</strong> la mesa y los dormitorios.</li>
        <li><strong>Horarios sin pantallas:</strong> la hora antes de dormir.</li>
        <li><strong>Avisos antes de apagar:</strong> "en 5 minutos terminamos" evita muchos berrinches.</li>
        <li><strong>Algo atractivo después:</strong> una ficha para colorear, un juego de mesa o salir al parque.</li>
        <li><strong>El ejemplo:</strong> los niños copian cómo usamos nuestro teléfono.</li>
      </ul>

      <h2>Cómo usamos las pantallas en ChartKids</h2>
      <p>Diseñamos el sitio para que el tiempo frente a la pantalla sea corto y activo: rondas de práctica de 10 preguntas, un aviso amable después de 25 minutos de uso en el día y, sobre todo, <a href="/imprime-y-juega.html">más de 2,700 fichas para imprimir</a> para seguir aprendiendo con lápiz y papel.</p>

      <p>👉 Crea un <a href="/charts.html">chart de rutinas</a> que incluya tiempo de pantalla con límites claros, o imprime un <a href="/actividades.html">experimento o manualidad</a> para la tarde.</p>
    `,
    content: `
      <p>Screens are not good or bad in themselves: it depends on how much time, what content and whether an adult is nearby. This guide sums up what pediatric organizations recommend and how to apply it without fighting every day.</p>

      <h2>What is recommended by age</h2>
      <ul>
        <li><strong>Under 2:</strong> avoid screens, except video calls with family.</li>
        <li><strong>Ages 2 to 5:</strong> about 1 hour a day at most, of quality content, ideally with an adult who talks about what they see.</li>
        <li><strong>6 and up:</strong> consistent limits that don't take time away from sleep, active play, family meals or homework.</li>
      </ul>
      <p>These recommendations come from the American Academy of Pediatrics and the World Health Organization. They are a guide, not an exact rule: what matters is balance.</p>

      <h2>Active and passive screen time</h2>
      <p>Watching one video after another is not the same as solving a problem, creating a story or practicing reading. <strong>Active screen time</strong> asks the child to think, choose and create. <strong>Passive</strong> screen time only asks them to watch. If they use screens, make most of it active.</p>

      <h2>Signs it is too much</h2>
      <ul>
        <li>Big meltdowns every time it is turned off.</li>
        <li>Sleeping less or having trouble falling asleep.</li>
        <li>Losing interest in playing outside, drawing or seeing friends.</li>
      </ul>

      <h2>A simple family plan</h2>
      <ul>
        <li><strong>Screen-free places:</strong> the table and bedrooms.</li>
        <li><strong>Screen-free times:</strong> the hour before bed.</li>
        <li><strong>A warning before turning off:</strong> "5 more minutes" prevents many meltdowns.</li>
        <li><strong>Something fun afterwards:</strong> a coloring sheet, a board game or a trip to the park.</li>
        <li><strong>Your example:</strong> kids copy how we use our phones.</li>
      </ul>

      <h2>How ChartKids uses screens</h2>
      <p>We designed the site so screen time is short and active: practice rounds of 10 questions, a gentle reminder after 25 minutes of use in a day and, above all, <a href="/imprime-y-juega.html">more than 2,700 printable sheets</a> to keep learning with pencil and paper.</p>

      <p>👉 Make a <a href="/charts.html">routine chart</a> that includes screen time with clear limits, or print an <a href="/actividades.html">experiment or craft</a> for the afternoon.</p>
    `
  }

];
