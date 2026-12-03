# NodeBudget Studio (`studio.nodebudget.dev`)

[![Live Demo](https://img.shields.io/badge/Live-studio.nodebudget.dev-1e6b52?style=flat-square)](https://studio.nodebudget.dev/)
[![Flagship Game](https://img.shields.io/badge/Play-Chengdu%20Roam%203D-c85a32?style=flat-square)](https://studio.nodebudget.dev/games/chengdu-roam/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

Zero-dependency static showcase & playable arcade platform for AI-built 3D open worlds, browser games, and interactive developer labs — powering **[studio.nodebudget.dev](https://studio.nodebudget.dev/)**.

> **中文简介**：NodeBudget Studio 是面向 AI 构建的 3D 开放世界、网页游戏与交互式实验室的轻量级展示与即点即玩平台（零框架依赖，纯 Node ESM 静态生成），用于发布 [蓉城漫游 (Chengdu Roam)](https://studio.nodebudget.dev/games/chengdu-roam/) 及后续更多可玩作品。

## Live Showcase

- **Homepage**: https://studio.nodebudget.dev/
- **Flagship 3D Game — Chengdu Roam (蓉城漫游)**: https://studio.nodebudget.dev/games/chengdu-roam/
- **Game Source Repo**: https://github.com/nodebudget/chengdu-roam

![NodeBudget Studio Showcase](static/media/chengdu-roam/hero-night-rain.webp)

## Why Click-to-Play `<iframe>` + Standalone `/play/<slug>/`?

Browser game portals (itch.io, Poki, CrazyGames) and AI demo galleries converge on a **hybrid facade + sandboxed iframe** architecture:

1. **Zero LCP penalty**: The landing page renders an optimized WebP poster (`fetchpriority="high"`), structured metadata, controls, and screenshots immediately — zero WebGL/WASM bytes downloaded until the player clicks **Play**.
2. **Clean isolation**: Mounting `/play/<slug>/` inside a same-origin `<iframe>` with explicit `allow="fullscreen; pointer-lock; autoplay; gamepad"` prevents CSS/global/audio leaks across multiple demos and allows one-click reload/fullscreen.
3. **Direct full-viewport escape hatch**: Players who want raw canvas performance can open `/play/<slug>/` directly (served with `X-Robots-Tag: noindex, follow` so search engines consolidate ranking on `/games/<slug>/`).
4. **Full SEO & GEO**: Canonical URLs, Open Graph / Twitter cards, `CollectionPage`, `VideoGame`, `FAQPage`, and `BreadcrumbList` JSON-LD, `sitemap.xml`, `robots.txt`, and `llms.txt`.

## Architecture

```text
src/
  data/demos.js          # Catalog registry (games, 3D worlds, interactive labs)
  templates/
    layout.js            # Shared bilingual EN/ZH layout, SEO/OG/JSON-LD shell
    home.js              # Hero spotlight + live filterable catalog grid
    demoPage.js          # Click-to-Play iframe stage + controls + gallery + FAQ
    about.js             # Platform manifesto & architecture overview
  assets/
    studio.css           # Light/dark color-scheme, container queries, zero CLS
    studio.js            # Iframe launcher, fullscreen, reload, language toggle, search
scripts/
  build.mjs              # Static HTML/SEO/sitemap/llms generator -> dist/
  serve.mjs              # Local dev preview server
  deploy.sh              # Incremental atomic rsync deploy + Nginx reload
deploy/
  nginx-studio.conf      # Production Nginx config (CSP for WASM/WebGL, HSTS, caching)
tests/
  studio.test.mjs        # Automated contract tests (SEO, JSON-LD, iframe permissions)
```

## Quick Start

```bash
# 1. Build static site -> dist/
npm run build

# 2. Run contract tests
npm test

# 3. Preview locally at http://127.0.0.1:4325/
npm run dev
```

To embed a locally built game (e.g., [Chengdu Roam](https://github.com/nodebudget/chengdu-roam)):

```bash
# Inside chengdu-roam/web:
VITE_BASE=/play/chengdu-roam/ npm run build
# Copy built dist into studio/static/play/chengdu-roam/ before running npm run build
```

## Adding a New Demo

1. Add a new entry in `src/data/demos.js` with bilingual title/summary, tags, controls, highlights, and FAQs.
2. Drop optimized WebP screenshots into `static/media/<slug>/` and (for self-hosted games) build output into `static/play/<slug>/`.
3. Run `npm run build && npm test`.

## License

MIT © [NodeBudget](https://nodebudget.dev)
