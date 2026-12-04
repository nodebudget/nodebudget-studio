# NodeBudget Studio (`studio.nodebudget.dev`) — Game Quality & Engineering Standard

All 3D voxel & interactive web games published on NodeBudget Studio MUST meet the permanent **4-Pillar Quality Standard** and technical constraints below.

## 1. The 4-Pillar Game Standard
1. **成瘾性 (Addiction & Tactile Juice)**:
   - Clear core loop + escalating **Combo / Fever** burst state with audiovisual feedback (Web Audio synth chimes, particle bursts, floating 3D popups).
   - Multi-layered progression (levels, unlocks, relics/cloaks, achievements, or star ratings) + optional timing mini-games.
   - Persistent `localStorage` autosave + offline welcome-back earnings where applicable.
2. **营销性 (Virality & Shareable Studio Postcards)**:
   - Every game ships a built-in **`1200×675` PNG Shareable Postcard Modal** (`<dialog closedby="any">`) compositing the live WebGL canvas with an editorial glass stat ribbon, `NODEBUDGET STUDIO · MICRO-VOXEL` badge, and `Play free · studio.nodebudget.dev` CTA pill, plus one-click download and copyable share text.
3. **画面优良 (Crisp 3D Lighting & Animation)**:
   - Rich atmospheric lighting (warm golden-hour / sunlit haze / bioluminescent twilight), soft shadows, smooth camera framing, and lively ambient motion (waterfalls, windmills, steam, fireflies, hover scale-pop).
   - Accurate raycasting with state-aware hover tooltips (`#hover-tooltip`) and semantic pointer cursors (`pointer` / `not-allowed` / `grab`).
4. **美术性 (Cohesive Cover-Grade Art Direction)**:
   - Fine micro-voxel meshes with hidden-face culling, baked per-vertex AO, and emissive night/rune accents.
   - Uncluttered HUD keeping `>= 75%` of the viewport open for the 3D world, with collapsible drawers and inline popovers.

## 2. Technical & Verification Rules
- **File Size**: Every source file under `src/` MUST be `<= 500` lines.
- **Subpath & CSP**: Vite `base: './'` so assets resolve cleanly under `/play/<slug>/`; zero external CDN dependencies (strict CSP `'self'` safe).
- **Zero Errors & Mobile Ready**: `0` console/page errors; responsive desktop (`1280×800`) and mobile (`390×844`) layouts with zero horizontal overflow (`overflowX: false`, `min-block-size: 32px` / `44px` coarse pointer).
- **L4 Verification**: Verify live on `https://studio.nodebudget.dev/` in a real browser before marking complete.
