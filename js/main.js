const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Hand-drawn arrows ----------
   <span data-arrow="name"> becomes an SVG. A solid path inside a mask is
   "drawn" by CSS, which uncovers the dashed line underneath it. */
const ARROWS = {
  squiggle: { box: '0 0 176 112', line: 'M6 4C6 42 20 62 50 60C84 58 100 32 134 40C158 46 164 68 157 94', head: 'M145 82L153 104L172 94', dash: '9 9', w: 4.5 },
  loop: { box: '0 0 216 184', line: 'M4 12C20 2 42 14 42 38C42 60 24 70 12 58C0 42 14 18 50 18C110 18 180 90 196 162', head: 'M184 158L198 182L208 154L197 162Z', fill: 1, dash: '5 4', w: 2 },
  swoop: { box: '0 0 244 104', line: 'M4 16C6 38 34 46 50 36C70 24 62 2 44 4C26 8 26 36 46 58C86 100 170 100 220 80', head: 'M212 70L240 68L222 92L221 80Z', fill: 1, dash: '5 4', w: 2 },
  curl: { box: '0 0 176 180', line: 'M164 4C174 22 160 46 138 42C120 38 114 18 130 12C150 8 164 40 150 76C130 126 70 158 22 164', head: 'M30 152L4 166L32 176L24 164Z', fill: 1, dash: '5 4', w: 2 },
  dots: { box: '0 0 130 222', line: 'M18 214C-8 170 8 112 52 106C96 102 104 146 72 154C40 160 22 126 36 92C44 66 60 46 88 30', head: 'M78 4L124 8L102 46Z', fill: 1, dash: '0 13', w: 7 },
};
$$('[data-arrow]').forEach((el, i) => {
  const a = ARROWS[el.dataset.arrow];
  const stroke = 'fill="none" stroke-linecap="round" stroke-linejoin="round"';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<svg viewBox="${a.box}">
    <mask id="arrow${i}" maskUnits="userSpaceOnUse" x="-10" y="-10" width="270" height="250"><path class="arrow__reveal" pathLength="1" d="${a.line}" ${stroke} stroke="#fff" stroke-width="${a.w + 6}"/></mask>
    <path mask="url(#arrow${i})" d="${a.line}" ${stroke} stroke="currentColor" stroke-width="${a.w}" stroke-dasharray="${a.dash}"/>
    <path class="arrow__head" d="${a.head}" ${a.fill ? 'fill="currentColor"' : `${stroke} stroke="currentColor" stroke-width="${a.w}"`}/></svg>`;
});

/* ---------- Reveal once on scroll (CSS does the animating) ---------- */
$$('.list').forEach(ul => $$('li', ul).forEach((li, i) => li.style.setProperty('--i', i)));
const seen = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  seen.unobserve(e.target);
}), { rootMargin: '0px 0px -12% 0px' });
$$('.arrow, .list, .shot').forEach(el => seen.observe(el));

/* .write is fully clipped until revealed, so watch its parent instead */
const written = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  $$(':scope > .write', e.target).forEach(el => el.classList.add('in'));
  written.unobserve(e.target);
}), { rootMargin: '0px 0px -10% 0px' });
$$('.write').forEach(el => written.observe(el.parentElement));

/* ---------- Cover: glow follows the pointer, pauses off-screen ---------- */
const cover = document.querySelector('.cover');
const dock = document.querySelector('.dock');
if (matchMedia('(hover: hover)').matches && !calm.matches) {
  let frame;
  cover.addEventListener('pointermove', e => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      cover.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3));
      cover.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3));
    });
  });
}
new IntersectionObserver(([e]) => cover.classList.toggle('idle', !e.isIntersecting)).observe(cover);

/* ---------- Dock: appears after the cover, marks the current section ---------- */
new IntersectionObserver(([e]) =>
  dock.classList.toggle('show', e.isIntersecting),
{ rootMargin: '999999px 0px -50% 0px' }) // huge top margin: stays "visible" once scrolled past
  .observe(document.querySelector('#about'));

const links = $$('a', dock);
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  // sections without their own link (1-5) belong to "Work"
  const id = links.some(a => a.hash === '#' + e.target.id) ? e.target.id : 'contents';
  links.forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + id));
}), { rootMargin: '-50% 0px -50% 0px' });
$$('.hero, main > section, footer').forEach(s => spy.observe(s));

/* ---------- Caption card: like and save toggles ---------- */
$$('.caption button').forEach(b => b.addEventListener('click', () =>
  b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')));

/* ---------- Posters slide through the phone ---------- */
const track = document.querySelector('.reel__track');
const posts = $$('.post', track);
const steps = $$('.reel__nav button');
const pitch = () => posts[1].offsetLeft - posts[0].offsetLeft;
const current = () => Math.round(track.scrollLeft / pitch());
const sync = () => {
  steps[0].disabled = current() <= 0;
  steps[1].disabled = current() >= posts.length - 1;
};
steps.forEach(b => b.addEventListener('click', () =>
  track.scrollTo({ left: (current() + +b.dataset.step) * pitch(), behavior: calm.matches ? 'auto' : 'smooth' })));
track.addEventListener('scroll', sync, { passive: true });
track.scrollLeft = pitch(); // start with the second poster in the phone, as in the design
sync();
