{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const f2 = v => v.toFixed(2);
const f4 = v => v.toFixed(4);
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const L = (a, c, e) => a + (c - a) * e;

/* Pinned prototype-to-floor section.
   Each build: shop photos land one by one as taped prints, then the finished
   exhibit rises behind them and the prints dock as a fan in the corner.
   Smoothness: sizes are set once per resize; each frame only changes
   transforms and opacity, and the scroll position is eased toward its
   target so wheel clicks glide instead of jumping. */
const work = document.getElementById('work');
const pin = document.getElementById('pin');
const builds = [...pin.querySelectorAll('.build')].map(el => ({
  el,
  stage: el.querySelector('.stage'),
  reveal: el.querySelector('.reveal'),
  after: el.querySelector('.after'),
  prints: [...el.querySelectorAll('.print')].map(p => ({ el: p, tape: p.querySelector('.tape'), ar: +p.dataset.ar })),
  trail: [...el.querySelectorAll('.trail li')],
  state: el.querySelector('.state'),
  idx: -1, lastT: -1, W: 0, H: 0
}));
const steps = [...pin.querySelectorAll('.step')];
const n = builds.length;
let cur = -1;
pin.style.setProperty('--n', n);

const ROT_BIG = [-2.5, 2, -1.5, 2.5], ROT_DOCK = [-4, 3, -2, 4];

/* Timing inside one build, t in 0..1: print 0 is already down, the others
   arrive one after another, then the finished photo takes over. */
function timing(m, t) {
  const a = [1], k = m - 1;
  if (k > 0) {
    const dur = Math.min(.24, (.46 - .04 * (k - 1)) / k);
    for (let j = 1; j < m; j++) { const s = .04 + (j - 1) * (dur + .04); a.push(ss(s, s + dur, t)); }
    const e0 = .04 + k * (dur + .04) + .02;
    return { a, e: ss(e0, e0 + .3, t) };
  }
  return { a, e: ss(.25, .6, t) };
}

/* Sizes and the two resting positions (big, docked) for every print. */
function layout(b) {
  const W = b.stage.clientWidth, H = b.stage.clientHeight, m = b.prints.length;
  b.W = W; b.H = H; b.lastT = -1;
  if (!W || !H) return;
  const small = W < 560;
  const BW = W * (small ? .8 : .6), BH = H * (small ? .66 : .7);
  const dx = W * (small ? .05 : .045), dy = H * .03;
  let DH = H * (small ? .27 : .25);
  const fanW = h => b.prints.reduce((s, q, j) => s + (j < m - 1 ? h * q.ar * .5 : h * q.ar), 0);
  const maxFan = W * (small ? .72 : .5);
  if (fanW(DH) > maxFan) DH *= maxFan / fanW(DH);
  let dockLeft = 14;
  b.prints.forEach((q, j) => {
    let bw = BW, bh = bw / q.ar;
    if (bh > BH) { bh = BH; bw = bh * q.ar; }
    const off = j - (m - 1) / 2;
    q.bw = bw; q.bh = bh;
    q.cx = W / 2 + off * dx; q.cy = H / 2 + off * dy;
    const sh = DH, sw = sh * q.ar;
    q.dcx = dockLeft + sw / 2; q.dcy = H - 14 - sh / 2 - (j % 2 ? 8 : 0);
    q.ds = sh / bh;
    dockLeft += sw * .5;
    q.el.style.width = f2(bw) + 'px';
    q.el.style.height = f2(bh) + 'px';
    q.el.style.padding = f2(Math.max(6, Math.min(10, bw * .02))) + 'px';
  });
}

function place(b, a, e) {
  const H = b.H;
  b.reveal.style.transform = `translate3d(0,${f2((1 - e) * 100)}%,0)`;
  b.after.style.transform = `translate3d(0,${f2((e - 1) * 100)}%,0) scale(${f4(1.06 - e * .06)})`;
  b.prints.forEach((q, j) => {
    const s = L(1, q.ds, e);
    const x = L(q.cx, q.dcx, e) - q.bw / 2;
    const y = L(q.cy, q.dcy, e) - q.bh / 2 + (1 - a[j]) * H * 1.02;
    const r = L(ROT_BIG[j % 4], ROT_DOCK[j % 4], e) + (1 - a[j]) * 8;
    q.el.style.transform = `translate3d(${f2(x)}px,${f2(y)}px,0) rotate(${f2(r)}deg) scale(${f4(s)})`;
    q.el.style.visibility = a[j] > .001 ? 'visible' : 'hidden';
    if (q.tape) q.tape.style.opacity = f2(1 - ss(0, .5, e));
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
  if (!b.W) layout(b);
  if (t === b.lastT || !b.W) return;
  b.lastT = t;
  const { a, e } = timing(b.prints.length, t);
  place(b, a, e);
  mark(b, a, e);
}

function draw(p) {
  const x = p * n, i = Math.min(n - 1, Math.floor(x)), t = Math.min(1, x - i);
  setActive(i);
  builds.forEach((b, k) => render(b, k < i ? 1 : k > i ? 0 : t));
  steps.forEach((s, k) => s.style.setProperty('--f', k < i ? 1 : k > i ? 0 : f4(Math.min(1, t / .9))));
}

/* Eased scroll progress */
let target = 0, shown = 0, raf = 0, last = 0, span = 1;
const measure = () => { span = Math.max(1, pin.offsetHeight - innerHeight); };
const read = () => {
  const r = pin.getBoundingClientRect();
  return { p: Math.min(1, Math.max(0, -r.top / span)), away: r.bottom < -innerHeight || r.top > innerHeight * 2 };
};
function frame(now) {
  raf = 0;
  const dt = last ? Math.min(50, now - last) : 16;
  last = now;
  shown += (target - shown) * (1 - Math.exp(-dt / 140));
  if (Math.abs(target - shown) * span < .5) shown = target;
  draw(shown);
  if (shown !== target) raf = requestAnimationFrame(frame); else last = 0;
}
function onScroll() {
  const r = read();
  target = r.p;
  if (r.away) { shown = target; }
  if (!raf) raf = requestAnimationFrame(frame);
}

steps.forEach((s, k) => s.addEventListener('click', () => {
  const top = pin.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + span * (k + .9) / n, behavior: 'smooth' });
}));

if (reduce) {
  work.classList.add('static');
} else {
  window.addEventListener('scroll', onScroll, { passive: true });
}
function relayout() {
  builds.forEach(layout);
  if (reduce) { builds.forEach(b => render(b, 1)); return; }
  measure();
  target = shown = read().p;
  draw(shown);
}
window.addEventListener('resize', () => { measure(); onScroll(); }, { passive: true });
const ro = new ResizeObserver(() => requestAnimationFrame(relayout));
ro.observe(pin);
builds.forEach(b => ro.observe(b.stage));
relayout();

/* Load and decode the section's photos before it scrolls into view,
   so nothing decodes mid-animation. */
const imgs = [...pin.querySelectorAll('.stage img')];
const warm = () => imgs.forEach(img => { img.loading = 'eager'; if (img.decode) img.decode().catch(() => {}); });
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { warm(); io.disconnect(); } }, { rootMargin: '150% 0px' });
  io.observe(work);
} else warm();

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
}
