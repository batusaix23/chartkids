// ck-nav.js — ChartKids shared navigation bar
(function () {
  const PAGES = [
    { href: '/index.html',        emoji: '🏠', label: 'Charts', en: 'Charts' },
    { href: '/aprender.html',     emoji: '🎓', label: 'Aprender', en: 'Learn' },
    { href: '/actividades.html',  emoji: '🎨', label: 'Actividades', en: 'Activities' },
    { href: '/recompensas.html',  emoji: '⭐', label: 'Recompensas', en: 'Rewards' },
    { href: '/imprime-y-juega.html', emoji: '🖨️', label: 'Imprime y Juega', en: 'Print & Play' },
    { href: '/juegos.html',       emoji: '🧠', label: 'Juegos', en: 'Games' },
    { href: '/blog.html',         emoji: '📝', label: 'Blog', en: 'Blog' },
    { href: '/premium.html',      emoji: '👑', label: 'Premium', en: 'Premium', gold: true },
  ];

  const CSS = `
    #ck-nav{font-family:'Nunito',sans-serif;background:#0f0f1a;border-bottom:1px solid #2e2e50;padding:12px 20px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;position:sticky;top:0;z-index:1000;}
    .ckn-logo{font-family:'Fredoka One',cursive;font-size:1.4rem;background:linear-gradient(135deg,#7c3aed,#06b6d4);-webkit-background-clip:text;-webkit-text-fill-color:transparent;text-decoration:none;flex-shrink:0;}
    .ckn-logo span{-webkit-text-fill-color:#fbbf24;}
    .ckn-links{display:flex;align-items:center;gap:5px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;flex:1;padding:2px 0;}
    .ckn-links::-webkit-scrollbar{display:none;}
    .ckn-link{display:flex;align-items:center;gap:5px;padding:7px 14px;border-radius:50px;text-decoration:none;font-weight:800;font-size:.82rem;color:#94a3b8;background:#1a1a2e;border:1px solid #2e2e50;transition:all .2s;white-space:nowrap;flex-shrink:0;}
    .ckn-link:hover{color:#f1f5f9;border-color:#7c3aed;background:#232340;}
    .ckn-link.ckn-active{color:#f1f5f9;border-color:#7c3aed;background:rgba(124,58,237,.18);}
    .ckn-link.ckn-gold{color:#fbbf24;border-color:rgba(245,158,11,.4);background:rgba(245,158,11,.08);}
    .ckn-link.ckn-gold:hover,.ckn-link.ckn-gold.ckn-active{background:rgba(245,158,11,.18);border-color:rgba(245,158,11,.6);}
    .ckn-right{display:flex;align-items:center;gap:8px;flex-shrink:0;}
    .ckn-lang{display:flex;background:#232340;border-radius:50px;padding:3px;gap:2px;}
    .ckn-lang-btn{padding:5px 12px;border-radius:50px;border:none;background:transparent;color:#94a3b8;font-family:'Nunito',sans-serif;font-size:.78rem;font-weight:700;cursor:pointer;transition:all .2s;}
    .ckn-lang-btn.active{background:linear-gradient(135deg,#7c3aed,#06b6d4);color:white;}
    .ckn-loginbtn{padding:7px 16px;border-radius:50px;border:1px solid #2e2e50;background:#1a1a2e;color:#94a3b8;font-family:'Nunito',sans-serif;font-size:.8rem;font-weight:700;cursor:pointer;transition:all .2s;white-space:nowrap;}
    .ckn-loginbtn:hover{border-color:#7c3aed;color:#f1f5f9;}
    .ckn-user{display:flex;align-items:center;gap:7px;background:rgba(34,197,94,.08);border:1px solid rgba(34,197,94,.25);padding:5px 12px 5px 7px;border-radius:50px;}
    .ckn-avatar{width:24px;height:24px;border-radius:50%;flex-shrink:0;}
    .ckn-username{font-size:.8rem;font-weight:700;color:#22c55e;max-width:90px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
    .ckn-signout{background:none;border:none;color:#64748b;font-size:.72rem;cursor:pointer;font-family:'Nunito',sans-serif;text-decoration:underline;padding:0;}
    @media(max-width:600px){
      #ck-nav{padding:9px 12px;}
      .ckn-logo{font-size:1.15rem;}
      .ckn-link{padding:7px 9px;}
      .ckn-label{display:none;}
      .ckn-username,.ckn-signout{display:none;}
      .ckn-lang{display:none;}
    }
  `;

  // Printable item pages live in folders (/maze/<slug>/ …) and category hubs are
  // flat pages; both belong to the "Imprime y Juega" section.
  const PRINT_PAGES = /^\/(maze|dots|coloring|numbers|busca|mate|escritura|stem|certificados|calendarios|sudoku|que-sigue|intruso|une-los-colores|arma-la-figura|busca-las-diferencias|lectura|ciencias|emociones)\/|^\/(laberintos|une-los-puntos|colorear|colorear-numeros|busca-encuentra|matematicas|escritura|stem|certificados|calendarios|sudoku|que-sigue|encuentra-el-intruso|une-los-colores|arma-la-figura|busca-las-diferencias|lectura|ciencias|emociones)\.html$/;

  function currentPage() {
    const p = location.pathname;
    if (PRINT_PAGES.test(p)) return 'imprime-y-juega.html';
    if (p === '/') return 'index.html';
    return p.endsWith('/') ? '' : p.split('/').pop();
  }

  function getLang() {
    return localStorage.getItem('ck_lang') || 'es';
  }

  function buildHTML() {
    const cur = currentPage();
    const lang = getLang();

    const links = PAGES.map(p => {
      const active = '/' + cur === p.href ? ' ckn-active' : '';
      const gold   = p.gold ? ' ckn-gold' : '';
      return `<a href="${p.href}" class="ckn-link${gold}${active}">${p.emoji} <span class="ckn-label" data-ckn-es="${p.label}" data-ckn-en="${p.en || p.label}">${lang === 'en' ? (p.en || p.label) : p.label}</span></a>`;
    }).join('');

    return `
      <a href="/index.html" class="ckn-logo">Chart<span>Kids</span>✨</a>
      <div class="ckn-links">${links}</div>
      <div class="ckn-right">
        <div id="ckn-auth"></div>
        <div class="ckn-lang">
          <button class="ckn-lang-btn ${lang==='es'?'active':''}" onclick="cknSetLang('es')">ES</button>
          <button class="ckn-lang-btn ${lang==='en'?'active':''}" onclick="cknSetLang('en')">EN</button>
        </div>
      </div>
    `;
  }

  window.renderCknAuth = async function () {
    const el = document.getElementById('ckn-auth');
    if (!el || typeof ckGetUser !== 'function') return;
    try {
      const user = await ckGetUser();
      if (user) {
        const avatar = user.user_metadata?.avatar_url;
        const name = (user.user_metadata?.full_name || user.email || '').split(' ')[0];
        el.innerHTML = `<div class="ckn-user">
          ${avatar ? `<img src="${avatar}" class="ckn-avatar" referrerpolicy="no-referrer">` : ''}
          <span class="ckn-username">${name}</span>
          <button class="ckn-signout" onclick="ckSignOut()">Salir</button>
        </div>`;
      } else {
        el.innerHTML = `<button class="ckn-loginbtn" onclick="ckSignIn()">☁️ Login</button>`;
      }
    } catch (e) {}
  };

  window.cknSetLang = function (lang) {
    localStorage.setItem('ck_lang', lang);
    document.querySelectorAll('.ckn-lang-btn').forEach(b =>
      b.classList.toggle('active', b.textContent === lang.toUpperCase())
    );
    document.querySelectorAll('.ckn-label').forEach(el => { el.textContent = lang === 'en' ? el.dataset.cknEn : el.dataset.cknEs; });
    if (typeof setLang === 'function') setLang(lang);
    if (typeof ckeRefreshLang === 'function') ckeRefreshLang(lang);
  };

  function init() {
    const root = document.getElementById('ck-nav');
    if (!root) return;
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
    root.innerHTML = buildHTML();
    setTimeout(renderCknAuth, 150);
  }

  // Footers write "© <span class="ck-year">YYYY</span>"; keep it current every year.
  function updateYear() {
    document.querySelectorAll('.ck-year').forEach(el => { el.textContent = new Date().getFullYear(); });
  }

  document.readyState === 'loading'
    ? document.addEventListener('DOMContentLoaded', () => { init(); updateYear(); })
    : (init(), updateYear());

  // Anonymous usage counts (js/uso.js): which sections and features are used.
  if (!window.ckUso && !document.querySelector('script[src="/js/uso.js"]')) {
    const s = document.createElement('script'); s.src = '/js/uso.js'; s.defer = true; document.head.appendChild(s);
  }

  // Premium lives in this browser (chartkids_premium + the PayPal I- number or CK- gift
  // code). Once a week ask the Worker if it is still active; only an explicit
  // {active:false} removes it, so being offline or PayPal being down never does.
  try {
    const PREMIUM_RECHECK_MS = 7 * 86400000;
    const subId = localStorage.getItem('chartkids_premium_sub') || localStorage.getItem('chartkids_subscription_id') || '';
    const last = Number(localStorage.getItem('ck_premium_checked')) || 0;
    if (localStorage.getItem('chartkids_premium') === 'true' && subId && Date.now() - last > PREMIUM_RECHECK_MS) {
      fetch('https://chartkids.com/api/premium/check', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: subId }) })
        .then(r => (r.ok ? r.json() : null))
        .then(d => {
          if (!d || typeof d.active !== 'boolean') return;
          localStorage.setItem('ck_premium_checked', String(Date.now()));
          if (!d.active) localStorage.removeItem('chartkids_premium');
        })
        .catch(() => {});
    }
  } catch (e) { /* storage blocked: nothing to check */ }

  // Screen-time break: after 25 minutes of visible use in a day, suggest once (per day)
  // an off-screen activity. localStorage ck_pantalla = { d: 'YYYY-MM-DD', s: seconds, shown }.
  (function screenBreak() {
    const LIMIT_S = 25 * 60, TICK_S = 30, KEY = 'ck_pantalla';
    const today = () => new Date().toISOString().slice(0, 10);
    const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); return v && v.d === today() ? v : { d: today(), s: 0, shown: false }; } catch (e) { return null; } };
    if (!read()) return;   // storage blocked
    const timer = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      const v = read();
      if (!v) return clearInterval(timer);
      v.s += TICK_S;
      try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { return clearInterval(timer); }
      if (v.s < LIMIT_S || v.shown) return;
      v.shown = true;
      localStorage.setItem(KEY, JSON.stringify(v));
      clearInterval(timer);
      showBreak();
    }, TICK_S * 1000);

    function showBreak() {
      const en = (localStorage.getItem('ck_lang') || 'es') === 'en';
      const box = document.createElement('div');
      box.setAttribute('role', 'status');
      box.style.cssText = 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;max-width:min(440px,92vw);padding:16px 18px;border-radius:18px;background:#1e1b4b;color:#f1f5f9;border:2px solid #a78bfa;box-shadow:0 10px 30px rgba(0,0,0,.45);font:600 15px/1.45 Nunito,system-ui,sans-serif;text-align:center';
      box.innerHTML = (en
        ? '🌳 <b>Time for a screen break!</b><br>You have been here a good while. How about a printable sheet, drawing, or playing outside?'
        : '🌳 <b>¡Hora de un descanso de pantalla!</b><br>Llevas un buen rato aquí. ¿Qué tal una ficha para imprimir, dibujar o jugar afuera?') +
        '<div style="margin-top:10px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">' +
        '<a href="/imprime-y-juega.html" style="padding:8px 14px;border-radius:12px;background:#7c3aed;color:#fff;text-decoration:none;font-weight:800">🖨️ ' + (en ? 'Printables' : 'Fichas') + '</a>' +
        '<button type="button" style="padding:8px 14px;border-radius:12px;border:1px solid #a78bfa;background:transparent;color:#f1f5f9;font-weight:800;cursor:pointer">' + (en ? 'OK' : 'Está bien') + '</button></div>';
      box.querySelector('button').addEventListener('click', () => box.remove());
      document.body.appendChild(box);
    }
  })();

  // Offline support on every page, not only the home page (sw.js).
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
  }
})();
