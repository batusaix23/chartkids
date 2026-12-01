// printable-item.js — behaviour for printable item pages (printables/lib.js output).
(function () {
  function applyLang(lang) {
    document.querySelectorAll('[data-es]').forEach(function (el) {
      el.textContent = lang === 'en' ? (el.dataset.en || el.dataset.es) : el.dataset.es;
    });
    document.documentElement.lang = lang;
    // Bilingual sheets: <div class="pi-l" data-l="es|en"> inside #piSheet / #piAnswer.
    // Thumbnails with an English version (data-src-en) follow the language.
    document.querySelectorAll('img[data-src-en]').forEach(function (img) { if (!img.dataset.srcEs) img.dataset.srcEs = img.getAttribute('src'); img.src = lang === 'en' ? img.dataset.srcEn : img.dataset.srcEs; });
    document.querySelectorAll('.pi-l[data-l]').forEach(function (el) { el.hidden = el.dataset.l !== lang; });
  }

  // Called by ck-nav.js when the visitor switches ES/EN.
  window.setLang = function (lang) { applyLang(lang === 'en' ? 'en' : 'es'); };

  // Print the sheet currently on screen (worksheet or solution), one Letter page.
  window.piPrint = function () {
    var answer = document.getElementById('piAnswer');
    var target = answer && !answer.hidden ? answer : document.getElementById('piSheet');
    target.classList.add('pi-printing');
    var done = function () { target.classList.remove('pi-printing'); };
    window.addEventListener('afterprint', done, { once: true });
    window.print();
  };

  window.piToggleAnswer = function () {
    var answer = document.getElementById('piAnswer');
    var sheet = document.getElementById('piSheet');
    var btn = document.getElementById('piSolBtn');
    var show = answer.hidden;
    answer.hidden = !show;
    sheet.hidden = show;
    var en = document.documentElement.lang === 'en';
    btn.dataset.es = show ? '📄 Ver ficha' : '👀 Ver solución';
    btn.dataset.en = show ? '📄 Show worksheet' : '👀 Show answer';
    btn.textContent = en ? btn.dataset.en : btn.dataset.es;
  };

  // Certificates: typed name replaces every [data-name] text in the sheet(s).
  var nameInput = document.getElementById('piName');
  if (nameInput) {
    var slots = document.querySelectorAll('[data-name]');
    nameInput.addEventListener('input', function () {
      var v = nameInput.value.trim();
      slots.forEach(function (el) { el.textContent = v || el.dataset.name; });
    });
  }

  // ── "✏️ Resolver aquí": solve the sheet on screen with a finger or the mouse ──
  // A drawing layer over the worksheet (pen colors, sizes, eraser, undo, clear, a "move"
  // mode to scroll on phones). Strokes are kept as relative coordinates in localStorage
  // ("ck_res:<page>", last 30 pages) so the drawing survives a reload and any screen size,
  // and they print together with the sheet.
  (function resolver() {
    var sheet = document.getElementById('piSheet');
    var actions = document.querySelector('.pi-actions');
    var art = sheet && sheet.querySelector('svg, img');
    if (!sheet || !actions || !art) return;
    var KEY = 'ck_res:' + location.pathname, IDX = 'ck_res_idx';
    var COLORS = ['#1f2937', '#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#f97316', '#ec4899'];
    var strokes = [], tool = 'pen', color = COLORS[1], size = 8, cur = null, on = false;
    try { strokes = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { strokes = []; }

    var btn = document.createElement('button');
    btn.className = 'pi-btn pi-solve'; btn.type = 'button';
    btn.dataset.es = '✏️ Resolver aquí'; btn.dataset.en = '✏️ Solve it here';
    btn.textContent = btn.dataset.es;
    actions.insertBefore(btn, actions.children[1] || null);

    var bar = document.createElement('div');
    bar.className = 'pi-draw-bar'; bar.hidden = true;
    bar.innerHTML = COLORS.map(function (c, i) { return '<button type="button" class="pi-dc' + (i === 1 ? ' on' : '') + '" data-c="' + c + '" style="background:' + c + '" aria-label="color"></button>'; }).join('') +
      '<span class="pi-dsep"></span>' +
      '<button type="button" class="pi-dt" data-size="4" aria-label="fino">•</button><button type="button" class="pi-dt on" data-size="8" aria-label="medio">●</button><button type="button" class="pi-dt" data-size="16" aria-label="grueso">⬤</button>' +
      '<span class="pi-dsep"></span>' +
      // Icon-only tools keep the bar short on phones; title/aria-label explain them.
      '<button type="button" class="pi-dt" data-tool="eraser" title="Borrar / Erase" aria-label="Borrar">🧽</button>' +
      '<button type="button" class="pi-dt" data-tool="move" title="Mover la página / Scroll" aria-label="Mover">✋</button>' +
      '<button type="button" class="pi-dt" data-act="undo" title="Deshacer / Undo" aria-label="Deshacer">↩️</button>' +
      '<button type="button" class="pi-dt" data-act="clear" title="Limpiar / Clear" aria-label="Limpiar">🗑️</button>' +
      '<button type="button" class="pi-dt pi-done" data-act="done" data-es="✅ ¡Terminé!" data-en="✅ Done!">✅ ¡Terminé!</button>' +
      '<div class="pi-dmsg" id="piDrawMsg"></div>';
    sheet.parentNode.insertBefore(bar, sheet);

    // The canvas sits in a wrapper around the picture (inset 0, 100% size), so it always
    // matches the sheet on screen and when printed.
    var wrap = document.createElement('div');
    wrap.className = 'pi-artwrap';
    // Bilingual sheets: wrap both language versions so the drawing layer covers
    // whichever one is showing.
    var langs = sheet.querySelectorAll('.pi-l');
    if (langs.length) {
      sheet.insertBefore(wrap, langs[0]);
      langs.forEach(function (l) { wrap.appendChild(l); });
    } else {
      art.parentNode.insertBefore(wrap, art);
      wrap.appendChild(art);
    }
    var canvas = document.createElement('canvas');
    canvas.className = 'pi-canvas';
    wrap.appendChild(canvas);
    var ctx = canvas.getContext('2d');

    function fit() {
      var b = wrap.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (!b.width) return;
      canvas.width = Math.round(b.width * dpr); canvas.height = Math.round(b.height * dpr);
      redraw();
    }
    function line(s) {
      var w = canvas.width, h = canvas.height;
      ctx.globalCompositeOperation = s.e ? 'destination-out' : 'source-over';
      ctx.strokeStyle = s.c; ctx.fillStyle = s.c;
      ctx.lineWidth = s.s * w / 816 * (s.e ? 3 : 1); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (s.p.length === 1) { ctx.beginPath(); ctx.arc(s.p[0][0] * w, s.p[0][1] * h, ctx.lineWidth / 2, 0, 7); ctx.fill(); return; }
      ctx.beginPath(); ctx.moveTo(s.p[0][0] * w, s.p[0][1] * h);
      for (var i = 1; i < s.p.length; i++) ctx.lineTo(s.p[i][0] * w, s.p[i][1] * h);
      ctx.stroke();
    }
    function redraw() { ctx.clearRect(0, 0, canvas.width, canvas.height); strokes.forEach(line); ctx.globalCompositeOperation = 'source-over'; }
    function save() {
      try {
        localStorage.setItem(KEY, JSON.stringify(strokes));
        var idx = JSON.parse(localStorage.getItem(IDX) || '[]').filter(function (k) { return k !== KEY; });
        idx.push(KEY);
        while (idx.length > 30) localStorage.removeItem(idx.shift());
        localStorage.setItem(IDX, JSON.stringify(idx));
      } catch (e) {}
    }
    function pt(e) { var r = canvas.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 10000) / 10000, Math.round((e.clientY - r.top) / r.height * 10000) / 10000]; }

    canvas.addEventListener('pointerdown', function (e) {
      if (!on || tool === 'move') return;
      e.preventDefault();
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      cur = { c: color, s: size, e: tool === 'eraser' ? 1 : 0, p: [pt(e)] };
      strokes.push(cur); line(cur);
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!cur) return;
      var p = pt(e), last = cur.p[cur.p.length - 1];
      if (Math.abs(p[0] - last[0]) + Math.abs(p[1] - last[1]) < 0.002) return;
      cur.p.push(p); redraw();
    });
    function end() { if (cur) { cur = null; ctx.globalCompositeOperation = 'source-over'; save(); } }
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);

    function setMode(m) {
      tool = m;
      bar.querySelectorAll('[data-tool]').forEach(function (b) { b.classList.toggle('on', b.dataset.tool === m); });
      canvas.classList.toggle('pi-move', m === 'move');
    }
    btn.addEventListener('click', function () {
      on = !on;
      bar.hidden = !on; canvas.classList.toggle('pi-on', on);
      btn.dataset.es = on ? '🔒 Dejar de dibujar' : '✏️ Resolver aquí';
      btn.dataset.en = on ? '🔒 Stop drawing' : '✏️ Solve it here';
      btn.textContent = document.documentElement.lang === 'en' ? btn.dataset.en : btn.dataset.es;
      if (on) { setMode('pen'); fit(); bar.scrollIntoView({ behavior: 'smooth', block: 'start' }); if (window.ckUso) ckUso('ficha', 'resolver'); }
    });
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var en = document.documentElement.lang === 'en', msg = document.getElementById('piDrawMsg');
      if (b.dataset.c) { color = b.dataset.c; setMode('pen'); bar.querySelectorAll('.pi-dc').forEach(function (x) { x.classList.toggle('on', x === b); }); return; }
      if (b.dataset.size) { size = +b.dataset.size; bar.querySelectorAll('[data-size]').forEach(function (x) { x.classList.toggle('on', x === b); }); if (tool === 'move') setMode('pen'); return; }
      if (b.dataset.tool) { setMode(tool === b.dataset.tool ? 'pen' : b.dataset.tool); return; }
      if (b.dataset.act === 'undo') { strokes.pop(); redraw(); save(); return; }
      if (b.dataset.act === 'clear') { if (!strokes.length || confirm(en ? 'Erase your whole drawing?' : '¿Borrar todo tu dibujo?')) { strokes = []; redraw(); save(); } return; }
      if (b.dataset.act === 'done') {
        var hasAnswer = !!document.getElementById('piAnswer');
        msg.textContent = en ? ('🎉 Great job!' + (hasAnswer ? ' Tap "👀 Show answer" to check.' : ''))
          : ('🎉 ¡Muy bien!' + (hasAnswer ? ' Toca "👀 Ver solución" para revisar.' : ''));
        if (window.ckUso) ckUso('ficha', 'resuelta');
      }
    });
    if (window.ResizeObserver) new ResizeObserver(function () { if (canvas.width) fit(); }).observe(sheet);
    // Show a saved drawing right away (view only until "Resolver aquí" is pressed).
    if (strokes.length) { if (art.complete === false) art.addEventListener('load', fit); else fit(); }
  })();

  var saved = 'es';
  try { saved = localStorage.getItem('ck_lang') || 'es'; } catch (e) {}
  if (saved === 'en') applyLang('en');
})();
