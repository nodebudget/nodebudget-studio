(() => {
  const root = document.documentElement;
  const LANG_KEY = 'nb_studio_lang';

  function detectLang() {
    try {
      const q = new URLSearchParams(location.search).get('lang');
      if (q === 'zh' || q === 'en') return q;
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch { /* ignore */ }
    return 'en';
  }

  function applyLang(lang) {
    root.dataset.lang = lang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    try { localStorage.setItem(LANG_KEY, lang); } catch { /* ignore */ }
    const btn = document.getElementById('lang-toggle');
    if (btn) btn.textContent = lang === 'zh' ? 'EN' : '中文';
  }

  applyLang(detectLang());

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLang(root.dataset.lang === 'zh' ? 'en' : 'zh');
  });

  // Homepage category filter & search
  const cards = [...document.querySelectorAll('[data-demo-card]')];
  const pills = [...document.querySelectorAll('[data-filter-cat]')];
  const searchInput = document.getElementById('demo-search');
  let activeCat = 'all';

  function applyFilter() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    for (const card of cards) {
      const tags = (card.getAttribute('data-tags') || '').split(',');
      const hay = (card.getAttribute('data-search') || '').toLowerCase();
      const catOk = activeCat === 'all' || tags.includes(activeCat);
      const qOk = !q || hay.includes(q);
      card.classList.toggle('hidden', !(catOk && qOk));
    }
  }

  for (const pill of pills) {
    pill.addEventListener('click', () => {
      activeCat = pill.getAttribute('data-filter-cat') || 'all';
      for (const p of pills) p.setAttribute('aria-pressed', String(p === pill));
      applyFilter();
    });
  }
  searchInput?.addEventListener('input', applyFilter);

  // Click-to-Play Sandboxed Iframe Player
  const stage = document.getElementById('game-stage');
  const launchBtns = [...document.querySelectorAll('[data-launch-game]')];
  const fsBtn = document.getElementById('btn-fullscreen');
  const reloadBtn = document.getElementById('btn-reload');
  let activeIframe = null;
  let activeSrc = '';

  function mountIframe(src) {
    if (!stage) return;
    activeSrc = src;
    stage.innerHTML = '';
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = stage.getAttribute('data-game-title') || 'Playable 3D Demo';
    iframe.allow = 'fullscreen; pointer-lock; autoplay; gamepad; clipboard-read; clipboard-write';
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    iframe.addEventListener('load', () => {
      try { iframe.focus(); } catch { /* ignore */ }
    });
    stage.append(iframe);
    activeIframe = iframe;
    if (reloadBtn) reloadBtn.hidden = false;
    try { iframe.focus(); } catch { /* ignore */ }
  }

  for (const btn of launchBtns) {
    btn.addEventListener('click', () => {
      const explicit = btn.getAttribute('data-play-src');
      const fallback = root.dataset.lang === 'zh'
        ? stage?.getAttribute('data-src-zh')
        : stage?.getAttribute('data-src-en');
      const url = explicit || fallback || stage?.getAttribute('data-src-default');
      if (url) mountIframe(url);
    });
  }

  reloadBtn?.addEventListener('click', () => {
    if (activeSrc) mountIframe(activeSrc);
  });

  fsBtn?.addEventListener('click', () => {
    const target = activeIframe || stage;
    if (!target) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else {
      (stage?.requestFullscreen || target.requestFullscreen)?.call(stage || target)?.catch(() => {});
    }
  });

  // Native <dialog> screenshot lightbox
  const lightbox = document.getElementById('shot-lightbox');
  const lightImg = document.getElementById('lightbox-img');
  const lightCap = document.getElementById('lightbox-cap');
  document.querySelectorAll('[data-lightbox-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!lightbox || !lightImg || !lightCap) return;
      lightImg.src = btn.getAttribute('data-lightbox-src') || '';
      lightImg.alt = btn.getAttribute('data-lightbox-alt') || '';
      lightCap.textContent = btn.getAttribute('data-lightbox-cap') || '';
      lightbox.showModal();
    });
  });
  document.getElementById('lightbox-close')?.addEventListener('click', () => lightbox?.close());
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });
})();
