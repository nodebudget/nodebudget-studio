export const brandMark = `<svg class="brand-mark" aria-hidden="true" viewBox="0 0 36 28">
  <path fill="#d2f45c" d="M2 13 12 4h9v8h-7v9L2 26zm32 2L24 24h-9v-8h7V7L34 2z"/>
  <path fill="#eeffb2" d="M2 13 12 4h9l-9 9zm20-6L34 2v8l-12 9z"/>
  <path fill="#8eaf35" d="M14 12h7l-6 4v8l-3 2V13z"/>
</svg>`;

const shapes = {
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
