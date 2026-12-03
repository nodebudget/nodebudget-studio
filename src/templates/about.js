import { SITE } from '../data/demos.js';
import { bi, esc, renderPage } from './layout.js';

export function renderAbout() {
  const body = `
  <article style="max-width:78ch">
    <span class="eyebrow">${bi('About NodeBudget Studio', '关于 NodeBudget Studio')}</span>
    <h1 style="margin:0.6rem 0 0.8rem;font-size:clamp(1.75rem,3.4vw,2.45rem);line-height:1.15">
      ${bi('An Open Showcase for AI-Built 3D Worlds & Browser Demos', '面向 AI 构建 3D 开放世界与浏览器 Demo 的开放展厅')}
    </h1>
    <p style="color:var(--muted);font-size:1.03rem">
      ${bi(
        'NodeBudget Studio is our interactive laboratory for shipping playable WebGL2 / Three.js open worlds, cozy city simulations, and zero-install developer sandboxes. Every featured project runs directly in your browser with open source repositories and reproducible build pipelines.',
        'NodeBudget Studio 是我们用来持续发布可玩 WebGL2 / Three.js 开放世界、悠闲城市模拟与免安装交互 Demo 的专属展厅。每个核心作品均支持浏览器即开即玩并公开源码与构建管线。',
      )}
    </p>

    <section class="section-block">
      <h2>${bi('Why Click-to-Play Sandboxed Iframes?', '平台为什么采用“点击启动沙盒 iframe + 独立直开”？')}</h2>
      <ul class="bullets">
        <li>${bi('Full Runtime Isolation: each demo keeps its own WebGL context, Rapier/WASM heap, CSS scope, and WebAudio graph so heterogeneous engines never collide.', '多引擎彻底隔离：每个作品独享 WebGL 上下文、WASM 内存、样式作用域与音频总线，方便未来持续接入不同引擎的 Demo。')}</li>
        <li>${bi('Instant SEO & Core Web Vitals: search engines and visitors load rich static HTML, screenshots, controls, and JSON-LD in under a second before opting into 3D asset downloads.', '兼顾极速首屏与 SEO：静态详情页秒开并完整承载图文、操作说明与结构化数据，点击后再按需拉取 3D 资源。')}</li>
        <li>${bi('Zero-Compromise Controls: iframes explicitly grant fullscreen, pointer-lock, autoplay, and gamepad permissions—plus one-click standalone launch.', '完整交互权限：显式放行全屏、指针锁定、音频与手柄权限，同时保留新窗口纯享直开入口。')}</li>
      </ul>
    </section>

    <section class="section-block">
      <h2>${bi('Links & Ecosystem', '生态链接')}</h2>
      <div class="btn-row">
        <a class="btn btn-primary" href="/games/chengdu-roam/">▶ ${bi('Play Chengdu Roam', '试玩蓉城漫游')}</a>
        <a class="btn btn-ghost" href="${esc(SITE.githubOrg)}" target="_blank" rel="noopener">GitHub @nodebudget</a>
        <a class="btn btn-ghost" href="${esc(SITE.parentUrl)}" rel="noopener">NodeBudget.dev</a>
      </div>
    </section>
  </article>
  `;

  return renderPage({
    title: `About — ${SITE.name}`,
    description: SITE.descriptionEn,
    canonicalPath: '/about/',
    activeNav: 'about',
    body,
  });
}

export function render404() {
  const body = `
  <section style="text-align:center;padding:4rem 1rem">
    <h1 style="font-size:2.4rem;margin:0 0 0.6rem">404</h1>
    <p style="color:var(--muted);margin:0 0 1.5rem">${bi('This demo route does not exist yet.', '这个作品页面暂时不存在。')}</p>
    <a class="btn btn-primary" href="/">${bi('Back to Studio Showcase', '返回作品展厅')}</a>
  </section>
  `;

  return renderPage({
    title: `404 — ${SITE.name}`,
    description: 'Page not found',
    canonicalPath: '/404.html',
    noindex: true,
    activeNav: '',
    body,
  });
}
