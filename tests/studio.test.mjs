import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = resolve(fileURLToPath(new URL('../dist', import.meta.url)));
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
  assert.doesNotMatch(sitemap, /\/play\//);

  const robots = read('robots.txt');
  assert.match(robots, /Disallow: \/play\//);
  assert.match(robots, /Sitemap: https:\/\/studio\.nodebudget\.dev\/sitemap\.xml/);

  const llms = read('llms.txt');
  assert.match(llms, /Chengdu Roam/);
  assert.match(llms, /https:\/\/studio\.nodebudget\.dev\/games\/chengdu-roam\//);
});
