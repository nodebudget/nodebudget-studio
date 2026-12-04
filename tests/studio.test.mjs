import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = resolve(fileURLToPath(new URL('../dist', import.meta.url)));
const STUDIO_MEDIA = fileURLToPath(new URL('../static/media/studio/', import.meta.url));
const read = (rel) => readFileSync(resolve(DIST, rel), 'utf-8');

test('generates all canonical HTML, SEO, GEO, and playable assets', () => {
  for (const f of [
    'index.html',
    'about/index.html',
    '404.html',
    'games/chengdu-roam/index.html',
    'sitemap.xml',
    'robots.txt',
    'llms.txt',
    'feed.xml',
    'favicon.svg',
    'assets/studio.css',
    'assets/studio.js',
    'media/chengdu-roam/hero-night-rain.webp',
    'media/chengdu-roam/og-chengdu-roam.jpg',
    'play/chengdu-roam/city.html',
    'games/sky-haven/index.html',
    'play/sky-haven/index.html',
    'media/sky-haven/hero-cozy-day.webp',
    'media/sky-haven/og-sky-haven.jpg',
  ]) {
    assert.equal(existsSync(resolve(DIST, f)), true, `Missing dist/${f}`);
  }
});

test('homepage and game detail page satisfy SEO, GEO, and Modern Web Guidance contracts', () => {
  const home = read('index.html');
  assert.match(home, /<meta name="color-scheme" content="light dark">/);
  assert.match(home, /<link rel="canonical" href="https:\/\/studio\.nodebudget\.dev\/">/);
  assert.match(home, /"@type":"CollectionPage"/);
  assert.match(home, /fetchpriority="high"/);
  assert.doesNotMatch(home, /fetchpriority="high"[^>]*loading="lazy"/);

  const game = read('games/chengdu-roam/index.html');
  assert.match(game, /<link rel="canonical" href="https:\/\/studio\.nodebudget\.dev\/games\/chengdu-roam\/">/);
  assert.match(game, /"@type":"VideoGame"/);
  assert.match(game, /"@type":"FAQPage"/);
  assert.match(game, /"@type":"BreadcrumbList"/);
  assert.match(game, /og:image" content="https:\/\/studio\.nodebudget\.dev\/media\/chengdu-roam\/og-chengdu-roam\.jpg"/);
  assert.match(game, /data-src-en="\/play\/chengdu-roam\/city\.html\?lang=en"/);
  assert.match(game, /data-src-zh="\/play\/chengdu-roam\/city\.html\?lang=zh"/);

  const sky = read('games/sky-haven/index.html');
  assert.match(sky, /<link rel="canonical" href="https:\/\/studio\.nodebudget\.dev\/games\/sky-haven\/">/);
  assert.match(sky, /"@type":"VideoGame"/);
  assert.match(sky, /og:image" content="https:\/\/studio\.nodebudget\.dev\/media\/sky-haven\/og-sky-haven\.jpg"/);
  assert.match(sky, /data-src-default="\/play\/sky-haven\/index\.html"/);
  assert.match(sky, /Play Now/);
  assert.doesNotMatch(sky, /Play \(EN\)/);
  assert.doesNotMatch(sky, /Source on GitHub/);

  const err404 = read('404.html');
  assert.match(err404, /<meta name="robots" content="noindex, nofollow">/);
});

test('studio.js mounts iframe with full game permissions and focus management', () => {
  const js = read('assets/studio.js');
  assert.match(js, /fullscreen; pointer-lock; autoplay; gamepad/);
  assert.match(js, /iframe\.focus\(\)/);
});

test('sitemap.xml, robots.txt, and llms.txt stay clean and consistent', () => {
  const sitemap = read('sitemap.xml');
  assert.match(sitemap, /https:\/\/studio\.nodebudget\.dev\/<\/loc>/);
  assert.match(sitemap, /https:\/\/studio\.nodebudget\.dev\/games\/chengdu-roam\/<\/loc>/);
  assert.match(sitemap, /https:\/\/studio\.nodebudget\.dev\/games\/sky-haven\/<\/loc>/);
  assert.doesNotMatch(sitemap, /\/play\//);

  const robots = read('robots.txt');
  assert.match(robots, /Disallow: \/play\//);
  assert.match(robots, /Sitemap: https:\/\/studio\.nodebudget\.dev\/sitemap\.xml/);

  const llms = read('llms.txt');
  assert.match(llms, /Chengdu Roam/);
  assert.match(llms, /https:\/\/studio\.nodebudget\.dev\/games\/chengdu-roam\//);
  assert.match(llms, /Sky Haven/);
  assert.match(llms, /https:\/\/studio\.nodebudget\.dev\/games\/sky-haven\//);
});

test('showcase includes the complete game lineup and Studio artwork', () => {
  const home = read('index.html');
  for (const game of ['Cloudward Isle', 'Lumen Rail', 'Echo Graph', 'Chengdu Roam', 'Sky Haven']) {
    assert.ok(home.includes(game), `Homepage is missing ${game}`);
  }
  for (const file of [
    'hero-cloudward-isle.webp',
    'card-cloudward-isle.webp',
    'card-lumen-rail.webp',
    'card-echo-graph.webp',
    'philosophy-campfire.webp',
  ]) {
    const builtFile = resolve(DIST, 'media/studio', file);
    assert.ok(existsSync(builtFile), `Missing Studio artwork ${file}`);
    assert.ok(readFileSync(builtFile).equals(readFileSync(resolve(STUDIO_MEDIA, file))), `Studio artwork differs from source: ${file}`);
  }
  assert.match(home, /<img[^>]*hero-cloudward-isle\.webp[^>]*fetchpriority="high"[^>]*>/);
  assert.match(home, /href="\/games\/chengdu-roam\/"/);
  assert.match(home, /href="\/games\/sky-haven\/"/);
});

test('shared pages render bilingual controls and native light-dismiss dialogs', () => {
  const pages = ['index.html', 'about/index.html', '404.html', 'games/chengdu-roam/index.html', 'games/sky-haven/index.html'];
  for (const file of pages) {
    const page = read(file);
    assert.match(page, /<button[^>]+data-set-lang="en"[^>]*>EN<\/button>/);
    assert.match(page, /<button[^>]+data-set-lang="zh"[^>]*>CN<\/button>/);
    assert.match(page, /<dialog id="in-development" closedby="any" aria-labelledby="in-development-title"/);
    for (const dialog of page.matchAll(/<dialog\b[^>]*>/g)) {
      assert.match(dialog[0], /closedby="any"/);
      assert.match(dialog[0], /aria-labelledby="/);
      assert.doesNotMatch(dialog[0], /role="dialog"|aria-modal/);
    }
  }
  assert.match(read('assets/studio.js'), /if \(!\('closedBy' in HTMLDialogElement\.prototype\)\)/);
});

test('builds the three editorial routes with all prototype artwork and scoped assets', () => {
  for (const file of [
    'card-moss-circuit', 'card-tiny-foundry', 'card-paper-signal', 'feature-automate',
    'feature-islets', 'feature-airship', 'about-hero-camp', 'about-team-systems',
    'about-team-art', 'about-team-tools', 'collection-experiments', 'about-oss-crystal',
  ]) {
    const path = `${file}.webp`;
    assert.ok(readFileSync(resolve(DIST, 'media/studio', path)).equals(readFileSync(resolve(STUDIO_MEDIA, path))), `Artwork differs: ${path}`);
  }

  const routes = [['games/', 'games'], ['games/cloudward-isle/', 'cloudward'], ['about/', 'about']];
  for (const [path, stylesheet] of routes) {
    const page = read(`${path}index.html`);
    assert.ok(page.includes(`href="https://studio.nodebudget.dev/${path}"`));
    assert.ok(page.includes(`/assets/${stylesheet}.css?v=20261204r1`));
    for (const [, other] of routes.filter(([, name]) => name !== stylesheet)) {
      assert.ok(!page.includes(`/assets/${other}.css`));
    }
    assert.equal([...page.matchAll(/fetchpriority="high"/g)].length, 1);
    assert.doesNotMatch(page.match(/<img[^>]*fetchpriority="high"[^>]*>/)[0], /loading="lazy"/);
    assert.match(page, /<dialog id="in-development" closedby="any" aria-labelledby="in-development-title"/);
    assert.equal([...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)]
      .filter(([, url]) => url === `https://studio.nodebudget.dev/${path}`).length, 1);
    assert.ok(read('llms.txt').includes(`https://studio.nodebudget.dev/${path}`));
  }
});

test('catalog keeps prototypes honest and links both fully playable games', () => {
  const page = read('games/index.html');
  const cards = [...page.matchAll(/<article class="catalog-game[^]*?<\/article>/g)].map(([html]) => html);
  const titles = ['Cloudward Isle', 'Lumen Rail', 'Echo Graph', 'Moss Circuit', 'Tiny Foundry', 'Paper Signal', 'Chengdu Roam', 'Sky Haven'];
  assert.equal(cards.length, titles.length);
  for (const [index, title] of titles.entries()) {
    assert.ok(cards[index].includes(`data-title-en="${title}"`));
    const status = index < 3 || index >= 6 ? 'playable' : index === 5 ? 'experiment' : 'development';
    assert.ok(cards[index].includes(`data-game="${status}"`));
  }
  for (const card of cards.slice(3, 6)) assert.match(card, /data-open-dialog="in-development"/);
  for (const [index, slug] of ['cloudward-isle', 'lumen-rail', 'echo-graph', 'chengdu-roam', 'sky-haven'].entries()) {
    const cardIdx = index < 3 ? index : index + 3;
    assert.ok(cards[cardIdx].includes(`href="/games/${slug}/"`));
  }
  for (const name of ['All', 'Web Playables', 'In Development', 'Released', 'Experiments', 'Collections', 'Mini Labs']) {
    assert.ok(page.includes(`>${name}<`));
  }
  assert.match(page, /"@type":"CollectionPage"/);
  assert.match(page, /<dialog id="mini-labs" closedby="any"/);
  assert.match(page, /data-catalog-view="list"/);
});

test('Cloudward showcases gameplay plans and mounts the playable WebGL iframe', () => {
  const page = read('games/cloudward-isle/index.html');
  for (const content of ['Build Your Floating Home', 'Automate Tiny Systems', 'Explore Side Islets', 'Airship Expeditions', 'Devlog #12', 'Devlog #11', 'Devlog #10', 'Playable Now · Instant Browser WebGL']) {
    assert.ok(page.includes(content), content);
  }
  assert.equal([...page.matchAll(/data-lightbox-src=/g)].length, 5);
  assert.match(page, /<dialog id="shot-lightbox" class="lightbox" closedby="any"/);
  assert.match(page, /"@type":"VideoGame"/);
  assert.match(page, /"@type":"BreadcrumbList"/);
  assert.match(page, /data-src-default="\/play\/cloudward-isle\/index\.html"/);
});

test('About publishes the complete studio story and bilingual milestones', () => {
  const page = read('about/index.html');
  for (const content of ['Our Story', 'The Principles That Guide Us.', 'Systems Over Spectacle', 'Small, Focused Worlds',
    'Experiment &amp; Iterate', 'Open &amp; Collaborative', 'Playful &amp; Human',
    'Game &amp; Systems', 'Art &amp; Worldbuilding', 'Tools &amp; Engineering', 'Open Source &amp; Collaboration', 'Join Our Community']) {
    assert.ok(page.includes(content), content);
  }
  assert.deepEqual([...page.matchAll(/<time datetime="(\d{4})">/g)].map((match) => match[1]), ['2021', '2022', '2023', '2024', '2025']);
  assert.match(page, /"@type":"AboutPage"/);
});

test('homepage unlocks all three featured cover games while preserving navigation', () => {
  const home = read('index.html');
  assert.match(home, /href="\/games\/".*Explore Our Games/);
  for (const slug of ['cloudward-isle', 'lumen-rail', 'echo-graph', 'chengdu-roam', 'sky-haven']) {
    assert.match(home, new RegExp(`href="/games/${slug}/"`));
  }
  assert.match(home, /<a class="trailer" href="\/games\/cloudward-isle\/"/);
  assert.doesNotMatch(home, /data-open-dialog="in-development"[^>]*data-subject-en="(Cloudward Isle|Lumen Rail|Echo Graph)"/);
  for (const [slug, entry] of [
    ['lumen-rail', 'index.html'],
    ['echo-graph', 'index.html'],
    ['chengdu-roam', 'city.html'],
    ['sky-haven', 'index.html'],
  ]) {
    const gPage = read(`games/${slug}/index.html`);
    assert.match(gPage, /<a href="\/games\/">← /);
    assert.match(gPage, new RegExp(`data-src-default="/play/${slug}/${entry.replace('.', '\\.')}"`));
  }
});
