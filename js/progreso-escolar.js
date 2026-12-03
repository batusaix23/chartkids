// progreso-escolar.js — /progreso-escolar.html: a child's progress by grade goal, the
// parent guide and "🤖 Explícamelo" (AI mini lesson per goal from the Worker, cached
// server-side). Data: CKP (localStorage "ck_progreso") + /data/practica.json via CKM.
// (js/progreso.js is a different page: the rewards summary on recompensas.html.)
(function () {
  'use strict';
  var app = document.getElementById('pgApp');
  var lang = 'es';
  try { lang = localStorage.getItem('ck_lang') === 'en' ? 'en' : 'es'; } catch (e) {}
  var D = null, sel = null, lessons = {};
  var esc = CKM.esc, T = function (es, en) { return lang === 'en' ? en : es; }, P = function (pair) { return T(pair[0], pair[1]); };
  var API = location.hostname === 'localhost' || location.hostname === '127.0.0.1' ? 'http://localhost:8787/leccion' : 'https://chartkids.com/api/leccion';
  var SUBJ = ['math', 'ela', 'science', 'sel'], PRACTICE = { math: 1, ela: 1 };
  var grade = function (id) { return D.grades.filter(function (g) { return g.id === id; })[0]; };
  function applyStatic() {
    document.querySelectorAll('[data-es]').forEach(function (el) { el.textContent = lang === 'en' ? (el.dataset.en || el.dataset.es) : el.dataset.es; });
    document.documentElement.lang = lang;
  }
  window.setLang = function (l) { lang = l === 'en' ? 'en' : 'es'; applyStatic(); if (D) draw(); };

  // Grade shown by default: the grade above the child's math level, else 1st.
  function defaultGrade(kid) {
    var lv = kid.nivel.math && kid.nivel.math.g;
    if (lv === 'pre') return 'prek';
    if (lv && grade(lv)) { var i = CKM.GRADES.indexOf(lv); return CKM.GRADES[Math.min(i + 1, CKM.GRADES.length - 1)]; }
    return 'g1';
  }

  function goalRow(g, s, i, kid) {
    var id = g.id + '|' + s + '|' + i, st = kid.goals[id], dom = !!kid.dom[id], pct = st && st.n ? Math.round(st.ok / st.n * 100) : null;
    var color = dom || (pct != null && pct >= 80 && st.n >= 5) ? '#22c55e' : pct != null && pct >= 50 ? '#eab308' : '#ef4444';
    var status = dom ? T('✅ Lo domina', '✅ Mastered') : pct == null ? T('Sin practicar', 'Not practiced') : pct + '% · ' + st.n + ' ' + (st.n === 1 ? T('pregunta', 'question') : T('preguntas', 'questions'));
    var hasPractice = PRACTICE[s] && CKM.goalsWithPractice(g.id, s, lang).indexOf(i) !== -1;
    var L = lessons[id + '|' + lang];
    return '<div class="pg-goal"><div class="pg-goal-t">' + esc(P(g.goals[s][i])) + '<br><small style="color:var(--muted)">' + esc(status) + '</small></div>' +
      '<div class="pg-goal-m">' +
      (hasPractice ? '<a class="pg-chip" href="/practica.html?grado=' + g.id + '&area=' + s + '&meta=' + i + '">▶ ' + T('Practicar', 'Practice') + '</a>' : '') +
      '<button type="button" class="pg-chip" data-ai="' + s + '|' + i + '">🤖 ' + T('Explícamelo', 'Explain it') + '</button>' +
      '<button type="button" class="pg-chip' + (dom ? ' on' : '') + '" data-dom="' + id + '">' + (dom ? '✓ ' : '') + T('Ya lo domina', 'Mastered') + '</button></div>' +
      '<div class="pg-meter"><i style="width:' + (dom ? 100 : pct || 0) + '%;background:' + color + '"></i></div>' +
      (L ? '<div class="pg-ai">' + L + '</div>' : '') + '</div>';
  }

  // Lesson text is escaped here; only our own <b>/<small> tags are added.
  function lessonHtml(l) {
    var ex = (l.examples || []).map(function (e) { return '• ' + esc(e.q) + ' → <b>' + esc(e.a) + '</b>'; }).join('\n');
    return '<b>🧒 ' + T('Para tu hijo', 'For your child') + ':</b> ' + esc(l.kid) + '\n\n<b>👪 ' + T('Cómo enseñarlo', 'How to teach it') + ':</b> ' + esc(l.parent) +
      (l.activity ? '\n\n<b>🏠 ' + T('Actividad en casa', 'Activity at home') + ':</b> ' + esc(l.activity) : '') + (ex ? '\n\n<b>✏️ ' + T('Ejemplos', 'Examples') + ':</b>\n' + ex : '') +
      '\n<small style="color:var(--muted)">' + T('Generado con IA. Revísalo antes de usarlo.', 'AI-generated. Review it before using it.') + '</small>';
  }

  function askLesson(g, s, i) {
    var id = g + '|' + s + '|' + i + '|' + lang;
    lessons[id] = '⏳ ' + T('Preparando la explicación…', 'Preparing the explanation…');
    draw();
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ g: g, s: s, i: i, lang: lang }) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (res.ok && res.j.lesson) { lessons[id] = lessonHtml(res.j.lesson); if (window.ckUso) ckUso('leccion', g + '-' + s); }
        else lessons[id] = esc(res.j.error === 'daily_limit' || res.j.error === 'rate_limited'
          ? T('Ya pediste muchas explicaciones hoy. Vuelve mañana 😊 Mientras, mira la guía de abajo.', 'You asked for many explanations today. Come back tomorrow 😊 Meanwhile, see the guide below.')
          : T('La IA está descansando ahora. Intenta más tarde; mientras, usa los consejos de la guía de abajo.', 'The AI is resting right now. Try later; meanwhile, use the tips in the guide below.'));
        draw();
      })
      .catch(function () { lessons[id] = esc(T('No se pudo conectar. Revisa tu internet.', 'Could not connect. Check your internet.')); draw(); });
  }

  function kidsBar(st) {
    return Object.keys(st.kids).map(function (id) {
      var k = st.kids[id];
      return '<button type="button" class="pg-chip' + (id === st.active ? ' on' : '') + '" data-kid="' + id + '">🧒 ' + esc(k.name || T('Mi hijo/a', 'My child')) + '</button>';
    }).join('') + '<button type="button" class="pg-chip" id="pgAdd">＋ ' + T('Agregar niño', 'Add child') + '</button>' +
      '<button type="button" class="pg-chip" id="pgRename">✏️ ' + T('Cambiar nombre', 'Rename') + '</button>';
  }
  function levelCard(kid) {
    var lv = function (a, label) {
      var n = kid.nivel[a], G = n && n.g !== 'pre' ? grade(n.g) : null;
      return '<div class="pq-res"><div class="em">' + label[0] + '</div>' + esc(T(label[1], label[2])) + '<b>' + (n ? esc(G ? P([G.es, G.en]) : T('Empezando', 'Just starting')) : '—') + '</b>' +
        '<small style="color:var(--muted)">' + (n ? T('Prueba del ', 'Test on ') + esc(n.d) : T('Sin prueba todavía', 'No test yet')) + '</small></div>';
    };
    return '<div class="pq-card"><h2 class="pq-h2">🎯 ' + T('Nivel', 'Level') + '</h2><div class="pq-result">' + lv('math', ['🔢', 'Matemáticas', 'Math']) + lv('ela', ['📖', 'Lectura', 'Reading']) + '</div>' +
      '<div class="pq-btns"><a class="pq-btn" href="/prueba-nivel.html">🧭 ' + (kid.nivel.math ? T('Repetir prueba de nivel', 'Retake level test') : T('Hacer la prueba de nivel', 'Take the level test')) + '</a><a class="pq-btn alt" href="/practica.html">▶ ' + T('Práctica rápida', 'Quick practice') + '</a></div></div>';
  }
  function goalsCard(g, kid) {
    return '<div class="pq-card"><h2 class="pq-h2">📚 ' + T('Metas del año', 'Year goals') + '</h2><div class="pq-pick">' +
      D.grades.map(function (x) { return '<button type="button" data-g="' + x.id + '"' + (x.id === g.id ? ' class="on"' : '') + '>' + esc(T(x.short_es, x.short_en)) + '</button>'; }).join('') + '</div>' +
      SUBJ.map(function (s) {
        var subj = D.subjects[s];
        return '<div class="pg-subj"><h3>' + subj.emoji + ' ' + esc(T(subj.es, subj.en)) + '</h3>' + g.goals[s].map(function (_, i) { return goalRow(g, s, i, kid); }).join('') + '</div>';
      }).join('') +
      '<div class="pq-btns"><a class="pq-btn alt" href="/grado/' + g.slug + '/">🖨️ ' + T('Fichas de ', 'Worksheets for ') + esc(T(g.short_es, g.short_en)) + '</a><button type="button" class="pq-btn alt" id="pgPrint">🖨️ ' + T('Imprimir este reporte', 'Print this report') + '</button></div></div>';
  }
  function guideCard(g) {
    var guide = D.guides[g.id], list = function (items) { return '<ul class="pg-tips">' + items.map(function (t) { return '<li>' + esc(P(t)) + '</li>'; }).join('') + '</ul>'; };
    return '<div class="pq-card" id="guia"><h2 class="pq-h2">👪 ' + T('Guía para papás', 'Parent guide') + ' · ' + esc(T(g.es, g.en)) + '</h2>' +
      SUBJ.map(function (s) { var subj = D.subjects[s]; return '<div class="pg-subj"><h3>' + subj.emoji + ' ' + esc(T(subj.es, subj.en)) + '</h3>' + list(guide[s]) + '</div>'; }).join('') +
      '<div class="pg-subj"><h3>🚩 ' + T('Cuándo pedir ayuda a la maestra o al pediatra', 'When to ask the teacher or pediatrician for help') + '</h3>' + list(guide.signs) + '</div></div>';
  }
  function historyCard(kid) {
    var hist = kid.hist.filter(function (h) { return h.k === 'practica'; }).slice(-8).reverse();
    if (!hist.length) return '';
    return '<div class="pq-card"><h2 class="pq-h2">🕒 ' + T('Últimas prácticas', 'Recent practice') + '</h2><table class="pg-hist"><tr><th>' + T('Fecha', 'Date') + '</th><th>' + T('Grado', 'Grade') + '</th><th>' + T('Materia', 'Subject') + '</th><th>' + T('Correctas', 'Correct') + '</th></tr>' +
      hist.map(function (h) { var G = grade(h.g); return '<tr><td>' + esc(h.d) + '</td><td>' + esc(G ? T(G.short_es, G.short_en) : h.g) + '</td><td>' + (h.a === 'math' ? '🔢' : '📖') + '</td><td>' + h.ok + '/' + h.n + '</td></tr>'; }).join('') + '</table></div>';
  }

  function draw() {
    var st = CKP.load(), kid = st.kids[st.active];
    sel = sel && grade(sel) ? sel : defaultGrade(kid);
    var g = grade(sel);
    app.innerHTML = '<div class="pg-kids">' + kidsBar(st) + '</div>' + levelCard(kid) + goalsCard(g, kid) + guideCard(g) + historyCard(kid) +
      '<p class="pq-note">🔒 ' + T('El progreso se guarda solo en este dispositivo. No pedimos datos personales.', 'Progress is saved only on this device. We don’t collect personal data.') + '</p>';

    app.querySelectorAll('[data-g]').forEach(function (b) { b.onclick = function () { sel = b.dataset.g; draw(); }; });
    app.querySelectorAll('[data-kid]').forEach(function (b) { b.onclick = function () { CKP.setActive(b.dataset.kid); sel = null; draw(); }; });
    app.querySelectorAll('[data-dom]').forEach(function (b) { b.onclick = function () { CKP.toggleDom(b.dataset.dom); draw(); }; });
    app.querySelectorAll('[data-ai]').forEach(function (b) {
      b.onclick = function () {
        var p = b.dataset.ai.split('|'), id = sel + '|' + p[0] + '|' + p[1] + '|' + lang;
        if (lessons[id]) { delete lessons[id]; draw(); return; }
        askLesson(sel, p[0], +p[1]);
      };
    });
    document.getElementById('pgPrint').onclick = function () { window.print(); };
    document.getElementById('pgAdd').onclick = function () { var n = prompt(T('Nombre del niño o niña:', 'Child’s name:')); if (n && n.trim()) { CKP.addKid(n.trim()); sel = null; draw(); } };
    document.getElementById('pgRename').onclick = function () { var n = prompt(T('Nombre:', 'Name:'), CKP.kid().name || ''); if (n != null) { CKP.rename(n.trim()); draw(); } };
  }

  applyStatic();
  CKM.data().then(function (d) { D = d; var g = new URLSearchParams(location.search).get('grado'); if (g) sel = g; draw(); })
    .catch(function () { app.innerHTML = '<p class="pq-note">' + esc(T('No se pudo cargar. Recarga la página.', 'Could not load. Reload the page.')) + '</p>'; });
})();
