// newsletter.js — makes every <form class="nl-form"> sign the visitor up to the ChartKids
// Mailchimp list (same list as the forms on index.html and blog.html). Mailchimp's
// post-json endpoint answers with JSONP, so no server code is needed.
(function () {
  var LIST = 'https://chartkids.us18.list-manage.com/subscribe/post-json?u=b1b295cab07a92ab40923a87e&id=577fbbbb4c&f_id=00e4ace6f0';
  var TXT = {
    es: { sending: 'Enviando…', ok: '🎉 ¡Gracias! Revisa tu correo para confirmar la suscripción.', already: '✅ Ya estás suscrito/a. ¡Gracias!', bad: 'Escribe un correo válido.', fail: 'No se pudo conectar. Intenta de nuevo.' },
    en: { sending: 'Sending…', ok: '🎉 Thanks! Check your email to confirm.', already: '✅ You are already subscribed. Thanks!', bad: 'Please enter a valid email.', fail: 'Could not connect. Please try again.' }
  };
  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'es'; }
  var n = 0;

  document.querySelectorAll('form.nl-form').forEach(function (form) {
    var input = form.querySelector('input[type="email"]');
    var btn = form.querySelector('button');
    if (!input || !btn) return;
    form.removeAttribute('onsubmit');
    input.required = true;
    input.name = 'EMAIL';
    var msg = document.createElement('p');
    msg.className = 'nl-msg';
    msg.setAttribute('role', 'status');
    msg.style.cssText = 'margin-top:12px;font-size:.9rem;font-weight:700;min-height:1.2em';
    form.parentNode.insertBefore(msg, form.nextSibling);

    function done(text, ok) {
      msg.textContent = text;
      msg.style.color = ok ? '#16a34a' : '#dc2626';
      btn.disabled = false;
      btn.textContent = lang() === 'en' ? (btn.dataset.en || 'Subscribe') : (btn.dataset.es || 'Suscribirme');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var t = TXT[lang()], email = input.value.trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { done(t.bad, false); return; }
      btn.disabled = true;
      btn.textContent = t.sending;
      msg.textContent = '';
      var cb = 'ckNl' + (++n) + Date.now();
      var script = document.createElement('script');
      var timer = setTimeout(function () { cleanup(); done(t.fail, false); }, 15000);
      function cleanup() { clearTimeout(timer); delete window[cb]; script.remove(); }
      window[cb] = function (r) {
        cleanup();
        if (r && r.result === 'success') { input.value = ''; done(t.ok, true); if (window.ckUso) ckUso('boletin', 'suscrito'); return; }
        var m = String((r && r.msg) || '');
        if (/already|subscribed/i.test(m)) done(t.already, true);
        else if (/email/i.test(m)) done(t.bad, false);
        else done(t.fail, false);
      };
      script.onerror = function () { cleanup(); done(t.fail, false); };
      script.src = LIST + '&EMAIL=' + encodeURIComponent(email) + '&c=' + cb;
      document.body.appendChild(script);
    });
  });
})();
