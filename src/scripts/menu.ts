// Mobiles Menü: Knopf [data-menu-toggle] mit aria-controls, Beschriftung in [data-menu-label].
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = toggle && document.getElementById(toggle.getAttribute('aria-controls') ?? '');
if (toggle && menu) {
  const label = toggle.querySelector('[data-menu-label]') ?? toggle;
  const setOpen = (open: boolean) => {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Schließen' : 'Menü';
    document.documentElement.toggleAttribute('data-menu-open', open);
  };
  toggle.addEventListener('click', () => setOpen(menu.hidden));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('click', (e) => {
    const ziel = e.target as Node;
    if (!menu.hidden && !menu.contains(ziel) && !toggle.contains(ziel)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) { setOpen(false); toggle.focus(); }
  });
}
