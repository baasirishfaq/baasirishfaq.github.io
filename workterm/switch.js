/* Term switcher: tap to open on touch, hover to open with a mouse */
const termSwitch = document.querySelector('.term-switch');
if (termSwitch) {
  document.addEventListener('click', (e) => { if (!termSwitch.contains(e.target)) termSwitch.open = false; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') termSwitch.open = false; });
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  let closeTimer;
  termSwitch.addEventListener('mouseenter', () => {
    if (!canHover.matches) return;
    clearTimeout(closeTimer);
    termSwitch.open = true;
  });
  termSwitch.addEventListener('mouseleave', () => {
    if (!canHover.matches) return;
    closeTimer = setTimeout(() => { termSwitch.open = false; }, 150);
  });
}
