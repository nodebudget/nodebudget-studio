import { manifesto, milestones, team } from '../data/about.js';
import { media } from '../data/catalog.js';
import { SITE } from '../data/demos.js';
import { art, communityBanner, eyebrow, sectionTitle } from './editorial.js';
import { icon } from './icons.js';
import { renderPage } from './layout.js';
import { bi, esc } from './ui.js';

const intro = [
  'NodeBudget Studio is an indie game studio crafting creative, systemic experiences — compact worlds full of interlocking systems, emergent stories, and a sense of discovery.',
  'NodeBudget Studio 是一家独立游戏工作室。我们让层层相扣的系统和自然发生的故事住进小巧的世界，留出空间给玩家探索。',
];

function hero() {
  return `<section class="editorial-hero about-hero" aria-labelledby="about-title">
    ${art(media('about-hero-camp'), [1376, 768], { className: 'editorial-hero-art', priority: true })}
    <div class="wrap editorial-hero-inner">
      ${eyebrow('About the Studio', '关于工作室')}
      <h1 id="about-title">${bi('We Build', '我们创造')} <span class="editorial-accent">${bi('Small Systemic Worlds.', '精巧的系统世界。')}</span></h1>
      <p>${bi(...intro)}</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/games/">${icon('play')}${bi('Explore Our Games', '探索我们的游戏')}</a>
        <a class="btn btn-ghost" href="#our-story">${bi('Our Story', '我们的故事')}</a>
      </div>
    </div>
  </section>`;
}

function story() {
  return `<section id="our-story" class="about-row about-story">
    ${sectionTitle(['Our Story', '我们的故事'], ['A Tiny Team with a Big Curiosity.', '小团队，大好奇心。'])}
    <p>${bi(
      'NodeBudget Studio began from a simple idea: that small, focused worlds can create big, lasting experiences. We’re a team of game creators, system tinkerers, and world-builders who love turning ideas, rules, and little interactions into living, playful worlds. We stay small and independent so we can move fast, experiment freely, and make the games we genuinely want to play.',
      'NodeBudget Studio 源于一个简单的想法：小而专注的世界，也能带来久久难忘的体验。我们做游戏、琢磨系统、搭建世界，喜欢把点子、规则和小互动变成有生气的玩法。保持小规模与独立，让我们能快速行动、自由实验，做出自己也真心想玩的游戏。',
    )}</p>
  </section>`;
}

function principles() {
  return `<section class="about-row about-manifesto">
    ${sectionTitle(['Our Manifesto', '我们的宣言'], ['The Principles That Guide Us.', '我们遵循的原则。'])}
    <ul class="about-five">${manifesto.map(([shape, title, description]) => `<li class="about-principle glass-panel">
      <span class="about-principle-icon ${shape}">${icon(shape)}</span><h3>${bi(...title)}</h3><p>${bi(...description)}</p>
    </li>`).join('')}</ul>
  </section>`;
}

function journey() {
  return `<section class="about-row about-journey">
    ${sectionTitle(['Our Journey', '我们的历程'], ['Key Milestones.', '重要里程碑。'],
      ['A short history of NodeBudget Studio, from a small idea to a growing indie studio.', '从一个小小的想法，到逐渐成长的独立工作室。'])}
    <ol class="about-five about-timeline">${milestones.map(([year, image, size, title, description]) => `<li>
      <div class="about-milestone glass-panel">${art(media(image), size)}<div><time datetime="${year}">${year}</time>
        <h3>${bi(...title)}</h3><p>${bi(...description)}</p></div></div>
    </li>`).join('')}</ol>
  </section>`;
}

function teamSection() {
  return `<section class="about-row about-team">
    ${sectionTitle(['The Team', '团队'], ['A Small, Focused Team.', '小而专注的团队。'],
      ['A compact group of creators wearing multiple hats, united by a love for systemic worlds.', '一群身兼多职的创作者，因为喜欢系统驱动的世界走到一起。'])}
    <div class="about-team-grid">${team.map(([shape, image, title, description]) => `<article class="about-team-card glass-panel">
      ${art(media(image), [900, 502])}<div><h3>${icon(shape)}${bi(...title)}</h3><p>${bi(...description)}</p></div>
    </article>`).join('')}</div>
  </section>`;
}

function banners() {
  return `<div class="about-banners">
    <section class="about-open glass-panel">
      ${art(media('about-oss-crystal'), [700, 700], { className: 'about-crystal' })}
      <div class="about-open-heading"><span class="about-github">${icon('github')}</span>
        ${sectionTitle(['Open Source & Collaboration', '开源与协作'], ['Build, Tinker, and Create Together.', '一起动手，一起创造。'],
          ['We believe in an open, friendly indie ecosystem. We open-source select tools, experiments, and game modules, and welcome contributions and ideas from fellow creators and players.',
            '我们相信开放、友好的独立游戏生态。我们会公开部分工具、实验与游戏模块，也欢迎创作者和玩家带来贡献和新点子。'])}
      </div>
      <div class="btn-row">
        <a class="btn btn-primary" href="${esc(SITE.githubOrg)}" target="_blank" rel="noopener">${icon('github')}${bi('Visit Our GitHub ↗', '访问 GitHub ↗')}</a>
        <button type="button" class="btn btn-ghost" data-open-dialog="community-updates">${icon('book')}${bi('Contribute Guide', '贡献指南')}</button>
      </div>
    </section>
    ${communityBanner({ compact: true })}
  </div>`;
}

export function renderAbout() {
  const body = `${hero()}<div class="wrap about-content">${story()}${principles()}${journey()}${teamSection()}${banners()}</div>`;
  return renderPage({
    title: `About — ${SITE.name}`, description: intro[0], canonicalPath: '/about/',
    activeNav: 'about', extraStyles: ['editorial', 'about'],
    jsonLd: [{
      '@context': 'https://schema.org', '@type': 'AboutPage', name: `About ${SITE.name}`,
      url: SITE.url + '/about/', description: intro[0], inLanguage: ['en', 'zh-CN'],
      mainEntity: { '@type': 'Organization', name: SITE.name, url: SITE.url, sameAs: [SITE.githubOrg] },
    }],
    body,
  });
}
