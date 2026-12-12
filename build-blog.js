'use strict';
// build-blog.js — writes one static page per blog article: /blog/<id>/index.html.
// The old blog-post.html?id=… page builds the article with JavaScript, so crawlers
// (Google, AdSense review) saw an empty page with the same title for every article.
// These pages carry the full text (Spanish visible, English in the same page for the
// ES/EN switch), their own title/description/canonical, JSON-LD and one ad slot.
// Run after editing blog-articles.js:  node build-blog.js
const fs = require('fs');
const path = require('path');

const SITE = 'https://www.chartkids.com';
const AD_CLIENT = 'ca-pub-3864436143903858', AD_SLOT = '8040423908';
const src = fs.readFileSync(path.join(__dirname, 'blog-articles.js'), 'utf8');
const ARTICLES = new Function(src + ';return BLOG_ARTICLES;')();
const tpl = fs.readFileSync(path.join(__dirname, 'blog-post.html'), 'utf8');
// The page's own styles are the <style> block with :root (the first one is now the
// one-line Premium/AdSense rule, which left regenerated pages unstyled).
const css = ([...tpl.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m => m[1]).find(s => s.includes(':root')) || '');
if (!css) throw new Error('blog-post.html: no <style> block with :root found');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const url = a => `${SITE}/blog/${a.id}/`;
const MONTHS = { enero: '01', febrero: '02', marzo: '03', abril: '04', mayo: '05', junio: '06', julio: '07', agosto: '08', septiembre: '09', octubre: '10', noviembre: '11', diciembre: '12' };
const isoDate = d => { const m = String(d || '').toLowerCase().match(/([a-z]+)\s+(\d{4})/); return m && MONTHS[m[1]] ? `${m[2]}-${MONTHS[m[1]]}-01` : undefined; };

function page(a, i) {
  const others = ARTICLES.filter(x => x.id !== a.id);
  const related = [0, 1, 2].map(k => others[(i + k * 5) % others.length]);
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: a.title_es, description: a.summary_es, inLanguage: 'es',
      url: url(a), mainEntityOfPage: url(a), datePublished: isoDate(a.date), author: { '@type': 'Organization', name: 'ChartKids' },
      publisher: { '@type': 'Organization', name: 'ChartKids', logo: { '@type': 'ImageObject', url: `${SITE}/img/icon-512.png` } },
      image: `${SITE}/img/og-image.png` },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ChartKids', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog.html` },
      { '@type': 'ListItem', position: 3, name: a.title_es, item: url(a) }] },
  ];
  const bi = (es, en) => `data-es="${esc(es)}" data-en="${esc(en)}"`;
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(a.title_es)} — Blog ChartKids</title>
<meta name="description" content="${esc(a.summary_es)}">
<link rel="canonical" href="${url(a)}">
<meta name="google-adsense-account" content="${AD_CLIENT}">
<meta property="og:type" content="article">
<meta property="og:url" content="${url(a)}">
<meta property="og:title" content="${esc(a.title_es)}">
<meta property="og:description" content="${esc(a.summary_es)}">
<meta property="og:image" content="${SITE}/img/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap" rel="stylesheet">
<script>/* Premium = sin anuncios */try{if(localStorage.getItem('chartkids_premium')==='true'){(window.adsbygoogle=window.adsbygoogle||[]).pauseAdRequests=1;document.documentElement.classList.add('ck-premium');}}catch(e){}</script><style>.ck-premium ins.adsbygoogle,.ck-premium .google-auto-placed,.ck-premium .ad-wrap{display:none!important}</style>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CLIENT}" crossorigin="anonymous"></script>
<script src="/ck-nav.js" defer></script>
<style>${css}
[hidden]{display:none!important}
.ad-wrap{margin:40px 0;min-height:100px}
</style>
</head>
<body>
<div id="ck-nav"></div>
<div class="container">
<nav style="padding:16px 0 0;font-size:.82rem;color:#64748b;font-weight:700;">
  <a href="/index.html" style="color:#94a3b8;text-decoration:none;" ${bi('🏠 Inicio', '🏠 Home')}>🏠 Inicio</a>
  <span style="margin:0 8px;color:#2e2e50;">›</span>
  <a href="/blog.html" style="color:#94a3b8;text-decoration:none;">Blog</a>
  <span style="margin:0 8px;color:#2e2e50;">›</span>
  <span style="color:#a78bfa;" ${bi(a.category_es || a.category, a.category)}>${esc(a.category_es || a.category)}</span>
</nav>
<article>
  <a href="/blog.html" class="back-link" style="margin-top:24px;" ${bi('← Volver al Blog', '← Back to Blog')}>← Volver al Blog</a>
  <header class="article-header">
    <span class="article-category" ${bi(a.category_es || a.category, a.category)}>${esc(a.category_es || a.category)}</span>
    <h1 class="article-title" ${bi(a.title_es, a.title)}>${esc(a.title_es)}</h1>
    <p class="article-summary" ${bi(a.summary_es, a.summary)}>${esc(a.summary_es)}</p>
    <div class="article-meta"><span>📅 ${esc(a.date)}</span><span>⏱ ${esc(a.readTime)}</span></div>
  </header>
  <div class="article-emoji">${a.emoji}</div>
  <div class="article-body" data-lang="es">${a.content_es || a.content}</div>
  <div class="article-body" data-lang="en" lang="en" hidden>${a.content}</div>
</article>
<div class="ad-wrap"><ins class="adsbygoogle" style="display:block" data-ad-client="${AD_CLIENT}" data-ad-slot="${AD_SLOT}" data-ad-format="auto" data-full-width-responsive="true"></ins>
<script>(adsbygoogle = window.adsbygoogle || []).push({});</script></div>
<a href="/blog.html" class="back-link" ${bi('← Volver al Blog', '← Back to Blog')}>← Volver al Blog</a>
<section class="related-section">
  <div class="related-title" ${bi('Más artículos', 'More articles')}>Más artículos</div>
  <div class="related-grid">${related.map(r => `
    <a href="/blog/${r.id}/" class="related-card"><div class="related-emoji">${r.emoji}</div><h3 ${bi(r.title_es, r.title)}>${esc(r.title_es)}</h3><span>${esc(r.readTime)}</span></a>`).join('')}
  </div>
</section>
<footer>
  <p>© <span class="ck-year">2026</span> ChartKids · <a href="/blog.html">Blog</a> · <a href="/acerca.html" ${bi('Acerca de', 'About')}>Acerca de</a> · <a href="/privacy.html" ${bi('Privacidad', 'Privacy')}>Privacidad</a> · <a href="/support.html" ${bi('Contacto', 'Contact')}>Contacto</a></p>
</footer>
</div>
<script>
// ES/EN: the shared bar (ck-nav.js) calls setLang(); both versions are in the page.
function setLang(l) {
  var en = l === 'en';
  document.documentElement.lang = en ? 'en' : 'es';
  document.querySelectorAll('[data-es]').forEach(function (el) { el.textContent = en ? el.dataset.en : el.dataset.es; });
  document.querySelectorAll('.article-body[data-lang]').forEach(function (el) { el.hidden = el.dataset.lang !== (en ? 'en' : 'es'); });
}
try { if (localStorage.getItem('ck_lang') === 'en') setLang('en'); } catch (e) {}
</script>
</body>
</html>
`;
}

let n = 0;
ARTICLES.forEach((a, i) => {
  const dir = path.join(__dirname, 'blog', a.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(a, i));
  n++;
});
console.log(`✓ blog: ${n} artículos en /blog/<id>/`);
