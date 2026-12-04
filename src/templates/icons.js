export const brandMark = `<svg class="brand-mark" aria-hidden="true" viewBox="0 0 36 28">
  <path fill="#d2f45c" d="M2 13 12 4h9v8h-7v9L2 26zm32 2L24 24h-9v-8h7V7L34 2z"/>
  <path fill="#eeffb2" d="M2 13 12 4h9l-9 9zm20-6L34 2v8l-12 9z"/>
  <path fill="#8eaf35" d="M14 12h7l-6 4v8l-3 2V13z"/>
</svg>`;

const shapes = {
  grid: '<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>',
  list: '<path d="M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1"/>',
  controller: '<path d="M7 7h10c3 0 4 4 5 9 .5 3-2 4-4 2l-3-3H9l-3 3c-2 2-4.5 1-4-2 1-5 2-9 5-9zM7 10v4M5 12h4m7-1h.1m3 2h.1"/>',
  flask: '<path d="M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3m-6 12h8"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  layers: '<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  people: '<circle cx="8" cy="7" r="3"/><path d="M2 20v-2a6 6 0 0 1 12 0v2m3-16a3 3 0 0 1 0 6m0 4a5 5 0 0 1 5 5v1"/>',
  home: '<path d="m2 11 10-8 10 8M5 9v12h14V9M10 21v-7h4v7"/>',
  gear: '<path d="m10 3-1 3-3 1-3 3 2 2-1 3 3 3 3-1 2 4 3-1 1-3 3-1 2-3-2-2 1-3-3-3-3 1-2-3z"/><circle cx="12" cy="12" r="3"/>',
  balloon: '<path d="M12 2c8 0 10 9 4 14H8C2 11 4 2 12 2zm-4 14 2 5h4l2-5M12 2c-4 3-4 10 0 14 4-4 4-11 0-14z"/>',
  paint: '<path d="m9 14 9-10 3 3-10 9m-2-2c-5-1-4 5-7 6 7 2 10-2 7-6z"/>',
  spark: '<path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10z"/>',
  wind: '<path d="M3 8h12a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h6a3 3 0 1 1-3 3"/>',
  book: '<path d="M12 6c-3-2-6-3-10-2v14c4-1 7 0 10 2 3-2 6-3 10-2V4c-4-1-7 0-10 2zm0 0v14"/>',
  tag: '<path d="M2 13 13 2h8v8L10 21zM17 6h.1"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18"/>',
  bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
  sound: '<path d="M3 9h4l5-4v14l-5-4H3zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
  captions: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M10 10c-4-4-7 7 0 4m9-4c-4-4-7 7 0 4"/>',
  fullscreen: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
  laurel: '<path d="M8 22C1 16 1 8 9 2M5 18l-3-1m2-3-3-3m3 0V6m1 3 4-2M6 5l3-3m7 20c7-6 7-14-1-20m4 16 3-1m-2-3 3-3m-3 0V6m-1 3-4-2m3-2-3-3"/>',
  play: '<path fill="currentColor" stroke="none" d="M8 4.5v15l12-7.5z"/>',
  left: '<path d="M19 12H5m6-6-6 6 6 6"/>',
  right: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  browser: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20M5 6.5h.1m2.5 0h.1"/>',
  sprout: '<path d="M12 21v-8C6 13 4 10 4 6c5 0 8 2 8 7m0 2c0-6 3-9 8-9 0 5-3 8-8 9"/>',
  code: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6m-2-15-4 18"/>',
  heart: '<path d="M20.9 5.8a4.8 4.8 0 0 0-6.8 0L12 7.9l-2.1-2.1a4.8 4.8 0 1 0-6.8 6.8l8.9 8.5 8.9-8.5a4.8 4.8 0 0 0 0-6.8Z"/>',
  mail: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  rss: '<circle cx="5" cy="19" r="1" fill="currentColor"/><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/>',
  youtube: '<rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" stroke="none"/><path d="m10 9 5 3-5 3z" fill="var(--bg)" stroke="none"/>',
  x: '<path d="M4 3h4l12 18h-4L4 3zm16 0L4 21"/>',
  cube: '<g stroke="none"><path fill="#bcdbff" d="m12 2 10 5.5-10 6L2 7.5z"/><path fill="#78b8ff" d="m2 7.5 10 6V23L2 17.5z"/><path fill="#707aec" d="m22 7.5-10 6V23l10-5.5z"/></g>',
  discord: '<path fill="currentColor" stroke="none" d="M20.3 4.7a19 19 0 0 0-4.7-1.5l-.6 1.2a17 17 0 0 0-6 0l-.6-1.2a19 19 0 0 0-4.7 1.5A19 19 0 0 0 .5 17.5a19 19 0 0 0 5.8 2.9l1.2-2a12 12 0 0 1-1.9-.9l.5-.4a14 14 0 0 0 11.8 0l.5.4a12 12 0 0 1-1.9.9l1.2 2a19 19 0 0 0 5.8-2.9 19 19 0 0 0-3.2-12.8ZM8.4 15.1c-1.1 0-1.9-1-1.9-2.2s.8-2.2 1.9-2.2c1.1 0 1.9 1 1.9 2.2s-.8 2.2-1.9 2.2Zm7.2 0c-1.1 0-1.9-1-1.9-2.2s.8-2.2 1.9-2.2c1.1 0 1.9 1 1.9 2.2s-.8 2.2-1.9 2.2Z"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.11.77-.24.77-.54l-.02-2.08c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.15-3.02-.12-.28-.5-1.42.11-2.97 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.61 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.69.11 2.97.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.03.76 2.08l-.01 3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/>',
};

export function icon(name) {
  return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
}
