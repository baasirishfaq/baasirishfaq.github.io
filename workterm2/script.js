const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.links');
const navLinks = [...navigation.querySelectorAll('a')];
const progressBar = document.querySelector('.progress span');

/* Theme */
function updateThemeToggle() {
  const dark = root.dataset.theme === 'dark';
  themeToggle.textContent = dark ? 'Light mode' : 'Dark mode';
  themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
}
themeToggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('report-theme', next); } catch (e) {}
  updateThemeToggle();
});
updateThemeToggle();

/* Mobile menu */
function closeNavigation() {
  navigation.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}
menuToggle.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
navLinks.forEach((link) => link.addEventListener('click', closeNavigation));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeNavigation(); });
document.addEventListener('click', (e) => {
  if (!navigation.contains(e.target) && !menuToggle.contains(e.target)) closeNavigation();
});

/* Term switcher: close on outside click or Escape */
const termSwitch = document.querySelector('.term-switch');
if (termSwitch) {
  document.addEventListener('click', (e) => { if (!termSwitch.contains(e.target)) termSwitch.open = false; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') termSwitch.open = false; });
  /* Mouse users: open on hover. Touch screens keep tap-to-open. */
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

/* Reading progress */
function updateProgress() {
  const max = root.scrollHeight - window.innerHeight;
  progressBar.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

/* Highlight the section being read */
if ('IntersectionObserver' in window) {
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => {
        const on = a.getAttribute('href') === '#' + entry.target.id;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => observer.observe(s));
}
