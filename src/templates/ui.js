export function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function bi(en, zh, tag = 'span') {
  return `<${tag} data-i18n-en>${esc(en)}</${tag}><${tag} data-i18n-zh>${esc(zh)}</${tag}>`;
}

export function localizedLabel(en, zh) {
  return `aria-label="${esc(en)}" data-label-en="${esc(en)}" data-label-zh="${esc(zh)}"`;
}
