// practica.js — /prueba-nivel.html (data-mode="nivel") and /practica.html (data-mode="practica").
// Questions and progress come from js/practica-motor.js (CKM, CKP). Everything runs in
// the browser; results are saved per child in localStorage.
(function () {
  'use strict';
  var MODE = document.body.dataset.mode;
  var app = document.getElementById('pqApp');
  var lang = 'es';
  try { lang = localStorage.getItem('ck_lang') === 'en' ? 'en' : 'es'; } catch (e) {}
  var D = null, view = function () {};
  var esc = CKM.esc, T = function (es, en) { return lang === 'en' ? en : es; };
  var AREA = { math: ['🔢', 'Matemáticas', 'Math'], ela: ['📖', 'Lectura', 'Reading'] };
  var AGE_GRADE = { 3: 'prek', 4: 'prek', 5: 'k', 6: 'g1', 7: 'g2', 8: 'g3', 9: 'g4', 10: 'g5' };
  var grade = function (id) { return D.grades.filter(function (g) { return g.id === id; })[0]; };
  var gname = function (id) { var g = grade(id); return g ? T(g.es, g.en) : T('Antes de Pre-K', 'Before Pre-K'); };
  var areaName = function (a) { return AREA[a][0] + ' ' + T(AREA[a][1], AREA[a][2]); };
  function applyStatic() {
    document.querySelectorAll('[data-es]').forEach(function (el) { el.textContent = lang === 'en' ? (el.dataset.en || el.dataset.es) : el.dataset.es; });
    document.documentElement.lang = lang;
  }
  window.setLang = function (l) { lang = l === 'en' ? 'en' : 'es'; applyStatic(); view(); };

  function card(inner) { return '<div class="pq-card">' + inner + '</div>'; }
  function top(label, i, n) { return '<div class="pq-top"><span>' + esc(label) + '</span><span class="pq-bar"><i style="width:' + Math.round(i / n * 100) + '%"></i></span><span>' + i + '/' + n + '</span></div>'; }

  // Runs one question inside a card; next() is called after "Siguiente".
  // retry: practice gives a hint and a second try; the level test (retry false) measures.
  function ask(header, q, onAnswer, next, retry) {
    view = function () { ask(header, q, onAnswer, next, retry); };
    app.innerHTML = card(header() + '<div id="pqQ"></div><button type="button" class="pq-btn pq-next" id="pqNext" hidden>' + T('Siguiente ➜', 'Next ➜') + '</button>');
    CKM.render(document.getElementById('pqQ'), q, lang, function (ok, info) {
      onAnswer(ok, info || { solved: ok, tries: 1 });
      var b = document.getElementById('pqNext'); b.hidden = false; b.focus();
      b.addEventListener('click', next);
      view = function () {};
    }, { retry: !!retry });
  }

  // ── Practice ────────────────────────────────────────────────────────────────
  var N = 10;

  // Spaced review: goals practiced before that are due again. Progress keys are
  // "grade|area|goal" → {ok, n, d: 'YYYY-MM-DD'} (practica-motor.js CKP.record).
  var DAY_MS = 86400000, REVIEW_AFTER_DAYS = 14, WEAK_AFTER_DAYS = 3, WEAK_RATE = 0.7, MIN_TRIES = 3;
  function dueReviews(kid) {
    var now = Date.now();
    return Object.keys(kid.goals).map(function (id) {
      var p = id.split('|'), st = kid.goals[id], G = grade(p[0]), goal = +p[2];
      if (!G || !G.goals[p[1]] || !G.goals[p[1]][goal] || st.n < MIN_TRIES || !st.d) return null;
      var days = Math.floor((now - Date.parse(st.d)) / DAY_MS), rate = st.ok / st.n;
      var due = days >= REVIEW_AFTER_DAYS || (rate < WEAK_RATE && days >= WEAK_AFTER_DAYS);
      return due ? { g: p[0], a: p[1], m: goal, days: days, weak: rate < WEAK_RATE } : null;
    }).filter(Boolean).sort(function (x, y) { return (y.weak - x.weak) || (y.days - x.days); }).slice(0, 2);
  }
  function reviewBox(kid) {
    var due = dueReviews(kid);
    if (!due.length) return '';
    return '<h2 class="pq-h2">🔁 ' + T('Para repasar hoy', 'To review today') + '</h2><div class="pq-pick" style="grid-template-columns:1fr">' +
      due.map(function (r) {
        var t = grade(r.g).goals[r.a][r.m];
        return '<button type="button" data-review="' + r.g + '|' + r.a + '|' + r.m + '">' + esc(T(t[0], t[1])) +
          '<small>' + esc(T(grade(r.g).short_es, grade(r.g).short_en)) + ' · ' + (r.weak ? T('para reforzar', 'to strengthen') : T('hace ' + r.days + ' días', r.days + ' days ago')) + '</small></button>';
      }).join('') + '</div>';
  }
  function practicePicker(sel) {
    sel = sel || {};
    var kid = CKP.kid();
    sel.g = sel.g || (kid.nivel.math && kid.nivel.math.g && grade(kid.nivel.math.g) ? kid.nivel.math.g : 'g1');
    sel.a = sel.a || 'math';
    view = function () { practicePicker(sel); };
    var goals = CKM.goalsWithPractice(sel.g, sel.a, lang), G = grade(sel.g);
    var html = reviewBox(kid) + '<h2 class="pq-h2">' + T('1. Elige el grado', '1. Choose the grade') + '</h2><div class="pq-pick">' +
      D.grades.map(function (g) { return '<button type="button" data-g="' + g.id + '"' + (g.id === sel.g ? ' class="on"' : '') + '>' + esc(T(g.short_es, g.short_en)) + '<small>' + esc(g.ages) + ' ' + T('años', 'yrs') + '</small></button>'; }).join('') + '</div>' +
      '<h2 class="pq-h2">' + T('2. Elige la materia', '2. Choose the subject') + '</h2><div class="pq-pick">' +
      Object.keys(AREA).map(function (a) { return '<button type="button" data-a="' + a + '"' + (a === sel.a ? ' class="on"' : '') + '>' + esc(areaName(a)) + '</button>'; }).join('') + '</div>' +
      '<h2 class="pq-h2">' + T('3. ¿Qué quieres practicar?', '3. What do you want to practice?') + '</h2><div class="pq-pick" style="grid-template-columns:1fr">' +
      '<button type="button" data-m=""' + (sel.m == null ? ' class="on"' : '') + '>🎲 ' + T('Un poco de todo', 'A bit of everything') + '</button>' +
      goals.map(function (i) { var t = G.goals[sel.a][i]; return '<button type="button" data-m="' + i + '"' + (sel.m === i ? ' class="on"' : '') + '>' + esc(T(t[0], t[1])) + '</button>'; }).join('') + '</div>' +
      '<div class="pq-btns"><button type="button" class="pq-btn" id="pqGo">▶ ' + T('Empezar (10 preguntas)', 'Start (10 questions)') + '</button></div>';
    app.innerHTML = card(html);
    app.querySelectorAll('[data-g]').forEach(function (b) { b.onclick = function () { sel.g = b.dataset.g; sel.m = null; practicePicker(sel); }; });
    app.querySelectorAll('[data-a]').forEach(function (b) { b.onclick = function () { sel.a = b.dataset.a; sel.m = null; practicePicker(sel); }; });
    app.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { sel.m = b.dataset.m === '' ? null : +b.dataset.m; practicePicker(sel); }; });
    document.getElementById('pqGo').onclick = function () { practice(sel.g, sel.a, sel.m); };
    app.querySelectorAll('[data-review]').forEach(function (b) { b.onclick = function () { var r = b.dataset.review.split('|'); practice(r[0], r[1], +r[2]); }; });
  }

  function practice(g, a, m) {
    var url = '?grado=' + g + '&area=' + a + (m != null ? '&meta=' + m : '');
    history.replaceState(null, '', url);
    var i = 0, ok = 0, ok2 = 0;
    var head = function () { var G = grade(g); return top(T(G.short_es, G.short_en) + ' · ' + areaName(a) + (m != null ? ' · ' + T(G.goals[a][m][0], G.goals[a][m][1]) : ''), i, N); };
    (function step() {
      if (i >= N) return practiceEnd(g, a, m, ok, ok2);
      var q = CKM.question(g, a, m, lang);
      ask(head, q, function (right, info) { if (right) ok++; else if (info.solved) ok2++; CKP.record(g, a, q.g, right); }, function () { i++; step(); }, true);
    })();
  }

  function practiceEnd(g, a, m, ok, ok2) {
    ok2 = ok2 || 0;
    CKP.session(g, a, ok, N, 'practica');
    if (window.ckUso) ckUso('practica', a + '-' + g);
    view = function () { practiceEnd(g, a, m, ok, ok2); };
    var stars = ok >= 9 ? 3 : ok >= 7 ? 2 : ok >= 5 ? 1 : 0, G = grade(g);
    var msg = stars === 3 ? T('¡Lo dominas! Prueba el siguiente grado o una meta nueva.', 'You’ve got it! Try the next grade or a new goal.')
      : stars >= 1 ? T('¡Vas muy bien! Una ronda más y lo dominas.', 'You’re doing great! One more round and you’ve got it.')
      : T('Sigue practicando: imprime una ficha de este tema y vuelve a intentarlo.', 'Keep practicing: print a worksheet on this topic and try again.');
    app.innerHTML = card('<h2 class="pq-h2">' + T('¡Terminaste!', 'All done!') + '</h2><div class="pq-stars">' + '⭐'.repeat(stars) + '☆'.repeat(3 - stars) + '</div>' +
      '<p class="pq-note"><b>' + ok + '/' + N + '</b> ' + T('a la primera', 'on the first try') +
      (ok2 ? ' · <b>' + ok2 + '</b> ' + T('más en el segundo intento 💪', 'more on the second try 💪') : '') + '. ' + esc(msg) + '</p>' +
      '<div class="pq-btns"><button type="button" class="pq-btn" id="pqAgain">🔁 ' + T('Otra ronda', 'Another round') + '</button>' +
      '<button type="button" class="pq-btn alt" id="pqChange">🎯 ' + T('Cambiar tema', 'Change topic') + '</button>' +
      '<a class="pq-btn alt" href="/grado/' + G.slug + '/">🖨️ ' + T('Fichas de ', 'Worksheets for ') + esc(T(G.short_es, G.short_en)) + '</a>' +
      '<a class="pq-btn alt" href="/progreso-escolar.html">📈 ' + T('Ver progreso', 'See progress') + '</a></div>');
    document.getElementById('pqAgain').onclick = function () { practice(g, a, m); };
    document.getElementById('pqChange').onclick = function () { history.replaceState(null, '', location.pathname); practicePicker({ g: g, a: a, m: m }); };
  }

  // ── Level test ──────────────────────────────────────────────────────────────
  // Per area: start at the grade for the child's age, 4 questions per grade.
  // 3+ right → go up a grade; 2 or fewer → go down. Stops when the edge is found.
  // 5 questions per round (one per goal), pass with 4: guessing alone passes ~2% of the
  // time (it was ~5% with 3 of 4), so the result is not inflated by multiple choice.
  var PER = 5, PASS = 4, ORDER = CKM.GRADES;
  function levelStart() {
    view = levelStart;
    var kid = CKP.kid();
    app.innerHTML = card('<h2 class="pq-h2">' + T('¿Cuántos años tiene?', 'How old is your child?') + '</h2><div class="pq-pick">' +
      [3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<button type="button" data-age="' + n + '">' + n + '<small>' + T('años', 'years') + '</small></button>'; }).join('') + '</div>' +
      '<p class="pq-note"><label>' + T('Nombre (opcional, solo se guarda en este dispositivo):', 'Name (optional, saved only on this device):') + '<br><input class="pq-in" id="pqName" maxlength="30" value="' + esc(kid.name || '') + '"></label></p>' +
      '<p class="pq-note">' + T('Son unas 10 a 15 preguntas de matemáticas y otras tantas de lectura (unos 10 minutos). Si tu hijo todavía no lee, léele tú las preguntas o toca 🔊.', 'About 10–15 math questions and the same for reading (about 10 minutes). If your child can’t read yet, read the questions aloud or tap 🔊.') + '</p>');
    app.querySelectorAll('[data-age]').forEach(function (b) {
      b.onclick = function () {
        var name = document.getElementById('pqName').value.trim(), k = CKP.kid();
        var hasData = Object.keys(k.goals).length || Object.keys(k.nivel).length;
        if (name && k.name && name !== k.name && hasData) CKP.addKid(name); else if (name) CKP.rename(name);
        var start = AGE_GRADE[+b.dataset.age], res = {};
        levelArea('math', start, function (r) { res.math = r; levelArea('ela', start, function (r2) { res.ela = r2; levelEnd(res); }); });
      };
    });
  }

  function levelArea(area, start, done) {
    var tried = {}, pos = ORDER.indexOf(start), round = 0;
    (function nextRound() {
      var g = ORDER[pos], goals = CKM.goalsWithPractice(g, area, lang), qs = 0, ok = 0, used = [];
      round++;
      var head = function () { return top(areaName(area) + ' · ' + T('Ronda ', 'Round ') + round, qs, PER); };
      (function step() {
        if (qs >= PER) {
          tried[g] = ok >= PASS;
          var up = ORDER[pos + 1], down = ORDER[pos - 1];
          if (tried[g] && up && tried[up] === undefined && round < 5) { pos++; return nextRound(); }
          if (!tried[g] && down && tried[down] === undefined && round < 5) { pos--; return nextRound(); }
          var passed = ORDER.filter(function (x) { return tried[x]; });
          var level = passed.length ? passed[passed.length - 1] : null;
          CKP.setLevel(area, level || 'pre');
          return done({ level: level, tried: tried });
        }
        var free = goals.filter(function (x) { return used.indexOf(x) === -1; });
        var goal = (free.length ? free : goals)[Math.floor(Math.random() * (free.length || goals.length))];
        used.push(goal);
        var q = CKM.question(g, area, goal, lang);
        ask(head, q, function (right) { if (right) ok++; CKP.record(g, area, q.g, right); }, function () { qs++; step(); });
      })();
    })();
  }

  function levelEnd(res) {
    view = function () { levelEnd(res); };
    CKP.session(res.math.level || 'pre', 'nivel', 0, 0, 'nivel');
    if (window.ckUso) ckUso('nivel', (res.math.level || 'pre') + '-' + (res.ela.level || 'pre'));
    var kid = CKP.kid();
    var box = function (area) {
      var r = res[area], lvl = r.level, next = lvl ? ORDER[ORDER.indexOf(lvl) + 1] : ORDER[0];
      return '<div class="pq-res"><div class="em">' + AREA[area][0] + '</div>' + esc(T(AREA[area][1], AREA[area][2])) + '<b>' + esc(lvl ? gname(lvl) : T('Empezando', 'Just starting')) + '</b>' +
        '<p class="pq-note">' + (lvl ? T('Domina lo básico de este grado.', 'Has the basics of this grade.') : T('Empecemos por Pre-K, paso a paso.', 'Let’s start with Pre-K, step by step.')) + '</p>' +
        (next ? '<a class="pq-btn" href="/practica.html?grado=' + next + '&area=' + area + '">' + T('Practicar ', 'Practice ') + esc(T(grade(next).short_es, grade(next).short_en)) + '</a>' : '<p class="pq-note">' + T('¡Ya está al nivel de 5.º! 🎓', 'Already at 5th grade level! 🎓') + '</p>') + '</div>';
    };
    app.innerHTML = card('<h2 class="pq-h2">🎉 ' + T('Resultado', 'Result') + (kid.name ? ' — ' + esc(kid.name) : '') + '</h2><div class="pq-result">' + box('math') + box('ela') + '</div>' +
      '<p class="pq-note">' + T('Es una guía rápida, no un examen oficial. Repite la prueba cada 2 o 3 meses para ver el avance.', 'This is a quick guide, not an official test. Repeat it every 2–3 months to see progress.') + '</p>' +
      '<div class="pq-btns"><a class="pq-btn" href="/progreso-escolar.html">📈 ' + T('Ver su progreso y la guía para papás', 'See progress and the parent guide') + '</a><button type="button" class="pq-btn alt" id="pqRedo">🔁 ' + T('Repetir prueba', 'Retake test') + '</button></div>');
    document.getElementById('pqRedo').onclick = levelStart;
  }

  applyStatic();
  app.innerHTML = card('<p class="pq-note">⏳</p>');
  CKM.data().then(function (d) {
    D = d;
    if (MODE === 'nivel') return levelStart();
    var p = new URLSearchParams(location.search), g = p.get('grado'), a = p.get('area'), m = p.get('meta');
    if (grade(g) && AREA[a]) {
      var mi = m == null || m === '' ? null : +m;
      if (mi != null && CKM.goalsWithPractice(g, a, lang).indexOf(mi) === -1) mi = null;
      return practice(g, a, mi);
    }
    practicePicker();
  }).catch(function () {
    app.innerHTML = card('<p class="pq-note">' + T('No se pudo cargar. Revisa tu conexión y recarga la página.', 'Could not load. Check your connection and reload the page.') + '</p>');
  });
})();
