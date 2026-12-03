---
name: verify
description: Build NodeBudget Studio and verify the showcase and browser game flows.
---

## Build and contracts

Run `npm run build && npm test` from the repository root. Both playable builds must be present under `static/play/`. The tests check generated routes, image assets, bilingual controls, dialogs, and SEO contracts.

## Browser smoke test

On a host that permits loopback listeners, run `npm run serve` and open the address printed by the server. A browser harness can also fulfill requests from `dist/` when the environment blocks local listeners.

1. At 1280px and 1440px, check the three upcoming cards, hero art, browser game bar, campfire, community, and single-row footer.
2. Use the arrow buttons and pagination dots to reach the two playable cards and return. Confirm the playable cards go to their game pages.
3. Open the trailer, upcoming cards, Journal, Mini Labs, Discord, and updates. Check the content, close a dialog with Escape, and close another by clicking its backdrop.
4. Switch to CN. Confirm both language controls are selected, the translated text is visible, and the selection persists across About, the 404 page, and both games.
5. In each game, open a screenshot, launch the game, enter fullscreen, and reload. Confirm the canvas appears and the Standalone link points to the correct game build.
6. At 390px, confirm `document.documentElement.scrollWidth <= innerWidth` on each page in both languages.

Stop the preview server and close any temporary browser tabs after verification.
