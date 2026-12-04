import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEMOS, SITE } from '../src/data/demos.js';
import { brandMark } from '../src/templates/icons.js';
import { renderHome } from '../src/templates/home.js';
import { renderDemoPage } from '../src/templates/demoPage.js';
import { renderAbout } from '../src/templates/about.js';
import { render404 } from '../src/templates/missing.js';
import { renderGamesCatalog } from '../src/templates/gamesCatalog.js';
import { renderCloudwardPage } from '../src/templates/cloudwardPage.js';
import { catalog, islandPath } from '../src/data/catalog.js';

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

// 2. Favicon
writeOut('favicon.svg', brandMark.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'));

// 3. Render HTML pages
const canonicalUrls = ['/'];
writeOut('index.html', renderHome());
writeOut('about/index.html', renderAbout());
writeOut('games/index.html', renderGamesCatalog());
writeOut('games/cloudward-isle/index.html', renderCloudwardPage());
canonicalUrls.push('/about/', '/games/', islandPath);
writeOut('404.html', render404());

for (const demo of DEMOS) {
  if (demo.kind !== 'iframe' || demo.slug === 'cloudward-isle') continue;
  writeOut(`games/${demo.slug}/index.html`, renderDemoPage(demo));
  canonicalUrls.push(`/games/${demo.slug}/`);
}

// 4. robots.txt
writeOut(
  'robots.txt',
  `User-agent: *\nAllow: /\nDisallow: /play/\n\nSitemap: ${SITE.url}/sitemap.xml\n`,
);

// 5. sitemap.xml
const uniqueUrls = [...new Set(canonicalUrls)];
const sitemapEntries = uniqueUrls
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
  '## Explore the Studio',
  `- [Playable Worlds](${SITE.url}/games/): Browse the full games directory, playable releases, and prototypes.`,
  `- [Cloudward Isle](${SITE.url}${islandPath}): Playable now. ${catalog[0].description[0]}`,
  `- [About NodeBudget Studio](${SITE.url}/about/): Studio story, principles, milestones, and team.`,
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

console.log(`Built ${SITE.name} -> ${DIST} (${uniqueUrls.length} canonical URLs, ${catalog.length} catalog games)`);
