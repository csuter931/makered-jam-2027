{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const f2 = v => v.toFixed(2);
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const L = (a, c, e) => a + (c - a) * e;

/* Pinned prototype-to-floor section.
   Each build: shop photos land one by one as taped prints, then the finished
   exhibit rises behind them and the prints dock as a fan in the corner. */
const work = document.getElementById('work');
const pin = document.getElementById('pin');
const builds = [...pin.querySelectorAll('.build')].map(el => ({
  el,
  stage: el.querySelector('.stage'),
  prints: [...el.querySelectorAll('.print')],
  trail: [...el.querySelectorAll('.trail li')],
  state: el.querySelector('.state'),
  idx: -1
}));
const steps = [...pin.querySelectorAll('.step')];
const n = builds.length;
let cur = -1;
pin.style.setProperty('--n', n);

const ROT_BIG = [-2.5, 2, -1.5, 2.5], ROT_DOCK = [-4, 3, -2, 4];

/* Timing inside one build, t in 0..1: print 0 is already down, the rest
   arrive between .05 and .5, then the finished photo takes over. */
function timing(m, t) {
  const a = [1];
  const span = .45 - .13, gap = m > 2 ? span / (m - 2) : 0;
  for (let j = 1; j < m; j++) { const s = .05 + (j - 1) * gap; a.push(ss(s, s + .13, t)); }
  const e0 = m > 1 ? .56 : .3;
  return { a, e: ss(e0, e0 + .26, t) };
}

function place(b, a, e) {
  const W = b.stage.clientWidth, H = b.stage.clientHeight, m = b.prints.length;
  if (!W || !H) return;
  const small = W < 560;
  const BW = W * (small ? .8 : .6), BH = H * (small ? .66 : .7);
  const dx = W * (small ? .05 : .045), dy = H * .03;
  let DH = H * (small ? .27 : .25);
  const ars = b.prints.map(p => +p.dataset.ar);
  // keep the docked fan inside half the stage width (70% on a phone)
  const fanW = h => ars.reduce((s, ar, j) => s + (j < m - 1 ? h * ar * .5 : h * ar), 0);
  const maxFan = W * (small ? .72 : .5);
  if (fanW(DH) > maxFan) DH *= maxFan / fanW(DH);
  let dockLeft = 14;
  b.prints.forEach((p, j) => {
    const ar = ars[j];
    let bw = BW, bh = bw / ar;
    if (bh > BH) { bh = BH; bw = bh * ar; }
    const off = j - (m - 1) / 2;
    const bx = (W - bw) / 2 + off * dx, by = (H - bh) / 2 + off * dy;
    const sh = DH, sw = sh * ar;
    const sx = dockLeft, sy = H - 14 - sh - (j % 2 ? 8 : 0);
    dockLeft += sw * .5;
    const w = L(bw, sw, e), h = L(bh, sh, e);
    const drop = (1 - a[j]) * H * .98;
    const x = L(bx, sx, e), y = L(by, sy, e) + drop;
    const r = L(ROT_BIG[j % 4], ROT_DOCK[j % 4], e) + (1 - a[j]) * 8;
    p.style.width = f2(w) + 'px';
    p.style.height = f2(h) + 'px';
    p.style.padding = f2(Math.max(4, Math.min(9, w * .028))) + 'px';
    p.style.transform = `translate(${f2(x)}px,${f2(y)}px) rotate(${f2(r)}deg)`;
    p.style.visibility = a[j] > .001 ? 'visible' : 'hidden';
    const tape = p.querySelector('.tape');
    if (tape) tape.style.opacity = j === m - 1 ? 1 : f2(1 - e);
  });
}

function mark(b, a, e) {
  const m = b.prints.length;
  let idx = 0;
  a.forEach((v, j) => { if (v > .5) idx = j; });
  if (e > .5) idx = m;
  if (idx === b.idx) return;
  b.idx = idx;
  b.trail.forEach((li, k) => { li.classList.toggle('on', k === idx); li.classList.toggle('seen', k < idx); });
  if (b.state && b.trail[idx]) { b.state.textContent = b.trail[idx].textContent; b.state.classList.toggle('fin', idx === m); }
}

function setActive(i) {
  if (i === cur) return;
  cur = i;
  builds.forEach((b, k) => b.el.classList.toggle('on', k === i));
  steps.forEach((s, k) => { s.classList.toggle('on', k === i); if (k === i) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current'); });
}

function render(b, t) {
  const { a, e } = timing(b.prints.length, t);
  b.el.style.setProperty('--e', f2(e));
  place(b, a, e);
  mark(b, a, e);
}

function update() {
  if (reduce) { builds.forEach(b => render(b, 1)); return; }
  const total = pin.offsetHeight - innerHeight;
  const p = Math.min(1, Math.max(0, -pin.getBoundingClientRect().top / total));
  const x = p * n, i = Math.min(n - 1, Math.floor(x)), t = Math.min(1, x - i);
  setActive(i);
  builds.forEach((b, k) => render(b, k < i ? 1 : k > i ? 0 : t));
  steps.forEach((s, k) => s.style.setProperty('--f', k < i ? 1 : k > i ? 0 : f2(Math.min(1, t / .9))));
}
steps.forEach((s, k) => s.addEventListener('click', () => {
  const top = pin.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + (pin.offsetHeight - innerHeight) * (k + .9) / n, behavior: 'smooth' });
}));
if (reduce) work.classList.add('static');

/* Hero loop with a pause/play control */
const loop = document.querySelector('.hero video');
const vidctl = document.querySelector('.vidctl');
if (loop && reduce) { loop.removeAttribute('autoplay'); loop.pause(); }
if (loop && vidctl) {
  const sync = () => {
    const paused = loop.paused;
    vidctl.setAttribute('aria-label', paused ? 'Play background video' : 'Pause background video');
    vidctl.querySelector('.i-pause').hidden = paused;
    vidctl.querySelector('.i-play').hidden = !paused;
  };
  vidctl.addEventListener('click', () => { if (loop.paused) loop.play().catch(() => {}); else loop.pause(); });
  loop.addEventListener('play', sync);
  loop.addEventListener('pause', sync);
  sync();
}

let queued = false;
const tick = () => { queued = false; update(); };
window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(tick); } }, { passive: true });
const ro = new ResizeObserver(() => requestAnimationFrame(update));
ro.observe(pin);
builds.forEach(b => ro.observe(b.stage));
update();
}
