import { SITE } from '../data/demos.js';
import { renderStudioDialogs } from './dialogs.js';
import { brandMark, icon } from './icons.js';
import { bi, esc, localizedLabel } from './ui.js';

export { bi, esc } from './ui.js';

const brand = `<a class="brand" href="/">${brandMark}<span>${SITE.name}</span></a>`;
const languages = `<div class="language" role="group" ${localizedLabel('Language', '网站语言')}>
  <button type="button" data-set-lang="en" aria-label="English" lang="en" aria-pressed="true">EN</button>
  <button type="button" data-set-lang="zh" aria-label="简体中文" lang="zh-CN" aria-pressed="false">CN</button>
</div>`;

function navItems(active, footer = false) {
  const current = (key) => active === key ? ' aria-current="page"' : '';
  return `
    <a href="/"${current('home')}>${bi('Showcase', '作品展厅')}</a>
    <a href="/games/"${current('games')}>${bi('Games', '游戏')}</a>
    <button type="button" data-open-dialog="in-development">${bi('Journal', '开发日志')}</button>
    <a href="/about/"${current('about')}>${bi('About', '关于')}</a>
    <a href="/#community">${bi('Community', '社区')}${footer ? '' : ' <span aria-hidden="true">↗</span>'}</a>
    <a class="nav-github" href="${esc(SITE.githubOrg)}" target="_blank" rel="noopener">${icon('github')} GitHub <span aria-hidden="true">↗</span></a>`;
}

const socialLinks = `<div class="social-links">
  <a href="https://www.youtube.com/results?search_query=NodeBudget+Studio" target="_blank" rel="noopener" ${localizedLabel('Find NodeBudget Studio on YouTube', '在 YouTube 搜索 NodeBudget Studio')}>${icon('youtube')}</a>
  <a href="https://x.com/search?q=NodeBudget%20Studio" target="_blank" rel="noopener" ${localizedLabel('Find NodeBudget Studio on X', '在 X 搜索 NodeBudget Studio')}>${icon('x')}</a>
  <button type="button" data-open-dialog="community-updates" aria-label="Discord">${icon('discord')}</button>
  <a href="/feed.xml" aria-label="RSS">${icon('rss')}</a>
  <a class="footer-resource" href="/llms.txt">llms.txt</a>
  <a class="footer-resource" href="/sitemap.xml">${bi('Sitemap', '站点地图')}</a>
</div>`;

export function renderPage({
  title,
  description,
  canonicalPath,
  ogImage = '/media/studio/og-studio.jpg',
  ogType = 'website',
  keywords = [],
  jsonLd = [],
  noindex = false,
  activeNav = 'home',
  extraStyles = [],
  extraScript,
  miniLabs = false,
  body,
}) {
  const homepage = canonicalPath === '/';
  const editorial = extraStyles.length > 0;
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
  <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=20261204r1">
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
  <link rel="stylesheet" href="/assets/studio.css?v=20261204r1">
  ${homepage ? '<link rel="stylesheet" href="/assets/home.css?v=20261204r1">' : ''}
  ${extraStyles.map((name) => `<link rel="stylesheet" href="/assets/${esc(name)}.css?v=20261204r1">`).join('\n  ')}
  ${schemas}
</head>
<body${homepage ? ' class="home"' : editorial ? ' class="studio-editorial"' : ''}>
  <header class="site-header">
    <div class="wrap nav-row">
      ${brand}
      <nav class="nav-links" ${localizedLabel('Primary', '主导航')}>${navItems(activeNav)}</nav>
      ${languages}
    </div>
  </header>
  <main class="${homepage ? 'home-main' : editorial ? 'editorial-main' : 'wrap page-main'}">
    ${body}
  </main>
  <footer class="wrap site-footer">
    <div class="footer-row">
      ${brand}
      <p class="footer-tagline">${bi('Indie games, creative systems, and tiny big worlds.', '独立游戏、创意系统与微缩大世界。')}</p>
      <nav class="footer-links" ${localizedLabel('Footer', '页脚导航')}>${navItems(activeNav, true)}</nav>
      ${languages}
      ${socialLinks}
    </div>
  </footer>
  ${renderStudioDialogs(homepage || miniLabs)}
  <script src="/assets/studio.js?v=20261204r1" defer></script>
  ${extraScript ? `<script src="/assets/${esc(extraScript)}.js?v=20261204r1" defer></script>` : ''}
</body>
</html>
`;
}
