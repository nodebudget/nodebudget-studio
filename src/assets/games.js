(() => {
  const grid = document.getElementById('catalog-grid');
  const cards = [...grid.children];
  const filters = [...document.querySelectorAll('[data-filter]')];
  const collections = [...document.querySelectorAll('[data-collection]')];
  const views = document.querySelectorAll('[data-catalog-view]');
  const sort = document.querySelector('[data-catalog-sort]');
  const status = document.querySelector('[data-catalog-status]');
  const root = document.documentElement;
  let active = 'all';
  let activeCollection = '';
  let collectionIndex = 0;

  function visible(card) {
    if (activeCollection) return card.dataset.collections.split(' ').includes(activeCollection);
    if (active === 'web' || active === 'released') return card.dataset.game === 'playable';
    return active === 'all' || card.dataset.game === active;
  }

  function sync() {
    const zh = root.dataset.lang === 'zh';
    const collator = new Intl.Collator(zh ? 'zh-CN' : 'en');
    const playableOrder = (card) => Number(card.dataset.game !== 'playable');
    const ordered = [...cards].sort((a, b) => {
      if (sort.value === 'az') {
        return collator.compare(zh ? a.dataset.titleZh : a.dataset.titleEn, zh ? b.dataset.titleZh : b.dataset.titleEn);
      }
      return sort.value === 'playable' ? playableOrder(a) - playableOrder(b) : Number(a.dataset.index) - Number(b.dataset.index);
    });
    for (const option of sort.options) option.textContent = zh ? option.dataset.textZh : option.dataset.textEn;
    let count = 0;
    for (const card of ordered) {
      card.hidden = !visible(card);
      if (!card.hidden) count += 1;
    }
    if (ordered.some((card, index) => grid.children[index] !== card)) grid.append(...ordered);
    for (const button of filters) button.setAttribute('aria-pressed', String(!activeCollection && button.dataset.filter === active));
    for (const button of collections) {
      button.setAttribute('aria-pressed', String(button.dataset.collection === (activeCollection || active)));
    }
    status.textContent = zh ? `显示 ${count} 款游戏` : `${count} ${count === 1 ? 'game' : 'games'} shown`;
  }

  filters.forEach((button) => button.addEventListener('click', () => {
    active = button.dataset.filter;
    activeCollection = '';
    sync();
  }));
  function pickCollection(button) {
    const key = button.dataset.collection;
    activeCollection = key === 'experiment' ? '' : key;
    active = key === 'experiment' ? key : 'all';
    collectionIndex = collections.indexOf(button);
    sync();
    grid.focus({ preventScroll: true });
    grid.scrollIntoView({ block: 'start' });
  }
  collections.forEach((button) => button.addEventListener('click', () => pickCollection(button)));
  document.querySelectorAll('[data-collection-step]').forEach((button) => button.addEventListener('click', () => {
    const index = (collectionIndex + Number(button.dataset.collectionStep) + collections.length) % collections.length;
    collectionIndex = index;
    collections[index].focus({ preventScroll: true });
    collections[index].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }));

  for (const button of views) {
    button.addEventListener('click', () => {
      grid.dataset.layout = button.dataset.catalogView;
      for (const view of views) view.setAttribute('aria-pressed', String(view === button));
    });
  }
  sort.addEventListener('change', sync);
  new MutationObserver(sync).observe(root, { attributeFilter: ['data-lang'] });
  sync();
})();
