// practica-motor.js — shared engine for /prueba-nivel.html, /practica.html, /progreso-escolar.html.
//   CKM.data()            loads /data/practica.json (grades, goals, guides, reading bank)
//   CKM.question(g, area, goal?, lang)  one question for a grade: math is generated here,
//                         reading comes from the JSON bank. Shape:
//                         { area, g: goal index, q: [es, en] | text, vis?, o: [opt], a, passage? }
//                         an option is a string (same in both languages) or [es, en].
//   CKP                   progress per child in localStorage ("ck_progreso").
(function () {
  'use strict';
  var R = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var gcd = function (a, b) { return b ? gcd(b, a % b) : a; };
  var key = function (o) { return Array.isArray(o) ? o[0] : String(o); };

  // Multiple choice from a right answer and candidate wrong answers (duplicates and
  // negatives dropped, at most 4 options).
  function mc(q, right, wrong, extra) {
    var seen = {}, opts = [right];
    seen[key(right)] = 1;
    for (var i = 0; i < wrong.length && opts.length < 4; i++) {
      var k = key(wrong[i]);
      if (seen[k] || (typeof wrong[i] === 'number' && wrong[i] < 0)) continue;
      seen[k] = 1; opts.push(wrong[i]);
    }
    opts = shuffle(opts);
    var out = { q: q, o: opts, a: opts.indexOf(right) };
    for (var x in extra || {}) out[x] = extra[x];
    return out;
  }
  function near(n, spread) { spread = spread || 3; var out = []; for (var d = 1; d <= spread; d++) out.push(n + d, n - d); return shuffle(out).filter(function (x) { return x >= 0; }); }
  var EMO = ['🍎', '⭐', '🐟', '🚗', '🌸', '🐶', '🍪', '🎈', '🦋', '🍓'];
  var NUM_ES = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'];
  var NUM_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  var NAMES = ['Ana', 'Leo', 'Sofi', 'Mateo', 'Emma', 'Lucas', 'Mia', 'Diego'];
  var rep = function (e, n) { return new Array(n + 1).join(e); };
  var frac = function (a, b) { return a + '/' + b; };
  function simp(a, b) { var g = gcd(a, b); return b / g === 1 ? String(a / g) : frac(a / g, b / g); }
  var others = function (list, one) { return list.filter(function (x) { return x !== one; }).map(function (x) { return x[1]; }); };

  // ── Math by grade: one generator per year goal (same order as grados.js) ──────
  var MATH = {
    prek: [
      function () { var n = R(1, 10), e = pick(EMO); return mc(['¿Cuántos hay?', 'How many are there?'], n, near(n, 2), { vis: rep(e, n) }); },
      function () { var n = R(0, 10); return mc(['¿Cuál es el número ' + NUM_ES[n] + '?', 'Which one is the number ' + NUM_EN[n] + '?'], n, near(n, 3), { big: 1 }); },
      function () {
        var a = R(1, 6), b = R(1, 6); while (b === a) b = R(1, 6);
        var e = pick(EMO), more = Math.random() < 0.6, right = (a > b) === more ? 'A' : 'B';
        return mc(more ? ['¿Dónde hay MÁS?', 'Which group has MORE?'] : ['¿Dónde hay MENOS?', 'Which group has FEWER?'], right, [right === 'A' ? 'B' : 'A'], { vis: 'A: ' + rep(e, a) + '\nB: ' + rep(e, b), big: 1 });
      },
      function () {
        var S = [['🔵', ['círculo', 'circle']], ['🟥', ['cuadrado', 'square']], ['🔺', ['triángulo', 'triangle']], ['⭐', ['estrella', 'star']], ['❤️', ['corazón', 'heart']]];
        var s = pick(S); return mc(['¿Qué figura es?', 'What shape is this?'], s[1], shuffle(others(S, s)), { vis: s[0], huge: 1 });
      },
      function () {
        var e = shuffle(['🔴', '🔵', '🟡', '🟢', '🟣']), kind = R(0, 2);
        var unit = kind === 0 ? [e[0], e[1]] : kind === 1 ? [e[0], e[0], e[1]] : [e[0], e[1], e[2]], seq = [];
        for (var i = 0; i < 7; i++) seq.push(unit[i % unit.length]);
        var next = unit[7 % unit.length];
        return mc(['¿Qué sigue?', 'What comes next?'], next, e.filter(function (x) { return x !== next; }), { vis: seq.join(' ') + ' ❓', big: 1 });
      },
    ],
    k: [
      function () {
        if (Math.random() < 0.5) { var s = R(1, 6) * 10; return mc(['¿Qué número sigue?', 'What number comes next?'], s + 30, [s + 20, s + 31, s + 40, s + 13], { vis: s + ', ' + (s + 10) + ', ' + (s + 20) + ', ❓' }); }
        var n = R(11, 96); return mc(['¿Qué número sigue?', 'What number comes next?'], n + 3, near(n + 3, 2), { vis: n + ', ' + (n + 1) + ', ' + (n + 2) + ', ❓' });
      },
      function () {
        var n = R(1, 19), after = Math.random() < 0.5;
        return mc(after ? ['¿Qué número va DESPUÉS del ' + n + '?', 'What number comes AFTER ' + n + '?'] : ['¿Qué número va ANTES del ' + n + '?', 'What number comes BEFORE ' + n + '?'],
          after ? n + 1 : n - 1, [after ? n - 1 : n + 1, n, n + 2, n - 2], { big: 1 });
      },
      function () {
        var e = pick(EMO);
        if (Math.random() < 0.5) { var a = R(1, 5), b = R(1, 5); return mc(['¿Cuántos son en total?', 'How many in all?'], a + b, near(a + b, 2), { vis: rep(e, a) + ' + ' + rep(e, b) + '\n' + a + ' + ' + b + ' = ❓' }); }
        var c = R(3, 10), d = R(1, c - 1); return mc(['¿Cuántos quedan?', 'How many are left?'], c - d, near(c - d, 2), { vis: rep(e, c) + '\n' + c + ' − ' + d + ' = ❓' });
      },
      function () {
        var a = R(0, 20), b = R(0, 20); while (b === a) b = R(0, 20);
        var big = Math.random() < 0.5;
        return mc(big ? ['¿Cuál número es MAYOR?', 'Which number is GREATER?'] : ['¿Cuál número es MENOR?', 'Which number is LESS?'], big ? Math.max(a, b) : Math.min(a, b), [big ? Math.min(a, b) : Math.max(a, b)], { big: 1 });
      },
      function () {
        var S = [['⚽', ['esfera', 'sphere']], ['🎲', ['cubo', 'cube']], ['🍦', ['cono', 'cone']], ['🥫', ['cilindro', 'cylinder']]];
        var s = pick(S); return mc(['¿Qué forma tiene?', 'What solid shape is it?'], s[1], others(S, s), { vis: s[0], huge: 1 });
      },
    ],
    g1: [
      function () {
        if (Math.random() < 0.5) { var a = R(2, 12), b = R(2, 20 - a); return mc(['Resuelve:', 'Solve:'], a + b, near(a + b, 3), { vis: a + ' + ' + b + ' = ❓' }); }
        var c = R(8, 20), d = R(2, c - 1); return mc(['Resuelve:', 'Solve:'], c - d, near(c - d, 3), { vis: c + ' − ' + d + ' = ❓' });
      },
      function () {
        var t = R(1, 9), u = R(0, 9), n = t * 10 + u;
        return mc(['¿Qué número tiene ' + t + ' decenas y ' + u + ' unidades?', 'Which number has ' + t + ' tens and ' + u + ' ones?'], n, [u * 10 + t, n + 10, n - 10, t + u]);
      },
      function () {
        var who = pick(NAMES), add = Math.random() < 0.5, a = add ? R(3, 12) : R(8, 20), b = add ? R(2, 8) : R(2, a - 2), r = add ? a + b : a - b;
        return mc(add ? [who + ' tiene ' + a + ' canicas y le regalan ' + b + ' más. ¿Cuántas tiene ahora?', who + ' has ' + a + ' marbles and gets ' + b + ' more. How many now?']
                      : ['Hay ' + a + ' pájaros en un árbol y se van ' + b + '. ¿Cuántos quedan?', 'There are ' + a + ' birds in a tree and ' + b + ' fly away. How many are left?'],
          r, [add ? a - b : a + b].concat(near(r, 2)));
      },
      function () {
        var h = R(1, 12), half = Math.random() < 0.5, CL = Array.from('🕐🕑🕒🕓🕔🕕🕖🕗🕘🕙🕚🕛'), HF = Array.from('🕜🕝🕞🕟🕠🕡🕢🕣🕤🕥🕦🕧');
        var t = function (hh, m) { return ((hh + 11) % 12 + 1) + ':' + (m ? '30' : '00'); };
        return mc(['¿Qué hora marca el reloj?', 'What time does the clock show?'], t(h, half), [t(h, !half), t(h + 1, half), t(h - 1, !half), t(h + 6, half)], { vis: (half ? HF : CL)[h - 1], huge: 1 });
      },
      function () {
        if (Math.random() < 0.5) { var n = R(1, 10) * 2; return mc(['¿Cuál es la mitad de ' + n + '?', 'What is half of ' + n + '?'], n / 2, [n * 2].concat(near(n / 2, 2))); }
        var p = pick([2, 4]), H = ['una mitad', 'a half'], Q = ['un cuarto', 'a fourth'];
        return mc(['Partes una pizza en ' + p + ' partes iguales. ¿Cómo se llama cada parte?', 'You cut a pizza into ' + p + ' equal parts. What is each part called?'], p === 2 ? H : Q, [p === 2 ? Q : H, ['un tercio', 'a third'], ['un entero', 'a whole']], { vis: '🍕' });
      },
    ],
    g2: [
      function () {
        if (Math.random() < 0.5) { var a = R(15, 70), b = R(11, 99 - a); return mc(['Resuelve:', 'Solve:'], a + b, [a + b + 10, a + b - 10, a + b + 1, a + b - 1], { vis: a + ' + ' + b + ' = ❓' }); }
        var c = R(40, 99), d = R(11, c - 10); return mc(['Resuelve:', 'Solve:'], c - d, [c - d + 10, c - d - 10, c - d + 1, c + d], { vis: c + ' − ' + d + ' = ❓' });
      },
      function () {
        var h = R(1, 9), t = R(0, 9), u = R(0, 9), n = h * 100 + t * 10 + u;
        if (Math.random() < 0.5) return mc(['¿Qué número tiene ' + h + ' centenas, ' + t + ' decenas y ' + u + ' unidades?', 'Which number has ' + h + ' hundreds, ' + t + ' tens and ' + u + ' ones?'], n, [h * 100 + u * 10 + t, u * 100 + t * 10 + h, n + 100, n + 10]);
        return mc(['¿Cuánto vale el ' + h + ' en ' + n + '?', 'What is the value of the ' + h + ' in ' + n + '?'], h * 100, [h, h * 10, h * 1000], { big: 1 });
      },
      function () {
        var q = R(0, 3), d = R(0, 3), ni = R(0, 2), p = R(0, 4); if (q + d + ni + p < 2) { q = 1; d = 1; }
        var tot = q * 25 + d * 10 + ni * 5 + p, coins = [], f = function (c) { return c + '¢'; };
        [[q, '25¢'], [d, '10¢'], [ni, '5¢'], [p, '1¢']].forEach(function (c) { for (var i = 0; i < c[0]; i++) coins.push(c[1]); });
        return mc(['¿Cuánto dinero hay?', 'How much money is there?'], f(tot), [f(tot + 5), f(tot - 5), f(tot + 10), f(q + d + ni + p)], { vis: coins.join('  ') });
      },
      function () {
        var h = R(1, 10), m = R(0, 9) * 5, add = pick([5, 10, 15, 20, 30]);
        var t = function (mm) { return (h + Math.floor(mm / 60)) + ':' + ('0' + (mm % 60)).slice(-2); };
        return mc(['Son las ' + t(m) + '. ¿Qué hora será en ' + add + ' minutos?', 'It is ' + t(m) + '. What time will it be in ' + add + ' minutes?'], t(m + add), [t(m + add + 5), t(m + add + 10), m + add >= 5 ? t(m + add - 5) : t(m + add + 15)], { vis: '🕰️' });
      },
      function () {
        var g = R(2, 5), n = R(2, 5), e = pick(EMO), groups = [];
        for (var i = 0; i < g; i++) groups.push(rep(e, n));
        return mc([g + ' grupos de ' + n + '. ¿Cuántos hay en total?', g + ' groups of ' + n + '. How many in all?'], g * n, [g + n, g * n + n, g * n - 1, g * n + 1], { vis: groups.join('   ') });
      },
    ],
    g3: [
      function () {
        var a = R(2, 10), b = R(2, 10);
        if (Math.random() < 0.5) return mc(['Resuelve:', 'Solve:'], a * b, [a * b + a, a * b - b, a + b, a * (b + 2)], { vis: a + ' × ' + b + ' = ❓' });
        return mc(['Resuelve:', 'Solve:'], b, [b + 1, b - 1, b + 2, a * b - a], { vis: (a * b) + ' ÷ ' + a + ' = ❓' });
      },
      function () {
        var d = R(3, 8), k = R(1, d - 1);
        return mc(['¿Qué fracción de la tira está pintada de verde?', 'What fraction of the strip is green?'], frac(k, d), [frac(d - k, d), frac(k, d + 1), frac(d, k), frac(k, d - k)], { vis: rep('🟩', k) + rep('⬜', d - k) });
      },
      function () {
        var w = R(3, 12), h = R(2, 9), area = Math.random() < 0.5, u = function (v, sq) { return v + (sq ? ' cm²' : ' cm'); };
        var q = area ? ['Un rectángulo mide ' + w + ' cm de largo y ' + h + ' cm de ancho. ¿Cuál es su ÁREA?', 'A rectangle is ' + w + ' cm long and ' + h + ' cm wide. What is its AREA?']
                     : ['Un rectángulo mide ' + w + ' cm de largo y ' + h + ' cm de ancho. ¿Cuál es su PERÍMETRO?', 'A rectangle is ' + w + ' cm long and ' + h + ' cm wide. What is its PERIMETER?'];
        return area ? mc(q, u(w * h, 1), [u(2 * (w + h), 1), u(w + h, 1), u(w * h + w, 1)]) : mc(q, u(2 * (w + h)), [u(w * h), u(w + h), u(2 * w + h)]);
      },
      function () {
        var who = pick(NAMES), a = R(5, 30), b = R(2, 6), c = R(3, 9);
        return mc([who + ' tiene ' + a + ' estampas. Compra ' + b + ' sobres con ' + c + ' estampas cada uno. ¿Cuántas tiene ahora?', who + ' has ' + a + ' stickers and buys ' + b + ' packs with ' + c + ' stickers each. How many now?'], a + b * c, [a + b + c, b * c, (a + b) * c, a + b * c + c]);
      },
      function () {
        var hund = Math.random() < 0.4, step = hund ? 100 : 10, n = hund ? R(101, 989) : R(11, 989);
        if (n % step === 0) n += 3;
        var r = Math.round(n / step) * step;
        return mc(hund ? ['Redondea ' + n + ' a la centena más cercana.', 'Round ' + n + ' to the nearest hundred.'] : ['Redondea ' + n + ' a la decena más cercana.', 'Round ' + n + ' to the nearest ten.'], r, [r + step, r - step, n], { big: 1 });
      },
    ],
    g4: [
      function () {
        var a, b; if (Math.random() < 0.5) { a = R(102, 899); b = R(3, 9); } else { a = R(12, 45); b = R(11, 29); }
        var p = a * b; return mc(['Resuelve:', 'Solve:'], p, [p + 10, p - b, p + a, a * (b - 1)], { vis: a + ' × ' + b + ' = ❓' });
      },
      function () {
        var d = R(3, 9), q = R(3, 15), r = R(1, d - 1), n = d * q + r, f = function (x, y) { return [x + ' residuo ' + y, x + ' R ' + y]; };
        return mc(['Resuelve:', 'Solve:'], f(q, r), [f(q, r + 1 < d ? r + 1 : r - 1), f(q + 1, r), f(q - 1, r), f(q, 0)], { vis: n + ' ÷ ' + d + ' = ❓' });
      },
      function () {
        if (Math.random() < 0.5) {
          var b = pick([2, 3, 4, 5]), a = R(1, b - 1), k = R(2, 4);
          return mc(['Completa la fracción equivalente:', 'Complete the equivalent fraction:'], a * k, [a + k, a * k + 1, b * k, a], { vis: frac(a, b) + ' = ❓/' + (b * k) });
        }
        var d = R(4, 12), x = R(1, d - 2), y = R(1, d - x - 1);
        return mc(['Resuelve:', 'Solve:'], frac(x + y, d), [frac(x + y, d + d), frac(x * y, d), frac(x + y + 1, d)], { vis: frac(x, d) + ' + ' + frac(y, d) + ' = ❓' });
      },
      function () {
        if (Math.random() < 0.5) { var t = R(1, 9); return mc(['¿Cómo se escribe "' + NUM_ES[t] + ' décimas"?', 'How do you write "' + NUM_EN[t] + ' tenths"?'], '0.' + t, ['0.0' + t, t + '.0', '1.' + t], { big: 1 }); }
        var a = R(1, 9) / 10, b = R(11, 99) / 100; while (Math.abs(a - b) < 0.01 || b * 10 % 1 === 0) b = R(11, 99) / 100;
        return mc(['¿Cuál número es MAYOR?', 'Which number is GREATER?'], String(Math.max(a, b)), [String(Math.min(a, b))], { big: 1 });
      },
      function () {
        var kind = R(0, 2), deg = kind === 0 ? R(2, 8) * 10 : kind === 1 ? 90 : R(10, 17) * 10, N = [['agudo', 'acute'], ['recto', 'right'], ['obtuso', 'obtuse']];
        return mc(['Un ángulo de ' + deg + '° es…', 'An angle of ' + deg + '° is…'], N[kind], N.filter(function (x, i) { return i !== kind; }).concat([['llano', 'straight']]), { vis: '📐 ' + deg + '°' });
      },
    ],
    g5: [
      function () {
        var a = R(110, 899) / 100, b = R(110, 899) / 100, add = Math.random() < 0.5, f = function (x) { return (Math.round(x * 100) / 100).toFixed(2); };
        if (!add && b > a) { var t = a; a = b; b = t; }
        var r = add ? a + b : a - b;
        return mc(['Resuelve:', 'Solve:'], f(r), [f(r + 0.1), f(r + 1), f(r * 10), f(r + 0.01)], { vis: a.toFixed(2) + (add ? ' + ' : ' − ') + b.toFixed(2) + ' = ❓' });
      },
      function () {
        var b = pick([2, 3, 4]), k = pick([2, 3]), d = b * k, x = R(1, b - 1), y = R(1, d - 1), num = x * k + y, right = simp(num, d);
        return mc(['Resuelve y simplifica:', 'Solve and simplify:'], right, [frac(x + y, b + d), simp(num + 1, d), frac(x + y, d), simp(num, d * 2)], { vis: frac(x, b) + ' + ' + frac(y, d) + ' = ❓' });
      },
      function () {
        var a = R(1, 4), b = R(a + 1, 6), c = R(1, 4), d = R(c + 1, 6), right = simp(a * c, b * d);
        var wrong = [frac(a + c, b + d), simp(a * d, b * c), simp(a * c + 1, b * d), frac(a * c, b + d)].filter(function (w) { return w !== right; });
        return mc(['Resuelve y simplifica:', 'Solve and simplify:'], right, wrong, { vis: frac(a, b) + ' × ' + frac(c, d) + ' = ❓' });
      },
      function () {
        var l = R(2, 9), w = R(2, 6), h = R(2, 6), u = function (v) { return v + ' cm³'; };
        return mc(['Una caja mide ' + l + ' cm × ' + w + ' cm × ' + h + ' cm. ¿Cuál es su volumen?', 'A box is ' + l + ' cm × ' + w + ' cm × ' + h + ' cm. What is its volume?'], u(l * w * h), [u(l + w + h), u(l * w), u(2 * (l * w + l * h + w * h)), u(l * w * h + l)], { vis: '📦' });
      },
      function () {
        var x = R(1, 9), y = R(1, 9); while (y === x) y = R(1, 9);
        var p = function (a, b) { return '(' + a + ', ' + b + ')'; };
        return mc(['Sales de (0, 0), avanzas ' + x + ' a la derecha y ' + y + ' hacia arriba. ¿En qué punto estás?', 'Start at (0, 0), move ' + x + ' right and ' + y + ' up. Where are you?'], p(x, y), [p(y, x), p(x, 0), p(x + 1, y), p(0, y)], { vis: '📍' });
      },
    ],
  };

  var DATA = null;
  function data() {
    if (DATA) return Promise.resolve(DATA);
    return fetch('/data/practica.json').then(function (r) { if (!r.ok) throw new Error('practica.json ' + r.status); return r.json(); }).then(function (d) { DATA = d; return d; });
  }
  var recent = {};
  function question(gid, area, goal, lang) {
    if (area === 'math') {
      var gens = MATH[gid], i = goal == null ? R(0, gens.length - 1) : goal;
      var q = gens[i](); q.g = i; q.area = 'math'; q.gid = gid; return q;
    }
    var bank = DATA.ela[gid][lang], pool = goal == null ? bank : bank.filter(function (x) { return x.g === goal; });
    if (!pool.length) pool = bank;
    var it, tries = 0, seen = recent[gid + lang] || [];
    do { it = pick(pool); tries++; } while (seen.indexOf(it) !== -1 && tries < 30);
    seen.push(it); if (seen.length > Math.min(40, pool.length - 1)) seen.shift(); recent[gid + lang] = seen;
    var opts = shuffle(it.o);
    var out = { area: 'ela', gid: gid, g: it.g, q: it.q, o: opts, a: opts.indexOf(it.o[it.a]), vis: it.e, big: it.big, noSay: it.noSay };
    if (it.e) out.huge = 1;
    if (it.p != null) out.passage = DATA.passages[gid][lang][it.p];
    return out;
  }
  // Goal indexes that have practice questions, per grade and area.
  function goalsWithPractice(gid, area, lang) {
    if (area === 'math') return MATH[gid].map(function (_, i) { return i; });
    var s = {}; DATA.ela[gid][lang].forEach(function (x) { s[x.g] = 1; }); return Object.keys(s).map(Number);
  }

  // ── Rendering one question ────────────────────────────────────────────────────
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var txt = function (v, lang) { return Array.isArray(v) ? v[lang === 'en' ? 1 : 0] : String(v); };
  function say(text, lang) {
    if (!window.speechSynthesis) return;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text.replace(/❓/g, '').replace(/−/g, lang === 'en' ? ' minus ' : ' menos '));
      u.lang = lang === 'en' ? 'en-US' : 'es-US'; u.rate = 0.9;
      speechSynthesis.speak(u);
    } catch (e) { /* no voice available */ }
  }
  // Praise mixes the result with the effort ("you thought it through"), not only "correct".
  var PRAISE = [['¡Muy bien! 🎉', 'Great job! 🎉'], ['¡Pensaste muy bien! 🧠', 'Great thinking! 🧠'], ['¡Correcto! 👏', 'Correct! 👏'], ['¡Eso es! Sigue así 💪', 'That’s it! Keep going 💪']];
  var PRAISE_RETRY = [['¡No te rendiste y lo lograste! 💪', 'You didn’t give up and got it! 💪'], ['¡Lo pensaste otra vez y lo lograste! 🌟', 'You thought again and got it! 🌟']];
  var TRY_AGAIN = ['¡Buen intento! Piénsalo otra vez 💪', 'Good try! Think again 💪'];
  var SOFT = '#f59e0b';   // mistakes in soft orange, not red: less discouraging for 4–6 year-olds

  // A method hint per math goal (same order as MATH). It never gives the answer: it is shown
  // after the first mistake, and again under the answer after the second.
  var HINT = {
    prek: [['Toca cada uno con el dedo y cuenta en voz alta.', 'Touch each one and count out loud.'],
      ['Cuenta con los dedos hasta llegar a ese número.', 'Count on your fingers up to that number.'],
      ['Cuenta cada grupo y compara: ¿cuál número es más grande?', 'Count each group and compare: which number is bigger?'],
      ['Fíjate en los lados y en las puntas de la figura.', 'Look at the sides and corners of the shape.'],
      ['Di los colores en voz alta: ¿qué se repite?', 'Say the colors out loud: what repeats?']],
    k: [['Sigue contando desde el último número.', 'Keep counting from the last number.'],
      ['Después es uno más; antes es uno menos.', 'After means one more; before means one less.'],
      ['Juntar es sumar; quitar es restar. Cuenta los dibujos.', 'Putting together is adding; taking away is subtracting. Count the pictures.'],
      ['En la recta numérica, el número mayor está más a la derecha.', 'On a number line, the greater number is further right.'],
      ['Piensa en un objeto de verdad con esa forma.', 'Think of a real object with that shape.']],
    g1: [['Empieza en el número más grande y cuenta hacia adelante para sumar, o hacia atrás para restar.', 'Start at the bigger number and count up to add, or count back to subtract.'],
      ['Las decenas van a la izquierda y las unidades a la derecha.', 'Tens go on the left and ones on the right.'],
      ['¿Le dan más (sumar) o se van (restar)?', 'Do they get more (add) or do some leave (subtract)?'],
      ['La aguja corta marca la hora. Si la larga apunta al 6, son y media.', 'The short hand shows the hour. If the long hand points to 6, it is half past.'],
      ['Mitad es partir en 2 partes iguales; un cuarto, en 4 partes iguales.', 'Half means 2 equal parts; a fourth means 4 equal parts.']],
    g2: [['Suma o resta primero las decenas y luego las unidades.', 'Add or subtract the tens first, then the ones.'],
      ['Centenas, decenas, unidades: cada lugar vale 10 veces más que el de su derecha.', 'Hundreds, tens, ones: each place is worth 10 times the one to its right.'],
      ['Suma primero las monedas grandes: 25¢, luego 10¢, 5¢ y 1¢.', 'Add the big coins first: 25¢, then 10¢, 5¢ and 1¢.'],
      ['Cuenta de 5 en 5 minutos; 60 minutos hacen una hora.', 'Count minutes by 5s; 60 minutes make an hour.'],
      ['Grupos iguales: suma el mismo número varias veces.', 'Equal groups: add the same number several times.']],
    g3: [['Multiplicar es sumar grupos iguales; dividir es repartir en grupos iguales.', 'Multiplying is adding equal groups; dividing is sharing into equal groups.'],
      ['Abajo va el total de partes; arriba, las partes pintadas.', 'The bottom number is all the parts; the top is the colored parts.'],
      ['Área = largo × ancho. Perímetro = la suma de todos los lados.', 'Area = length × width. Perimeter = all the sides added up.'],
      ['Primero calcula cuántas trae en los sobres; luego súmalas a las que tenía.', 'First work out how many are in the packs, then add the ones they had.'],
      ['Mira la cifra de la derecha: si es 5 o más, sube; si es menos de 5, se queda.', 'Look at the digit to the right: 5 or more rounds up, less than 5 stays.']],
    g4: [['Multiplica por partes (decenas y unidades por separado) y luego suma.', 'Multiply in parts (tens and ones separately), then add.'],
      ['Busca cuántas veces cabe; lo que sobra es el residuo.', 'Find how many times it fits; what is left over is the remainder.'],
      ['Equivalentes: multiplica arriba y abajo por el mismo número. Mismo denominador: suma solo los de arriba.', 'Equivalent: multiply top and bottom by the same number. Same denominator: add only the tops.'],
      ['Las décimas son la primera cifra después del punto. Compara cifra por cifra.', 'Tenths are the first digit after the point. Compare digit by digit.'],
      ['Recto = 90°. Menos de 90° es agudo; más de 90° es obtuso.', 'Right = 90°. Less than 90° is acute; more than 90° is obtuse.']],
    g5: [['Alinea los puntos decimales antes de sumar o restar.', 'Line up the decimal points before adding or subtracting.'],
      ['Busca un mismo denominador, suma y después simplifica.', 'Find a common denominator, add, then simplify.'],
      ['Multiplica arriba por arriba y abajo por abajo; luego simplifica.', 'Multiply top by top and bottom by bottom, then simplify.'],
      ['Volumen = largo × ancho × alto.', 'Volume = length × width × height.'],
      ['El primer número es hacia la derecha; el segundo, hacia arriba.', 'The first number goes right; the second goes up.']],
  };
  var HINT_READ = ['Lee la pregunta despacio; puedes tocar 🔊 para escucharla.', 'Read the question slowly; you can tap 🔊 to hear it.'];
  var HINT_PASSAGE = ['Lee el texto otra vez y busca la respuesta ahí.', 'Read the text again and look for the answer there.'];
  function hintFor(q) {
    if (q.area === 'math') return (HINT[q.gid] || [])[q.g] || HINT_READ;
    return q.passage ? HINT_PASSAGE : HINT_READ;
  }

  // Draws q into el; calls onAnswer(firstTry, {solved, tries}) once the question is over.
  // opts.retry (practice): a mistake gives a hint and a second try before showing the
  // answer. Without it (level test, which must measure) there is one try.
  function render(el, q, lang, onAnswer, opts) {
    var retry = !!(opts && opts.retry), tries = 0;
    var qt = txt(q.q, lang), html = '';
    if (q.passage) html += '<div class="pq-passage"><b>' + esc(q.passage.t) + '</b>' + esc(q.passage.x) + '</div>';
    html += '<div class="pq-q"><span>' + esc(qt) + '</span>' + (q.noSay ? '' : '<button type="button" class="pq-say" aria-label="' + (lang === 'en' ? 'Read aloud' : 'Leer en voz alta') + '">🔊</button>') + '</div>';
    if (q.vis) html += '<div class="pq-vis' + (q.huge ? ' huge' : '') + '">' + esc(q.vis) + '</div>';
    html += '<div class="pq-opts">' + q.o.map(function (o, i) {
      var t = txt(o, lang);
      return '<button type="button" class="pq-opt' + (q.big || t.length <= 3 ? ' big' : '') + '" data-i="' + i + '">' + esc(t) + '</button>';
    }).join('') + '</div><div class="pq-msg" role="status"></div>';
    el.innerHTML = html;
    var sayBtn = el.querySelector('.pq-say');
    var sayAll = function () { say(qt + (q.passage ? '' : '. ' + q.o.map(function (o) { return txt(o, lang); }).join(', ')), lang); };
    if (sayBtn) sayBtn.addEventListener('click', sayAll);
    // Pre-K and K children mostly can't read yet: read each question aloud by itself.
    // The 🔊 button repeats it. The site's sound switch (ck_sound = 'off', fiesta.js) silences it.
    var autoVoice = true;
    try { autoVoice = localStorage.getItem('ck_sound') !== 'off'; } catch (e) { /* default on */ }
    if (sayBtn && autoVoice && (q.gid === 'prek' || q.gid === 'k')) setTimeout(sayAll, 350);
    el.querySelectorAll('.pq-opt').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.dataset.i, ok = i === q.a, msg = el.querySelector('.pq-msg');
        tries++;
        var hint = '<span class="pq-hint">💡 ' + esc(txt(hintFor(q), lang)) + '</span>';
        if (!ok && retry && tries === 1) {
          b.disabled = true; b.classList.add('no');
          msg.innerHTML = esc(txt(TRY_AGAIN, lang)) + hint;
          msg.style.color = SOFT;
          return;
        }
        el.querySelectorAll('.pq-opt').forEach(function (x) { x.disabled = true; if (+x.dataset.i === q.a) x.classList.add('ok'); });
        if (!ok) b.classList.add('no');
        if (ok) msg.textContent = txt(pick(tries === 1 ? PRAISE : PRAISE_RETRY), lang);
        else msg.innerHTML = esc((lang === 'en' ? 'Good try! The answer is: ' : '¡Buen intento! La respuesta es: ') + txt(q.o[q.a], lang)) + hint;
        msg.style.color = ok ? '#22c55e' : SOFT;
        onAnswer(ok && tries === 1, { solved: ok, tries: tries });
      });
    });
  }

  window.CKM = { data: data, question: question, goalsWithPractice: goalsWithPractice, render: render, esc: esc, txt: txt, GRADES: ['prek', 'k', 'g1', 'g2', 'g3', 'g4', 'g5'] };

  // ── Progress per child (this device only) ────────────────────────────────────
  var PKEY = 'ck_progreso';
  var today = function () { return new Date().toISOString().slice(0, 10); };
  var newKid = function (name) { return { name: name || '', nivel: {}, goals: {}, dom: {}, hist: [] }; };
  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(PKEY) || 'null'); } catch (e) { s = null; }
    if (!s || !s.kids || !Object.keys(s.kids).length) s = { v: 1, active: 'k1', kids: { k1: newKid('') } };
    if (!s.kids[s.active]) s.active = Object.keys(s.kids)[0];
    return s;
  }
  function save(s) { try { localStorage.setItem(PKEY, JSON.stringify(s)); } catch (e) { /* private mode: progress lives only this visit */ } }
  var CKP = {
    load: load, save: save, today: today,
    kid: function () { var s = load(); return s.kids[s.active]; },
    update: function (fn) { var s = load(); fn(s.kids[s.active], s); save(s); return s; },
    record: function (gid, area, goal, ok) {
      return CKP.update(function (k) { var id = gid + '|' + area + '|' + goal, g = k.goals[id] || { ok: 0, n: 0 }; g.ok += ok ? 1 : 0; g.n += 1; g.d = today(); k.goals[id] = g; });
    },
    session: function (gid, area, ok, n, kind) {
      return CKP.update(function (k) { k.hist.push({ d: today(), g: gid, a: area, ok: ok, n: n, k: kind || 'practica' }); if (k.hist.length > 60) k.hist.shift(); });
    },
    setLevel: function (area, gid) { return CKP.update(function (k) { k.nivel[area] = { g: gid, d: today() }; }); },
    toggleDom: function (id) { return CKP.update(function (k) { if (k.dom[id]) delete k.dom[id]; else k.dom[id] = today(); }); },
    rename: function (name) { return CKP.update(function (k) { k.name = String(name || '').slice(0, 30); }); },
    addKid: function (name) { var s = load(), id = 'k' + Date.now().toString(36); s.kids[id] = newKid(String(name || '').slice(0, 30)); s.active = id; save(s); return s; },
    removeKid: function (id) { var s = load(); delete s.kids[id]; if (!Object.keys(s.kids).length) s.kids.k1 = newKid(''); if (!s.kids[s.active]) s.active = Object.keys(s.kids)[0]; save(s); return s; },
    setActive: function (id) { var s = load(); if (s.kids[id]) { s.active = id; save(s); } return s; },
  };
  window.CKP = CKP;
})();
