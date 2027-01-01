// HTML templates for the blog. Each export returns a complete document as a string.

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const abs = (site, url) => (/^https?:/.test(url) ? url : site.url + url);

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const longDate = (d) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
const isoDate = (d) => d.toISOString().slice(0, 10);

// Feather-style stroke icons
const ICONS = {
  mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="m22 6-10 7L2 6"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  rss: '<path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  tag: '<path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
};

const icon = (name) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</svg>`;

// ---------------------------------------------------------------------------
// Email: same approach as www.kintoandar.com. The HTML only has the spelled-out
// "user [at] domain [dot] tld" form and a LinkedIn fallback; a script assembles
// the real address so scrapers never see it.

function emailLink(site) {
  if (!site.author.email) return '';
  const [user, domain] = site.author.email.split('@');
  const spelled = `${user} [at] ${domain.replace(/\./g, ' [dot] ')}`;
  const fallback = site.author.links.find((l) => l.icon === 'linkedin')?.url || '#';
  return `<a href="${fallback}" data-email-user="${esc(user)}" data-email-domain="${esc(domain)}" title="${esc(spelled)}">${icon('mail')}<span>Email</span></a>`;
}

// Email is assembled here to keep it away from scrapers
const emailScript = `<script>
  document.querySelectorAll('[data-email-user]').forEach(function (a) {
    var addr = [a.dataset.emailUser, a.dataset.emailDomain].join('@');
    a.href = 'mailto:' + addr;
    a.title = addr;
  });
</script>`;

// Keeps the footer year current between builds; the built-in year is the no-JS fallback
const yearScript = `<script>
  document.querySelector('[data-year]').textContent = new Date().getFullYear();
</script>`;

// Adds a copy button to every code block's label bar
const copyScript = `<script>
  document.querySelectorAll('figure.code').forEach(function (fig) {
    if (!navigator.clipboard) return;
    var btn = document.createElement('button');
    btn.className = 'code__copy';
    btn.type = 'button';
    btn.textContent = 'Copy';
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(fig.querySelector('code').innerText).then(function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1500);
      });
    });
    fig.querySelector('figcaption').appendChild(btn);
  });
</script>`;

// Theme: dark unless the visitor chose light with the toggle. Runs in <head> before the page is drawn.
// The choice is a cookie on kintoandar.com, shared with www.kintoandar.com (same code there).
// Sets data-theme on <html> and points the browser-bar colour (theme-color) at the same scheme.
const themeHeadScript = `<script>
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) meta.media = meta.dataset.scheme === theme ? "all" : "not all";
}
applyTheme(document.cookie.match(/(?:^|; )theme=(light|dark)/)?.[1] || "dark");
</script>`;

// Sun/moon button in the masthead; hidden without JavaScript
const themeToggleScript = `<script>
  var themeToggle = document.querySelector('.theme-toggle');
  themeToggle.hidden = false;
  themeToggle.addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    // no domain on local previews, where the browser would reject a kintoandar.com cookie
    var domain = /(^|\\.)kintoandar\\.com$/.test(location.hostname) ? '; domain=kintoandar.com' : '';
    document.cookie = 'theme=' + next + '; path=/; max-age=31536000; SameSite=Lax' + domain;
  });
</script>`;

// ---------------------------------------------------------------------------
// Shared chrome

const LOCALES = { en: 'en_US', pt: 'pt_PT' };

function person(site) {
  const a = site.author;
  return {
    '@type': 'Person',
    '@id': a.id,
    name: a.name,
    // job_title/image match the personal site's Person; the visible author card keeps title/avatar
    jobTitle: a.job_title || a.title,
    url: a.url,
    image: abs(site, a.image || a.avatar),
    sameAs: a.links.map((l) => l.url),
  };
}

// schema.org data: BlogPosting for posts, WebSite + Person on the home page, ProfilePage on /about/
function jsonLd(site, page, { url, description, image, lang }) {
  let data;
  if (page.date) {
    data = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: page.title,
      description,
      image,
      url,
      mainEntityOfPage: url,
      datePublished: page.date.toISOString(),
      dateModified: (page.updated || page.date).toISOString(),
      inLanguage: lang,
      keywords: page.tags?.length ? page.tags.join(', ') : undefined,
      author: person(site),
      publisher: person(site),
    };
  } else if (page.url === '/') {
    data = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: site.title,
      description,
      url: `${site.url}/`,
      inLanguage: lang,
      author: person(site),
    };
  } else if (page.url === '/about/') {
    data = { '@context': 'https://schema.org', '@type': 'ProfilePage', url, mainEntity: person(site) };
  } else if (page.schema) {
    // Any page can carry its own schema.org object in front matter (`schema:`), e.g. the Book on /publications/
    data = { '@context': 'https://schema.org', ...page.schema };
  }
  // "<" escaped so content can never close the script tag
  return data ? `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>` : '';
}

function head(site, page) {
  // seo_title overrides what search results show without changing the on-page h1;
  // full_title is used as-is (home page), without the " - kintoandar" suffix
  const name = page.seo_title || page.title;
  const title = page.full_title || (name ? `${name} - ${site.title}` : `${site.title} - ${site.description}`);
  const description = page.excerpt || site.description;
  const image = abs(site, page.image || site.og_image);
  const url = abs(site, page.url || '/');
  const lang = page.lang || site.lang;
  const isPost = Boolean(page.date);
  return `<!doctype html>
<html lang="${esc(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#2e1230" media="(prefers-color-scheme: light)" data-scheme="light">
<meta name="theme-color" content="#170819" media="(prefers-color-scheme: dark)" data-scheme="dark">
${themeHeadScript}
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${esc(site.author.name)}">
${page.noindex ? '<meta name="robots" content="noindex, follow">' : ''}
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="${isPost ? 'article' : 'website'}">
<meta property="og:site_name" content="${esc(site.title)}">
${LOCALES[lang] ? `<meta property="og:locale" content="${LOCALES[lang]}">` : ''}
<meta property="og:title" content="${esc(page.full_title || name || site.title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(image)}">
${isPost ? `<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">` : ''}
<meta property="og:image:alt" content="${esc(page.title || site.title)}">
${isPost ? `<meta property="article:published_time" content="${page.date.toISOString()}">
<meta property="article:modified_time" content="${(page.updated || page.date).toISOString()}">
<meta property="article:author" content="${site.url}/about/">
${(page.tags || []).map((t) => `<meta property="article:tag" content="${esc(t)}">`).join('\n')}` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image:alt" content="${esc(page.title || site.title)}">
${jsonLd(site, page, { url, description, image, lang })}
<link rel="alternate" type="application/atom+xml" title="${esc(site.title)}" href="/feed.xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/ibm-plex-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/spectral-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
${site.cloudflare_analytics_token ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({ token: site.cloudflare_analytics_token })}'></script>` : ''}
</head>`;
}

function masthead(site, current) {
  const links = site.nav
    .map((n) => `<a href="${n.url}"${current === n.url ? ' aria-current="page"' : ''}>${esc(n.title)}</a>`)
    .join('');
  return `<header class="masthead">
  <div class="masthead__inner">
    <a class="site-brand" href="/"><img src="${site.logo}" alt="" width="32" height="32" loading="eager"><span>${esc(site.title)}</span></a>
    <nav class="site-nav" aria-label="Main">${links}</nav>
    <button class="theme-toggle" type="button" aria-label="Switch colour scheme" hidden>
      <svg class="moon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
      <svg class="sun" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
    </button>
  </div>
</header>`;
}

function hero(src) {
  return src ? `<div class="hero"><img src="${src}" alt="" fetchpriority="high"></div>` : '';
}

function authorCard(site, onPhones) {
  const a = site.author;
  const links = a.links
    .map((l) => `<li><a href="${esc(l.url)}" rel="me">${icon(l.icon)}<span>${esc(l.label)}</span></a></li>`)
    .join('');
  const email = emailLink(site);
  // itemid ties this card to the same Person as the JSON-LD and www.kintoandar.com
  return `<aside class="author${onPhones ? '' : ' author--wide-only'}" itemscope itemtype="https://schema.org/Person"${a.id ? ` itemid="${esc(a.id)}"` : ''}>
  <img class="author__avatar" src="${a.avatar}" alt="${esc(a.name)}" itemprop="image" width="110" height="110" loading="eager">
  <div class="author__body">
    <h2 class="author__name" itemprop="name">${esc(a.name)}</h2>
    ${a.title ? `<p class="author__title" itemprop="jobTitle">${esc(a.title)}</p>` : ''}
    <p class="author__bio" itemprop="description">${esc(a.bio)}</p>
    <ul class="author__links">${email ? `<li>${email}</li>` : ''}${links}</ul>
  </div>
</aside>`;
}

function footer(site) {
  const links = site.author.links
    .map((l) => `<a href="${esc(l.url)}">${icon(l.icon)}${esc(l.label)}</a>`)
    .join('');
  return `<footer class="site-footer">
  <div class="site-footer__inner">
    <nav class="site-footer__links"><strong>Follow:</strong>${links}<a href="/feed.xml">${icon('rss')}Feed</a></nav>
    <p>&copy; <span data-year>${site.year}</span> ${esc(site.title)}</p>
  </div>
</footer>`;
}

// authorOnPhones: false hides the author card below 900px (index pages and About/Publications)
function layout(site, page, main, { current, sidebar = true, authorOnPhones = true } = {}) {
  return `${head(site, page)}
<body>
<a class="skip-link" href="#main">Skip to content</a>
${masthead(site, current)}
${hero(page.hero)}
<div class="container${sidebar ? '' : ' container--full'}">
  ${sidebar ? authorCard(site, authorOnPhones) : ''}
  <main id="main">
${main}
  </main>
</div>
${footer(site)}
${emailScript}
${yearScript}
${copyScript}
${themeToggleScript}
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
// Fragments

function postMeta(post, { date = true } = {}) {
  return `<p class="meta">
    ${date ? `<span>${icon('calendar')}<time datetime="${isoDate(post.date)}">${longDate(post.date)}</time></span>` : ''}
    <span>${icon('clock')}${post.readTime} minute read</span>
  </p>`;
}

function tagList(tags) {
  if (!tags.length) return '';
  const items = tags.map((t) => `<a class="tag" href="/tags/${slugify(t)}/" rel="tag">${esc(t)}</a>`).join('');
  return `<p class="tags">${icon('tag')}${items}</p>`;
}

const slugify = (s) => s.toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s+/g, '-');

function postItem(post) {
  return `<article class="entry">
  <h2 class="entry__title"><a href="${post.url}">${esc(post.title)}</a></h2>
  ${postMeta(post, { date: false })}
  ${post.excerpt ? `<p class="entry__excerpt">${esc(post.excerpt)}</p>` : ''}
</article>`;
}

function postCard(post) {
  return `<a class="card" href="${post.url}">
  ${post.teaser ? `<span class="card__img"><img src="${post.teaser}" alt="" loading="lazy"></span>` : ''}
  <span class="card__title">${esc(post.title)}</span>
  <span class="card__excerpt">${esc(post.excerpt || '')}</span>
</a>`;
}

function toc(headings) {
  const items = headings
    .filter((h) => h.level >= 2 && h.level <= 3)
    .map((h) => `<li class="toc__l${h.level}"><a href="#${h.slug}">${esc(h.title)}</a></li>`)
    .join('');
  if (!items) return '';
  return `<nav class="toc" aria-label="On this page">
  <h2 class="toc__title">${icon('list')}On this page</h2>
  <ul>${items}</ul>
</nav>`;
}

// Marks the table of contents link of the section being read, as the page scrolls
const tocScript = `<script>
  (function () {
    var links = [].slice.call(document.querySelectorAll('.toc a'));
    var targets = links.map(function (a) { return document.getElementById(decodeURIComponent(a.hash.slice(1))); });
    var current;
    function update() {
      var i = -1;
      targets.forEach(function (h, n) { if (h.getBoundingClientRect().top < 120) i = n; });
      var link = links[Math.max(i, 0)];
      if (link === current) return;
      if (current) current.removeAttribute('aria-current');
      link.setAttribute('aria-current', 'true');
      current = link;
    }
    addEventListener('scroll', function () { requestAnimationFrame(update); }, { passive: true });
    update();
  })();
</script>`;

// ---------------------------------------------------------------------------
// Pages

function ageNotice(site, p) {
  if (p.cross_post) {
    return `<p class="age-notice">Originally published on the <a href="${esc(p.cross_post.url)}">${esc(p.cross_post.name)}</a>.</p>`;
  }
  const age = new Date().getUTCFullYear() - p.date.getUTCFullYear();
  if (!site.old_post_years || age < site.old_post_years) return '';
  return '<p class="age-notice">This post was handcrafted some time ago and might be out of date.</p>';
}

export function post(site, p) {
  const hasToc = p.toc && p.headings.length > 1;
  const pager = `<nav class="pager" aria-label="More posts">
    ${p.older ? `<a class="pager__prev" href="${p.older.url}"><small>Previous</small>${esc(p.older.title)}</a>` : '<span></span>'}
    ${p.newer ? `<a class="pager__next" href="${p.newer.url}"><small>Next</small>${esc(p.newer.title)}</a>` : '<span></span>'}
  </nav>`;
  const related = p.related.length
    ? `<section class="related"><h2>You may also enjoy</h2><div class="cards">${p.related.map(postCard).join('')}</div></section>`
    : '';

  return layout(site, p, `<article class="post${hasToc ? ' post--toc' : ''}">
  <header class="post__header">
    <h1 class="post__title">${esc(p.title)}</h1>
    ${postMeta(p)}
  </header>
  ${hasToc ? toc(p.headings) : ''}
  ${ageNotice(site, p)}
  <div class="prose">
${p.content}
  </div>
  <footer class="post__footer">
    ${tagList(p.tags)}
    ${pager}
  </footer>
</article>
${hasToc ? tocScript : ''}
${related}`);
}

export function page(site, p) {
  return layout(site, p, `<article class="post">
  <header class="post__header"><h1 class="post__title">${esc(p.title)}</h1></header>
  <div class="prose">
${p.content}
  </div>
</article>`, { current: p.url, sidebar: p.author_profile !== false, authorOnPhones: p.author_on_phones !== false });
}

export function home(site, posts, pager) {
  const links = [];
  if (pager.current > 1) links.push(`<a href="${pager.url(pager.current - 1)}" rel="prev">&larr; Newer</a>`);
  for (let i = 1; i <= pager.total; i++) {
    links.push(i === pager.current
      ? `<span aria-current="page">${i}</span>`
      : `<a href="${pager.url(i)}">${i}</a>`);
  }
  if (pager.current < pager.total) links.push(`<a href="${pager.url(pager.current + 1)}" rel="next">Older &rarr;</a>`);

  const meta = {
    url: pager.url(pager.current),
    title: pager.current > 1 ? `Recent posts, page ${pager.current} of ${pager.total}` : null,
    full_title: pager.current > 1 ? null : site.home.seo_title,
    excerpt: site.home.description,
    hero: site.home.hero,
  };
  return layout(site, meta, `<h1 class="section-title">${pager.current > 1 ? `Recent posts &middot; page ${pager.current}` : 'Recent posts'}</h1>
${posts.map(postItem).join('\n')}
<nav class="pagination" aria-label="Pagination">${links.join('')}</nav>`, { current: '/' });
}

export function archive(site, posts) {
  const years = new Map();
  for (const p of posts) {
    const y = p.date.getUTCFullYear();
    if (!years.has(y)) years.set(y, []);
    years.get(y).push(p);
  }
  const cfg = site.posts_page;
  const sections = [...years.entries()].map(([year, list]) => `<section class="year" id="${year}">
  <h2 class="year__title">${year}</h2>
  <div class="cards">${list.map(postCard).join('')}</div>
</section>`).join('\n');
  const jump = [...years.keys()].map((y) => `<a href="#${y}">${y}</a>`).join('');

  return layout(site, { url: '/posts/', title: cfg.title, seo_title: cfg.seo_title, excerpt: cfg.excerpt, hero: cfg.hero }, `<h1 class="section-title">${esc(cfg.title)}</h1>
<nav class="chips">${jump}</nav>
${sections}`, { current: '/posts/', authorOnPhones: false });
}

export function tags(site, tagGroups) {
  const cfg = site.tags_page;
  const cloud = tagGroups
    .map((t) => `<a href="/tags/${t.slug}/">${esc(t.name)} <span>${t.posts.length}</span></a>`)
    .join('');
  // Sections keep their #slug ids so old /tags/#slug links still land somewhere useful
  const sections = tagGroups.map((t) => `<section class="tag-group" id="${t.slug}">
  <h2><a href="/tags/${t.slug}/">${esc(t.name)}</a></h2>
  <ul class="post-list">${t.posts.map((p) => `<li><a href="${p.url}">${esc(p.title)}</a><time datetime="${isoDate(p.date)}">${isoDate(p.date)}</time></li>`).join('')}</ul>
</section>`).join('\n');

  return layout(site, { url: '/tags/', title: cfg.title, seo_title: cfg.seo_title, excerpt: cfg.excerpt, hero: cfg.hero }, `<h1 class="section-title">${esc(cfg.title)}</h1>
<nav class="chips">${cloud}</nav>
${sections}`, { current: '/tags/', authorOnPhones: false });
}

// One page per tag (/tags/<slug>/), so each topic can rank on its own
export function tagPage(site, t, { noindex = false } = {}) {
  const cfg = site.tags_page;
  const count = `${t.posts.length} post${t.posts.length === 1 ? '' : 's'}`;
  const meta = {
    url: `/tags/${t.slug}/`,
    title: `Posts about ${t.name}`,
    excerpt: `${count} about ${t.name} by ${site.author.name}: ${t.posts.slice(0, 3).map((p) => p.title).join(', ')}${t.posts.length > 3 ? ' and more' : ''}.`,
    hero: cfg.hero,
    noindex,
  };
  return layout(site, meta, `<h1 class="section-title">Posts about ${esc(t.name)}</h1>
<p class="meta"><span>${icon('tag')}${count}</span> <a href="/tags/">All tags</a></p>
<div class="cards">${t.posts.map(postCard).join('')}</div>`, { current: '/tags/', authorOnPhones: false });
}

// ---------------------------------------------------------------------------
// Feeds

export function feed(site, posts) {
  const latest = posts.reduce((max, p) => (p.updated > max ? p.updated : max), posts[0]?.updated);
  const updated = latest?.toISOString() ?? new Date().toISOString();
  const entries = posts.map((p) => `<entry>
  <title>${esc(p.title)}</title>
  <link href="${abs(site, p.url)}" rel="alternate" type="text/html"/>
  <id>${abs(site, p.url.replace(/\.html$/, ''))}</id>
  <published>${p.date.toISOString()}</published>
  <updated>${p.updated.toISOString()}</updated>
  <author><name>${esc(site.author.name)}</name></author>
  ${p.tags.map((t) => `<category term="${esc(t)}"/>`).join('')}
  <summary>${esc(p.excerpt || '')}</summary>
  <content type="html">${esc(p.content)}</content>
</entry>`).join('\n');
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
<title>${esc(site.title)}</title>
<subtitle>${esc(site.description)}</subtitle>
<link href="${site.url}/feed.xml" rel="self" type="application/atom+xml"/>
<link href="${site.url}/" rel="alternate" type="text/html"/>
<id>${site.url}/feed.xml</id>
<updated>${updated}</updated>
<author><name>${esc(site.author.name)}</name></author>
${entries}
</feed>
`;
}

export function sitemap(site, urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `<url><loc>${abs(site, u.url)}</loc>${u.date ? `<lastmod>${u.date.toISOString()}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
}
