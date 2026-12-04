import { SITE } from '../data/demos.js';
import { renderPage } from './layout.js';
import { bi, esc, localizedLabel } from './ui.js';

export function renderDemoPage(demo) {
  const statsHtml = demo.stats
    .map(
      (s) => `<div class="stat-box">
      <div class="stat-label">${bi(s.labelEn, s.labelZh)}</div>
      <div class="stat-val">${bi(s.valueEn, s.valueZh)}</div>
    </div>`,
    )
    .join('\n    ');

  const controlsHtml = demo.controls
    .map(
      (c) => `<tr>
      <td><kbd>${esc(c.key)}</kbd></td>
      <td>${bi(c.en, c.zh)}</td>
    </tr>`,
    )
    .join('\n        ');

  const galleryHtml = demo.gallery
    .map(
      (g) => `<figure class="shot-card">
      <button type="button" class="shot-btn" data-lightbox-src="${esc(g.src)}" data-lightbox-alt-en="${esc(g.altEn)}" data-lightbox-alt-zh="${esc(g.altZh)}"
        data-lightbox-cap-en="${esc(g.captionEn)}" data-lightbox-cap-zh="${esc(g.captionZh)}">
        <img src="${esc(g.src)}" alt="${esc(g.altEn)}" data-alt-en="${esc(g.altEn)}" data-alt-zh="${esc(g.altZh)}" width="${g.w}" height="${g.h}" loading="lazy">
      </button>
      <figcaption>${bi(g.captionEn, g.captionZh)}</figcaption>
    </figure>`,
    )
    .join('\n      ');

  const highlightsHtml = demo.highlightsEn
    .map((en, i) => `<li>${bi(en, demo.highlightsZh[i] || en)}</li>`)
    .join('\n      ');

  const faqsHtml = demo.faqs
    .map(
      (f) => `<details class="faq">
      <summary>${bi(f.qEn, f.qZh)}</summary>
      <p>${bi(f.aEn, f.aZh)}</p>
    </details>`,
    )
    .join('\n      ');

  const singleLaunch = demo.playUrlEn === demo.playUrlZh;
  const playButtonsHtml = singleLaunch
    ? `<button type="button" class="btn btn-primary btn-sm" data-launch-game data-play-src="${esc(demo.playUrl)}">▶ ${bi('Play Now', '立即开玩')}</button>`
    : `<button type="button" class="btn btn-primary btn-sm" data-launch-game data-play-src="${esc(demo.playUrlEn)}">▶ ${bi('Play (EN)', '英文版启动')}</button>
        <button type="button" class="btn btn-ghost btn-sm" data-launch-game data-play-src="${esc(demo.playUrlZh)}">▶ ${bi('Play (中文)', '中文版启动')}</button>`;
  const launchHeadingEn = demo.launchHeadingEn || 'Ready to Roam Chengdu in 3D?';
  const launchHeadingZh = demo.launchHeadingZh || '准备好漫步手绘 3D 成都了吗？';
  const launchDescEn = demo.launchDescEn || 'Runs natively in your browser via WebGL2 + Rapier3D physics (~39.8 MB streamed). Zero installs.';
  const launchDescZh = demo.launchDescZh || '纯浏览器 WebGL2 + Rapier 物理实时运行（约 39.8 MB 按需流式加载），无需安装。';
  const launchCtaEn = demo.launchCtaEn || 'Launch Chengdu Roam';
  const launchCtaZh = demo.launchCtaZh || '立即开始漫游';
  const githubBtnHtml = demo.githubUrl
    ? `<a class="btn btn-ghost" href="${esc(demo.githubUrl)}" target="_blank" rel="noopener">${bi('Source on GitHub', 'GitHub 源码')}</a>`
    : '';

  const body = `
  <nav class="breadcrumb" ${localizedLabel('Breadcrumb', '当前位置')}>
    <a href="/games/">← ${bi('Games', '游戏')}</a>
    <span aria-hidden="true">/</span>
    <span>${bi(demo.titleEn, demo.titleZh)}</span>
  </nav>

  <header style="margin-bottom:1.1rem">
    <span class="eyebrow">${bi(demo.badgeEn, demo.badgeZh)}</span>
    <h1 style="margin:0.55rem 0 0.45rem;font-size:clamp(1.65rem,3.2vw,2.45rem);line-height:1.15;letter-spacing:-0.025em">
      ${bi(demo.titleEn, demo.titleZh)}
    </h1>
    <p style="margin:0;color:var(--muted);max-width:78ch">${bi(demo.shortEn, demo.shortZh)}</p>
  </header>

  <section class="player-shell" ${localizedLabel('Game player', '游戏窗口')}>
    <div class="player-bar">
      <div class="player-bar-title">
        <span>🎮</span>
        <span>${bi('Interactive 3D Sandbox Player', '3D 实时交互窗口')}</span>
      </div>
      <div class="player-actions">
        ${playButtonsHtml}
        <button id="btn-reload" type="button" class="btn btn-ghost btn-sm" hidden>${bi('Reload', '重载')}</button>
        <button id="btn-fullscreen" type="button" class="btn btn-ghost btn-sm">⛶ ${bi('Fullscreen', '全屏')}</button>
        <a class="btn btn-ghost btn-sm" href="${esc(demo.playUrlEn)}" data-href-zh="${esc(demo.playUrlZh)}" data-href-en="${esc(demo.playUrlEn)}" target="_blank" rel="noopener">${bi('Standalone ↗', '独立窗口 ↗')}</a>
      </div>
    </div>
    <div id="game-stage" class="stage"
         data-game-title-en="${esc(demo.titleEn)}"
         data-game-title-zh="${esc(demo.titleZh)}"
         data-src-default="${esc(demo.playUrl)}"
         data-src-en="${esc(demo.playUrlEn)}"
         data-src-zh="${esc(demo.playUrlZh)}">
      <div class="stage-facade">
        <img src="${esc(demo.cover)}" alt="" width="${demo.coverWidth}" height="${demo.coverHeight}" fetchpriority="high">
        <div class="stage-overlay">
          <h2>${bi(launchHeadingEn, launchHeadingZh)}</h2>
          <p>${bi(launchDescEn, launchDescZh)}</p>
          <div class="btn-row" style="justify-content:center">
            <button type="button" class="btn btn-primary" data-launch-game>▶ ${bi(launchCtaEn, launchCtaZh)}</button>
            ${githubBtnHtml}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="stats-grid" ${localizedLabel('Game details', '游戏详情')}>
    ${statsHtml}
  </section>

  <section class="section-block" aria-labelledby="controls-heading">
    <h2 id="controls-heading">${bi('Controls & Sandbox Interactions', '操作指南与街头互动')}</h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>${bi('Input', '按键')}</th>
            <th>${bi('Action', '功能说明')}</th>
          </tr>
        </thead>
        <tbody>
          ${controlsHtml}
        </tbody>
      </table>
    </div>
  </section>

  <section class="section-block" aria-labelledby="gallery-heading">
    <h2 id="gallery-heading">${bi('Live In-Engine Screenshots', '实机画面画廊（点击放大）')}</h2>
    <div class="gallery-grid">
      ${galleryHtml}
    </div>
  </section>

  <section class="section-block" aria-labelledby="arch-heading">
    <h2 id="arch-heading">${bi('Architecture & What Makes It Unique', '核心玩法与技术架构亮点')}</h2>
    <ul class="bullets">
      ${highlightsHtml}
    </ul>
  </section>

  <section class="section-block" aria-labelledby="faq-heading">
    <h2 id="faq-heading">${bi('Frequently Asked Questions', '常见问题')}</h2>
    <div class="faq-list">
      ${faqsHtml}
    </div>
  </section>

  <dialog id="shot-lightbox" class="lightbox" closedby="any" aria-labelledby="lightbox-cap">
    <img id="lightbox-img" alt="">
    <div class="lightbox-bar">
      <h1 id="lightbox-cap"></h1>
      <form method="dialog"><button class="btn btn-ghost btn-sm" autofocus>${bi('Close', '关闭')}</button></form>
    </div>
  </dialog>
  `;

  const pageUrl = `${SITE.url}/games/${demo.slug}/`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'VideoGame',
      name: demo.titleEn,
      alternateName: demo.titleZh,
      description: demo.seoDescription,
      url: pageUrl,
      image: `${SITE.url}${demo.ogImage}`,
      genre: ['Open World', 'Simulation', 'Exploration', 'Cozy'],
      gamePlatform: ['Web Browser', 'WebGL2'],
      applicationCategory: 'Game',
      operatingSystem: 'Windows, macOS, Linux',
      inLanguage: ['en', 'zh-CN'],
      playMode: 'SinglePlayer',
      datePublished: demo.released,
      author: { '@type': 'Organization', name: SITE.author, url: SITE.url },
      codeRepository: demo.githubUrl,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Games', item: `${SITE.url}/games/` },
        { '@type': 'ListItem', position: 2, name: demo.titleEn, item: pageUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: demo.faqs.map((f) => ({
        '@type': 'Question',
        name: f.qEn,
        acceptedAnswer: { '@type': 'Answer', text: f.aEn },
      })),
    },
  ];

  return renderPage({
    title: demo.seoTitle,
    description: demo.seoDescription,
    canonicalPath: `/games/${demo.slug}/`,
    ogImage: demo.ogImage,
    ogType: 'article',
    keywords: demo.keywords,
    jsonLd,
    activeNav: 'games',
    body,
  });
}
