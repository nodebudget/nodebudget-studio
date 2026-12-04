(() => {
  const shots = [...document.querySelectorAll('#island-shots button')];
  let current = 0;

  function select(index) {
    shots[current].removeAttribute('aria-current');
    current = index;
    shots[current].setAttribute('aria-current', 'true');
  }

  document.querySelectorAll('[data-shot-step]').forEach((button) => {
    button.addEventListener('click', () => {
      select((current + Number(button.dataset.shotStep) + shots.length) % shots.length);
      shots[current].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
  });
  shots.forEach((button, index) => button.addEventListener('click', () => select(index)));
})();
