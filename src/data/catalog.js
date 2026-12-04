import { DEMOS } from './demos.js';
import { UPCOMING } from './upcoming.js';

export const media = (name) => `/media/studio/${name}.webp`;
export const islandHero = media('hero-cloudward-isle');
export const islandPath = '/games/cloudward-isle/';
export const tags = {
  simulation: ['sprout', 'Simulation', '模拟'],
  building: ['home', 'Building', '建造'],
  exploration: ['compass', 'Exploration', '探索'],
  automation: ['gear', 'Automation', '自动化'],
  strategy: ['layers', 'Strategy', '策略'],
  puzzle: ['spark', 'Puzzle', '解谜'],
  story: ['book', 'Story', '故事'],
  action: ['controller', 'Action', '动作'],
  factory: ['gear', 'Factory', '工厂'],
  crafting: ['layers', 'Crafting', '制作'],
  narrative: ['book', 'Narrative', '叙事'],
  interactive: ['spark', 'Interactive', '互动'],
  open: ['compass', 'Open World', '开放世界'],
  sandbox: ['layers', '3D Sandbox', '3D 沙盒'],
  voxel: ['layers', 'Micro-Voxel', '微体素'],
  cozy: ['heart', 'Cozy', '治愈'],
};

export const filters = [
  ['all', 'grid', 'All', '全部'],
  ['web', 'controller', 'Web Playables', '网页可玩'],
  ['development', 'code', 'In Development', '开发中'],
  ['released', 'check', 'Released', '已发布'],
  ['experiment', 'flask', 'Experiments', '实验作品'],
];

export const badges = {
  development: ['code', 'In Development', '开发中'],
  experiment: ['flask', 'Experiments', '实验作品'],
  playable: ['check', 'Playable', '可玩'],
};

const collections = [['cozy'], ['cozy'], ['narrative']];
const showTags = [['simulation', 'building'], ['automation', 'strategy'], ['puzzle', 'story']];
const coverSlugs = ['cloudward-isle', 'lumen-rail', 'echo-graph'];
const upcoming = UPCOMING.map((game, index) => ({
  ...game,
  status: 'playable',
  collection: collections[index],
  labels: showTags[index],
  href: `/games/${coverSlugs[index]}/`,
  demo: true,
  size: [1200, 670],
}));

function prototype(slug, title, genres, description, labels, collection, status = 'development') {
  return { title, tags: genres, description, labels, collection, status, demo: status === 'experiment',
    cover: media(`card-${slug}`), size: [1000, 558] };
}

function playable(slug, title, genres, description, labels, collection) {
  const game = DEMOS.find((item) => item.slug === slug);
  return { title, tags: genres, description, labels, collection, status: 'playable', href: `/games/${slug}/`,
    cover: game.cover, size: [game.coverWidth, game.coverHeight] };
}

export const catalog = [
  ...upcoming,
  prototype('moss-circuit', ['Moss Circuit', '苔藓回路'],
    ['Action · Exploration · Metroidvania', '动作 · 探索 · 银河恶魔城'],
    ['A compact action-adventure about a little robot in an overgrown world of forgotten technology.', '一台小机器人在被植物覆盖的失落科技世界展开动作冒险。'],
    ['action', 'exploration'], ['narrative']),
  prototype('tiny-foundry', ['Tiny Foundry', '微型铸造厂'],
    ['Factory · Crafting · Automation', '工厂 · 制作 · 自动化'],
    ['A bite-sized factory builder focused on clever layouts, resource flows, and delightful automation.', '用巧妙布局和顺畅的资源流转，搭出一座小巧又好玩的自动化工厂。'],
    ['factory', 'crafting'], ['cozy']),
  prototype('paper-signal', ['Paper Signal', '纸上信号'],
    ['Narrative · Interactive · Short', '叙事 · 互动 · 短篇'],
    ['A poetic, lightweight interactive story about messages, distance, and the people we try to reach.', '一则关于讯息、距离与想要联系的人们的轻盈互动故事。'],
    ['narrative', 'interactive'], ['narrative'], 'experiment'),
  playable('chengdu-roam', ['Chengdu Roam', '蓉城漫游'],
    ['Open World · 3D · Explore', '开放世界 · 3D · 探索'],
    ['Drive, climb, and roam through a hand-painted 3D Chengdu, from Tianfu Square to Daci Temple.', '在手绘 3D 成都驾车、攀爬、闲逛，从天府广场一路漫游到大慈寺。'],
    ['open', 'sandbox'], ['narrative']),
  playable('sky-haven', ['Sky Haven', '云端像素物语'],
    ['Micro-Voxel · Sim · Cozy', '微体素 · 模拟经营 · 治愈'],
    ['Grow a micro-voxel sky island, give tiny monsters a home, and send airships on expeditions.', '经营微体素浮岛，给小怪兽安家，再派飞艇出门远征。'],
    ['voxel', 'cozy'], ['cozy']),
];

export const collectionCards = [
  ['cozy', 'controller', media('card-cloudward-isle'), ['Cozy Systems', '治愈系建造'],
    ['Relaxing games about building, crafting, and gentle automation.', '在建造、制作与自动化中放松。']],
  ['narrative', 'spark', media('card-echo-graph'), ['Narrative Worlds', '叙事世界'],
    ['Story-driven experiences with a sense of place.', '走进有故事、有独特氛围的世界。']],
  ['experiment', 'layers', media('collection-experiments'), ['Studio Experiments', '工作室实验'],
    ['Small ideas, bold mechanics, and playful prototypes.', '小点子、大胆玩法和好玩的原型。']],
];

export const prototypeLabs = [
  ['sprout', ['Voxel Garden', '体素花园'], ['A tiny sandbox for growing procedural worlds.', '种出程序生成世界的迷你沙盒。']],
  ['wind', ['Winds & Ropes', '风与绳索'], ['A physics toy for movement, rope, and hanging worlds.', '一个关于运动、绳索与悬挂世界的物理玩具。']],
  ['layers', ['Bounce Lab', '弹跳实验室'], ['A playful test of motion, materials, and bouncy logic.', '玩转运动、材料与弹性的小实验。']],
];
