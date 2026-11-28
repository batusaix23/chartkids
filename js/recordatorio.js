// js/recordatorio.js — "🔔 Recordatorio diario": a daily reminder at the time the family
// picks ("¡Chispa te espera! Hora de marcar las estrellas de Sofía").
// No server, no push permission and nothing leaves the device: it adds a repeating
// event to the phone's own calendar, which then reminds every day, even with the site
// closed. Two ways: Google Calendar (link) or a .ics file (iPhone, Outlook, Android).
// Reads chartData.childName (index.html) and ckPet.info() (js/mascota.js); remembers the
// chosen time in localStorage "ck_recordatorio_hora".
(function () {
  'use strict';

  const curLang = () => {
    let l = 'es';
    try { l = (typeof lang !== 'undefined' && lang) || 'es'; } catch (e) {}
    return l === 'en' ? 'en' : 'es';
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const SITE = 'https://www.chartkids.com/';

  const T = {
    es: {
      title: '🔔 Recordatorio diario',
      pitch: 'Un aviso cada día en tu celular para marcar las estrellas juntos. Se guarda en tu propio calendario: funciona aunque la página esté cerrada.',
      time: '¿A qué hora?', google: '📅 Google Calendar', ics: '🍎 iPhone / Outlook / otro',
      how: 'En iPhone, abre el archivo y toca "Agregar todo". En Android usa Google Calendar.',
      saved: '¡Listo! Revisa tu calendario.',
      event: (pet, kid) => `⭐ ${pet ? `¡${pet} te espera!` : '¡Hora de las estrellas!'}${kid ? ` Chart de ${kid}` : ''} — ChartKids`,
      details: kid => `Hora de marcar las estrellas${kid ? ` de ${kid}` : ''} y ver crecer a la mascota. Abre ${SITE}`,
    },
    en: {
      title: '🔔 Daily reminder',
      pitch: 'A reminder on your phone every day to mark the stars together. It lives in your own calendar, so it works even with the site closed.',
      time: 'What time?', google: '📅 Google Calendar', ics: '🍎 iPhone / Outlook / other',
      how: 'On iPhone, open the file and tap "Add All". On Android use Google Calendar.',
      saved: 'Done! Check your calendar.',
      event: (pet, kid) => `⭐ ${pet ? `${pet} is waiting!` : 'Star time!'}${kid ? ` ${kid}'s chart` : ''} — ChartKids`,
      details: kid => `Time to mark ${kid ? `${kid}'s` : 'the'} stars and watch the pet grow. Open ${SITE}`,
    },
  };

  const pad = n => String(n).padStart(2, '0');
  const getTime = () => { try { return localStorage.getItem('ck_recordatorio_hora') || '18:00'; } catch (e) { return '18:00'; } };
  const setTime = v => { try { localStorage.setItem('ck_recordatorio_hora', v); } catch (e) {} };

  function names() {
    let kid = '', pet = '';
    try { kid = ((typeof chartData !== 'undefined' && chartData && chartData.childName) || '').trim(); } catch (e) {}
    try { const i = window.ckPet && ckPet.info(); pet = (i && i.name) || ''; } catch (e) {}
    return { kid: kid.slice(0, 30), pet: pet.slice(0, 30) };
  }

  // First occurrence: today at that time if it is still ahead, otherwise tomorrow.
  // Floating local time (no time zone) so the calendar uses the phone's own zone.
  function firstStart(hhmm) {
    const [h, m] = (/^\d{1,2}:\d{2}$/.test(hhmm) ? hhmm : '18:00').split(':').map(Number);
    const d = new Date(); d.setHours(h, m, 0, 0);
    if (d <= new Date()) d.setDate(d.getDate() + 1);
    const stamp = x => `${x.getFullYear()}${pad(x.getMonth() + 1)}${pad(x.getDate())}T${pad(x.getHours())}${pad(x.getMinutes())}00`;
    const end = new Date(d.getTime() + 10 * 60000);
    return { start: stamp(d), end: stamp(end) };
  }

  function googleUrl(hhmm) {
    const t = T[curLang()], n = names(), { start, end } = firstStart(hhmm);
    const q = new URLSearchParams({ action: 'TEMPLATE', text: t.event(n.pet, n.kid), details: t.details(n.kid), dates: `${start}/${end}`, recur: 'RRULE:FREQ=DAILY' });
    return 'https://calendar.google.com/calendar/render?' + q.toString();
  }

  // iCalendar text: CRLF line ends; commas/semicolons/backslashes escaped.
  function icsText(hhmm) {
    const t = T[curLang()], n = names(), { start, end } = firstStart(hhmm);
    const BS = String.fromCharCode(92);
    const ic = s => String(s).split(BS).join(BS + BS).replace(/([,;])/g, BS + '$1').replace(/\r?\n/g, BS + 'n');
    const now = new Date();
    const stampUtc = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ChartKids//Recordatorio//ES', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      `UID:ck-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@chartkids.com`, `DTSTAMP:${stampUtc}`,
      `DTSTART:${start}`, `DTEND:${end}`, 'RRULE:FREQ=DAILY', `SUMMARY:${ic(t.event(n.pet, n.kid))}`,
      `DESCRIPTION:${ic(t.details(n.kid))}`, `URL:${SITE}`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:PT0M', `DESCRIPTION:${ic(t.event(n.pet, n.kid))}`, 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
  }

  function downloadIcs(hhmm) {
    const blob = new Blob([icsText(hhmm)], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'chartkids-recordatorio.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  function close() { const m = document.getElementById('ckrec-modal'); if (m) m.remove(); }

  function open() {
    close();
    const t = T[curLang()];
    const m = document.createElement('div');
    m.id = 'ckrec-modal';
    m.innerHTML = `<div class="ckrec-box" role="dialog" aria-modal="true" aria-label="${esc(t.title)}">
      <button type="button" class="ckrec-x" aria-label="×">×</button>
      <h3>${t.title}</h3><p>${t.pitch}</p>
      <label class="ckrec-time">${t.time} <input type="time" id="ckrecTime" value="${esc(getTime())}" required></label>
      <div class="ckrec-btns">
        <button type="button" class="ckrec-btn" id="ckrecGoogle">${t.google}</button>
        <button type="button" class="ckrec-btn ckrec-sec" id="ckrecIcs">${t.ics}</button>
      </div>
      <small>${t.how}</small><div class="ckrec-ok" id="ckrecOk"></div></div>`;
    document.body.appendChild(m);
    const time = () => { const v = m.querySelector('#ckrecTime').value || '18:00'; setTime(v); return v; };
    const done = () => { m.querySelector('#ckrecOk').textContent = t.saved; if (window.ckUso) ckUso('pagina', 'recordatorio'); };
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('.ckrec-x')) close(); });
    m.querySelector('#ckrecGoogle').addEventListener('click', () => { window.open(googleUrl(time()), '_blank', 'noopener'); done(); });
    m.querySelector('#ckrecIcs').addEventListener('click', () => { downloadIcs(time()); done(); });
  }

  window.ckRecordatorio = { open, _t: { icsText, googleUrl, firstStart } };

  const css = document.createElement('style');
  css.textContent = `
  #ckrec-modal{position:fixed;inset:0;z-index:10010;background:rgba(10,8,25,.82);display:flex;align-items:center;justify-content:center;padding:16px;font-family:'Nunito',sans-serif}
  .ckrec-box{position:relative;width:min(420px,100%);background:#fffaf3;color:#3b0764;border-radius:24px;padding:24px 22px 18px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.45)}
  .ckrec-box h3{font-family:'Fredoka One',cursive;font-size:1.5rem;margin:0 0 8px}
  .ckrec-box p{margin:0 0 14px;font-weight:700;color:#5b4a7a;line-height:1.4}
  .ckrec-box small{display:block;margin-top:12px;color:#7c6f99;font-weight:700}
  .ckrec-x{position:absolute;top:8px;right:12px;border:none;background:none;font-size:1.6rem;cursor:pointer;color:#7c6f99}
  .ckrec-time{display:flex;align-items:center;justify-content:center;gap:10px;font-weight:900;margin-bottom:14px}
  .ckrec-time input{font:800 1.2rem 'Nunito',sans-serif;padding:6px 10px;border-radius:12px;border:2px solid #c4b5fd}
  .ckrec-btns{display:flex;flex-direction:column;gap:8px}
  .ckrec-btn{padding:12px 16px;border-radius:50px;border:none;background:linear-gradient(135deg,#7c3aed,#ec4899);color:#fff;font:900 1rem 'Nunito',sans-serif;cursor:pointer}
  .ckrec-sec{background:#3b0764}
  .ckrec-ok{margin-top:8px;font-weight:900;color:#16a34a;min-height:1.2em}`;
  document.head.appendChild(css);
})();
