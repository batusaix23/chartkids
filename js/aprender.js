// aprender.js — /aprender.html: language switch and the age filter.
(function () {
  var lang = 'es', band = 'all';
  try {
    lang = localStorage.getItem('ck_lang') === 'en' ? 'en' : 'es';
    var saved = localStorage.getItem('ck_aprender_edad');
    if (saved) band = saved;
  } catch (e) {}
  var fromUrl = new URLSearchParams(location.search).get('edad');
  if (fromUrl) band = fromUrl;
  if (!document.querySelector('.ap-chip[data-band="' + band + '"]')) band = 'all';

  function applyLang() {
    document.querySelectorAll('[data-es]').forEach(function (el) {
      el.textContent = lang === 'en' ? (el.dataset.en || el.dataset.es) : el.dataset.es;
    });
    document.documentElement.lang = lang;
    // Thumbnails with an English version (data-src-en) follow the language.
    document.querySelectorAll('img[data-src-en]').forEach(function (img) { if (!img.dataset.srcEs) img.dataset.srcEs = img.getAttribute('src'); img.src = lang === 'en' ? img.dataset.srcEn : img.dataset.srcEs; });
  }

  function applyBand() {
    // Only /aprender.html has the age filter; grade and age pages share this script.
    if (!document.getElementById('apAges')) return;
    document.querySelectorAll('.ap-chip').forEach(function (b) { b.classList.toggle('active', b.dataset.band === band); });
    // Collections: show the count for this age, hide the ones with none, carry the age to the hub.
    document.querySelectorAll('.ap-res').forEach(function (a) {
      var n = Number(a.getAttribute('data-c-' + band) || 0);
      a.hidden = n === 0;
      a.querySelector('.ap-res-count b').textContent = n;
      var href = a.dataset.href;
      a.href = band === 'all' ? href : href + (href.indexOf('?') === -1 ? '?' : '&') + 'edad=' + band;
    });
    document.querySelectorAll('.ap-sample').forEach(function (s) { s.hidden = s.dataset.band !== band; });
    // A skill with nothing for this age is hidden, along with its shortcut.
    document.querySelectorAll('.ap-skill').forEach(function (sec) {
      var any = sec.querySelector('.ap-res:not([hidden])');
      sec.hidden = !any;
      var jump = document.querySelector('.ap-jump a[href="#' + sec.id + '"]');
      if (jump) jump.hidden = !any;
    });
  }

  // ck-nav.js calls setLang() when the visitor switches language.
  window.setLang = function (l) { lang = l === 'en' ? 'en' : 'es'; applyLang(); };

  document.querySelectorAll('.ap-chip').forEach(function (b) {
    b.addEventListener('click', function () {
      band = b.dataset.band;
      try { localStorage.setItem('ck_aprender_edad', band); } catch (e) {}
      applyBand();
    });
  });

  applyLang();
  applyBand();
})();
