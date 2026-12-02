{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const f2 = v => v.toFixed(2);

/* Pinned prototype-to-floor section */
const work = document.getElementById('work');
const pin = document.getElementById('pin');
const builds = [...pin.querySelectorAll('.build')];
const steps = [...pin.querySelectorAll('.step')];
const n = builds.length;
let cur = -1;
pin.style.setProperty('--n', n);
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function place(b, e) {
  const st = b.querySelector('.stage'), pr = b.querySelector('.print');
  const W = st.clientWidth, H = st.clientHeight, ar = +pr.dataset.ar;
  if (!W || !H) return;
  let lh = H * .8, lw = lh * ar;
  if (lw > W * .8) { lw = W * .8; lh = lw / ar; }
  let sh = H * (W < 520 ? .4 : .36), sw = sh * ar;
  if (sw > W * .44) { sw = W * .44; sh = sw / ar; }
  const L = (a, c) => a + (c - a) * e;
  pr.style.left = f2(L((W - lw) / 2, 16)) + 'px';
  pr.style.top = f2(L((H - lh) / 2, H - 16 - sh)) + 'px';
  pr.style.width = f2(L(lw, sw)) + 'px';
  pr.style.height = f2(L(lh, sh)) + 'px';
  pr.style.transform = `rotate(${f2(-2.5 * e)}deg)`;
}
function setActive(i) {
  if (i === cur) return;
  cur = i;
  builds.forEach((b, k) => b.classList.toggle('on', k === i));
  steps.forEach((s, k) => { s.classList.toggle('on', k === i); if (k === i) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current'); });
}
function update() {
  if (reduce) { builds.forEach(b => { b.style.setProperty('--e', 1); b.classList.add('done'); place(b, 1); }); return; }
  const total = pin.offsetHeight - innerHeight;
  const p = Math.min(1, Math.max(0, -pin.getBoundingClientRect().top / total));
  const x = p * n, i = Math.min(n - 1, Math.floor(x)), t = x - i;
  setActive(i);
  builds.forEach((b, k) => { const e = k < i ? 1 : k > i ? 0 : ss(.22, .7, t); b.style.setProperty('--e', f2(e)); b.classList.toggle('done', e > .5); place(b, e); });
  steps.forEach((s, k) => s.style.setProperty('--f', k < i ? 1 : k > i ? 0 : f2(Math.min(1, t / .9))));
}
steps.forEach((s, k) => s.addEventListener('click', () => {
  const top = pin.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + (pin.offsetHeight - innerHeight) * (k + .8) / n, behavior: 'smooth' });
}));
if (reduce) work.classList.add('static');

/* Hero loop with a pause/play control, and the install-day photo reel */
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
const reel = document.getElementById('reel');
document.querySelectorAll('.sbtn').forEach(b => b.addEventListener('click', () => {
  reel.scrollBy({ left: +b.dataset.dir * reel.clientWidth * .8, behavior: reduce ? 'auto' : 'smooth' });
}));
reel.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); reel.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * reel.clientWidth * .8, behavior: reduce ? 'auto' : 'smooth' }); }
});

let queued = false;
const tick = () => { queued = false; update(); };
window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(tick); } }, { passive: true });
const pro = new ResizeObserver(() => requestAnimationFrame(update));
pro.observe(pin);
update();
}
