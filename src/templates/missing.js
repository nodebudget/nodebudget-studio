import { SITE } from '../data/demos.js';
import { bi, renderPage } from './layout.js';

export function render404() {
  const body = `
  <section class="missing-page">
    <h1>404</h1>
    <p>${bi('This page could not be found.', '找不到这个页面。')}</p>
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
