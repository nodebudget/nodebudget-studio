import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEMOS, SITE } from '../src/data/demos.js';
import { renderHome } from '../src/templates/home.js';
import { renderDemoPage } from '../src/templates/demoPage.js';
import { render404, renderAbout } from '../src/templates/about.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = resolve(ROOT, 'dist');

function writeOut(relPath, content) {
  const full = resolve(DIST, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content, 'utf-8');
}

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });

// 1. Copy assets & static media/playable builds
cpSync(resolve(ROOT, 'src/assets'), resolve(DIST, 'assets'), { recursive: true });
if (existsSync(resolve(ROOT, 'static'))) {
  cpSync(resolve(ROOT, 'static'), DIST, { recursive: true });
}

// 2. Favicon SVG
writeOut(
  'favicon.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e6b52"/><stop offset="100%" stop-color="#c85a32"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g)"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif" font-weight="900" font-size="28">NB</text></svg>`,
);

// 3. Render HTML pages
const canonicalUrls = ['/'];
writeOut('index.html', renderHome());
writeOut('about/index.html', renderAbout());
canonicalUrls.push('/about/');
writeOut('404.html', render404());

for (const demo of DEMOS) {
  if (demo.kind !== 'iframe') continue;
  writeOut(`games/${demo.slug}/index.html`, renderDemoPage(demo));
  canonicalUrls.push(`/games/${demo.slug}/`);
}

// 4. robots.txt
writeOut(
  'robots.txt',
  `User-agent: *\nAllow: /\nDisallow: /play/\n\nSitemap: ${SITE.url}/sitemap.xml\n`,
);

// 5. sitemap.xml
const sitemapEntries = canonicalUrls
  .map(
    (path) => `  <url>
    <loc>${SITE.url}${path}</loc>
    <lastmod>${SITE.updated}</lastmod>
    <changefreq>${path === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${path === '/' ? '1.0' : path.startsWith('/games/') ? '0.9' : '0.6'}</priority>
  </url>`,
  )
  .join('\n');

writeOut(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`,
);

// 6. RSS feed.xml
const rssItems = DEMOS.map((d) => {
  const link = d.kind === 'iframe' ? `${SITE.url}/games/${d.slug}/` : d.externalUrl;
  return `    <item>
      <title>${d.titleEn.replace(/&/g, '&amp;')}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${new Date(d.released + 'T00:00:00Z').toUTCString()}</pubDate>
      <description>${d.shortEn.replace(/&/g, '&amp;')}</description>
    </item>`;
}).join('\n');

writeOut(
  'feed.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${SITE.name}</title>
    <link>${SITE.url}/</link>
    <description>${SITE.descriptionEn}</description>
    <lastBuildDate>${new Date(SITE.updated + 'T00:00:00Z').toUTCString()}</lastBuildDate>
${rssItems}
  </channel>
</rss>
`,
);

// 7. GEO llms.txt
const llmsLines = [
  `# ${SITE.name}`,
  '',
  `> ${SITE.descriptionEn}`,
  '',
  `Canonical URL: ${SITE.url}/`,
  `Parent Engineering Site: ${SITE.parentUrl}/`,
  `GitHub Organization: ${SITE.githubOrg}`,
  '',
  '## Featured Playable Works',
  ...DEMOS.map((d) => {
    const url = d.kind === 'iframe' ? `${SITE.url}/games/${d.slug}/` : d.externalUrl;
    const play = d.kind === 'iframe' ? ` | Direct Canvas: ${SITE.url}${d.playUrlEn}` : '';
    const repo = d.githubUrl ? ` | Source: ${d.githubUrl}` : '';
    return `- [${d.titleEn}](${url}): ${d.shortEn} (${d.engine}${play}${repo})`;
  }),
  '',
  '## Embedding & Architecture Notes',
  '- Multi-engine demos are hosted behind click-to-play sandboxed iframes (with pointer-lock, fullscreen, autoplay, and gamepad permissions) plus standalone direct routes under /play/<slug>/.',
  '- All catalog and game pages are pre-rendered static HTML with Schema.org VideoGame/CollectionPage/FAQPage JSON-LD.',
  '',
];
writeOut('llms.txt', llmsLines.join('\n'));

console.log(`Built ${SITE.name} -> ${DIST} (${canonicalUrls.length} canonical URLs, ${DEMOS.length} catalog works)`);
