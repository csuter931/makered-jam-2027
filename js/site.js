{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const f2 = v => v.toFixed(2);
const f4 = v => v.toFixed(4);

/* Pinned "What we built in 2026" section.
   Scrubbed: the scroll position drives every move continuously, so the
   photos travel only as far as you scroll and stop when you stop.
   Smooth: the shown position follows the real one on a soft spring
   (settles in about 0.4 s), so a mouse-wheel click glides instead of jumping.
   Not rushed: each build gets 1.7 screens of scroll; a print rises 40% of
   the stage height while it fades in, and the finished exhibit wipes up as
   the prints dock, so nothing moves much faster than the page itself.
   Between builds everything stays on the same grid: the finished build
   fades out while the next one's first photo rises in like the others,
   all tied to the scroll.
   Cheap: sizes are set once per resize; each frame touches only
   transform and opacity, and only on the build in view. */
const work = document.getElementById('work');
const pin = document.getElementById('pin');
const builds = [...pin.querySelectorAll('.build')].map(el => ({
  el,
  stage: el.querySelector('.stage'),
  reveal: el.querySelector('.reveal'),
  after: el.querySelector('.after'),
  prints: [...el.querySelectorAll('.print')].map(p => ({ el: p, tape: p.querySelector('.tape'), ar: +p.dataset.ar })),
  trail: [...el.querySelectorAll('.trail li')],
  text: [...el.querySelectorAll('.bhead,.bbody,.trail')],
  idx: -1, lastT: -1, lastK: '', W: 0, H: 0
}));
const steps = [...pin.querySelectorAll('.step')];
const n = builds.length;
let cur = -1;
pin.style.setProperty('--n', n);

const ROT_BIG = [-2.5, 2, -1.5, 2.5], ROT_DOCK = [-4, 3, -2, 4];
const clamp01 = x => Math.min(1, Math.max(0, x));
const lerp = (a, c, e) => a + (c - a) * e;
const easeOut = x => Math.sin(Math.PI * x / 2);         // ease-out sine: prints arriving
const easeInOut = x => (1 - Math.cos(Math.PI * x)) / 2; // ease-in-out sine: on-screen moves

/* Timeline inside one build, t in 0..1.
   0–.05 hold on the first print; the other prints arrive one after
   another (overlapping a little) by .48; .52–.92 the prints dock while the
   finished photo wipes up; .92–1 hold on the finished exhibit. */
const ARRIVE_A = .05, ARRIVE_B = .48, DOCK_A = .52, DOCK_B = .92;
function timing(m, t, a0 = 1) {
  const a = [a0], k = m - 1;
  if (k > 0) {
    const overlap = .15, dur = (ARRIVE_B - ARRIVE_A) / (k - (k - 1) * overlap);
    for (let j = 1; j < m; j++) {
      const s = ARRIVE_A + (j - 1) * dur * (1 - overlap);
      a.push(clamp01((t - s) / dur));
    }
  }
  return { a, e: easeInOut(clamp01((t - DOCK_A) / (DOCK_B - DOCK_A))) };
}

/* Sizes and the two resting positions (big, docked) for every print. */
function layout(b) {
  const W = b.stage.clientWidth, H = b.stage.clientHeight, m = b.prints.length;
  b.W = W; b.H = H; b.lastK = '';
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

/* fade: the build's photos and words fading out at a hand-off (1 = solid);
   words: its text fading in or out. */
function place(b, a, e, fade, words) {
  const H = b.H;
  b.reveal.style.opacity = f2(fade);
  b.text.forEach(el => { el.style.opacity = f2(words); });
  b.reveal.style.transform = `translate3d(0,${f2((1 - e) * 100)}%,0)`;
  b.after.style.transform = `translate3d(0,${f2((e - 1) * 100)}%,0) scale(${f4(1.06 - e * .06)})`;
  const tape = f2(1 - clamp01(e / .4));
  b.prints.forEach((q, j) => {
    const u = easeOut(a[j]), rise = 1 - u;
    const s = lerp(1, q.ds, e) * (1 + rise * .04);
    const x = lerp(q.cx, q.dcx, e) - q.bw / 2;
    const y = lerp(q.cy, q.dcy, e) - q.bh / 2 + rise * H * .4;
    const r = lerp(ROT_BIG[j % 4], ROT_DOCK[j % 4], e) + rise * 7;
    q.el.style.transform = `translate3d(${f2(x)}px,${f2(y)}px,0) rotate(${f2(r)}deg) scale(${f4(s)})`;
    q.el.style.opacity = f2(clamp01(a[j] / .45) * fade);
    q.el.style.visibility = a[j] > 0 ? 'visible' : 'hidden';
    if (q.tape) q.tape.style.opacity = tape;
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
}

function setActive(i) {
  if (i === cur) return;
  cur = i;
  steps.forEach((s, k) => { s.classList.toggle('on', k === i); if (k === i) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current'); });
}

function render(b, t, fade = 1, words = 1, a0 = 1) {
  if (!b.W) layout(b);
  if (!b.W) return;
  const key = t + '|' + fade + '|' + words + '|' + a0;
  if (key === b.lastK) return;
  b.lastK = key;
  const { a, e } = timing(b.prints.length, t, a0);
  place(b, a, e, fade, words);
  mark(b, a, e);
}

/* Scroll geometry, in pixels: each build plays over SEG of scroll, then a
   hand-off of HAND to the next. The pin's height is set from these so the
   section ends exactly when the last build is finished. */
const PER_BUILD = 1.7, PER_HAND = .7;
const sticky = pin.querySelector('.sticky');
let SEG = 1, HAND = 1, span = 1;
function measure() {
  const vh = sticky.clientHeight || innerHeight;
  SEG = PER_BUILD * vh;
  HAND = PER_HAND * vh;
  span = n * SEG + (n - 1) * HAND;
  const h = Math.round(span + vh) + 'px';
  if (pin.style.height !== h) pin.style.height = h;
}

const smooth = (a, c, x) => { const v = clamp01((x - a) / (c - a)); return v * v * (3 - 2 * v); };
const fills = steps.map(() => -1), vis = builds.map(() => null), top_ = builds.map(() => null);
function setVis(j, on, over) {
  if (on !== vis[j]) { vis[j] = on; builds[j].el.classList.toggle('on', on); }
  if (over !== top_[j]) { top_[j] = over; builds[j].el.classList.toggle('out', over); }
}
/* Hand-off, u in 0..1: the finished build's photos and words fade out
   (0–60%), the next build's words fade in (40–100%) and its first photo
   rises in (35–100%). The outgoing build sits on top with a clear stage,
   so the grid underneath never changes. */
function draw(s) {
  const P = SEG + HAND;
  const k = Math.min(n - 1, Math.max(0, Math.floor(s / P)));
  const w = s - k * P;
  const hand = k < n - 1 && w > SEG;
  const u = hand ? clamp01((w - SEG) / HAND) : 0;
  const t = hand ? 1 : clamp01(w / SEG);
  builds.forEach((b, j) => {
    if (j === k) {
      const out = hand ? 1 - smooth(0, .6, u) : 1;
      render(b, t, out, out);
      setVis(j, true, hand);
    } else if (hand && j === k + 1) {
      render(b, 0, 1, smooth(.4, 1, u), clamp01((u - .35) / .65));
      setVis(j, true, false);
    } else {
      render(b, j < k ? 1 : 0);
      setVis(j, false, false);
    }
  });
  setActive(hand && u > .5 ? k + 1 : k);
  steps.forEach((st, j) => {
    const f = j < k ? 1 : j > k ? 0 : hand ? 1 : +f4(Math.min(1, t / DOCK_B));
    if (f !== fills[j]) { fills[j] = f; st.style.setProperty('--f', f); }
  });
}

/* Eased scroll position: the shown position follows the real one like a
   critically damped spring, so a wheel click gathers speed and settles
   smoothly instead of lurching. Exact per-frame solution, so it behaves
   the same at 30, 60 or 120 frames a second. */
const OMEGA = 11;
let target = 0, shown = 0, vel = 0, raf = 0, last = 0, jump = false;
const read = () => {
  const r = pin.getBoundingClientRect();
  return { s: Math.min(span, Math.max(0, -r.top)), away: r.bottom < -innerHeight || r.top > innerHeight * 2 };
};
function frame(now) {
  raf = 0;
  const dt = last ? Math.min(.064, (now - last) / 1000) : 1 / 60;
  last = now;
  const d = shown - target, e = Math.exp(-OMEGA * dt), c = vel + OMEGA * d;
  shown = target + (d + c * dt) * e;
  vel = (vel - OMEGA * c * dt) * e;
  if (Math.abs(shown - target) < .3 && Math.abs(vel) < 6) { shown = target; vel = 0; }
  draw(Math.min(span, Math.max(0, shown)));
  if (shown !== target) raf = requestAnimationFrame(frame); else last = 0;
}
function onScroll() {
  const r = read();
  target = r.s;
  if (r.away || jump) { shown = target; vel = 0; jump = false; }
  if (!raf) raf = requestAnimationFrame(frame);
}

/* Step buttons jump straight to that build, finished, rather than
   racing every photo past on the way. */
steps.forEach((st, k) => st.addEventListener('click', () => {
  const top = pin.getBoundingClientRect().top + window.scrollY;
  jump = true;
  window.scrollTo({ top: Math.round(top + k * (SEG + HAND) + SEG * .96), behavior: 'instant' });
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
  target = shown = read().s; vel = 0;
  draw(shown);
}
const ro = new ResizeObserver(() => requestAnimationFrame(relayout));
ro.observe(sticky);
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
