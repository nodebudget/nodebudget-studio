import { badges, catalog, islandHero, islandPath, media } from '../data/catalog.js';
import { SITE } from '../data/demos.js';
import { art, arrow, communityBanner, development, eyebrow, sectionTitle } from './editorial.js';
import { icon } from './icons.js';
import { renderPage } from './layout.js';
import { bi, esc, localizedLabel } from './ui.js';

const [island] = catalog;
const [statusIcon, ...status] = badges.playable;
const openDevelopment = development(island.title);
const ogImage = '/media/cloudward-isle/og-cloudward-isle.jpg';
const playSrc = '/play/cloudward-isle/index.html';

const screenshots = [
  ['/media/cloudward-isle/in-engine-day.webp', [1280, 800], ['Sunlit creek waterfall, spinning roof windmill, and hero sakura', '晴昼实机：溪流瀑布、屋顶旋转风车与樱花林']],
  ['/media/cloudward-isle/in-engine-cyber.webp', [1280, 800], ['Cyber night theme with glowing windows and blossom petals', '赛博夜市夜景：发光窗景与樱花粒子雨']],
  [media('feature-automate'), [1000, 558], ['A village with workshops and terraced fields', '有工坊和梯田的浮岛村庄']],
  [media('feature-islets'), [1000, 558], ['Floating islets connected by bridges', '以桥梁相连的空中小岛']],
  [media('feature-airship'), [1000, 558], ['An airship sailing through sunset clouds', '飞艇穿过日落时的云层']],
];

const features = [
  ['home', island.cover, island.size, ['Build Your Floating Home', '建造你的空中家园'],
    ['Design and expand your sky island with flexible, creative building tools.', '用灵活的建造工具设计自己的家园，一点点扩展浮岛。']],
  ['gear', media('feature-automate'), [1000, 558], ['Automate Tiny Systems', '让小小工坊自动运转'],
    ['Set up production chains, from resource gathering to crafting and logistics.', '从采集资源到制作与运输，搭出自己的生产链。']],
  ['compass', media('feature-islets'), [1000, 558], ['Explore Side Islets', '探索周边小岛'],
    ['Venture across the cloud sea, discover unique biomes, resources, and hidden stories.', '越过云海，发现独特生态、稀有资源与隐藏故事。']],
  ['balloon', media('feature-airship'), [1000, 558], ['Airship Expeditions', '乘飞艇远征'],
    ['Build and upgrade your airship, then embark on longer journeys to distant islands.', '建造并升级飞艇，开启前往遥远岛屿的旅程。']],
];

function specs() {
  const entries = [
    ['browser', ['Platform', '平台'], bi('Web / Desktop', '网页 / 桌面')],
    ['calendar', ['Release Status', '发布状态'], `<span class="island-release">${icon(statusIcon)}${bi(...status)}</span>`],
    ['clock', ['Playtime (Demo)', '试玩时长（预计）'], bi('~ 2–4 hours', '约 2–4 小时')],
    ['controller', ['Full Game (Est.)', '完整版时长（预计）'], bi('~ 15–30 hours', '约 15–30 小时')],
    ['tag', ['Tags', '标签'], `<div class="island-tags">${[
      ['Base Building', '基地建造'], ['Automation', '自动化'], ['Exploration', '探索'], ['Cozy', '治愈'], ['Indie', '独立游戏'],
    ].map(([en, zh]) => `<span class="island-tag">${bi(en, zh)}</span>`).join('')}</div>`],
  ];
  return `<aside class="island-specs glass-panel" ${localizedLabel('Game information', '游戏信息')}>
    <div class="island-spec-title">${art(island.cover, island.size, { lazy: false })}<div><strong>${bi(...island.title)}</strong><p>${SITE.name}</p></div></div>
    <dl>${entries.map(([shape, label, value]) => `<div><dt>${icon(shape)}${bi(...label)}</dt><dd>${value}</dd></div>`).join('')}</dl>
  </aside>`;
}

function stage() {
  return `<div class="island-stage-wrap">
    <div id="game-stage" class="island-preview glass-panel stage" data-src-default="${playSrc}">
      ${art(islandHero, [1376, 768], { priority: true })}
      <button type="button" class="island-preview-launch" data-launch-game data-play-src="${playSrc}" ${localizedLabel('Launch Cloudward Isle in browser', '在浏览器中启动《云上浮岛》')}>
        <span class="island-preview-play">${icon('play')}</span>
        <span class="btn btn-primary btn-sm">▶ ${bi('Click to Play WebGL', '点击加载 3D 浮岛')}</span>
      </button>
    </div>
    <div class="island-stage-actions">
      <button id="btn-reload" type="button" class="btn btn-ghost btn-sm" hidden>${bi('Reload', '重载')}</button>
      <button id="btn-fullscreen" type="button" class="btn btn-ghost btn-sm">⛶ ${bi('Fullscreen', '全屏')}</button>
      <a class="btn btn-ghost btn-sm" href="${playSrc}" target="_blank" rel="noopener">${bi('Standalone ↗', '独立窗口 ↗')}</a>
    </div>
  </div>`;
}

function hero() {
  return `<header class="island-hero">
    <nav class="breadcrumb" ${localizedLabel('Breadcrumb', '当前位置')}>
      <a href="/games/">← ${bi('Games', '游戏')}</a><span aria-hidden="true">/</span><span aria-current="page">${bi(...island.title)}</span>
    </nav>
    <div class="island-stage">
      <div class="island-title">
        ${eyebrow('Featured Game', '精选游戏')}
        <h1>${bi(...island.title)}</h1>
        <div class="island-genre">${bi(...island.tags)}</div>
        <p>${bi(
          'A 3D voxel sky-island management game. Grow your floating home, design automated production, and set out on airship expeditions to uncover the secrets of the cloud sea.',
          '在 3D 体素浮岛上经营你的空中家园，设计自动化生产线，再乘飞艇远征，揭开云海的秘密。',
        )}</p>
        <div class="btn-row">
          <button type="button" class="btn btn-primary" data-launch-game data-play-src="${playSrc}">${icon('play')}${bi('Play Now', '立即试玩')}</button>
          <a class="btn btn-ghost" href="${playSrc}" target="_blank" rel="noopener">${bi('Standalone ↗', '独立纯享版 ↗')}</a>
          <button type="button" class="btn btn-ghost" ${openDevelopment}>${icon('bookmark')}${bi('Dev Journal', '开发动态')}</button>
        </div>
        <div class="island-status">
          <span class="island-status-icons" aria-hidden="true">${['sprout', 'home', 'layers', 'balloon'].map((shape) => `<span>${icon(shape)}</span>`).join('')}</span>
          ${bi('Playable Now · Instant Browser WebGL', '现已可玩 · 浏览器即开即玩')}
        </div>
      </div>
      ${stage()}
      ${specs()}
    </div>
  </header>`;
}

function gallery() {
  return `<section class="island-gallery">
    ${sectionTitle(['Screenshots', '游戏截图'], ['Explore Cloudward Isle', '探索云上浮岛'])}
    ${arrow('left', 'data-shot-step="-1"', ['Previous screenshot', '上一张截图'], 'island-shots')}
    <div id="island-shots" class="island-shots">
      ${screenshots.map(([src, size, label], index) => `<button type="button" class="island-shot glass-panel"${index === 0 ? ' aria-current="true"' : ''}
        ${localizedLabel(...label)} data-lightbox-src="${esc(src)}"
        data-lightbox-alt-en="${esc(label[0])}" data-lightbox-alt-zh="${esc(label[1])}"
        data-lightbox-cap-en="${esc(label[0])}" data-lightbox-cap-zh="${esc(label[1])}">
        ${art(src, size)}<span class="island-shot-marker">${icon('play')}</span></button>`).join('')}
    </div>
    ${arrow('right', 'data-shot-step="1"', ['Next screenshot', '下一张截图'], 'island-shots')}
    <dialog id="shot-lightbox" class="lightbox" closedby="any" aria-labelledby="lightbox-cap">
      <img id="lightbox-img" alt="">
      <div class="lightbox-bar">
        <h2 id="lightbox-cap"></h2>
        <form method="dialog"><button class="btn btn-ghost btn-sm" autofocus>${bi('Close', '关闭')}</button></form>
      </div>
    </dialog>
  </section>`;
}

function featureGrid() {
  return `<section class="island-features">
    ${sectionTitle(['Game Features', '游戏特色'], ['A Cozy Sky-Island Adventure', '一场治愈的浮岛冒险'])}
    <div class="island-feature-grid">${features.map(([shape, src, size, title, description]) => `<article class="island-feature glass-panel">
      ${art(src, size)}
      <div class="island-feature-copy"><span class="island-feature-icon">${icon(shape)}</span>
        <h3>${bi(...title)}</h3><p>${bi(...description)}</p></div>
    </article>`).join('')}</div>
  </section>`;
}

function journal() {
  const entries = [
    ['12', island.cover, island.size, ['Airship Upgrades & New Islets', '飞艇升级与全新小岛']],
    ['11', media('feature-automate'), [1000, 558], ['Automation Overhaul', '自动化系统改造']],
    ['10', media('about-hero-camp'), [1376, 768], ['Island Biomes & Weather', '岛屿生态与天气']],
  ];
  return `<section class="island-journal glass-panel">
    ${sectionTitle(['Development Journal', '开发日志'], ['Devlog & Updates', '开发日志与动态'],
      ['Follow the journey of Cloudward Isle, from new features to a behind-the-scenes look at our indie development.', '跟随云上浮岛的开发旅程，了解新玩法和独立制作的幕后故事。'])}
    <div class="island-journal-entries">
      ${entries.map(([number, src, size, title]) => `<button type="button" class="island-devlog glass-panel" ${openDevelopment}>
        ${art(src, size)}<span>${number === '12' ? `<span class="island-devlog-new">${bi('New', '最新')}</span>` : ''}
          <strong>${bi(`Devlog #${number}`, `开发日志 #${number}`)}</strong><small>${bi(...title)}</small></span>
      </button>`).join('')}
    </div>
    <button type="button" class="btn btn-ghost" ${openDevelopment}>${bi('View All Updates ↗', '查看全部动态 ↗')}</button>
  </section>`;
}

export function renderCloudwardPage() {
  const url = SITE.url + islandPath;
  const body = `<div class="island-backdrop" aria-hidden="true"></div>
    <div class="wrap island-page">${hero()}${gallery()}${featureGrid()}${journal()}${communityBanner()}</div>`;
  return renderPage({
    title: `Cloudward Isle — ${SITE.name}`, description: island.description[0], canonicalPath: islandPath,
    activeNav: 'games', ogImage, extraStyles: ['editorial', 'cloudward'], extraScript: 'cloudward',
    jsonLd: [{
      '@context': 'https://schema.org', '@type': 'VideoGame', name: island.title,
      url, description: island.description[0], image: SITE.url + ogImage, inLanguage: ['en', 'zh-CN'],
      publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url },
      gamePlatform: ['Web Browser', 'Desktop'], genre: ['Base Building', 'Simulation', 'Exploration'],
      screenshot: screenshots.map(([image]) => SITE.url + image),
    }, {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Games', item: SITE.url + '/games/' },
        { '@type': 'ListItem', position: 2, name: island.title[0], item: url },
      ],
    }],
    body,
  });
}
