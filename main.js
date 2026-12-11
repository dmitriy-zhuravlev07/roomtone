/* Cameo by Roomtone — interactions */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const SVG = 'http://www.w3.org/2000/svg';

  /* ---------- In-page links glide; wheel, keys and reload stay native ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    const to = a.hash.length > 1 && document.getElementById(a.hash.slice(1));
    if (!to) return;
    e.preventDefault();
    history.pushState(null, '', a.hash);
    to.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    if (!to.hasAttribute('tabindex')) to.setAttribute('tabindex', '-1');
    to.focus({ preventScroll: true });
  });

  /* ---------- Sections out of view stop animating ---------- */
  const awake = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('is-away', !e.isIntersecting)), { rootMargin: '120px 0px' });
  $$('main > section').forEach(x => awake.observe(x));

  /* ---------- Entrance: one fade and rise, small stagger inside grids ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* split section headings into words for a soft staggered rise */
  if (!reduce) {
    $$('main h2').forEach(h => {
      if (h.closest('.hero')) return;
      let i = 0;
      const walk = node => {
        [...node.childNodes].forEach(n => {
          if (n.nodeType === 3) {
            const frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(part => {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.append(part); return; }
              const w = document.createElement('span');
              w.className = 'w'; w.style.setProperty('--i', i++); w.textContent = part;
              frag.append(w);
            });
            n.replaceWith(frag);
          } else if (n.nodeType === 1 && n.tagName !== 'BR') {
            if (n.classList.contains('dot')) { n.classList.add('w'); n.style.setProperty('--i', i++); }
            else walk(n);
          }
        });
      };
      walk(h);
      h.classList.add('js-split');
      if (!h.closest('.reveal')) h.classList.add('reveal');
    });
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    });
  }, { threshold: 0, rootMargin: '0px 0px 24px 0px' });
  $$('.reveal').forEach(el => {
    const p = el.parentElement;
    if (p && p.matches('.bento')) el.style.transitionDelay = `${Math.min([...p.children].indexOf(el), 5) * 30}ms`;
    io.observe(el);
  });
  document.documentElement.classList.add('has-reveal');

  /* ---------- Tabs helper (roving tabindex, arrow keys) ---------- */
  const tabs = (buttons, onSelect, vertical = false) => {
    const next = vertical ? ['ArrowDown', 'ArrowRight'] : ['ArrowRight'];
    const prev = vertical ? ['ArrowUp', 'ArrowLeft'] : ['ArrowLeft'];
    const select = (btn, focus) => {
      buttons.forEach(b => {
        const on = b === btn;
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
      });
      if (focus) btn.focus();
      onSelect(btn);
    };
    buttons.forEach((b, i) => {
      b.tabIndex = b.getAttribute('aria-selected') === 'true' ? 0 : -1;
      b.addEventListener('click', () => select(b));
      b.addEventListener('keydown', e => {
        const dir = next.includes(e.key) ? 1 : prev.includes(e.key) ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        select(buttons[(i + dir + buttons.length) % buttons.length], true);
      });
    });
    return select;
  };

  /* ---------- Manifesto: words darken and pictures pop in as the paragraph scrolls by ---------- */
  const scrub = $('[data-scrub]');
  if (scrub && !reduce) {
    const units = [];
    const split = root => [...root.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part.trim()) { frag.append(part); return; }
          const w = document.createElement('span');
          w.className = 'mw'; w.textContent = part; frag.append(w); units.push(w);
        });
        n.replaceWith(frag);
      } else if (n.classList.contains('nb')) split(n);
      else units.push(n);
    });
    split(scrub);
    scrub.classList.add('is-scrub');
    const box = $('[data-manifesto]'), pics = $$('.manifesto__pics img:not(:first-child)', box);
    const words = units.map(u => u.textContent);
    const cue = ['bag', 'wall'].map(w => words.indexOf(w));
    let near = true, pinned = false, shownAt = -1;
    const mode = () => { pinned = getComputedStyle($('.manifesto__pin', box)).position === 'sticky'; };
    mode(); addEventListener('resize', mode);
    new IntersectionObserver(([e]) => { near = e.isIntersecting; paint(); }, { rootMargin: '30% 0px' }).observe(box);
    let due = false;
    const paint = () => {
      due = false;
      const vh = innerHeight;
      const r = (pinned ? box : scrub).getBoundingClientRect();
      const k = pinned ? clamp((vh * .35 - r.top) / (r.height - vh * .9)) : clamp((vh * .92 - r.top) / (r.height * .9 + vh * .12));
      const at = k * (units.length + 1) - .5, step = Math.floor(at);
      if (step === shownAt) return;
      shownAt = step;
      units.forEach((u, i) => u.classList.toggle('is-on', step >= i));
      pics.forEach((p, i) => p.classList.toggle('is-on', step >= cue[i] - 3));
    };
    addEventListener('scroll', () => { if (near && !due) { due = true; requestAnimationFrame(paint); } }, { passive: true });
    addEventListener('resize', () => { shownAt = -1; paint(); });
    paint();
  }

  /* ---------- Rooms: cards on a big circle, dragged, clicked or stepped with the arrows ---------- */
  (() => {
    const fan = $('[data-fan]');
    const stageEl = $('[data-fan-stage]', fan);
    const cards = $$('.fan__card', fan);
    const body = $('[data-fan-body]', fan);
    const N = cards.length;
    const out = k => $(`[data-f-${k}]`, fan);
    const mod = (v, n) => ((v % n) + n) % n;
    let pos = 0, target = 0, raf = 0, last = 0, shown = 0;
    let dealt = reduce, t0 = 0;
    const DEAL = 1.6, PACE = 1.55; // seconds and tempo: the deck drops in, then opens card by card
    const geo = () => {
      const cw = cards[0].offsetWidth, R = cw * 5.35, th = 13.4 * Math.PI / 180;
      return { R, th, step: R * Math.sin(th) };
    };
    const outBack = t => 1 + 2.3 * Math.pow(t - 1, 3) + 1.3 * Math.pow(t - 1, 2);
    const outCubic = t => 1 - Math.pow(1 - t, 3);
    const inOut = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const draw = now => {
      const { R, th, step } = geo();
      const t = dealt ? 99 : t0 ? Math.max(0, (now - t0) / 1000 * PACE) : 0;
      const lim = Math.min(2, Math.max(1, Math.floor(innerWidth / 2 / step + .35))); // whole cards only, no stray corners
      cards.forEach((c, i) => {
        let d = mod(i - pos, N); if (d > N / 2) d -= N;
        const ad = Math.abs(d), turn = Math.round(ad);
        const rise = dealt ? 1 : outCubic(clamp(t / .6));
        const k = dealt ? 1 : outBack(clamp((t - .75 - turn * .2) / .95));
        const f = dealt ? 1 : inOut(clamp((t - .7 - turn * .2 - (d > 0 ? .06 : 0)) / .7));
        const mess = ((i * 53) % 11 - 5) * 1.5 * (1 - k); // a slightly untidy stack
        const a = d * th * k, ry = 180 * (1 - f);
        const s = (1.05 - Math.min(ad, 2) * .05) * (.86 + .14 * Math.min(1, k));
        c.style.transform = `translate(${(R * Math.sin(a) + mess * 1.2).toFixed(1)}px, ${(R * (1 - Math.cos(a)) + (1 - rise) * 220 - (1 - k) * turn * 5).toFixed(1)}px) rotate(${(a * 57.2958 + mess).toFixed(2)}deg) perspective(1600px) rotateY(${ry.toFixed(1)}deg) scale(${s.toFixed(3)})`;
        c.classList.toggle('is-back', ry > 90);
        c.style.zIndex = String(100 - Math.round(ad * 10));
        const far = clamp((lim + .5 - ad) / .45);
        const o = dealt ? far : rise * Math.max(far, 1 - clamp((t - .7) / .5));
        c.style.opacity = o.toFixed(3);
        c.style.visibility = o < .01 ? 'hidden' : 'visible';
      });
    };
    const loop = t => {
      const dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
      pos += (target - pos) * (reduce ? 1 : 1 - Math.exp(-dt * 8));
      if (!dealt && t0 && t - t0 > DEAL * 1000) dealt = true;
      draw(t);
      if ((t0 && !dealt) || Math.abs(target - pos) > .001) raf = requestAnimationFrame(loop);
      else { pos = target; draw(t); raf = 0; }
    };
    const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
    const info = () => {
      const i = mod(Math.round(target), N), c = cards[i];
      cards.forEach((x, k) => { x.classList.toggle('is-active', k === i); x.setAttribute('aria-pressed', String(k === i)); });
      if (i === shown) return;
      shown = i;
      body.classList.add('is-swap');
      setTimeout(() => {
        out('name').textContent = c.dataset.name; out('text').textContent = c.dataset.text;
        out('surface').textContent = c.dataset.surface; out('dist').textContent = c.dataset.dist; out('pic').textContent = c.dataset.pic;
        body.classList.remove('is-swap');
      }, reduce ? 0 : 180);
    };
    const go = v => { target = v; info(); run(); };
    const goTo = i => { let d = mod(i - target, N); if (d > N / 2) d -= N; go(Math.round(target + d)); };
    $('[data-fan-prev]', fan).addEventListener('click', () => go(Math.round(target) - 1));
    $('[data-fan-next]', fan).addEventListener('click', () => go(Math.round(target) + 1));
    stageEl.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(Math.round(target) + 1); cards[mod(target, N)].focus({ preventScroll: true }); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(Math.round(target) - 1); cards[mod(target, N)].focus({ preventScroll: true }); }
    });
    let hold = null, moved = false;
    stageEl.addEventListener('pointerdown', e => { if (e.button || !dealt) return; hold = { x: e.clientX, from: target, vx: 0, lx: e.clientX, lt: e.timeStamp }; moved = false; });
    addEventListener('pointermove', e => {
      if (!hold) return;
      const dx = e.clientX - hold.x;
      if (!moved && Math.abs(dx) < 6) return;
      moved = true; stageEl.classList.add('is-drag');
      const dt = Math.max(1, e.timeStamp - hold.lt);
      hold.vx = (e.clientX - hold.lx) / dt; hold.lx = e.clientX; hold.lt = e.timeStamp;
      target = hold.from - dx / geo().step; run();
    });
    const drop = () => {
      if (!hold) return;
      const h = hold; hold = null; stageEl.classList.remove('is-drag');
      if (moved) go(Math.round(target - h.vx * .35));
    };
    addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
    cards.forEach((c, i) => c.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; return; } goTo(i); }));
    addEventListener('resize', () => draw(performance.now()));
    new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); $$('img', stageEl).forEach(im => { im.loading = 'eager'; im.decode && im.decode().catch(() => {}); }); }, { rootMargin: '900px 0px' }).observe(stageEl);
    // the deck lands face down and opens into a fan when the section arrives
    if (!reduce) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { t0 = performance.now(); run(); o.disconnect(); } }, { threshold: .22 }).observe(stageEl);
    info(); draw(performance.now());
  })();

  /* ---------- Design: views with anatomy notes ---------- */
  const stage = $('[data-stage]');
  const product = $('.anatomy__product', stage);
  const viewBtns = $$('[data-view]', stage);
  const imgs = $$('.anatomy__imgs img', stage);
  const notes = $$('.note', stage);
  const ring = $('.dial__inner', stage);
  const dial = $('.dial', stage);
  // callouts of one view appear one after another
  const seen = {};
  notes.forEach(n => { const v = n.dataset.for; seen[v] = (seen[v] || 0); n.style.setProperty('--n', seen[v]++); });
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { stage.classList.add('is-live'); o.disconnect(); } }, { threshold: .35 }).observe(stage);
  let view = 0;
  const selectView = tabs(viewBtns, b => {
    const prev = view;
    view = +b.dataset.view;
    imgs.forEach((img, k) => img.classList.toggle('is-active', k === view));
    notes.forEach(n => n.classList.toggle('is-on', +n.dataset.for === view));
    // the dashed ring on the plate turns with the product
    if (ring) ring.style.strokeDashoffset = String(view * -60);
    if (prev !== view) stage.style.setProperty('--turn', view);
  });
  const dragTurn = el => {
    let dragX = null;
    el.addEventListener('pointerdown', e => {
      if (e.target.closest('button')) return;
      dragX = e.clientX; el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', e => {
      if (dragX === null) return;
      const dx = e.clientX - dragX;
      if (Math.abs(dx) > 60) {
        selectView(viewBtns[(view + (dx < 0 ? 1 : -1) + viewBtns.length) % viewBtns.length]);
        dragX = e.clientX;
      }
    });
    ['pointerup', 'pointercancel'].forEach(t => el.addEventListener(t, () => (dragX = null)));
  };
  dragTurn(product);
  if (dial) { dial.style.touchAction = 'pan-y'; dial.style.cursor = 'grab'; dragTurn(dial); }

  /* ---------- Features: auto-setup demo loops while on screen ---------- */
  const setup = $('[data-setup]');
  const timer = $('[data-timer]', setup);
  let setupLoop = null;
  const runSetup = () => {
    setup.classList.add('is-reset');
    setup.classList.remove('is-run', 'is-done');
    void setup.offsetWidth;
    setup.classList.remove('is-reset');
    requestAnimationFrame(() => {
      setup.classList.add('is-run');
      const t0 = performance.now();
      const tick = t => {
        const k = clamp((t - t0) / 2000);
        timer.textContent = (k * 2).toFixed(1);
        if (k < 1) requestAnimationFrame(tick); else setup.classList.add('is-done');
      };
      requestAnimationFrame(tick);
    });
  };
  if (reduce) { setup.classList.add('is-run', 'is-done'); }
  else {
    new IntersectionObserver(([e]) => {
      clearInterval(setupLoop);
      if (!e.isIntersecting) return;
      runSetup();
      setupLoop = setInterval(runSetup, 6500);
    }, { threshold: .25 }).observe(setup);
  }

  /* ---------- App: picture-size gauge driven by distance ---------- */
  const gauge = $('[data-gauge]');
  const BARS = 23;
  const bars = [];
  const cx = 130, cy = 132, r1 = 86, r2 = 122;
  for (let i = 0; i < BARS; i++) {
    const a = Math.PI - (i / (BARS - 1)) * Math.PI;
    const l = document.createElementNS(SVG, 'line');
    l.setAttribute('x1', (cx + r1 * Math.cos(a)).toFixed(2));
    l.setAttribute('y1', (cy - r1 * Math.sin(a)).toFixed(2));
    l.setAttribute('x2', (cx + r2 * Math.cos(a)).toFixed(2));
    l.setAttribute('y2', (cy - r2 * Math.sin(a)).toFixed(2));
    l.setAttribute('stroke-width', '10');
    l.setAttribute('stroke-linecap', 'round');
    l.style.transition = 'stroke .18s cubic-bezier(.22,1,.36,1)';
    gauge.appendChild(l);
    bars.push(l);
  }
  const mix = (a, b, t) => {
    const p = h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16));
    const [A, B] = [p(a), p(b)];
    return `rgb(${A.map((v, k) => Math.round(v + (B[k] - v) * t)).join(',')})`;
  };
  const dist = $('[data-distance]');
  const outD = $$('[data-out-distance]');
  const outDiag = $$('[data-out-diag]');
  const note = $('[data-r-note]');
  const remote = $('[data-remote]');
  const sceneEl = $('[data-scene-root]');

  /* Each photo has a blank surface; .plane is a flat sheet pinned to it by its four corners (shares of the photo). */
  const SCENES = {
    balcony: { name: 'Balcony', to: 'Distance to wall', quad: [[.1672, .1008], [.5719, .2063], [.5703, .5461], [.1672, .6023]], o: ['54%', '58%'], shift: '-44%' },
    bedroom: { name: 'Bedroom', to: 'Distance to ceiling', quad: [[.1563, .1594], [.7297, -.2438], [.9406, .3234], [.4609, .4055]], o: ['50%', '62%'], shift: '-56%' },
    tent: { name: 'Tent', to: 'Distance to canvas', quad: [[.19, .16], [.81, .16], [.81, .6831], [.19, .6831]], o: ['50%', '62%'] },
    living: { name: 'Living room', to: 'Distance to wall', quad: [[.19, .145], [.81, .145], [.81, .6681], [.19, .6681]], o: ['50%', '62%'] }
  };
  const FILMS = ['misty', 'coast', 'river'];
  const filmPath = film => `assets/img/film-${film}.webp`;
  const solve = (A, y) => { // Gaussian elimination, 8 × 8
    const n = y.length; const M = A.map((r, i) => [...r, y[i]]);
    for (let c = 0; c < n; c++) {
      let m = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[m][c])) m = r;
      [M[c], M[m]] = [M[m], M[c]];
      for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
    }
    return M.map((r, i) => r[n] / r[i]);
  };
  const pin = (w, h, pts) => {
    const src = [[0, 0], [w, 0], [w, h], [0, h]], A = [], y = [];
    src.forEach(([x, v], i) => {
      const [X, Y] = pts[i];
      A.push([x, v, 1, 0, 0, 0, -X * x, -X * v], [0, 0, 0, x, v, 1, -Y * x, -Y * v]); y.push(X, Y);
    });
    const [a1, b1, c1, d1, e1, f1, g1, h1] = solve(A, y);
    return `matrix3d(${[a1, d1, 0, g1, b1, e1, 0, h1, 0, 0, 1, 0, c1, f1, 0, 1].map(v => v.toFixed(9)).join(',')})`;
  };
  const planes = $$('.plane', sceneEl);
  planes.forEach(pl => {
    const cfg = SCENES[pl.parentElement.dataset.roomId];
    pl.parentElement.style.setProperty('--shift', cfg.shift || '-50%');
    pl.style.setProperty('--ox', cfg.o[0]); pl.style.setProperty('--oy', cfg.o[1]);
    pl.innerHTML = `<div class="plane__zoom"><div class="plane__glow"></div><div class="plane__pic">${FILMS.map((f, i) => `<img src="${filmPath(f)}" alt="" data-f="${f}" class="${i ? '' : 'is-on'}" loading="lazy">`).join('')}</div></div><div class="plane__tv"><span>55″ TV</span></div>`;
  });
  const fit = () => {
    planes.forEach(pl => {
      const w = pl.parentElement.clientWidth, h = pl.parentElement.clientHeight;
      pl.style.transform = pin(640, 360, SCENES[pl.parentElement.dataset.roomId].quad.map(([x, y]) => [x * w, y * h])); });
  };
  new ResizeObserver(fit).observe(sceneEl); fit();

  const gaugeBox = $('.gauge', remote);
  let shownIn = -1;
  const updateSize = () => {
    const d = +dist.value;
    const width = d / 1.2; // throw ratio 1.2 : 1
    const inches = clamp(Math.round(width * Math.hypot(16, 9) / 16 / 0.0254), 40, 120);
    const active = Math.max(1, Math.round(((inches - 30) / 90) * BARS));
    if (inches !== shownIn && gaugeBox.offsetParent) bars.forEach((b2, i) => b2.setAttribute('stroke', i < active ? mix('#FFD7BD', '#FF6A1A', i / (BARS - 1)) : '#ECEEF2'));
    outD.forEach(o => (o.textContent = `${d.toFixed(2)} m`));
    if (inches !== shownIn) {
      shownIn = inches;
      outDiag.forEach(o => (o.textContent = `${inches}″`));
      note.textContent = inches < 55 ? 'smaller than a 55″ TV' : `${(inches / 55).toFixed(1)}× a 55″ TV`;
    }
    sceneEl.style.setProperty('--z', (inches / 120).toFixed(4));
    dist.style.setProperty('--fill', `${((d - dist.min) / (dist.max - dist.min)) * 100}%`);
    dist.setAttribute('aria-valuetext', `${d.toFixed(2)} metres, ${inches} inch picture`);
  };
  let touched = false;
  let sizeDue = false;
  const sizeSoon = () => { if (!sizeDue) { sizeDue = true; requestAnimationFrame(() => { sizeDue = false; updateSize(); }); } };
  dist.addEventListener('input', () => { touched = true; sizeSoon(); });
  updateSize();
  let pull = null;
  sceneEl.addEventListener('pointerdown', e => { if (!e.button) pull = { x: e.clientX, v: +dist.value, on: false }; });
  addEventListener('pointermove', e => {
    if (!pull) return;
    const dx = e.clientX - pull.x;
    if (!pull.on && Math.abs(dx) < 5) return;
    pull.on = touched = true; sceneEl.classList.add('is-touched');
    dist.value = clamp(pull.v + dx / sceneEl.clientWidth * 2.6, +dist.min, +dist.max); sizeSoon();
  });
  ['pointerup', 'pointercancel'].forEach(t => addEventListener(t, () => (pull = null)));

  const pick = (btns, btn) => btns.forEach(x => { x.setAttribute('aria-checked', String(x === btn)); x.tabIndex = x === btn ? 0 : -1; });
  const radios = (btns, onPick) => btns.forEach((x, i) => {
    x.tabIndex = x.getAttribute('aria-checked') === 'true' ? 0 : -1;
    x.addEventListener('click', () => { pick(btns, x); onPick(x); });
    x.addEventListener('keydown', e => {
      const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!dir) return;
      e.preventDefault(); const n = btns[(i + dir + btns.length) % btns.length]; n.focus(); n.click();
    });
  });
  const sceneBtns = $$('[data-scene]', remote), filmBtns = $$('[data-film]', remote);
  radios(sceneBtns, x => {
    const cfg = SCENES[x.dataset.scene];
    $$('.scene__room', sceneEl).forEach(r => r.classList.toggle('is-on', r.dataset.roomId === x.dataset.scene));
    $$('[data-r-room]', remote).forEach(r => (r.textContent = cfg.name));
    $('[data-r-to]', remote).textContent = cfg.to;
  });
  const setFilm = f => {
    $$('.plane__pic img', sceneEl).forEach(im => im.classList.toggle('is-on', im.dataset.f === f));
    sceneEl.style.setProperty('--film-glow', `url("${new URL(`assets/img/film-${f}-glow.webp`, document.baseURI).href}")`);
    $('[data-r-film]', remote).textContent = filmBtns.find(x => x.dataset.film === f).dataset.title;
    const pb = $('[data-play]', remote), playing = pb.dataset.play === f;
    $('use', pb).setAttribute('href', playing ? '#i-pause' : '#i-play');
    pb.setAttribute('aria-label', playing ? 'Golden Coast is playing' : 'Play Golden Coast');
    pb.classList.toggle('is-playing', playing);
  };
  radios(filmBtns, x => setFilm(x.dataset.film));
  setFilm('misty');
  $('[data-play]', remote).addEventListener('click', e => filmBtns.find(x => x.dataset.film === e.currentTarget.dataset.play).click());
  $$('[data-sw]', remote).forEach(t => t.addEventListener('click', () => {
    const on = t.classList.toggle('is-on');
    t.setAttribute('aria-checked', String(on));
    sceneEl.classList.toggle(`no-${t.dataset.sw}`, !on);
  }));
  // first visit: the slider moves by itself once so the link between phone and wall is obvious
  if (!reduce) new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    o.disconnect();
    const t0 = performance.now() + 400;
    const path = [[0, 2.65], [.8, 1.05], [1.9, 3.2], [2.6, 2.65]];
    const tick = now => {
      if (touched) return;
      const t = Math.max(0, (now - t0) / 1000);
      const i = path.findIndex((k, n) => n + 1 < path.length && t < path[n + 1][0]);
      if (i < 0) { dist.value = 2.65; updateSize(); return; }
      const q = clamp((t - path[i][0]) / (path[i + 1][0] - path[i][0]));
      const e2 = q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
      dist.value = path[i][1] + (path[i + 1][1] - path[i][1]) * e2; updateSize();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: .4 }).observe(sceneEl);

  /* ---------- Hero: layers part on scroll and lean towards the pointer. Each layer is moved directly, so nothing repaints ---------- */
  const hero = $('.hero');
  if (!reduce) {
    const L = [];
    const add = (sel, f) => $$(sel, hero).forEach(el => L.push(f(el)));
    const css = (el, v) => parseFloat(getComputedStyle(el).getPropertyValue(v));
    const move = (el, x, y, tail = '') => { el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)${tail}`; };
    add('.sticker', el => { const k = css(el, '--k') || 12; return (x, y, s) => move(el, x * k, y * k - s * k * 7); });
    add('.hero-card', el => (x, y, s) => move(el, x * 8, y * 8 - s * 70));
    add('.hero__copy', el => (x, y, s) => { move(el, 0, s * 90); el.style.opacity = Math.max(0, 1 - s * 1.5).toFixed(3); });
    add('.hero__person', el => (x, y, s) => { el.style.translate = `0 ${(s * 120).toFixed(1)}px`; });
    add('.hero__line', el => (x, y, s) => { el.firstElementChild.style.opacity = Math.max(0, 1 - s * 5).toFixed(2); });
    add('.clouds--front', el => (x, y, s) => move(el, 0, s * -70));
    add('.clouds--back', el => (x, y, s) => move(el, 0, s * 50));
    add('.clouds-side--l', el => (x, y, s) => move(el, s * -120, s * 20));
    add('.clouds-side--r', el => (x, y, s) => move(el, s * 120, s * 20, ' scaleX(-1)'));
    let h = hero.offsetHeight, px = 0, py = 0, tx = 0, ty = 0, sp = -1, raf = 0, last = 0;
    const frame = now => {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      const k = 1 - Math.exp(-dt * 5); px += (tx - px) * k; py += (ty - py) * k;
      if (Math.abs(tx - px) + Math.abs(ty - py) < .002) { px = tx; py = ty; }
      const s = clamp(scrollY / h), moved = s !== sp; sp = s;
      L.forEach(f => f(px, py, s));
      raf = (px !== tx || py !== ty || moved) ? requestAnimationFrame(frame) : 0;
    };
    const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    addEventListener('resize', () => { h = hero.offsetHeight; sp = -1; run(); });
    addEventListener('scroll', () => { if (scrollY < h || sp < 1) run(); }, { passive: true });
    if (matchMedia('(hover: hover)').matches) {
      hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5; run(); });
      hero.addEventListener('pointerleave', () => { tx = ty = 0; run(); });
    }
    run();
  }

  /* ---------- Hero cards: the picture grows, the setup runs; the slider is yours to drag ---------- */
  const size = $('[data-size-card]'), num = $('[data-sc-num]'), dst = $('[data-sc-dist]'), range = $('[data-sc-range]');
  let handAt = -1e9, hand = 120, lastP = '', lastN = -1;
  const setSize = (inch, fromHand) => {
    const p = ((inch - 40) / 80).toFixed(3), n = Math.round(inch);
    if (p === lastP) return;
    lastP = p;
    size.style.setProperty('--p', p);
    const m = `${(inch * .0254 * 16 / Math.hypot(16, 9) * 1.2).toFixed(2)} m away`;
    if (dst.textContent !== m) dst.textContent = m;
    if (n === lastN) return;
    lastN = n;
    num.textContent = n;
    if (!fromHand) range.value = n;
    range.setAttribute('aria-valuetext', `${n} inches`);
  };
  range.addEventListener('input', () => { hand = +range.value; handAt = performance.now(); setSize(hand, true); });
  if (!reduce) {
    const ready = $('[data-ready-card]'), time = $('[data-rc-time]'), title = $('[data-rc-title]'), rows = $$('.hc-list li', ready);
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    // [time, inches] key frames, eased between
    const keys = [[0, 40], [.9, 40], [3.1, 120], [6.6, 120], [8, 64], [9.6, 64], [11.2, 100], [13.4, 100], [14.6, 40]];
    let on = false, start = 0, raf = 0, lastK = -1;
    const frame = now => {
      const t = Math.max(0, (now - start) / 1000); // the first frame can be stamped before start
      const ts = t % keys[keys.length - 1][0];
      const i = keys.findIndex((k, n) => n + 1 < keys.length && ts >= k[0] && ts < keys[n + 1][0]);
      const [t0, a] = keys[i], [t1, b] = keys[i + 1];
      const auto = a + (b - a) * ease((ts - t0) / (t1 - t0));
      const idle = now - handAt; // hands off for 6 s, then drift back into the loop
      if (idle > 6000) { const m = ease(clamp((idle - 6000) / 1400)); setSize(hand + (auto - hand) * (handAt < 0 ? 1 : m)); }
      const tr = (t % 9) - 1.2, k = clamp(tr / 2);
      if (k !== lastK) { lastK = k; ready.style.setProperty('--r', k.toFixed(3)); time.textContent = (k * 2).toFixed(1); }
      const done = k >= 1;
      if (ready.classList.contains('is-done') !== done) { ready.classList.toggle('is-done', done); title.textContent = done ? 'Ready to play' : 'Setting up'; }
      rows.forEach((r, n) => r.classList.toggle('is-on', tr > [.45, 1.1, 1.7][n]));
      if (on) raf = requestAnimationFrame(frame);
    };
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !on) { on = true; start = start || performance.now(); raf = requestAnimationFrame(frame); }
      else if (!e.isIntersecting) { on = false; cancelAnimationFrame(raf); }
    }).observe(hero);
  }

  /* ---------- Stats count up once visible ---------- */
  const statIo = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    statIo.unobserve(e.target);
    const node = e.target.firstChild;
    const to = parseInt(node.textContent, 10);
    if (reduce || !to) return;
    const t0 = performance.now(), dur = 750;
    const tick = t => {
      const k = clamp((t - t0) / dur);
      node.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    node.textContent = '0';
    requestAnimationFrame(tick);
  }), { threshold: .2 });
  $$('.stats dd').forEach(d => statIo.observe(d));

  /* ---------- Reviews: a deck you deal through ---------- */
  (() => {
    const wrap = $('[data-reviews]'), deck = $('[data-deck]'), cards = $$('.story', deck), N = cards.length;
    let idx = 0, busy = false;
    const layout = () => {
      cards.forEach((c, i) => {
        if (c.classList.contains('is-out')) return;
        const k = (i - idx + N) % N;
        c.dataset.k = k < 3 ? k : 'hid';
        c.style.setProperty('--k', Math.min(k, 3));
        c.style.zIndex = String(N - k);
        c.toggleAttribute('inert', k !== 0);
      });
      wrap.dataset.tint = cards[idx].dataset.tint;
    };
    const next = (dir = -1) => {
      if (busy) return; busy = true;
      const top = cards[idx];
      top.style.setProperty('--dir', dir); top.classList.remove('is-hold'); top.style.zIndex = String(N + 2); top.classList.add('is-out');
      idx = (idx + 1) % N; layout();
      setTimeout(() => {
        top.style.transition = 'none'; top.classList.remove('is-out'); top.style.setProperty('--dx', ''); top.style.setProperty('--drag', '');
        top.style.removeProperty('--dx'); top.style.removeProperty('--drag'); layout();
        void top.offsetWidth; top.style.transition = ''; busy = false;
      }, reduce ? 0 : 460);
    };
    const prev = () => {
      if (busy) return; busy = true;
      idx = (idx - 1 + N) % N;
      const c = cards[idx];
      c.style.transition = 'none'; c.style.setProperty('--dir', -1); c.classList.add('is-out'); c.style.zIndex = String(N + 2);
      void c.offsetWidth; c.style.transition = '';
      requestAnimationFrame(() => { c.classList.remove('is-out'); layout(); setTimeout(() => (busy = false), reduce ? 0 : 420); });
    };
    $('[data-next]', wrap).addEventListener('click', () => next());
    $('[data-prev]', wrap).addEventListener('click', prev);
    deck.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    });
    let hold = null;
    deck.addEventListener('pointerdown', e => {
      if (e.button || busy || !cards[idx].contains(e.target)) return;
      hold = { x: e.clientX, dx: 0 }; cards[idx].classList.add('is-hold');
    });
    addEventListener('pointermove', e => {
      if (!hold) return;
      hold.dx = e.clientX - hold.x;
      cards[idx].style.setProperty('--dx', `${hold.dx}px`);
      cards[idx].style.setProperty('--drag', `${hold.dx / 40}deg`);
    });
    const drop = () => {
      if (!hold) return;
      const { dx } = hold, c = cards[idx]; hold = null;
      c.classList.remove('is-hold');
      if (Math.abs(dx) > 90) next(Math.sign(dx));
      else { c.style.removeProperty('--dx'); c.style.removeProperty('--drag'); }
    };
    addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
    layout();
  })();

  /* ---------- FAQ: one answer open at a time (fallback for browsers without details[name]) ---------- */
  const faqs = $$('.faq__list details');
  faqs.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) faqs.forEach(o => { if (o !== d && o.open) o.open = false; });
  }));

  /* ---------- Popups: what would happen on a real site ---------- */
  const root = document.documentElement;
  const lock = on => {
    root.style.setProperty('--sbw', on ? `${innerWidth - root.clientWidth}px` : '0px');
    root.classList.toggle('is-locked', on);
  };
  const openPop = id => { const d = $(`#pop-${id}`); if (d.open) return; lock(true); d.showModal(); };
  const closePop = d => { if (d.open) { d.close(); lock(false); } };
  $$('.pop').forEach(d => {
    d.addEventListener('close', () => lock(false)); // Esc and the Android back gesture
    let downOn = null;
    d.addEventListener('pointerdown', e => (downOn = e.target));
    d.addEventListener('click', e => { if ((e.target === d && downOn === d) || e.target.closest('[data-close]')) closePop(d); });
  });
  const NETS = { Instagram: ['#i-insta', '@cameo'], YouTube: ['#i-yt', 'Cameo channel'], X: ['#i-xlogo', '@cameo'] };
  $$('[data-pop]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault();
    const kind = b.dataset.pop;
    if (kind === 'order') $('[data-offer]').hidden = !!b.closest('#preorder');
    if (kind === 'social') {
      const [icon, handle] = NETS[b.dataset.net];
      $('[data-netname]').textContent = b.dataset.net; $('[data-handle]').textContent = handle;
      $('[data-neticon]').setAttribute('href', icon);
    }
    openPop(kind);
  }));

  /* ---------- Email field: plain-language errors, typo hint, success ---------- */
  const TYPOS = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gmail.con': 'gmail.com', 'gmail.co': 'gmail.com', 'hotmial.com': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'yaho.com': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'outlok.com': 'outlook.com', 'icloud.con': 'icloud.com' };
  const problem = input => {
    const v = input.value.trim();
    if (!v) return 'Enter your email address';
    if (/\s/.test(v)) return 'An email address can’t contain spaces';
    if (!v.includes('@')) return 'Add an @, like you@example.com';
    const [name, dom, ...more] = v.split('@');
    if (more.length) return 'Use only one @ sign';
    if (!name) return 'Add the part before the @';
    if (!dom) return 'Add the part after the @, like example.com';
    if (!/^[^.@]+(\.[^.@]+)*\.[a-z]{2,}$/i.test(dom)) return 'The part after the @ looks incomplete, try example.com';
    if (!/^[^@.][^@]*$/.test(name) || /\.\.|\.$/.test(name)) return 'Check the part before the @';
    if (input.validity.typeMismatch) return 'Enter a valid email address, like you@example.com';
    return '';
  };
  $$('[data-form]').forEach(f => {
    const input = $('input', f), msg = $('[data-msg]', f), btn = $('button[type="submit"]', f);
    let tried = false, busy = false;
    const state = (cls, text = '') => {
      f.classList.toggle('is-error', cls === 'error'); f.classList.toggle('is-sent', cls === 'sent');
      if (cls === 'error') input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
      msg.textContent = text;
    };
    const fail = (text, suggestion) => {
      state('error', text);
      if (suggestion) {
        msg.textContent = 'Did you mean ';
        const b = document.createElement('button'); b.type = 'button'; b.textContent = suggestion;
        b.addEventListener('click', () => { input.value = suggestion; state(''); input.focus(); });
        msg.append(b, '?');
      }
    };
    const check = () => {
      const error = problem(input);
      if (error) { fail(error); return false; }
      const [name, domain] = input.value.trim().split('@');
      const key = domain.toLowerCase();
      if (Object.hasOwn(TYPOS, key)) { fail('', `${name}@${TYPOS[key]}`); return false; }
      state(''); return true;
    };
    input.addEventListener('input', () => { if (f.classList.contains('is-sent')) state(''); else if (tried && !problem(input)) check(); });
    input.addEventListener('blur', e => { if (input.value.trim() && !f.contains(e.relatedTarget)) { tried = true; check(); } });
    f.addEventListener('submit', e => {
      e.preventDefault();
      if (busy) return;
      tried = true;
      if (!check()) {
        f.classList.remove('is-shake'); void f.offsetWidth; f.classList.add('is-shake');
        input.focus(); return;
      }
      const mail = input.value.trim();
      busy = true; f.classList.add('is-busy'); btn.setAttribute('aria-busy', 'true');
      setTimeout(() => { // stands in for the request a real site would make
        busy = tried = false; f.classList.remove('is-busy'); btn.removeAttribute('aria-busy');
        input.value = ''; state('sent', 'Thanks! On a real site you’d be subscribed.');
        $('[data-mail]').textContent = mail; openPop('mail');
      }, 700);
    });

    msg.textContent = '';
    f.classList.remove('is-unavailable');
    input.disabled = false;
    btn.disabled = false;
  });
})();
