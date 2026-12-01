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
    ela: [['p:escritura:vocal', 'p:escritura:letra'], [], ['p:escritura:trazos', 'p:laberintos', 'p:puntos'], ['x:historias']],
    science: [[], ['p:stem:semilla', 'p:stem:flor-que'], []],
    sel: [['j:memorama'], ['p:calendarios:emociones'], ['p:calendarios:rutina', 'x:charts']],
  },
  k: {
    math: [['p:matematicas:tabla-del-100'], ['p:escritura:numero'], ['p:matematicas:sumas-dibujos', 'p:matematicas:sumas-hasta-10', 'j:calculo'], ['p:matematicas:mayor'], ['p:matematicas:figuras-solidas', 'p:matematicas:figuras-planas-4']],
    ela: [['p:escritura:letra', 'p:escritura:vocal'], ['p:escritura:silabas', 'p:escritura:palabra-'], ['p:escritura:palabra-', 'p:escritura:trace'], ['x:historias']],
    science: [['p:stem:semilla', 'p:stem:germinacion'], ['p:stem:rampa', 'p:stem:carro-de-globo'], []],
    sel: [['x:charts'], [], []],
  },
  g1: {
    math: [['p:matematicas:sumas-hasta-20', 'p:matematicas:restas-hasta-20', 'j:calculo'], ['p:matematicas:decenas-unidades', 'p:matematicas:tabla-del-100-reto'], ['p:matematicas:problemas-hasta-20'], ['p:matematicas:hora-en-punto'], ['p:matematicas:mitades-cuartos']],
    ela: [[], [], ['p:escritura:frase'], []],
    science: [['p:stem:luz-que', 'p:stem:sonido', 'p:stem:sombras'], ['p:stem:flor-que', 'p:stem:semilla'], ['p:stem:sombras-del-dia', 'p:stem:reloj-de-sol']],
    sel: [['p:calendarios:emociones'], [], ['p:calendarios:tareas', 'x:charts']],
  },
  g2: {
    math: [['p:matematicas:sumas-2-cifras', 'p:matematicas:restas-2-cifras', 'p:matematicas:problemas-hasta-100'], ['p:matematicas:centenas', 'p:matematicas:forma-desarrollada', 'p:matematicas:sumas-3-cifras'], ['p:matematicas:dinero'], ['p:matematicas:hora-5-minutos'], ['p:matematicas:grupos-iguales']],
    ela: [[], ['p:escritura:palabras-'], [], []],
    science: [['p:stem:hielo', 'p:stem:nube'], [], []],
    sel: [['p:calendarios:tareas'], []],
  },
  g3: {
    math: [['p:matematicas:tabla-del-', 'p:matematicas:multiplicar-2x1', 'p:matematicas:division-', 'p:matematicas:grupos-iguales'], ['p:matematicas:fracciones-', 'p:matematicas:mitades-cuartos'], ['p:matematicas:area-perimetro'], ['p:matematicas:problemas-dos-pasos'], ['p:matematicas:redondear']],
    ela: [[], [], [], ['p:escritura:wordsearch']],
    science: [['p:stem:iman', 'p:stem:brujula', 'p:stem:catapulta', 'p:stem:rampa'], ['p:stem:germinacion', 'p:stem:semilla'], ['p:stem:nube']],
    sel: [['p:calendarios:habitos'], ['p:calendarios:metas']],
  },
  g4: {
    math: [['p:matematicas:multiplicar-2x2'], ['p:matematicas:division-residuo'], ['p:matematicas:fracciones-equivalentes', 'p:matematicas:fracciones-sumar'], ['p:matematicas:decimales'], ['p:matematicas:angulos']],
    ela: [[], [], [], []],
    science: [['p:stem:circuito', 'p:stem:electricidad', 'p:stem:molino'], ['p:stem:cristales'], []],
    sel: [['p:calendarios:tareas'], []],
  },
  g5: {
    math: [['p:matematicas:decimales-operaciones', 'p:matematicas:decimales-multiplicar'], ['p:matematicas:fracciones-distinto'], ['p:matematicas:fracciones-multiplicar'], ['p:matematicas:volumen'], ['p:matematicas:plano-cartesiano']],
    ela: [[], [], []],
    science: [['p:stem:densidad', 'p:stem:lava', 'p:stem:huevo-sin'], ['p:stem:moho', 'p:stem:filtro'], []],
    sel: [['p:calendarios:horario', 'p:calendarios:metas'], []],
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
