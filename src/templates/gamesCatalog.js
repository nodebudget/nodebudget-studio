import { SITE } from '../data/demos.js';
import { badges, catalog, collectionCards, filters, islandHero, islandPath, prototypeLabs, tags } from '../data/catalog.js';
import { art, arrow, development, eyebrow } from './editorial.js';
import { icon } from './icons.js';
import { renderPage } from './layout.js';
import { bi, esc, localizedLabel } from './ui.js';

const intro = [
  'A curated showcase of games, prototypes, and playful experiments from NodeBudget Studio — creative, systemic indie games built with love, curiosity, and a bit of technical nerdiness.',
  'NodeBudget Studio 精选游戏、原型和趣味实验。我们带着热爱、好奇心和一点技术宅的执着，制作有创意的系统驱动独立游戏。',
];
const [island] = catalog;

function tagList(keys) {
  return `<div class="catalog-tags">${keys.map((key) => {
    const [shape, en, zh] = tags[key];
    return `<span>${icon(shape)}${bi(en, zh)}</span>`;
  }).join('')}</div>`;
}

function gameCard(game, index) {
  const [shape, ...badge] = badges[game.status];
  const label = game.status === 'playable' ? ['Play Now', '立即开玩'] : game.demo ? ['Play Demo', '试玩 Demo'] : ['View Game', '查看游戏'];
  const accessible = label.map((value, lang) => `${value} · ${game.title[lang]}`);
  const content = `${icon('play')}${bi(...label)}`;
  return `<article class="catalog-game glass-panel" data-game="${game.status}" data-index="${index}"
      data-title-en="${esc(game.title[0])}" data-title-zh="${esc(game.title[1])}" data-collections="${game.collection.join(' ')}">
    ${art(game.cover, game.size, { className: 'catalog-art' })}
    <div class="catalog-game-copy">
      <div class="catalog-game-heading"><h3>${bi(...game.title)}</h3>
        <span class="catalog-badge badge-${game.status}">${icon(shape)}${bi(...badge)}</span></div>
      <div class="catalog-genre">${bi(...game.tags)}</div>
      <p>${game.href === islandPath
        ? bi('A 3D voxel sky-island management game with production, automation, and airships.', '经营 3D 体素浮岛，自动化生产，乘飞艇远征。')
        : bi(...game.description)}</p>
      <div class="catalog-game-actions">${tagList(game.labels)}
        ${game.href
          ? `<a class="btn btn-primary" href="${game.href}" ${localizedLabel(...accessible)}>${content}</a>`
          : `<button type="button" class="btn btn-primary" ${development(game.title)} ${localizedLabel(...accessible)}>${content}</button>`}
      </div>
    </div>
  </article>`;
}

function toolbar() {
  return `<div class="wrap catalog-toolbar">
    <div class="catalog-filters" role="group" ${localizedLabel('Filter games', '筛选游戏')}>
      ${filters.map(([key, shape, en, zh]) => `<button type="button" class="btn btn-ghost" data-filter="${key}" aria-pressed="${key === 'all'}" aria-controls="catalog-grid">${icon(shape)}${bi(en, zh)}</button>`).join('')}
    </div>
    <div class="catalog-display">
      <label class="catalog-sort">${bi('Sort', '排序')}<span aria-hidden="true">:</span>
        <select data-catalog-sort>
          <option value="featured" data-text-en="Featured" data-text-zh="精选">Featured</option>
          <option value="playable" data-text-en="Playable First" data-text-zh="可玩优先">Playable First</option>
          <option value="az" data-text-en="A–Z" data-text-zh="名称 A–Z">A–Z</option>
        </select>
      </label>
      <div class="catalog-view" role="group" ${localizedLabel('Game layout', '游戏布局')}>
        <button type="button" data-catalog-view="grid" aria-pressed="true" aria-controls="catalog-grid" ${localizedLabel('Grid view', '网格视图')}>${icon('grid')}</button>
        <button type="button" data-catalog-view="list" aria-pressed="false" aria-controls="catalog-grid" ${localizedLabel('List view', '列表视图')}>${icon('list')}</button>
      </div>
    </div>
  </div>`;
}

function featured() {
  return `<section class="catalog-featured glass-panel" aria-labelledby="catalog-featured-title">
    ${art(islandHero, [1376, 768], { className: 'catalog-feature-art', lazy: false })}
    <div class="catalog-feature-copy">
      ${eyebrow('Featured Project', '精选项目')}
      <div class="catalog-feature-heading"><h2 id="catalog-featured-title">${bi(...island.title)}</h2>
        <span class="catalog-badge badge-playable">${bi(...island.badge)}</span></div>
      <div class="catalog-genre">${bi(...island.tags)}</div>
      <p>${bi(...island.description)}</p>
      ${tagList(['simulation', 'building', 'exploration'])}
    </div>
    <div class="catalog-highlight"><div class="catalog-laurels">${icon('laurel')}
      <div><strong>${bi('Studio Highlight', '工作室焦点')}</strong>
        <p>${bi('Our flagship creation and a love letter to systemic world-building.', '我们的旗舰作品，献给用系统构建世界的乐趣。')}</p></div>${icon('laurel')}</div>
      <a class="btn btn-primary" href="${islandPath}">${icon('play')}${bi('Play Demo', '试玩 Demo')}${icon('right')}</a>
    </div>
  </section>`;
}

function discovery() {
  return `<div class="catalog-discovery">
    <section aria-labelledby="collections-title">
      <header class="catalog-section-head"><div>
        <h2 id="collections-title">${eyebrow('Collections', '游戏合集')}</h2>
        <p>${bi('Curated ways to explore our games.', '按主题探索我们的游戏。')}</p>
      </div><div class="editorial-arrows">
        ${arrow('left', 'data-collection-step="-1"', ['Previous collection', '上一个合集'], 'collections-track')}
        ${arrow('right', 'data-collection-step="1"', ['Next collection', '下一个合集'], 'collections-track')}
      </div></header>
      <div id="collections-track" class="catalog-collections">
        ${collectionCards.map(([key, shape, image, title, detail]) => `<button type="button" class="catalog-collection glass-panel" data-collection="${key}" aria-controls="catalog-grid" aria-pressed="false">
          ${art(image, [1000, 558])}
          <span class="collection-copy">${icon(shape)}<span><strong>${bi(...title)}</strong><small>${bi(...detail)}</small></span><span class="collection-chevron" aria-hidden="true">›</span></span>
        </button>`).join('')}
      </div>
    </section>
    <section class="catalog-labs" aria-labelledby="labs-title">
      <header class="catalog-section-head"><div>
        <h2 id="labs-title">${eyebrow('Mini Labs', '迷你实验室')}</h2>
        <p>${bi('Quick, experimental playables from our R&D playground.', '来自工作室研发游乐场的轻量互动实验。')}</p>
      </div>${arrow('right', 'data-open-dialog="mini-labs"', ['Open live Mini Labs', '打开在线实验室'])}</header>
      <div class="catalog-lab-list">${prototypeLabs.map(([shape, title, detail]) => `<button type="button" class="catalog-lab glass-panel" ${development(title)}>
        <span class="catalog-lab-icon ${shape}">${icon(shape)}</span>
        <span><strong>${bi(...title)}</strong><small>${bi(...detail)}</small></span>
        <span class="catalog-lab-play">${icon('play')}</span>
      </button>`).join('')}</div>
    </section>
  </div>`;
}

export function renderGamesCatalog() {
  const body = `<section class="editorial-hero catalog-hero" aria-labelledby="catalog-title">
    ${art(islandHero, [1376, 768], { className: 'editorial-hero-art', priority: true })}
    <div class="wrap editorial-hero-inner">
      ${eyebrow('Our Games', '我们的游戏')}
      <h1 id="catalog-title">${bi('Playable', '可玩的')} <span class="editorial-accent">${bi('Worlds', '微缩世界')}</span></h1>
      <p>${bi(...intro)}</p>
    </div>
    ${toolbar()}
  </section>
  <div class="wrap catalog-content">
    ${featured()}
    <section id="catalog-results" aria-labelledby="catalog-results-title">
      <h2 id="catalog-results-title" class="visually-hidden">${bi('Games', '游戏')}</h2>
      <p class="visually-hidden" data-catalog-status role="status"></p>
      <div id="catalog-grid" class="catalog-grid" data-layout="grid" tabindex="-1">${catalog.map(gameCard).join('')}</div>
    </section>
    ${discovery()}
  </div>`;

  return renderPage({
    title: `Playable Worlds — ${SITE.name}`, description: intro[0], canonicalPath: '/games/',
    activeNav: 'games', extraStyles: ['editorial', 'games'], extraScript: 'games', miniLabs: true,
    jsonLd: [{
      '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Playable Worlds',
      url: `${SITE.url}/games/`, description: intro[0], inLanguage: ['en', 'zh-CN'],
      mainEntity: { '@type': 'ItemList', itemListElement: catalog.map((game, index) => ({
        '@type': 'ListItem', position: index + 1, item: {
          '@type': 'VideoGame', name: game.title[0], description: game.description[0],
          image: SITE.url + game.cover, ...(game.href ? { url: SITE.url + game.href } : {}),
        },
      })) },
    }],
    body,
  });
}
