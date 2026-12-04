import { DEMOS, SITE } from '../data/demos.js';
import { renderPage } from './layout.js';
import { bi, esc, localizedLabel } from './ui.js';
import { icon } from './icons.js';

function mapDemoCard(card) {
  const demo = DEMOS.find(({ slug }) => slug === card.slug);
  return {
    ...card,
    cover: demo.cover,
    width: demo.coverWidth,
    height: demo.coverHeight,
    href: `/games/${card.slug}/`,
  };
}

const featuredCoverGames = [
  {
    slug: 'cloudward-isle',
    title: ['Cloudward Isle', '云上浮岛'],
    tags: ['Build · Manage · Explore', '建造 · 经营 · 探索'],
    description: [
      'A 3D voxel sky-island management game. Grow your floating home, design automated production, and set out on airship expeditions.',
      '在 3D 体素浮岛上扩建家园，设计自动化生产线，驾驶飞艇开启远征。',
    ],
    quick: ['3D voxel sky-island builder', '3D 体素浮岛建造'],
    badge: ['★ FEATURED · ▶ PLAYABLE', '★ 精选 · ▶ 可玩'],
  },
  {
    slug: 'lumen-rail',
    title: ['Lumen Rail', '流光铁路'],
    tags: ['Build · Automate · Relax', '建造 · 自动化 · 放松'],
    description: [
      'A cozy logistics builder about charming trains, resource networks, and living landscapes.',
      '铺设铁轨，调度可爱的小火车，在生机盎然的风景中搭建资源网络。',
    ],
    quick: ['Cozy 3D train logistics sim', '治愈系 3D 铁路调度'],
    badge: ['▶ PLAYABLE', '▶ 可玩'],
  },
  {
    slug: 'echo-graph',
    title: ['Echo Graph', '回声图谱'],
    tags: ['Puzzle · Exploration · Narrative', '解谜 · 探索 · 叙事'],
    description: [
      'A serene puzzle adventure in a mysterious data ruin. Reconstruct lost memories and uncover a quieter truth.',
      '在神秘的数据遗迹中展开一场静谧的解谜冒险，拼回失落的记忆，找出掩藏的真相。',
    ],
    quick: ['3D puzzle & memory ruin', '3D 信号图谱解谜'],
    badge: ['▶ PLAYABLE', '▶ 可玩'],
  },
].map(mapDemoCard);

const moreLiveGames = [
  {
    slug: 'chengdu-roam',
    title: ['Chengdu Roam', '蓉城漫游'],
    tags: ['Open World · 3D · Explore', '开放世界 · 3D · 探索'],
    description: [
      'Hand-painted 3D open-world Chengdu across Tianfu Square, Chunxi Road & Daci Temple — drive, climb, and roam in your browser.',
      '在手绘 3D 成都自由驾车、攀爬和漫游，从天府广场一路逛到春熙路与大慈寺。',
    ],
    quick: ['3D open-world Chengdu sandbox', '3D 成都开放世界'],
    badge: ['▶ PLAYABLE', '▶ 可玩'],
  },
  {
    slug: 'sky-haven',
    title: ['Sky Haven', '云端像素物语'],
    tags: ['Micro-Voxel · Sim · Cozy', '微体素 · 模拟经营 · 治愈'],
    description: [
      '3D micro-voxel sky-island & monster-condo sim with baked AO, Combo Fever 3×, gacha relics & airship expeditions.',
      '经营有细腻光影的 3D 微体素浮岛与怪兽公寓，触发三倍连击、抽取遗物，再乘飞艇远征。',
    ],
    quick: ['3D micro-voxel sky island condo', '3D 微体素浮岛公寓'],
    badge: ['▶ PLAYABLE', '▶ 可玩'],
  },
].map(mapDemoCard);

const [cloudward] = featuredCoverGames;
const [chengdu] = moreLiveGames;
const quickGames = [...featuredCoverGames, chengdu];
const play = icon('play');
const title = ['Small Systems, Big Little Worlds.', '精巧系统，微缩大世界。'];
const subtitle = [
  'NodeBudget Studio crafts creative, systemic indie games — from cozy simulations to playful experiments — built with love, curiosity, and a bit of technical nerdiness.',
  'NodeBudget Studio 制作富有创意的系统驱动独立游戏。从治愈模拟到好玩的实验，我们带着热爱、好奇心和一点技术宅的执着去创造。',
];

function cover(game, lazy = true) {
  return `<img src="${esc(game.cover)}" alt="" width="${game.width ?? 1200}" height="${game.height ?? 670}"${lazy ? ' loading="lazy"' : ''}>`;
}

function developmentTrigger(game) {
  return `data-open-dialog="in-development" data-subject-en="${esc(game.title[0])}" data-subject-zh="${esc(game.title[1])}"`;
}

function renderCard(game) {
  const artwork = `${cover(game)}
    ${game.badge ? `<span class="game-badge">${bi(...game.badge)}</span>` : ''}
    <span class="game-copy">
      <strong>${bi(...game.title)}</strong>
      <span class="game-tags">${bi(...game.tags)}</span>
      <span class="game-description">${bi(...game.description)}</span>
    </span>
    <span class="card-play" aria-hidden="true">${play}</span>`;
  const label = localizedLabel(...game.title);
  if (game.href) return `<a class="game-card" href="${game.href}" ${label}>${artwork}</a>`;
  const trigger = game.dialog ? `data-open-dialog="${esc(game.dialog)}"` : developmentTrigger(game);
  return `<button class="game-card" type="button" ${label} ${trigger}>${artwork}</button>`;
}

const liveSlideCards = [
  ...moreLiveGames,
  {
    title: ['Mini Labs', '迷你实验室'],
    tags: ['Interactive · AI · Browser', '互动工具 · AI · 浏览器'],
    description: [
      'Three live browser-native developer sandboxes: Local LLM VRAM Fit, Claude Max Break-Even, and MCP Token Overhead.',
      '三款已上线的浏览器交互实验室：本地大模型显存适配、Claude Max 回本测算与 MCP 上下文膨胀分析。',
    ],
    cover: '/media/studio/hero-cloudward-isle.webp',
    width: 1376,
    height: 768,
    badge: ['▶ 3 LIVE LABS', '▶ 3 款在线工具'],
    dialog: 'mini-labs',
  },
];

function slide(games, label, className = '') {
  return `<div class="game-slide ${className}" role="group" ${localizedLabel(...label)}>${games.map(renderCard).join('')}</div>`;
}

function quickLink(game) {
  return `<a class="quick-item" href="${game.href}">
    <span class="quick-thumb">${cover(game)}</span>
    <span><strong>${bi(...game.title)}</strong><small>${bi(...game.quick)}</small></span>
    <span class="quick-play" aria-hidden="true">${play}</span>
  </a>`;
}

const philosophyValues = [
  ['sprout', ['Creative Systems', '创意系统'], ['Simple rules, rich possibilities.', '简单规则，丰富可能。']],
  ['code', ['Open & Collaborative', '开放协作'], ['We build in the open, and welcome contributions.', '我们公开开发，也欢迎你参与。']],
  ['heart', ['Playful & Human', '好玩，也有人情味'], ['Cozy, curious, and made by people who love games.', '温暖、好奇，由热爱游戏的人创造。']],
];

export function renderHome() {
  const body = `
  <section class="home-hero" aria-labelledby="home-title">
    <img class="hero-art" src="/media/studio/hero-cloudward-isle.webp" alt="" width="1376" height="768" fetchpriority="high">
    <div class="wrap hero-inner">
      <div class="hero-copy">
        <div class="eyebrow hero-eyebrow">${bi('Indie Game Studio', '独立游戏工作室')}</div>
        <h1 id="home-title">${bi('Small Systems,', '精巧系统，')}<span class="hero-accent">${bi('Big Little Worlds.', '微缩大世界。')}</span></h1>
        <p>${bi(...subtitle)}</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="/games/">${play} ${bi('Explore Our Games', '探索我们的游戏')}</a>
          <a class="btn btn-ghost" href="/about/">${bi('About the Studio', '关于工作室')}</a>
        </div>
      </div>
      <a class="trailer" href="${cloudward.href}" ${localizedLabel('Play Cloudward Isle now', '立即试玩云上浮岛')}>
        <span class="trailer-thumb">${cover(cloudward, false)}<span class="trailer-play">${play}</span></span>
        <span class="trailer-copy"><strong>${bi(...cloudward.title)}</strong><small>${bi('A 3D voxel sky-island builder', '3D 体素浮岛建造游戏')}</small></span>
        <span class="trailer-watch">${play}${bi('Play Now', '立即试玩')} <time>${bi('WebGL · Live', '在线直玩')}</time></span>
      </a>
    </div>
  </section>

  <section id="featured-games" class="wrap featured" aria-labelledby="featured-title" aria-roledescription="carousel">
    <header class="featured-head">
      <div><div class="eyebrow">${bi('Featured Games', '精选游戏')}</div>
        <h2 id="featured-title">${bi('Our Latest Creations', '最新作品')}</h2>
      </div>
      <p>${bi(
        'A curated selection of original games from NodeBudget Studio — each a tiny world with its own ideas, systems, and stories.',
        'NodeBudget Studio 的精选原创游戏。每个微缩世界都有自己的创意、规则和故事。',
      )}</p>
      <div class="carousel-arrows">
        <button type="button" data-games-step="-1" aria-controls="game-track" ${localizedLabel('Previous games', '上一组游戏')}>${icon('left')}</button>
        <button type="button" data-games-step="1" aria-controls="game-track" ${localizedLabel('Next games', '下一组游戏')}>${icon('right')}</button>
      </div>
    </header>
    <div id="game-track" class="game-track" tabindex="0" role="group" ${localizedLabel('Game cards', '游戏卡片')}>
      ${slide(featuredCoverGames, ['Featured playable games, 1 of 2', '精选可玩游戏，第 1 组，共 2 组'])}
      ${slide(liveSlideCards, ['More playable games, 2 of 2', '更多可玩游戏，第 2 组，共 2 组'], 'game-slide-live')}
    </div>
    <div class="game-dots">
      <button type="button" data-games-page="0" aria-controls="game-track" aria-current="true" ${localizedLabel('Show featured playable games', '查看精选可玩游戏')}></button>
      <button type="button" data-games-page="1" aria-controls="game-track" ${localizedLabel('Show more playable games', '查看更多可玩游戏')}></button>
    </div>
    <p class="visually-hidden" data-games-status role="status"></p>
  </section>

  <section class="wrap quick-strip" aria-labelledby="quick-title">
    <div class="quick-heading">${icon('browser')}<h2 id="quick-title">${bi('Playable in Browser', '浏览器即开即玩')}</h2></div>
    <p class="quick-intro">${bi('Try select games instantly — no download, just play.', '精选游戏，打开就能玩，无需下载。')}</p>
    <div class="quick-list">
      ${quickGames.map(quickLink).join('')}
      <button class="quick-item" type="button" data-open-dialog="mini-labs">
        <span class="quick-thumb quick-cube">${icon('cube')}</span>
        <span><strong>${bi('Mini Labs', '迷你实验室')}</strong><small>${bi('Interactive AI & dev sandboxes', '互动 AI 与开发工具')}</small></span>
        <span class="quick-play" aria-hidden="true">${play}</span>
      </button>
    </div>
    <a class="btn btn-primary" href="${cloudward.href}">${bi('Play Now ↗', '立即开玩 ↗')}</a>
  </section>

  <section class="wrap philosophy" aria-labelledby="philosophy-title">
    <div class="philosophy-copy">
      <div class="eyebrow">${bi('Our Philosophy', '我们的理念')}</div>
      <h2 id="philosophy-title">${bi('Indie, Systemic, Playful.', '独立、系统、好玩。')}</h2>
      <p>${bi(
        "We're a small, independent team that loves building systemic, emergent, and joyfully experimental games. We believe in thoughtful design, open development, and games that give players space to create their own stories.",
        '我们是一个小小的独立团队，喜欢做玩法能自然涌现、敢于尝试的游戏。我们相信用心设计和开放开发，也希望给玩家留出空间，写下自己的故事。',
      )}</p>
    </div>
    <img class="campfire" src="/media/studio/philosophy-campfire.webp" alt="" width="1200" height="670" loading="lazy">
    <ul class="philosophy-values">
      ${philosophyValues.map(([shape, name, detail]) => `<li><span class="value-icon ${shape}">${icon(shape)}</span>
        <span><strong>${bi(...name)}</strong><small>${bi(...detail)}</small></span></li>`).join('')}
    </ul>
  </section>

  <section id="community" class="wrap community" aria-labelledby="community-title">
    <div class="community-heading">
      <span class="discord-tile">${icon('discord')}</span>
      <div><div class="eyebrow">${bi('Join Our Community', '加入我们的社区')}</div>
        <h2 id="community-title">${bi('Build, Play, and Create Together.', '一起玩，一起创造。')}</h2>
      </div>
    </div>
    <p>${bi(
      'Get dev updates, playtest invites, and behind-the-scenes notes — or hop into our Discord to chat, share ideas, and play early builds with us.',
      '获取开发动态、试玩邀请和幕后笔记，也欢迎来 Discord 聊天、分享点子，和我们一起玩早期版本。',
    )}</p>
    <div class="btn-row">
      <button type="button" class="btn btn-primary" data-open-dialog="community-updates">${icon('discord')}${bi('Join Our Discord ↗', '加入 Discord ↗')}</button>
      <button type="button" class="btn btn-ghost" data-open-dialog="community-updates">${icon('mail')}${bi('Subscribe to Updates', '订阅动态')}</button>
    </div>
  </section>`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE.name,
      url: SITE.url,
      description: subtitle[0],
      inLanguage: ['en', 'zh-CN'],
      publisher: { '@type': 'Organization', name: SITE.author, url: SITE.parentUrl },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${SITE.name} — ${title[0]}`,
      url: `${SITE.url}/`,
      description: subtitle[0],
      hasPart: DEMOS.map((demo) => ({
        '@type': demo.kind === 'iframe' ? 'VideoGame' : 'SoftwareApplication',
        name: demo.titleEn,
        url: demo.kind === 'iframe' ? `${SITE.url}/games/${demo.slug}/` : demo.externalUrl,
        description: demo.shortEn,
        applicationCategory: demo.kind === 'iframe' ? 'Game' : 'DeveloperApplication',
        operatingSystem: 'Web Browser',
      })),
    },
  ];

  return renderPage({
    title: `${SITE.name} — ${title[0]}`,
    description: subtitle[0],
    canonicalPath: '/',
    ogImage: '/media/studio/og-studio.jpg',
    jsonLd,
    body,
  });
}
