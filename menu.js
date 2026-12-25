/* Cameo by Roomtone — shared mobile navigation */
// iOS Safari only applies :active once the page listens for touches
document.addEventListener('touchstart', () => {}, { passive: true });

(() => {
  const burger = document.querySelector('[data-burger]');
  const menu = document.querySelector('[data-menu]');
  if (!burger || !menu) return;

  const setMenu = open => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
  };

  burger.addEventListener('click', () => setMenu(menu.hidden));
  menu.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
  });

  if (burger.hasAttribute('data-menu-escape')) {
    addEventListener('keydown', event => {
      if (event.key !== 'Escape' || menu.hidden) return;
      setMenu(false);
      burger.focus();
    });
  }
})();
