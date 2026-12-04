(() => {
  const root = document.documentElement;
  const LANG_KEY = 'nb_studio_lang';
  const languageButtons = document.querySelectorAll('[data-set-lang]');

  function detectLang() {
    const requested = new URLSearchParams(location.search).get('lang');
    if (requested === 'zh' || requested === 'en') return requested;

    try {
      return localStorage.getItem(LANG_KEY) === 'zh' ? 'zh' : 'en';
    } catch {
      return 'en';
    }
  }

  function applyLang(lang) {
    root.dataset.lang = lang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    try { localStorage.setItem(LANG_KEY, lang); } catch { /* Storage can be unavailable. */ }

    for (const button of languageButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.setLang === lang));
    }
    for (const attr of ['aria-label', 'href', 'alt']) {
      const key = attr === 'aria-label' ? 'label' : attr;
      for (const element of document.querySelectorAll(`[data-${key}-${lang}]`)) {
        element.setAttribute(attr, element.getAttribute(`data-${key}-${lang}`));
      }
    }
  }

  applyLang(detectLang());
  for (const button of languageButtons) {
    button.addEventListener('click', () => applyLang(button.dataset.setLang));
  }

  // Native dialogs supply focus containment, keyboard dismissal and focus restoration.
  const development = document.getElementById('in-development');
  const developmentSubject = development.querySelector('[data-dialog-subject]');
  const developmentNotes = development.querySelectorAll('[data-development-note]');
  for (const button of document.querySelectorAll('[data-open-dialog]')) {
    button.addEventListener('click', () => {
      const dialog = document.getElementById(button.dataset.openDialog);
      if (dialog === development) {
        const isGame = Boolean(button.dataset.subjectEn);
        developmentSubject.querySelector('[data-i18n-en]').textContent = button.dataset.subjectEn || 'Dev Journal';
        developmentSubject.querySelector('[data-i18n-zh]').textContent = button.dataset.subjectZh || '开发日志';
        for (const note of developmentNotes) {
          note.hidden = note.dataset.developmentNote !== (isGame ? 'game' : 'journal');
        }
      }
      dialog?.showModal();
    });
  }

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    function outside(event, dialog) {
      const rect = dialog.getBoundingClientRect();
      return event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom;
    }

    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (event) => {
        pressedOutside = event.isPrimary && event.button === 0 && outside(event, dialog);
      });
      dialog.addEventListener('pointercancel', () => { pressedOutside = false; });
      dialog.addEventListener('pointerup', (event) => {
        if (pressedOutside && event.isPrimary && outside(event, dialog)) dialog.close();
        pressedOutside = false;
      });
    }
  }

  const track = document.getElementById('game-track');
  if (track) {
    const slides = [...track.children];
    const arrows = document.querySelectorAll('[data-games-step]');
    const markers = document.querySelectorAll('[data-games-page]');
    const status = document.querySelector('[data-games-status]');
    let settledPage = 0;
    let frame;
    let settleTimer;

    function slideOffset(index) {
      return slides[index].getBoundingClientRect().left - track.getBoundingClientRect().left;
    }

    function nearestPage() {
      return slides.reduce((nearest, _, index) =>
        Math.abs(slideOffset(index)) < Math.abs(slideOffset(nearest)) ? index : nearest, 0);
    }

    function markPage(index) {
      markers.forEach((marker, page) => {
        if (page === index) marker.setAttribute('aria-current', 'true');
        else marker.removeAttribute('aria-current');
      });
    }

    function settle() {
      const page = nearestPage();
      markPage(page);
      for (const arrow of arrows) {
        const target = page + Number(arrow.dataset.gamesStep);
        arrow.setAttribute('aria-disabled', String(target < 0 || target >= slides.length));
      }
      if (settledPage !== page) status.textContent = slides[page].getAttribute('aria-label');
      settledPage = page;
    }

    function goTo(page) {
      markPage(page);
      track.scrollBy({ left: slideOffset(page) });
    }

    for (const arrow of arrows) {
      arrow.addEventListener('click', () => {
        if (arrow.getAttribute('aria-disabled') !== 'true') goTo(settledPage + Number(arrow.dataset.gamesStep));
      });
    }
    for (const marker of markers) {
      marker.addEventListener('click', () => goTo(Number(marker.dataset.gamesPage)));
    }

    if ('onscrollend' in track) track.addEventListener('scrollend', settle);
    track.addEventListener('scroll', () => {
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = undefined;
          markPage(nearestPage());
        });
      }
      if (!('onscrollend' in track)) {
        clearTimeout(settleTimer);
        settleTimer = setTimeout(settle, 120);
      }
    }, { passive: true });

    settle();
  }

  // Zero-cookie privacy-first player telemetry beacon (/t/e -> 204)
  function sendStudioBeacon(ev, meta = '') {
    try {
      const qs = new URLSearchParams(location.search);
      if (qs.get('nb_internal') === '1') return;
      let src = qs.get('utm_source') || qs.get('src') || '';
      if (!src && document.referrer) {
        try {
          const refHost = new URL(document.referrer).hostname.toLowerCase();
          if (refHost && refHost !== location.hostname.toLowerCase()) src = refHost;
        } catch { /* ignore invalid referrer */ }
      }
      const params = new URLSearchParams({
        ev,
        p: location.pathname || '/',
        ...(src ? { src } : {}),
        ...(meta ? { m: meta } : {}),
      });
      const url = `/t/e?${params.toString()}`;
      if (navigator.sendBeacon) navigator.sendBeacon(url);
      else fetch(url, { method: 'GET', keepalive: true, credentials: 'omit' }).catch(() => {});
    } catch { /* telemetry must never block gameplay */ }
  }
  sendStudioBeacon('lp_view');

  // Click-to-play game facade
  const stage = document.getElementById('game-stage');
  const reload = document.getElementById('btn-reload');
  let activeSrc;

  function resolveGameSlug(src = '') {
    const m = String(src || location.pathname).match(/\/(?:play|games)\/([a-z0-9_-]+)/i);
    return m ? m[1].toLowerCase() : '';
  }

  function mountIframe(src, isReload = false) {
    activeSrc = src;
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = stage.getAttribute(`data-game-title-${root.dataset.lang}`);
    iframe.allow = 'fullscreen; pointer-lock; autoplay; gamepad; clipboard-read; clipboard-write';
    iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-pointer-lock');
    iframe.setAttribute('allowfullscreen', '');
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.addEventListener('load', () => {
      if (iframe.isConnected) iframe.focus();
    });
    stage.replaceChildren(iframe);
    reload.hidden = false;
    iframe.focus();
    sendStudioBeacon(isReload ? 'game_reload' : 'game_launch', resolveGameSlug(src));
  }

  for (const button of document.querySelectorAll('[data-launch-game]')) {
    button.addEventListener('click', () => {
      const src = button.dataset.playSrc || stage.getAttribute(`data-src-${root.dataset.lang}`) || stage.dataset.srcDefault;
      if (src) mountIframe(src, false);
    });
  }

  reload?.addEventListener('click', () => {
    if (activeSrc) mountIframe(activeSrc, true);
  });

  document.getElementById('btn-fullscreen')?.addEventListener('click', () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else {
      sendStudioBeacon('game_fullscreen', resolveGameSlug(activeSrc));
      stage.requestFullscreen?.().catch(() => {});
    }
  });

  const lightbox = document.getElementById('shot-lightbox');
  for (const button of document.querySelectorAll('[data-lightbox-src]')) {
    button.addEventListener('click', () => {
      const lang = root.dataset.lang;
      const image = document.getElementById('lightbox-img');
      image.src = button.dataset.lightboxSrc;
      image.alt = button.getAttribute(`data-lightbox-alt-${lang}`);
      document.getElementById('lightbox-cap').textContent = button.getAttribute(`data-lightbox-cap-${lang}`);
      lightbox.showModal();
    });
  }
})();
