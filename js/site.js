{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const f2 = v => v.toFixed(2);
const f4 = v => v.toFixed(4);

/* Pinned prototype-to-floor section.
   Scrolling picks a stage for each build (which shop photos are down, or the
   finished exhibit); CSS transitions play each change over about a second,
   so the motion runs at the same easy pace however fast you scroll.
   Sizes are set once per resize; changes touch only transforms. */
const work = document.getElementById('work');
const pin = document.getElementById('pin');
const builds = [...pin.querySelectorAll('.build')].map(el => ({
  el,
  stage: el.querySelector('.stage'),
  prints: [...el.querySelectorAll('.print')].map(p => ({ el: p, ar: +p.dataset.ar })),
  trail: [...el.querySelectorAll('.trail li')],
  state: el.querySelector('.state'),
  k: -1, W: 0, H: 0
}));
const steps = [...pin.querySelectorAll('.step')];
const n = builds.length;
let cur = -1;
pin.style.setProperty('--n', n);

const ROT_BIG = [-2.5, 2, -1.5, 2.5], ROT_DOCK = [-4, 3, -2, 4];

/* Stage k for a build with m prints at progress t (0..1):
   0..m-1 = that many extra prints down, m = finished.
   The finished photo gets the last ~30% of the build's scroll. */
function stageAt(m, t) {
  let k = 0;
  for (let j = 1; j <= m; j++) if (t >= (m > 1 ? j * .7 / m : .5)) k = j;
  return k;
}

/* Sizes and the three positions (off-stage, big, docked) for every print. */
function layout(b) {
  const W = b.stage.clientWidth, H = b.stage.clientHeight, m = b.prints.length;
  b.W = W; b.H = H;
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
    const x = W / 2 + off * dx - bw / 2, y = H / 2 + off * dy - bh / 2;
    const sh = DH, sw = sh * q.ar;
    const s = sh / bh;
    const dcx = dockLeft + sw / 2, dcy = H - 14 - sh / 2 - (j % 2 ? 8 : 0);
    dockLeft += sw * .5;
    const rb = ROT_BIG[j % 4], rd = ROT_DOCK[j % 4];
    q.big = `translate3d(${f2(x)}px,${f2(y)}px,0) rotate(${rb}deg)`;
    q.off = `translate3d(${f2(x)}px,${f2(y + H * 1.05)}px,0) rotate(${rb + 8}deg)`;
    q.dock = `translate3d(${f2(dcx - bw / 2)}px,${f2(dcy - bh / 2)}px,0) rotate(${rd}deg) scale(${f4(s)})`;
    q.el.style.width = f2(bw) + 'px';
    q.el.style.height = f2(bh) + 'px';
    q.el.style.padding = f2(Math.max(6, Math.min(10, bw * .02))) + 'px';
  });
}

function show(b, k) {
  const m = b.prints.length, fin = k === m;
  b.el.classList.toggle('fin', fin);
  b.prints.forEach((q, j) => {
    q.el.style.transitionDelay = fin ? (j * .07).toFixed(2) + 's' : '0s';
    q.el.style.transform = fin ? q.dock : j <= k ? q.big : q.off;
  });
  b.trail.forEach((li, i) => { li.classList.toggle('on', i === k); li.classList.toggle('seen', i < k); });
  if (b.state && b.trail[k]) { b.state.textContent = b.trail[k].textContent; b.state.classList.toggle('fin', fin); }
}

/* Jump straight to a stage with no animation (first paint, resize). */
function snap(b, k) {
  b.el.classList.add('nt');
  show(b, k);
  b.el.offsetWidth;
  requestAnimationFrame(() => b.el.classList.remove('nt'));
}

function setActive(i) {
  if (i === cur) return;
  cur = i;
  builds.forEach((b, k) => b.el.classList.toggle('on', k === i));
  steps.forEach((s, k) => { s.classList.toggle('on', k === i); if (k === i) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current'); });
}

let span = 1;
const measure = () => { span = Math.max(1, pin.offsetHeight - innerHeight); };
function progress() {
  const p = Math.min(1, Math.max(0, -pin.getBoundingClientRect().top / span));
  const x = p * n, i = Math.min(n - 1, Math.floor(x)), t = Math.min(1, x - i);
  return { i, t };
}
function update(instant) {
  if (reduce) { builds.forEach(b => { if (b.k !== b.prints.length) { b.k = b.prints.length; snap(b, b.k); } }); return; }
  const { i, t } = progress();
  setActive(i);
  builds.forEach((b, k) => {
    const target = k < i ? b.prints.length : k > i ? 0 : stageAt(b.prints.length, t);
    if (target === b.k && !instant) return;
    b.k = target;
    if (instant) snap(b, target); else show(b, target);
  });
  steps.forEach((s, k) => s.style.setProperty('--f', k < i ? 1 : k > i ? 0 : f4(Math.min(1, t / .9))));
}

steps.forEach((s, k) => s.addEventListener('click', () => {
  const top = pin.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + span * (k + .9) / n, behavior: 'smooth' });
}));

if (reduce) work.classList.add('static');
let queued = false;
window.addEventListener('scroll', () => {
  if (queued || reduce) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; update(false); });
}, { passive: true });
window.addEventListener('resize', measure, { passive: true });
function relayout() {
  builds.forEach(layout);
  measure();
  builds.forEach(b => { b.k = -1; });
  update(true);
}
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
    // SVG elements have no .hidden property, so toggle the attribute itself
    vidctl.querySelector('.i-pause').toggleAttribute('hidden', paused);
    vidctl.querySelector('.i-play').toggleAttribute('hidden', !paused);
  };
  vidctl.addEventListener('click', () => { if (loop.paused) loop.play().catch(() => {}); else loop.pause(); });
  loop.addEventListener('play', sync);
  loop.addEventListener('pause', sync);
  sync();
}
}
