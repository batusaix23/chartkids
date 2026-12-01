// printables-category.js — renders a category hub page (laberintos.html, colorear.html, …)
// from its manifest at /data/printables/<cat>.json (written by printables/lib.js).
// Usage: <script src="/js/printables-category.js" data-cat="laberintos" defer></script>
(function () {
  var script = document.currentScript;
  var CAT = script && script.dataset.cat;
  var grid = document.getElementById('itemsGrid');
  if (!CAT || !grid) return;

  var DIFF = { facil: ['Fácil', 'Easy'], medio: ['Medio', 'Medium'], dificil: ['Difícil', 'Hard'] };
  var manifest = null;
  var lang = 'es';
  try { lang = localStorage.getItem('ck_lang') === 'en' ? 'en' : 'es'; } catch (e) {}

  function t(es, en) { return lang === 'en' ? en : es; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function activeVal(id) {
    var b = document.querySelector('#' + id + ' .fchip.active');
    return b ? b.dataset.val : '';
  }

  // Links from /aprender.html: ?edad=<band 3-5|6-8|9-12>, ?tema=<slug prefix>, ?n= / ?ne=<topic name ES / EN>.
  var params = new URLSearchParams(location.search);
  var BAND_NAMES = { '3-5': ['3 a 5 años', 'Ages 3–5'], '6-8': ['6 a 8 años', 'Ages 6–8'], '9-12': ['9 a 12 años', 'Ages 9–12'] };
  var band = BAND_NAMES[params.get('edad')] ? params.get('edad') : '';
  var tema = (params.get('tema') || '').replace(/[^a-z-]/g, '');
  function temaName() { return t(params.get('n') || tema, params.get('ne') || params.get('n') || tema); }
  // Grade chips (US Pre-K–5th), from the "grades" each manifest item carries
  // (printables/build-grados.js). ?grado=<id> preselects one.
  var GRADES = [['prek', 'Pre-K', 'Pre-K'], ['k', 'Kínder', 'K'], ['g1', '1.º', '1st'], ['g2', '2.º', '2nd'], ['g3', '3.º', '3rd'], ['g4', '4.º', '4th'], ['g5', '5.º', '5th']];
  var grado = params.get('grado') || '';
  function addGradeChips() {
    var bar = document.querySelector('.filter-bar');
    var present = GRADES.filter(function (g) { return manifest.items.some(function (i) { return (i.grades || []).indexOf(g[0]) !== -1; }); });
    if (!present.length || document.getElementById('gradeChips')) return;
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'filter-bar';
      grid.parentNode.insertBefore(bar, document.getElementById('resultCount') || grid);
    } else {
      var div = document.createElement('div'); div.className = 'fdiv'; bar.appendChild(div);
    }
    var label = document.createElement('span');
    label.className = 'filter-label'; label.dataset.es = 'Grado'; label.dataset.en = 'Grade'; label.textContent = t('Grado', 'Grade');
    var box = document.createElement('div');
    box.className = 'filter-chips'; box.id = 'gradeChips';
    [['', 'Todos', 'All']].concat(present).forEach(function (g) {
      var b = document.createElement('button');
      b.className = 'fchip' + (g[0] === grado ? ' active' : '');
      b.dataset.val = g[0]; b.dataset.es = g[1]; b.dataset.en = g[2]; b.textContent = t(g[1], g[2]);
      b.addEventListener('click', function () {
        box.querySelectorAll('.fchip').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active'); grado = b.dataset.val; render();
      });
      box.appendChild(b);
    });
    if (!box.querySelector('.active')) box.firstChild.classList.add('active');
    bar.appendChild(label); bar.appendChild(box);
  }

  // Same mapping as bandsOf() in printables/aprende.js.
  function inBand(age) {
    var p = String(age).split('-').map(Number), a = p[0], b = p[1];
    if (!a || !b || (a <= 3 && b >= 12)) return true;
    return band === (a <= 5 ? '3-5' : a <= 7 ? '6-8' : '9-12');
  }
  function showExtraFilter() {
    var box = document.getElementById('extraFilter');
    if (!band && !tema) { if (box) box.remove(); return; }
    if (!box) {
      box = document.createElement('p');
      box.id = 'extraFilter';
      box.className = 'result-count';
      grid.parentNode.insertBefore(box, document.getElementById('resultCount') || grid);
    }
    var parts = [];
    if (tema) parts.push(temaName());
    if (band) parts.push(t(BAND_NAMES[band][0], BAND_NAMES[band][1]));
    box.innerHTML = '🎯 ' + esc(parts.join(' · ')) + ' — <a href="#" id="extraFilterOff" style="color:var(--cat);font-weight:800">' + t('ver todas', 'show all') + '</a>';
    document.getElementById('extraFilterOff').onclick = function (e) {
      e.preventDefault(); band = ''; tema = '';
      history.replaceState(null, '', location.pathname);
      render();
    };
  }

  function render() {
    if (!manifest) return;
    var diff = activeVal('diffChips'), age = activeVal('ageChips');
    var list = manifest.items.filter(function (i) {
      return (!diff || i.diff === diff) && (!age || i.age === age) &&
        (!band || inBand(i.age)) && (!tema || i.slug.indexOf(tema) === 0) &&
        (!grado || (i.grades || []).indexOf(grado) !== -1);
    });
    showExtraFilter();
    var count = document.getElementById('resultCount');
    if (count) count.textContent = t(list.length + ' de ' + manifest.total + ' fichas', list.length + ' of ' + manifest.total + ' worksheets');
    grid.innerHTML = list.map(function (i) {
      // older collections in this hub carry their own URL (i.href)
      var href = i.href || '/' + manifest.dir + '/' + i.slug + '/';
      var d = DIFF[i.diff] || ['', ''];
      return '<a class="item-card" href="' + href + '">' +
        '<div class="item-thumb"><img src="' + href + (lang === 'en' && i.en ? 'sheet-en.svg' : 'sheet.svg') + '" alt="' + esc(t(i.title_es, i.title_en)) + '" loading="lazy" width="816" height="1056"></div>' +
        '<div class="item-info"><div class="item-name">' + esc(t(i.title_es, i.title_en)) + '</div>' +
        '<div class="item-tags"><span class="item-tag">' + esc(i.age) + ' ' + t('años', 'yrs') + '</span>' +
        '<span class="item-tag">' + esc(t(d[0], d[1])) + '</span>' +
        (i.group_es ? '<span class="item-tag">' + esc(t(i.group_es, i.group_en)) + '</span>' : '') +
        (i.answer ? '<span class="item-tag">✔ ' + t('Solución', 'Answers') + '</span>' : '') + '</div>' +
        '<span class="item-btn btn-ready">🖨️ ' + t('Ver e imprimir', 'View & print') + '</span></div></a>';
    }).join('') || '<p class="no-results">' + t('Sin resultados con estos filtros.', 'No results for these filters.') + '</p>';
  }

  function applyStatic() {
    document.querySelectorAll('[data-es]').forEach(function (el) {
      el.textContent = lang === 'en' ? (el.dataset.en || el.dataset.es) : el.dataset.es;
    });
    document.documentElement.lang = lang;
  }

  // ck-nav.js calls setLang() when the visitor switches language.
  window.setLang = function (l) { lang = l === 'en' ? 'en' : 'es'; applyStatic(); render(); };

  document.querySelectorAll('.filter-chips').forEach(function (g) {
    g.querySelectorAll('.fchip').forEach(function (b) {
      b.addEventListener('click', function () {
        g.querySelectorAll('.fchip').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        render();
      });
    });
  });

  applyStatic();
  fetch('/data/printables/' + CAT + '.json')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (m) { manifest = m; addGradeChips(); render(); })
    .catch(function () {
      grid.innerHTML = '<p class="no-results">' + t('No se pudieron cargar las fichas. Recarga la página.', 'Could not load the worksheets. Please reload.') + '</p>';
    });
})();
