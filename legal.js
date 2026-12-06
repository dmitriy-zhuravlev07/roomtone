/* Cameo by Roomtone — legal pages: reading progress, contents, copy link */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const secs = $$('.lg-sec'), links = $$('.lg-toc a'), now = $('[data-now]'), box = $('.lg-toc details'), bar = $('[data-progress]'), body = $('.lg-body');
  let cur = null, forced = null;
  const mark = id => {
    if (id === cur) return;
    cur = id;
    links.forEach(a => {
      const on = a.hash === `#${id}`;
      a.classList.toggle('is-on', on);
      if (on) { a.setAttribute('aria-current', 'true'); now.textContent = a.textContent; } else a.removeAttribute('aria-current');
    });
    if (!id) now.textContent = 'On this page';
  };
  let queued = false;
  const paint = () => {
    queued = false;
    const r = body.getBoundingClientRect();
    bar.style.setProperty('--rp', Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight * .8))).toFixed(4));
    if (forced) { mark(forced); return; }
    const line = 170, passed = secs.filter(s => s.getBoundingClientRect().top <= line);
    const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    mark(end ? secs[secs.length - 1].id : passed.length ? passed[passed.length - 1].id : '');
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(paint); } }, { passive: true });
  addEventListener('resize', paint);
  // a click always highlights its own line, even for short sections at the very end
  const free = () => (forced = null);
  links.forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    forced = a.hash.slice(1); box.open = false; mark(forced);
    const to = document.getElementById(forced);
    history.pushState(null, '', a.hash);
    to.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    to.tabIndex = -1; to.focus({ preventScroll: true });
  }));
  ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach(t => addEventListener(t, free, { passive: true }));
  document.addEventListener('click', e => { if (box.open && !box.contains(e.target)) box.open = false; });
  paint();

  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const url = `${location.href.split('#')[0]}#${b.dataset.copy}`, use = $('use', b);
    try { await navigator.clipboard.writeText(url); } catch { history.replaceState(null, '', url); }
    b.classList.add('is-done'); use.setAttribute('href', '#i-check'); b.setAttribute('aria-label', 'Link copied');
    setTimeout(() => { b.classList.remove('is-done'); use.setAttribute('href', '#i-link'); b.setAttribute('aria-label', 'Copy link to this section'); }, 1600);
  }));
})();
