import { bi, esc, localizedLabel } from './ui.js';
import { icon } from './icons.js';

export function art(src, [width, height], { className = '', priority = false, lazy = !priority } = {}) {
  return `<img${className ? ` class="${className}"` : ''} src="${esc(src)}" alt="" width="${width}" height="${height}"${priority ? ' fetchpriority="high"' : lazy ? ' loading="lazy"' : ''}>`;
}

export function eyebrow(en, zh) {
  return `<span class="eyebrow editorial-eyebrow">${bi(en, zh)}</span>`;
}

export function sectionTitle(kicker, title, intro) {
  return `<div class="editorial-heading">${eyebrow(...kicker)}<h2>${bi(...title)}</h2>${intro ? `<p>${bi(...intro)}</p>` : ''}</div>`;
}

export function development(title) {
  return `data-open-dialog="in-development" data-subject-en="${esc(title[0])}" data-subject-zh="${esc(title[1])}"`;
}

export function arrow(direction, action, label, controls) {
  return `<button type="button" class="editorial-arrow" ${action} ${localizedLabel(...label)}${controls ? ` aria-controls="${controls}"` : ''}>${icon(direction)}</button>`;
}

export function communityBanner({ compact = false } = {}) {
  return `<section class="studio-community glass-panel${compact ? ' studio-community-compact' : ''}" aria-labelledby="editorial-community">
    <div class="studio-community-heading">
      <span class="studio-discord">${icon('discord')}</span>
      <div>${eyebrow('Join Our Community', '加入我们的社区')}
        <h2 id="editorial-community">${bi('Build, Play, and Create Together.', '一起玩，一起创造。')}</h2></div>
    </div>
    <p>${bi(
      'Get dev updates, playtest invites, and behind-the-scenes notes, and chat with us and other world-builders.',
      '获取开发动态、试玩邀请和幕后笔记，与我们及其他世界建造者交流。',
    )}</p>
    <div class="btn-row">
      <button type="button" class="btn btn-primary" data-open-dialog="community-updates">${icon('discord')}${bi('Join Our Discord ↗', '加入 Discord ↗')}</button>
      ${compact ? '' : `<button type="button" class="btn btn-ghost" data-open-dialog="community-updates">${icon('people')}${bi('Community Hub', '社区中心')}</button>`}
    </div>
  </section>`;
}
