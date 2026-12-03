import { CATEGORIES, DEMOS, SITE } from '../data/demos.js';
import { bi, esc, renderPage } from './layout.js';

export function renderHome() {
  const hero = DEMOS.find((d) => d.featured) || DEMOS[0];

  const filterButtons = CATEGORIES.map(
    (c, idx) =>
      `<button type="button" class="pill" data-filter-cat="${esc(c.id)}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${bi(c.en, c.zh)}</button>`,
  ).join('\n      ');

  const cardsHtml = DEMOS.map((d) => {
    const isLocal = d.kind === 'iframe';
    const href = isLocal ? `/games/${d.slug}/` : d.externalUrl;
    const extAttrs = isLocal ? '' : ' target="_blank" rel="noopener"';
    const searchBlob = `${d.titleEn} ${d.titleZh} ${d.shortEn} ${d.shortZh} ${d.engine} ${(d.tags || []).join(' ')}`;
    const mediaHtml = d.cover
      ? `<img src="${esc(d.cover)}" alt="${esc(d.titleEn)}" width="${d.coverWidth}" height="${d.coverHeight}" loading="lazy">`
      : '';
    return `<article class="card" data-demo-card data-tags="${esc((d.tags || [d.category]).join(','))}" data-search="${esc(searchBlob)}">
      ${mediaHtml}
      <div class="card-badge">${bi(d.badgeEn, d.badgeZh)}</div>
      <h3><a class="card-link" href="${esc(href)}"${extAttrs}>${bi(d.titleEn, d.titleZh)}</a></h3>
      <p>${bi(d.shortEn, d.shortZh)}</p>
      <footer>
        <span>${esc(d.engine)}</span>
        <span>${d.githubUrl ? `<a href="${esc(d.githubUrl)}" target="_blank" rel="noopener">GitHub ↗</a>` : esc(d.released)}</span>
      </footer>
    </article>`;
  }).join('\n    ');

  const body = `
  <section class="hero-banner" aria-label="Featured playable 3D world">
    <div class="hero-copy">
      <span class="eyebrow">${bi('AI-Built 3D Studio · Zero Install', 'AI 互动工坊 · 浏览器即开即玩')}</span>
      <h1>${bi(hero.titleEn, hero.titleZh)}</h1>
      <p>${bi(hero.shortEn, hero.shortZh)}</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/games/${esc(hero.slug)}/">▶ ${bi('Play in Browser', '进入游戏页')}</a>
        <a class="btn btn-ghost" href="${esc(hero.playUrlEn)}">${bi('Full-Viewport Canvas ↗', '纯享全屏直开 ↗')}</a>
        <a class="btn btn-ghost" href="${esc(hero.githubUrl)}" target="_blank" rel="noopener">GitHub</a>
      </div>
    </div>
    <div class="hero-media">
      <img src="${esc(hero.cover)}" alt="${esc(hero.titleEn)}" width="${hero.coverWidth}" height="${hero.coverHeight}" fetchpriority="high">
      <a class="hero-play-pill" href="/games/${esc(hero.slug)}/">▶ ${bi('Click to Play · Three.js + Rapier3D', '点击进入 · Three.js + 实时物理')}</a>
    </div>
  </section>

  <section aria-labelledby="catalog-title">
    <div class="catalog-head">
      <h2 id="catalog-title">${bi('Playable Worlds & Interactive Demos', '可玩世界与交互 Demo 目录')}</h2>
      <div class="filter-bar">
        ${filterButtons}
        <input id="demo-search" class="search-input" type="search" placeholder="Search demos / 搜索作品..." aria-label="Search demos">
      </div>
    </div>
    <div class="card-grid">
      ${cardsHtml}
    </div>
  </section>

  <section class="section-block" aria-labelledby="studio-arch-title">
    <h2 id="studio-arch-title">${bi('Built for Real Open-World Web Demos', '为开放世界与多引擎 Web Demo 而生')}</h2>
    <div class="stats-grid">
      <div class="stat-box">
        <div class="stat-label">${bi('Isolation Pattern', '主流隔离架构')}</div>
        <div class="stat-val">${bi('Click-to-Play Sandboxed Iframe', '点击加载沙盒 iframe + 独立直开')}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">${bi('SEO & Speed', '极致 SEO 与首屏')}</div>
        <div class="stat-val">${bi('<1s Static HTML + JSON-LD', '静态秒开 + 结构化数据')}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">${bi('Expandable Cities', '持续扩展城市地标')}</div>
        <div class="stat-val">${bi('Modular DistrictPlugin Registry', '模块化地标与多城市接入')}</div>
      </div>
      <div class="stat-box">
        <div class="stat-label">${bi('Bilingual First', '中英双语出海')}</div>
        <div class="stat-val">${bi('English + 简体中文 Built-In', '原生中英一键无损切换')}</div>
      </div>
    </div>
  </section>
  `;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE.name,
      url: SITE.url,
      description: SITE.descriptionEn,
      inLanguage: ['en', 'zh-CN'],
      publisher: { '@type': 'Organization', name: SITE.author, url: SITE.parentUrl },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${SITE.name} — ${SITE.taglineEn}`,
      url: `${SITE.url}/`,
      description: SITE.descriptionEn,
      hasPart: DEMOS.map((d) => ({
        '@type': d.kind === 'iframe' ? 'VideoGame' : 'SoftwareApplication',
        name: d.titleEn,
        url: d.kind === 'iframe' ? `${SITE.url}/games/${d.slug}/` : d.externalUrl,
        description: d.shortEn,
        applicationCategory: d.kind === 'iframe' ? 'Game' : 'DeveloperApplication',
        operatingSystem: 'Web Browser',
      })),
    },
  ];

  return renderPage({
    title: `${SITE.name} — ${SITE.taglineEn}`,
    description: SITE.descriptionEn,
    canonicalPath: '/',
    ogImage: hero.ogImage,
    keywords: ['AI built games', 'Three.js 3D worlds', 'browser open world game', 'Chengdu Roam', 'NodeBudget Studio', 'WebGL demos'],
    jsonLd,
    activeNav: 'home',
    body,
  });
}
