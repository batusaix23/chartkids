'use strict';
// printables/cobertura.js — which content covers each grade goal in printables/grados.js.
//
// COVER[grade][subject][i] lists matchers for goal i of that subject:
//   'p:<cat>'           every printable of a collection
//   'p:<cat>:<prefix>'  printables of a collection whose slug starts with prefix
//   'j:<game>'          an online game in juegos.html
//   'x:<page>'          another site page (historias, charts…)
// An empty list = a goal with no content yet (a gap to fill).
// Run `node printables/cobertura.js` for the coverage report.

const COVER = {
  prek: {
    math: [['p:matematicas:contar', 'p:matematicas:counting', 'p:busca'], ['p:escritura:numero', 'p:puntos'], ['p:matematicas:counting'], ['p:matematicas:figuras-planas'], ['p:matematicas:patterns', 'p:secuencias', 'j:sigue']],
    ela: [['p:escritura:vocal', 'p:escritura:letra'], ['p:lectura:rimas'], ['p:escritura:trazos', 'p:laberintos', 'p:puntos'], ['x:historias', 'p:lectura:lectura-1', 'p:lectura:cuento-secuencia']],
    science: [['p:ciencias:sentidos'], ['p:stem:semilla', 'p:stem:flor-que', 'p:ciencias:seres-vivos', 'p:ciencias:vivo-no-vivo'], ['p:ciencias:clima']],
    sel: [['j:memo', 'p:emociones:compartir-turnos'], ['p:calendarios:emociones', 'p:emociones:caras-emociones', 'p:emociones:emociones-situaciones'], ['p:calendarios:rutina', 'x:charts', 'p:emociones:rutinas']],
  },
  k: {
    math: [['p:matematicas:tabla-del-100'], ['p:escritura:numero', 'p:matematicas:contar'], ['p:matematicas:sumas-dibujos', 'p:matematicas:sumas-hasta-10', 'p:matematicas:restas-hasta-10', 'j:calculo'], ['p:matematicas:mayor'], ['p:matematicas:figuras-solidas', 'p:matematicas:figuras-planas-4']],
    ela: [['p:escritura:letra', 'p:escritura:vocal', 'p:lectura:rimas'], ['p:escritura:silabas', 'p:escritura:palabra-'], ['p:escritura:palabra-', 'p:escritura:trace'], ['x:historias', 'p:lectura:org-narrativo', 'p:lectura:cuento-secuencia', 'p:lectura:org-cuento-dibujo']],
    science: [['p:stem:semilla', 'p:stem:germinacion', 'p:ciencias:seres-vivos', 'p:ciencias:vivo-no-vivo'], ['p:stem:rampa', 'p:stem:carro-de-globo', 'p:ciencias:empujar-jalar'], ['p:ciencias:estaciones', 'p:ciencias:clima']],
    sel: [['x:charts', 'p:emociones:reglas-salon'], ['p:emociones:resolver-conflictos'], ['p:emociones:trabajo-en-equipo']],
  },
  g1: {
    math: [['p:matematicas:sumas-hasta-20', 'p:matematicas:restas-hasta-20', 'j:calculo'], ['p:matematicas:decenas-unidades', 'p:matematicas:tabla-del-100-reto'], ['p:matematicas:problemas-hasta-20'], ['p:matematicas:hora-en-punto'], ['p:matematicas:mitades-cuartos']],
    ela: [['p:lectura:lectura-1'], ['p:lectura:trabadas'], ['p:escritura:frase'], ['p:lectura:lectura-1']],
    science: [['p:stem:luz-que', 'p:stem:sonido', 'p:stem:sombras', 'p:ciencias:luz-y-sonido'], ['p:stem:flor-que', 'p:stem:semilla', 'p:ciencias:partes-planta', 'p:ciencias:partes-que-comemos'], ['p:stem:sombras-del-dia', 'p:stem:reloj-de-sol', 'p:ciencias:dia-y-noche']],
    sel: [['p:calendarios:emociones', 'p:emociones:diario-emociones', 'p:emociones:expresar-emociones'], ['p:emociones:mentalidad-crecimiento', 'p:emociones:intentar-de-nuevo'], ['p:calendarios:tareas', 'x:charts', 'p:emociones:responsabilidades']],
  },
  g2: {
    math: [['p:matematicas:sumas-2-cifras', 'p:matematicas:restas-2-cifras', 'p:matematicas:problemas-hasta-100'], ['p:matematicas:centenas', 'p:matematicas:forma-desarrollada', 'p:matematicas:sumas-3-cifras'], ['p:matematicas:dinero'], ['p:matematicas:hora-5-minutos'], ['p:matematicas:grupos-iguales']],
    ela: [['p:lectura:lectura-2'], ['p:escritura:palabras-', 'p:lectura:trabadas'], ['p:lectura:org-parrafo'], ['p:lectura:prefijos']],
    science: [['p:stem:hielo', 'p:stem:nube', 'p:ciencias:estados-materia'], ['p:ciencias:habitats', 'p:ciencias:lectura-ciencia-habitats'], ['p:ciencias:lectura-ciencia-erosion', 'p:ciencias:cambios-tierra', 'p:ciencias:agentes-erosion']],
    sel: [['p:calendarios:tareas', 'p:emociones:organizacion'], ['p:emociones:empatia']],
  },
  g3: {
    math: [['p:matematicas:tabla-del-', 'p:matematicas:multiplicar-2x1', 'p:matematicas:division-', 'p:matematicas:grupos-iguales'], ['p:matematicas:fracciones-', 'p:matematicas:mitades-cuartos'], ['p:matematicas:area-perimetro'], ['p:matematicas:problemas-dos-pasos'], ['p:matematicas:redondear']],
    ela: [['p:lectura:lectura-3', 'p:lectura:org-capitulos'], ['p:lectura:lectura-3', 'p:lectura:org-idea-principal'], ['p:lectura:org-opinion', 'p:lectura:org-informativo', 'p:lectura:org-narrativo'], ['p:escritura:wordsearch', 'p:lectura:prefijos']],
    science: [['p:stem:iman', 'p:stem:brujula', 'p:stem:catapulta', 'p:stem:rampa', 'p:ciencias:imanes'], ['p:stem:germinacion', 'p:stem:semilla', 'p:ciencias:ciclos-de-vida'], ['p:stem:nube', 'p:lectura:lectura-3-ciclo', 'p:lectura:lectura-3-estaciones', 'p:ciencias:tiempo-atmosferico']],
    sel: [['p:calendarios:habitos', 'p:emociones:habitos-estudio', 'p:emociones:plan-de-estudio'], ['p:calendarios:metas', 'p:emociones:mis-metas']],
  },
  g4: {
    math: [['p:matematicas:multiplicar-2x2'], ['p:matematicas:division-residuo'], ['p:matematicas:fracciones-equivalentes', 'p:matematicas:fracciones-sumar'], ['p:matematicas:decimales'], ['p:matematicas:angulos']],
    ela: [['p:lectura:lectura-4', 'p:lectura:org-resumen'], ['p:lectura:comparar', 'p:lectura:org-venn'], ['p:lectura:org-ensayo'], ['p:lectura:org-investigacion']],
    science: [['p:stem:circuito', 'p:stem:electricidad', 'p:stem:molino', 'p:ciencias:lectura-ciencia-energia', 'p:ciencias:energia'], ['p:stem:cristales', 'p:ciencias:lectura-ciencia-rocas', 'p:ciencias:rocas'], ['p:ciencias:estructuras']],
    sel: [['p:calendarios:tareas', 'p:emociones:decisiones-tareas', 'p:emociones:lista-pendientes'], ['p:emociones:termometro-frustracion', 'p:emociones:plan-para-calmarme', 'p:emociones:frustracion-']],
  },
  g5: {
    math: [['p:matematicas:decimales-operaciones', 'p:matematicas:decimales-multiplicar'], ['p:matematicas:fracciones-distinto'], ['p:matematicas:fracciones-multiplicar'], ['p:matematicas:volumen'], ['p:matematicas:plano-cartesiano']],
    ela: [['p:lectura:lectura-5', 'p:lectura:org-evidencia'], ['p:lectura:lectura-5', 'p:lectura:org-evidencia'], ['p:lectura:org-fuentes']],
    science: [['p:stem:densidad', 'p:stem:lava', 'p:stem:huevo-sin', 'p:ciencias:cambio-fisico-quimico'], ['p:stem:moho', 'p:stem:filtro', 'p:ciencias:cadenas-alimenticias', 'p:ciencias:lectura-ciencia-ecosistemas', 'p:ciencias:roles-ecosistema'], ['p:ciencias:sistema-solar', 'p:ciencias:lectura-ciencia-sistema-solar']],
    sel: [['p:calendarios:horario', 'p:calendarios:metas', 'p:emociones:manejo-del-tiempo', 'p:emociones:horario-semanal'], ['p:emociones:pantallas-saludables', 'p:emociones:acuerdo-pantallas', 'p:emociones:ciudadania-digital']],
  },
};

// Printables matching one goal, from the loaded manifests.
function itemsFor(matchers, manifests) {
  const out = [];
  for (const m of matchers) {
    const [kind, cat, prefix] = m.split(':');
    if (kind !== 'p' || !manifests[cat]) continue;
    for (const it of manifests[cat].items) if (!prefix || it.slug.startsWith(prefix)) out.push({ cat, it });
  }
  return out;
}

module.exports = { COVER, itemsFor };

if (require.main === module) {
  const fs = require('fs'), path = require('path');
  const L = require('./lib'), G = require('./grados');
  const manifests = {};
  for (const f of fs.readdirSync(path.join(L.ROOT, 'data', 'printables'))) manifests[f.replace('.json', '')] = JSON.parse(fs.readFileSync(path.join(L.ROOT, 'data', 'printables', f), 'utf8'));
  let goals = 0, covered = 0;
  for (const g of G.GRADES) {
    console.log(`\n== ${g.es}`);
    for (const [s, list] of Object.entries(g.goals)) list.forEach((goal, i) => {
      const ms = (COVER[g.id][s] || [])[i] || [];
      const n = itemsFor(ms, manifests).length, extra = ms.filter(m => !m.startsWith('p:')).length;
      goals++; if (n || extra) covered++;
      console.log(`${n || extra ? '  ✓' : '  ✗'} [${s}] ${goal[0]}  → ${n} fichas${extra ? ` +${extra} otros` : ''}`);
    });
  }
  console.log(`\nCobertura: ${covered}/${goals} metas tienen contenido (${Math.round(covered / goals * 100)}%).`);
}
