import { SITE } from '../data/demos.js';

export function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function bi(en, zh, tag = 'span') {
  return `<${tag} data-i18n-en>${esc(en)}</${tag}><${tag} data-i18n-zh>${esc(zh)}</${tag}>`;
}

export function renderPage({
  title,
  description,
  canonicalPath,
  ogImage = '/media/chengdu-roam/og-chengdu-roam.jpg',
  ogType = 'website',
  keywords = [],
  jsonLd = [],
  noindex = false,
  activeNav = 'home',
  body,
}) {
  const canonical = `${SITE.url}${canonicalPath}`;
  const fullOg = ogImage.startsWith('http') ? ogImage : `${SITE.url}${ogImage}`;
  const schemas = jsonLd
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join('\n  ');

  return `<!doctype html>
<html lang="en" data-lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  ${keywords.length ? `<meta name="keywords" content="${esc(keywords.join(', '))}">` : ''}
  ${noindex ? '<meta name="robots" content="noindex, nofollow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
  <link rel="canonical" href="${esc(canonical)}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="alternate" type="application/rss+xml" title="${esc(SITE.name)} RSS" href="/feed.xml">
  <meta property="og:site_name" content="${esc(SITE.name)}">
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${esc(fullOg)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(fullOg)}">
  <link rel="stylesheet" href="/assets/studio.css?v=20261203">
  ${schemas}
</head>
<body>
  <header class="site-header">
    <div class="wrap nav-row">
      <a class="brand" href="/">
        <span class="brand-mark" aria-hidden="true">NB</span>
        <span>NodeBudget Studio</span>
      </a>
      <nav class="nav-links" aria-label="Primary">
        <a href="/" ${activeNav === 'home' ? 'aria-current="page"' : ''}>${bi('Showcase', '作品展厅')}</a>
        <a href="/games/chengdu-roam/" ${activeNav === 'chengdu-roam' ? 'aria-current="page"' : ''}>${bi('Chengdu Roam', '蓉城漫游')}</a>
        <a href="/about/" ${activeNav === 'about' ? 'aria-current="page"' : ''}>${bi('About', '关于平台')}</a>
        <a href="${esc(SITE.parentUrl)}" rel="noopener">NodeBudget</a>
        <a href="${esc(SITE.githubOrg)}" target="_blank" rel="noopener">GitHub</a>
        <button id="lang-toggle" class="lang-btn" type="button" aria-label="Switch language">中文</button>
      </nav>
    </div>
  </header>
  <main class="wrap">
    ${body}
  </main>
  <footer class="site-footer">
    <div class="wrap footer-row">
      <div>
        <strong>NodeBudget Studio</strong> · ${bi('Playable AI-built 3D worlds, games & browser labs.', 'AI 构建的 3D 开放世界、网页游戏与交互实验室。')}
      </div>
      <div class="footer-links">
        <a href="/games/chengdu-roam/">${bi('Chengdu Roam', '蓉城漫游')}</a>
        <a href="/about/">${bi('Architecture', '平台架构')}</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="/sitemap.xml">Sitemap</a>
        <a href="/feed.xml">RSS</a>
        <a href="${esc(SITE.parentUrl)}" rel="noopener">nodebudget.dev</a>
        <a href="${esc(SITE.githubOrg)}" target="_blank" rel="noopener">GitHub</a>
      </div>
    </div>
  </footer>
  <script src="/assets/studio.js?v=20261203" defer></script>
</body>
</html>
`;
}
