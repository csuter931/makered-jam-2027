{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Gear train: every centre sits on one grid; centre distance = module × (N1+N2) / 2 */
const gfig = document.getElementById('gfig');
const gsvg = gfig.querySelector('svg');
const PAL = ['#7BB0D4', '#FFFFFF', '#22ACA3', '#7BB0D4', '#FFFFFF', '#22ACA3'];
const MOTIF = [[24, 'h'], [36, 'u'], [12, 'h'], [24, 'h'], [36, 'd'], [24, 'h']];
const DRIVE = 1;
let gears = [];
const f2 = v => v.toFixed(2);
const circ = (x, y, R) => `M${f2(x + R)} ${f2(y)}a${f2(R)} ${f2(R)} 0 1 0 ${f2(-2 * R)} 0a${f2(R)} ${f2(R)} 0 1 0 ${f2(2 * R)} 0Z`;
function gearPath(N, m, holes) {
  const r = m * N / 2, ra = r + m, rr = r - 1.25 * m, hp = Math.PI / N;
  const P = (a, R) => `${f2(R * Math.cos(a))} ${f2(R * Math.sin(a))}`;
  let d = '';
  for (let k = 0; k < N; k++) {
    const a = k * 2 * hp;
    d += (k ? 'L' : 'M') + P(a - .62 * hp, rr) + 'L' + P(a - .3 * hp, ra) + `A${f2(ra)} ${f2(ra)} 0 0 1 ` + P(a + .3 * hp, ra) + 'L' + P(a + .62 * hp, rr) + `A${f2(rr)} ${f2(rr)} 0 0 1 ` + P(a + 1.38 * hp, rr);
  }
  d += 'Z' + circ(0, 0, Math.max(3, r * .13));
  if (holes && N >= 24) {
    const n = N >= 36 ? 6 : 5, ring = r * .56, hr = r * .17;
    for (let i = 0; i < n; i++) { const a = (i + .5) * 2 * Math.PI / n; d += circ(ring * Math.cos(a), ring * Math.sin(a), hr); }
  }
  return d;
}
function layoutGears() {
  const W = gfig.clientWidth, H = gfig.clientHeight;
  if (!W || !H) return;
  const g = W < 600 ? 16 : 24, m = g / 6, y0 = Math.round(H * .6 / g) * g, x0 = -2 * g;
  const list = [{ x: x0, y: y0, N: 36 }];
  let i = 0;
  while (list[list.length - 1].x < W + 4 * g) {
    const A = list[list.length - 1], [N, mv] = MOTIF[i++ % MOTIF.length];
    if (mv === 'h') list.push({ x: A.x + g * (A.N + N) / 12, y: A.y, N });
    else list.push({ x: A.x + 3 * g, y: A.y + (mv === 'u' ? -4 : 4) * g, N });
  }
  list[0].ph = 0;
  for (let k = 1; k < list.length; k++) {
    const A = list[k - 1], B = list[k], th = Math.atan2(B.y - A.y, B.x - A.x);
    const fA = ((((th - A.ph) / (2 * Math.PI / A.N)) % 1) + 1) % 1;
    B.ph = th + Math.PI - (.5 - fA) * 2 * Math.PI / B.N;
  }
  let s = `<defs><pattern id="peg" width="${g}" height="${g}" patternUnits="userSpaceOnUse" x="${x0 - g / 2}" y="${y0 - g / 2}"><circle cx="${g / 2}" cy="${g / 2}" r="${f2(Math.max(1.6, g * .09))}" fill="rgba(0,16,60,.5)"/></pattern></defs><rect width="100%" height="100%" fill="url(#peg)"/>`;
  list.forEach((G, k) => {
    const drive = k === DRIVE, kx = f2(m * G.N / 2 * .55);
    G.sign = (k - DRIVE) % 2 === 0 ? 1 : -1;
    G.ratio = list[DRIVE].N / G.N;
    const knob = drive ? `<circle cx="${kx}" cy="0" r="${f2(g * .34)}" fill="#00205B"/><circle cx="${kx}" cy="0" r="${f2(g * .17)}" fill="#FF9966"/>` : '';
    s += `<g transform="translate(${G.x} ${G.y})"><g class="rot"><path d="${gearPath(G.N, m, !drive)}" fill="${drive ? '#FF9966' : PAL[k % PAL.length]}" fill-rule="evenodd"/>${knob}</g></g>`;
  });
  gsvg.innerHTML = s;
  const rots = gsvg.querySelectorAll('.rot');
  list.forEach((G, k) => { G.el = rots[k]; });
  gears = list;
  spin();
}
function spin() {
  const A = reduce ? 0 : window.scrollY * .0045;
  for (const G of gears) G.el.setAttribute('transform', `rotate(${f2((G.ph + G.sign * A * G.ratio) * 180 / Math.PI)})`);
}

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

/* Hero loop and the Busy Board photo reel */
const loop = document.querySelector('.hero video');
if (loop && reduce) { loop.removeAttribute('autoplay'); loop.pause(); }
const reel = document.getElementById('reel');
document.querySelectorAll('.sbtn').forEach(b => b.addEventListener('click', () => {
  reel.scrollBy({ left: +b.dataset.dir * reel.clientWidth * .8, behavior: reduce ? 'auto' : 'smooth' });
}));
reel.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); reel.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * reel.clientWidth * .8, behavior: reduce ? 'auto' : 'smooth' }); }
});

let queued = false;
const tick = () => { queued = false; update(); spin(); };
window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(tick); } }, { passive: true });
const gro = new ResizeObserver(() => requestAnimationFrame(layoutGears));
gro.observe(gfig);
const pro = new ResizeObserver(() => requestAnimationFrame(update));
pro.observe(pin);
layoutGears();
update();
}
