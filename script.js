/* =========================================================
   FORME OPTICAL — script.js
   CONFIG: fill these in to turn the request hand-off on.
   Leave a value as '' and the page shows a clear placeholder
   instead of inventing details.
   ========================================================= */
const CONFIG = {
  shopName: 'FORME Optical',
  whatsappNumber: '',   // international format, digits only, e.g. '447700900123' — turns on WhatsApp
  whatsappDisplay: '',  // shown in the footer, e.g. '+44 7700 900123'
  contactEmail: '',     // turns on the email hand-off and shows in the footer
  address: '',          // footer only
  hours: '',            // footer only — never invented
  instagram: ''         // e.g. '@formeoptical'
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const img = (key, w = 1200) => `assets/img/${key}-${w}.webp`;
const srcset = key => `${img(key, 600)} 600w, ${img(key, 1200)} 1200w`;

/* ---------- content ---------- */
const COLOURS = {
  black: { name: 'Black', hex: '#1d1d1b', family: 'Black' },
  ink: { name: 'Matte Ink', hex: '#2b2e33', family: 'Black' },
  tortoise: { name: 'Tortoise', hex: '#6b3f22', family: 'Tortoise', pattern: true },
  honey: { name: 'Honey Tortoise', hex: '#b9833f', family: 'Tortoise', pattern: true },
  rose: { name: 'Rose Tortoise', hex: '#c58f7e', family: 'Tortoise', pattern: true },
  silver: { name: 'Silver', hex: '#a9aeb0', family: 'Silver' },
  gunmetal: { name: 'Gunmetal', hex: '#55585a', family: 'Silver' },
  gold: { name: 'Gold', hex: '#b8924f', family: 'Gold' },
  crystal: { name: 'Crystal', hex: '#c9d0d0', family: 'Transparent', clear: true },
  smoke: { name: 'Smoke Crystal', hex: '#8d9291', family: 'Transparent', clear: true },
  olive: { name: 'Olive', hex: '#6f7461', family: 'Black' },
  bone: { name: 'Bone', hex: '#e6ddcc', family: 'Transparent' }
};

const PRODUCTS = [
  { id: 'atelier', name: 'The Atelier', img: 'p-atelier', h: 1656, cat: 'Optical', shape: 'Square', material: 'Metal', style: 'Minimal', colours: ['silver', 'gold', 'gunmetal'], layout: 'w5',
    desc: 'A slim metal optical frame with a softly geometric lens. Barely-there, but never anonymous.',
    alt: 'Thin silver metal optical frames with geometric lenses on a pale grey surface' },
  { id: 'forma', name: 'The Forma', img: 'p-mist', h: 937, cat: 'Optical', shape: 'Oval', material: 'Acetate', style: 'Contemporary', colours: ['smoke', 'crystal', 'black'], layout: 'w7',
    desc: 'A sculptural acetate frame in smoked crystal — softened lines, quietly architectural.',
    alt: 'Translucent grey acetate optical frames with softly rounded lenses against a pale blue backdrop' },
  { id: 'sol', name: 'The Sol', img: 'p-sol', h: 800, cat: 'Sunglasses', shape: 'Round', material: 'Acetate', style: 'Classic', colours: ['tortoise', 'black', 'honey'], layout: '',
    desc: 'Contemporary round sunglasses in warm acetate with dark lenses. Made for long lunches.',
    alt: 'Round tortoiseshell sunglasses with dark lenses on a white table' },
  { id: 'archive', name: 'The Archive', img: 'p-archive', h: 900, cat: 'Optical', shape: 'Round', material: 'Metal', style: 'Classic', colours: ['black', 'gold', 'silver'], layout: '',
    desc: 'A timeless round frame in fine wire. The shape that never quite goes away.',
    alt: 'Thin black round wire-frame glasses on a white surface' },
  { id: 'axis', name: 'The Axis', img: 'p-axis', h: 1500, cat: 'Optical', shape: 'Square', material: 'Acetate', style: 'Bold', colours: ['crystal', 'smoke', 'black'], layout: '',
    desc: 'A geometric statement frame in crystal acetate. Clear material, strong lines.',
    alt: 'Clear crystal acetate frames with angular, square lenses on a white surface' },
  { id: 'line', name: 'The Line', img: 'p-line', h: 800, cat: 'Optical', shape: 'Oval', material: 'Mixed', style: 'Minimal', colours: ['gold', 'silver'], layout: 'w6',
    desc: 'A minimal titanium-inspired frame: a thin acetate brow over fine gold temples.',
    alt: 'Fine oval frames with a dark upper rim and thin gold metal temples on white' },
  { id: 'vela', name: 'The Vela', img: 'p-vela', h: 1200, cat: 'Sunglasses', shape: 'Cat-eye', material: 'Mixed', style: 'Contemporary', colours: ['gold', 'bone', 'black'], layout: 'w6',
    desc: 'A lifted cat-eye in pale acetate and metal, with soft gradient lenses.',
    alt: 'Cream and gold cat-eye sunglasses with gradient lenses on a white surface' },
  { id: 'meridian', name: 'The Meridian', img: 'p-meridian', h: 1800, cat: 'Optical', shape: 'Round', material: 'Acetate', style: 'Classic', colours: ['rose', 'tortoise', 'honey'], layout: 'w5',
    desc: 'A softened round frame in rose tortoise. Warm, light and easy to live with.',
    alt: 'Rose-toned tortoiseshell round optical frames on a pale background' },
  { id: 'studio', name: 'The Studio', img: 'p-studio', h: 801, cat: 'Optical', shape: 'Oval', material: 'Acetate', style: 'Minimal', colours: ['black', 'ink', 'tortoise'], layout: 'w7',
    desc: 'A softened panto shape in black acetate — for long days at the desk and evenings after.',
    alt: 'Black acetate optical frames with softly rounded lenses casting a shadow on a white surface' },
  { id: 'terra', name: 'The Terra', img: 'p-terra', h: 900, cat: 'Sunglasses', shape: 'Aviator', material: 'Metal', style: 'Classic', colours: ['gold', 'silver'], layout: '',
    desc: 'A metal aviator with a double bridge and warm brown lenses.',
    alt: 'Gold metal aviator sunglasses with brown lenses on a pale yellow background' },
  { id: 'plinth', name: 'The Plinth', img: 'p-plinth', h: 672, cat: 'Optical', shape: 'Rectangle', material: 'Acetate', style: 'Bold', colours: ['black', 'olive'], layout: '',
    desc: 'A heavy, confident rectangle with textured temples. For people who like to be noticed.',
    alt: 'Bold black rectangular frames with textured temples on a white surface' },
  { id: 'dot', name: 'The Dot', img: 'p-dot', h: 675, cat: 'Optical', shape: 'Round', material: 'Acetate', style: 'Bold', colours: ['black', 'tortoise', 'crystal'], layout: '',
    desc: 'A small, thick-rimmed round frame — graphic, a little playful.',
    alt: 'Small round black acetate frames on a soft beige surface' }
];

const COLLECTIONS = [
  { name: 'Optical Frames', img: 'c-optical', h: 940, filter: { cat: ['Optical'] }, count: 'Everyday',
    desc: 'Everyday frames with quiet confidence — considered proportions that work from the first coffee to the last meeting.',
    alt: 'Black acetate optical frames with faceted lenses against a blue backdrop' },
  { name: 'Sunglasses', img: 'c-sun', h: 800, filter: { cat: ['Sunglasses'] }, count: 'Sun',
    desc: 'Cat-eyes, rounds and aviators in acetate and metal. Shade with a point of view.',
    alt: 'Translucent cat-eye sunglasses lying on rough grey concrete' },
  { name: 'Minimal Frames', img: 'c-minimal', h: 800, filter: { style: ['Minimal'] }, count: 'Quiet',
    desc: 'Fine lines and light materials for people who want the frame to whisper.',
    alt: 'Fine gold metal frames with geometric lenses standing on a white surface' },
  { name: 'Bold Statement', img: 'c-statement', h: 1800, filter: { style: ['Bold'] }, count: 'Loud',
    desc: 'Thick rims, strong geometry and colour. Frames that arrive before you do.',
    alt: 'A woman with a shaved head and gold earrings wearing angular mint-green sunglasses' },
  { name: 'Classic Acetate', img: 'c-acetate', h: 800, filter: { material: ['Acetate'], style: ['Classic'] }, count: 'Warm',
    desc: 'Tortoise, honey and black — the enduring shapes, done with care.',
    alt: 'Tortoiseshell acetate glasses with rounded lenses on a white surface' },
  { name: 'Lightweight Metal', img: 'c-metal', h: 800, filter: { material: ['Metal'] }, count: 'Light',
    desc: 'Fine wire, polished and brushed finishes. Structure without weight.',
    alt: 'Round metal-rimmed glasses resting on a dark table in warm, low light' },
  { name: 'Contemporary Unisex', img: 'c-unisex', h: 1500, filter: { style: ['Contemporary'] }, count: 'Shared',
    desc: 'Shapes that belong to whoever wears them. Designed for faces, not categories.',
    alt: 'A woman and a man, one behind the other, both wearing clear and black optical frames' }
];

const FILTERS = [
  { key: 'cat', label: 'Type', options: ['Optical', 'Sunglasses'] },
  { key: 'shape', label: 'Frame shape', options: ['Round', 'Square', 'Rectangle', 'Oval', 'Cat-eye', 'Aviator'] },
  { key: 'style', label: 'Style', options: ['Minimal', 'Classic', 'Bold', 'Contemporary'] },
  { key: 'material', label: 'Material', options: ['Acetate', 'Metal', 'Mixed'] },
  { key: 'colour', label: 'Colour', options: ['Black', 'Tortoise', 'Silver', 'Gold', 'Transparent'] }
];
const SWATCH = { Black: '#1d1d1b', Tortoise: 'radial-gradient(circle at 30% 30%,#c58b4a,#5a321a 70%)', Silver: 'linear-gradient(135deg,#e4e6e5,#9da1a3)', Gold: 'linear-gradient(135deg,#e2c68c,#a77d3c)', Transparent: 'linear-gradient(135deg,#fff,#d8dede)' };

const FACES = [
  { id: 'round', name: 'Round', head: 'Add a little structure.', try: ['Square', 'Rectangle', 'Cat-eye'], frame: 'Rectangle',
    text: 'Faces with soft curves and similar width and length are often balanced by frames with some angle — a squared or rectangular line adds contrast. Round frames can look great too if that’s what you love.' },
  { id: 'oval', name: 'Oval', head: 'Most proportions are open to you.', try: ['Square', 'Aviator', 'Round', 'Oval'], frame: 'Square',
    text: 'Balanced proportions tend to suit a wide range of shapes. A frame roughly as wide as the broadest part of the face is a sensible starting point — then experiment.' },
  { id: 'square', name: 'Square', head: 'Soften the angles — or lean in.', try: ['Round', 'Oval', 'Aviator'], frame: 'Round',
    text: 'A strong jaw and broad forehead are often softened by round or oval frames. Equally, a bold square frame can be a deliberate, confident match.' },
  { id: 'heart', name: 'Heart', head: 'Balance a wider brow.', try: ['Oval', 'Round', 'Aviator'], frame: 'Aviator',
    text: 'Where the forehead is wider than the chin, lighter frames or shapes with a little more width lower down can feel balanced. Rimless and fine metal frames are worth trying.' },
  { id: 'diamond', name: 'Diamond', head: 'Frame the cheekbones.', try: ['Cat-eye', 'Oval', 'Rectangle'], frame: 'Cat-eye',
    text: 'With wide cheekbones and a narrower brow and chin, cat-eye and softly curved top lines often draw attention upward — but your preference matters most.' }
];

const REQUEST_TYPES = [
  { v: 'Frame styling consultation', d: 'Explore frames with a stylist' },
  { v: 'Eyewear fitting', d: 'Check fit and adjust frames' },
  { v: 'Prescription lens enquiry', d: 'Ask about lens options' },
  { v: 'Sunglasses consultation', d: 'Find the right shade' },
  { v: 'Existing-frame lens replacement enquiry', d: 'New lenses, frame you love' },
  { v: 'General optical shop enquiry', d: 'Anything else' }
];
const TIMES = ['09:00 AM', '10:30 AM', '12:00 PM', '02:00 PM', '03:30 PM', '05:00 PM'];

/* ---------- utilities ---------- */
let toastTimer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const productById = id => PRODUCTS.find(p => p.id === id);
const primaryFamily = p => COLOURS[p.colours[0]].family;

/* ---------- header / nav ---------- */
const header = $('.site-header');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 24);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const menuBtn = $('#menu-btn'), nav = $('#main-nav');
function setMenu(open) { menuBtn.setAttribute('aria-expanded', open); nav.classList.toggle('open', open); }
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
$$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });

/* ---------- hero + reveals ---------- */
$$('.draw').forEach(p => p.setAttribute('pathLength', '1'));
const markLoaded = () => document.body.classList.add('is-loaded');
requestAnimationFrame(() => requestAnimationFrame(markLoaded));
setTimeout(markLoaded, 150); // fallback if frames are throttled (background tabs)
const io = 'IntersectionObserver' in window && !reduceMotion ? new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { rootMargin: '0px 0px -8% 0px', threshold: .08 }) : null;
function observe(els) { els.forEach(el => io ? io.observe(el) : el.classList.add('in')); }
observe($$('.reveal, .reveal-img'));

/* ---------- A. collections ---------- */
let activeCol = 0;
const colIndex = $('#col-index');
colIndex.innerHTML = COLLECTIONS.map((c, i) => `<li><button class="col-row" type="button" aria-pressed="${i === 0}" data-i="${i}"><span class="n">${String(i + 1).padStart(2, '0')}</span><span class="t">${c.name}</span><span class="c">${c.count}</span></button></li>`).join('');
function setCollection(i) {
  if (i === activeCol) return;
  activeCol = i; const c = COLLECTIONS[i];
  $$('.col-row').forEach(b => b.setAttribute('aria-pressed', b.dataset.i == i));
  const im = $('#col-img');
  im.classList.add('swap');
  setTimeout(() => {
    im.srcset = srcset(c.img); im.src = img(c.img); im.alt = c.alt; im.height = c.h;
    const done = () => im.classList.remove('swap');
    im.complete ? done() : im.addEventListener('load', done, { once: true });
  }, reduceMotion ? 0 : 220);
  $('#col-num').textContent = String(i + 1).padStart(2, '0');
  $('#col-name').textContent = c.name; $('#col-desc').textContent = c.desc;
}
$('#col-img').alt = COLLECTIONS[0].alt;
colIndex.addEventListener('click', e => { const b = e.target.closest('.col-row'); if (b) setCollection(+b.dataset.i); });
colIndex.addEventListener('mouseover', e => { const b = e.target.closest('.col-row'); if (b && matchMedia('(hover:hover)').matches) setCollection(+b.dataset.i); });
colIndex.addEventListener('focusin', e => { const b = e.target.closest('.col-row'); if (b) setCollection(+b.dataset.i); });
// preload collection images once the section approaches
new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { COLLECTIONS.forEach(c => { const i = new Image(); i.src = img(c.img, innerWidth < 700 ? 600 : 1200); }); o.disconnect(); } }, { rootMargin: '600px' }).observe($('#collections'));
$('#col-explore').addEventListener('click', () => {
  const c = COLLECTIONS[activeCol];
  resetFilters(false);
  Object.entries(c.filter).forEach(([k, vals]) => vals.forEach(v => state[k].add(v)));
  syncChips(); renderResults();
  $('#finder').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  toast(`Showing frames from ${c.name}`);
});

/* ---------- B. signature frames ---------- */
$('#frame-grid').innerHTML = PRODUCTS.map((p, i) => `
  <button class="fcard ${p.layout} reveal" type="button" data-id="${p.id}" aria-label="View ${p.name} — ${p.cat}, ${p.shape}, ${p.material}">
    <span class="fcard-img"><img src="${img(p.img)}" srcset="${srcset(p.img)}" sizes="(max-width:600px) 92vw, (max-width:860px) 46vw, ${p.layout === 'w7' ? '56vw' : p.layout === 'w6' ? '48vw' : p.layout === 'w5' ? '40vw' : '32vw'}" width="1200" height="${p.h}" alt="${esc(p.alt)}" loading="lazy">
      <span class="fcard-tag">${p.cat}</span></span>
    <span class="fcard-body">
      <span class="fcard-n">N°${String(i + 1).padStart(2, '0')}</span>
      <span class="fcard-name">${p.name}</span>
      <span class="fcard-view" aria-hidden="true">View →</span>
      <span class="fcard-meta">${p.material} · ${p.shape} · ${COLOURS[p.colours[0]].name}</span>
    </span>
  </button>`).join('');
observe($$('#frame-grid .reveal'));
$('#frame-grid').addEventListener('click', e => { const c = e.target.closest('.fcard'); if (c) openProduct(c.dataset.id); });

/* ---------- C. frame finder ---------- */
const state = Object.fromEntries(FILTERS.map(f => [f.key, new Set()]));
const SHAPE_ICON = s => `<svg viewBox="0 0 48 24" aria-hidden="true">${lensPair(s, 48, 24, 2.5)}</svg>`;
$('#filter-groups').innerHTML = FILTERS.map(f => `
  <fieldset class="fgroup"><legend>${f.label}</legend><div class="chips">
  ${f.options.map(o => `<button type="button" class="chip ${f.key === 'shape' ? 'chip-shape' : ''}" data-k="${f.key}" data-v="${o}" aria-pressed="false">${f.key === 'colour' ? `<span class="sw" style="background:${SWATCH[o]}"></span>` : ''}${f.key === 'shape' ? SHAPE_ICON(o) : ''}${o}</button>`).join('')}
  </div></fieldset>`).join('');
$('#filters').addEventListener('click', e => {
  const c = e.target.closest('.chip'); if (!c) return;
  const set = state[c.dataset.k]; set.has(c.dataset.v) ? set.delete(c.dataset.v) : set.add(c.dataset.v);
  syncChips(); renderResults();
});
function syncChips() { $$('.chip').forEach(c => c.setAttribute('aria-pressed', state[c.dataset.k].has(c.dataset.v))); }
function matches(p) {
  return (!state.cat.size || state.cat.has(p.cat)) && (!state.shape.size || state.shape.has(p.shape)) &&
    (!state.style.size || state.style.has(p.style)) && (!state.material.size || state.material.has(p.material)) &&
    (!state.colour.size || state.colour.has(primaryFamily(p)));
}
function renderResults() {
  const list = PRODUCTS.filter(matches);
  const active = FILTERS.flatMap(f => [...state[f.key]]);
  $('#results-count').textContent = `${list.length} frame${list.length === 1 ? '' : 's'}${active.length ? (list.length === 1 ? ' matches' : ' match') : ''}`;
  $('#active-filters').textContent = active.length ? active.join(' · ') : 'Showing all frames';
  $('#result-grid').innerHTML = list.map(p => `<li><button class="rcard" type="button" data-id="${p.id}" aria-label="View ${p.name}">
    <img src="${img(p.img, 600)}" width="600" height="600" alt="" loading="lazy"><h3>${p.name}</h3><p>${p.shape} · ${p.material} · ${primaryFamily(p)}</p></button></li>`).join('');
  $('#empty-state').hidden = list.length > 0;
  $('#result-grid').hidden = list.length === 0;
  if (!list.length) {
    // suggest which single filter to drop
    const hint = FILTERS.flatMap(f => [...state[f.key]].map(v => {
      const saved = new Set(state[f.key]); state[f.key].delete(v);
      const n = PRODUCTS.filter(matches).length; state[f.key] = saved; return { v, n };
    })).filter(x => x.n > 0).sort((a, b) => b.n - a.n)[0];
    $('#empty-hint').textContent = hint ? `Try removing “${hint.v}” — that brings back ${hint.n} frame${hint.n === 1 ? '' : 's'}.` : 'Try resetting the filters to see the full edit.';
  }
}
function resetFilters(render = true) { Object.values(state).forEach(s => s.clear()); if (render) { syncChips(); renderResults(); } }
$('#reset-filters').addEventListener('click', () => { resetFilters(); toast('Filters reset'); });
$('#empty-reset').addEventListener('click', () => resetFilters());
$('#result-grid').addEventListener('click', e => { const c = e.target.closest('.rcard'); if (c) openProduct(c.dataset.id); });
renderResults();

/* ---------- frame drawings (original SVG outlines) ---------- */
function lensPath(shape, x, y, w, h) {
  const r = (a, b) => `${(x + a * w).toFixed(1)},${(y + b * h).toFixed(1)}`;
  switch (shape) {
    case 'Round': return `M${r(.5, 0)} C${r(.78, 0)} ${r(1, .22)} ${r(1, .5)} C${r(1, .78)} ${r(.78, 1)} ${r(.5, 1)} C${r(.22, 1)} ${r(0, .78)} ${r(0, .5)} C${r(0, .22)} ${r(.22, 0)} ${r(.5, 0)}Z`;
    case 'Oval': return `M${r(.5, .06)} C${r(.84, .06)} ${r(1, .26)} ${r(1, .5)} C${r(1, .76)} ${r(.82, .96)} ${r(.5, .96)} C${r(.18, .96)} ${r(0, .76)} ${r(0, .5)} C${r(0, .26)} ${r(.16, .06)} ${r(.5, .06)}Z`;
    case 'Square': return `M${r(.12, .02)} L${r(.88, .02)} Q${r(1, .02)} ${r(1, .16)} L${r(.98, .78)} Q${r(.96, .98)} ${r(.78, .98)} L${r(.22, .98)} Q${r(.04, .98)} ${r(.02, .78)} L${r(0, .16)} Q${r(0, .02)} ${r(.12, .02)}Z`;
    case 'Rectangle': return `M${r(.08, .14)} L${r(.92, .14)} Q${r(1, .14)} ${r(1, .26)} L${r(.98, .74)} Q${r(.96, .88)} ${r(.84, .88)} L${r(.16, .88)} Q${r(.04, .88)} ${r(.02, .74)} L${r(0, .26)} Q${r(0, .14)} ${r(.08, .14)}Z`;
    case 'Cat-eye': return `M${r(0, .42)} C${r(0, .14)} ${r(.3, .1)} ${r(.6, .12)} C${r(.8, .13)} ${r(.96, .02)} ${r(1, .04)} C${r(1.02, .34)} ${r(.88, .92)} ${r(.5, .92)} C${r(.16, .92)} ${r(0, .72)} ${r(0, .42)}Z`;
    case 'Aviator': return `M${r(.02, .16)} C${r(.02, .04)} ${r(.3, .02)} ${r(.6, .02)} C${r(.86, .02)} ${r(1, .06)} ${r(1, .2)} C${r(1, .6)} ${r(.82, .98)} ${r(.5, .98)} C${r(.2, .98)} ${r(.02, .56)} ${r(.02, .16)}Z`;
  }
}
function lensPair(shape, W, H, sw = 2, attrs = '') {
  const gap = W * .1, lw = (W - gap) / 2 - sw, lh = H - sw * 2;
  const left = lensPath(shape, sw, sw, lw, lh);
  const right = lensPath(shape, sw, sw, lw, lh);
  const bridgeY = sw + lh * .34;
  return `<g fill="none" stroke="currentColor" stroke-width="${sw * .6}" ${attrs}>
    <path d="${left}"/><path d="${right}" transform="translate(${W} 0) scale(-1 1)"/>
    <path d="M${sw + lw} ${bridgeY} Q${W / 2} ${bridgeY - lh * .16} ${W - sw - lw} ${bridgeY}"/></g>`;
}
const RATIO = { Round: 1, Oval: .78, Square: .86, Rectangle: .6, 'Cat-eye': .66, Aviator: .84 };
function fitPair(shape, maxW, maxH, sw = 3) {
  const r = RATIO[shape] || .8; let H = maxH, W = 2 * ((H - 2 * sw) / r + sw) / .9;
  if (W > maxW) { W = maxW; H = ((W * .9) / 2 - sw) * r + 2 * sw; }
  return { W, H };
}
function drawProduct(p, colourKey) {
  const c = COLOURS[colourKey];
  const fill = c.clear ? 'rgba(201,208,208,.35)' : c.pattern ? 'url(#tort)' : 'none';
  const { W, H } = fitPair(p.shape, 236, 88), ox = (320 - W) / 2, oy = 16 + (88 - H) / 2;
  const lw = (W - W * .1) / 2 - 3;
  $('#pd-svg').innerHTML = `
    <defs><pattern id="tort" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-24) scale(1.3)">
      <rect width="14" height="14" fill="${c.hex}" opacity=".55"/><path d="M0 3c3-2 5 2 8 0s5-1 6 1v3c-2 1-4-1-7 1s-5 1-7-1Z" fill="#2a1408" opacity=".32"/><path d="M2 10c2-1 4 1 6 0s4 0 6 1v2c-3 1-5-1-7 0s-4 0-5-1Z" fill="${c.hex}" opacity=".9"/></pattern></defs>
    <g transform="translate(${ox} ${oy})" class="lens" style="color:${c.hex};fill:${fill}">
      ${lensPair(p.shape, W, H, 3).replace('fill="none"', `fill="${fill}"`)}
      <path d="M2 ${H * .3} L-30 ${H * .22}" stroke="${c.hex}" stroke-width="2" fill="none"/>
      <path d="M${W - 2} ${H * .3} L${W + 30} ${H * .22}" stroke="${c.hex}" stroke-width="2" fill="none"/>
    </g>
    <g class="dim">
      <path d="M${ox + 3} ${oy + H + 12} H${ox + 3 + lw}"/><path d="M${ox + 3} ${oy + H + 8} v8 M${ox + 3 + lw} ${oy + H + 8} v8"/>
      <path d="M${ox + lw + 3} ${oy - 6} H${ox + W - lw - 3}"/><path d="M${ox + lw + 3} ${oy - 10} v8 M${ox + W - lw - 3} ${oy - 10} v8"/>
      <path d="M${ox + W + 12} ${oy + 3} V${oy + H - 3}"/><path d="M${ox + W + 8} ${oy + 3} h8 M${ox + W + 8} ${oy + H - 3} h8"/>
    </g>
    <text x="${ox + 3 + lw / 2}" y="${oy + H + 26}" text-anchor="middle">LENS WIDTH</text>
    <text x="${ox + W / 2}" y="${oy - 14}" text-anchor="middle">BRIDGE</text>
    <text x="${ox + W + 20}" y="${oy + H / 2 + 2}">HEIGHT</text>`;
  $('#pd-svg-label').textContent = `Technical outline · ${p.shape} · ${c.name} — illustrative, not to scale`;
}

/* ---------- product dialog ---------- */
const pd = $('#pd');
let current = null, currentColour = null, lastFocus = null;
function openProduct(id) {
  const p = productById(id); if (!p) return;
  current = p; currentColour = p.colours[0]; lastFocus = document.activeElement;
  const i = PRODUCTS.indexOf(p);
  const im = $('#pd-img'); im.src = img(p.img); im.srcset = `${srcset(p.img)}, ${img(p.img, 1800)} 1800w`; im.sizes = '(max-width:860px) 100vw, 640px'; im.alt = p.alt; im.height = p.h;
  $('#pd-num').textContent = `N°${String(i + 1).padStart(2, '0')} — ${p.cat}`;
  $('#pd-name').textContent = p.name; $('#pd-desc').textContent = p.desc;
  $('#pd-cat').textContent = p.cat; $('#pd-shape').textContent = p.shape; $('#pd-material').textContent = p.material; $('#pd-style').textContent = p.style;
  $('#pd-swatches').innerHTML = p.colours.map((k, j) => {
    const c = COLOURS[k];
    const bg = c.pattern ? `radial-gradient(circle at 30% 30%, ${c.hex}, #3a2010 75%)` : c.clear ? `linear-gradient(135deg,#fff,${c.hex})` : c.hex;
    return `<button type="button" class="swatch" data-c="${k}" aria-pressed="${j === 0}"><i style="background:${bg}"></i>${c.name}</button>`;
  }).join('');
  setColour(currentColour);
  syncAddBtn();
  if (typeof pd.showModal === 'function') pd.showModal(); else pd.setAttribute('open', '');
  pd.scrollTop = 0;
  $('#pd-close').focus();
}
function setColour(k) {
  currentColour = k;
  $$('.swatch').forEach(s => s.setAttribute('aria-pressed', s.dataset.c === k));
  $('#pd-colour').textContent = COLOURS[k].name;
  const shown = k === current.colours[0];
  $('#pd-swatch-note').textContent = shown ? `Photographed in ${COLOURS[k].name}.` : `${COLOURS[k].name} is a sample colourway — the photo shows ${COLOURS[current.colours[0]].name}; the outline above shows the selected colour.`;
  drawProduct(current, k); syncAddBtn();
}
$('#pd-swatches').addEventListener('click', e => { const s = e.target.closest('.swatch'); if (s) setColour(s.dataset.c); });
function closeDialog(d) { d.close ? d.close() : d.removeAttribute('open'); }
$('#pd-close').addEventListener('click', () => closeDialog(pd));
pd.addEventListener('close', () => { if (lastFocus) lastFocus.focus(); });
[pd, $('#drawer')].forEach(d => d.addEventListener('click', e => { if (e.target === d) closeDialog(d); }));
$('#pd-add').addEventListener('click', () => {
  if (inList(current.id, currentColour)) { removeItem(current.id, currentColour); toast(`Removed ${current.name} from your request list`); }
  else { addItem(current.id, currentColour); toast(`${current.name} in ${COLOURS[currentColour].name} added to your request list`); }
  syncAddBtn();
});
$('#pd-request').addEventListener('click', () => {
  if (!inList(current.id, currentColour)) addItem(current.id, currentColour);
  closeDialog(pd); goToConsult('Frame styling consultation', `${current.name} — ${COLOURS[currentColour].name}`);
});
function syncAddBtn() { if (current) $('#pd-add').textContent = inList(current.id, currentColour) ? 'Remove from request list' : 'Add to request list'; }

/* ---------- request list (localStorage) ---------- */
const LS = 'forme-request-list';
let list = [];
try { list = JSON.parse(localStorage.getItem(LS) || '[]').filter(x => productById(x.id) && COLOURS[x.c]); } catch (e) { list = []; }
const save = () => { try { localStorage.setItem(LS, JSON.stringify(list)); } catch (e) {} };
const inList = (id, c) => list.some(x => x.id === id && x.c === c);
function addItem(id, c) { list.push({ id, c }); save(); renderList(true); }
function removeItem(id, c) { list = list.filter(x => !(x.id === id && x.c === c)); save(); renderList(); }
function renderList(bump) {
  const n = list.length, cnt = $('#list-count');
  cnt.textContent = n; cnt.setAttribute('aria-label', `${n} frame${n === 1 ? '' : 's'} in your request list`);
  if (bump && !reduceMotion) { cnt.classList.add('bump'); setTimeout(() => cnt.classList.remove('bump'), 400); }
  $('#drawer-list').innerHTML = list.map(x => { const p = productById(x.id); return `<li><img src="${img(p.img, 600)}" alt="" width="72" height="72"><div><b>${p.name}</b><small>${p.shape} · ${COLOURS[x.c].name}</small></div><button class="rm" type="button" data-id="${x.id}" data-c="${x.c}" aria-label="Remove ${p.name} in ${COLOURS[x.c].name}">Remove</button></li>`; }).join('');
  $('#drawer-empty').hidden = n > 0; $('#drawer-list').hidden = n === 0; $('#drawer-foot').hidden = n === 0;
  fillInterest();
}
const drawer = $('#drawer');
$('#open-list').addEventListener('click', () => { lastFocus = document.activeElement; drawer.showModal ? drawer.showModal() : drawer.setAttribute('open', ''); $('#drawer-close').focus(); });
$('#drawer-close').addEventListener('click', () => closeDialog(drawer));
drawer.addEventListener('close', () => lastFocus && lastFocus.focus());
$('#drawer-list').addEventListener('click', e => { const b = e.target.closest('.rm'); if (b) { removeItem(b.dataset.id, b.dataset.c); syncAddBtn(); toast('Removed from your request list'); } });
$('#drawer-clear').addEventListener('click', () => { list = []; save(); renderList(); syncAddBtn(); toast('Request list cleared'); });
$('#drawer-browse').addEventListener('click', () => { closeDialog(drawer); $('#frames').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); });
$('#drawer-request').addEventListener('click', () => { closeDialog(drawer); goToConsult('Frame styling consultation', '__list__'); });

/* ---------- D. face guide ---------- */
const FACE_PATH = {
  round: 'M150 40 C222 40 250 100 250 170 C250 250 210 300 150 300 C90 300 50 250 50 170 C50 100 78 40 150 40Z',
  oval: 'M150 28 C212 28 238 90 238 166 C238 250 200 312 150 312 C100 312 62 250 62 166 C62 90 88 28 150 28Z',
  square: 'M70 50 Q70 36 90 34 L210 34 Q230 36 230 50 L234 230 Q232 290 196 300 L104 300 Q68 290 66 230Z',
  heart: 'M58 90 C58 50 100 32 150 32 C200 32 242 50 242 90 C242 170 210 250 150 306 C90 250 58 170 58 90Z',
  diamond: 'M150 28 C176 28 200 70 220 120 C240 160 240 180 222 220 C200 270 176 306 150 306 C124 306 100 270 78 220 C60 180 60 160 80 120 C100 70 124 28 150 28Z'
};
$('#guide-tabs').innerHTML = FACES.map((f, i) => `<button class="gtab" role="tab" id="tab-${f.id}" aria-controls="guide-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-i="${i}"><svg viewBox="0 0 300 340" aria-hidden="true"><path d="${FACE_PATH[f.id]}" stroke-width="16"/></svg>${f.name}</button>`).join('');
function setFace(i) {
  const f = FACES[i];
  $$('.gtab').forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
  $('#guide-panel').setAttribute('aria-labelledby', `tab-${f.id}`);
  $('#guide-kicker').textContent = `${f.name} face`;
  $('#guide-head').textContent = f.head; $('#guide-text').textContent = f.text;
  $('#guide-try').innerHTML = f.try.map(s => `<li>${s}</li>`).join('');
  const { W, H } = fitPair(f.frame, 196, 70);
  $('#guide-svg').innerHTML = `<title id="guide-svg-title">${f.name} face outline with an example ${f.frame.toLowerCase()} frame</title>
    <line class="axis" x1="150" y1="14" x2="150" y2="326"/><line class="axis" x1="30" y1="150" x2="270" y2="150"/>
    <path class="face anim" d="${FACE_PATH[f.id]}"/>
    <g class="anim" style="animation-delay:.12s" transform="translate(${150 - W / 2} ${150 - H / 2 - 4})"><g class="frame">${lensPair(f.frame, W, H, 3).replace('fill="none" stroke="currentColor"', 'fill="rgba(214,106,67,.07)" stroke="#171817"')}</g></g>
    <text x="150" y="334" text-anchor="middle">Example · ${f.frame}</text>`;
  $('#guide-link').onclick = () => { resetFilters(false); f.try.forEach(s => state.shape.add(s)); syncChips(); renderResults(); };
}
$('#guide-tabs').addEventListener('click', e => { const t = e.target.closest('.gtab'); if (t) setFace(+t.dataset.i); });
$('#guide-tabs').addEventListener('keydown', e => {
  const tabs = $$('.gtab'); const i = tabs.indexOf(document.activeElement); if (i < 0) return;
  let n = null;
  if (['ArrowRight', 'ArrowDown'].includes(e.key)) n = (i + 1) % tabs.length;
  if (['ArrowLeft', 'ArrowUp'].includes(e.key)) n = (i - 1 + tabs.length) % tabs.length;
  if (e.key === 'Home') n = 0; if (e.key === 'End') n = tabs.length - 1;
  if (n !== null) { e.preventDefault(); setFace(n); tabs[n].focus(); }
});
setFace(0);

/* ---------- consultation form ---------- */
const form = $('#consult-form');
$('#type-grid').innerHTML = REQUEST_TYPES.map((t, i) => `<div class="type-card"><input type="radio" name="type" id="rt-${i}" value="${t.v}"><label for="rt-${i}"><span class="ic"></span><span><b>${t.v}</b><small>${t.d}</small></span></label></div>`).join('');
function fillInterest() {
  const sel = $('#f-interest'), prev = sel.value;
  sel.innerHTML = `<option value="">Not sure yet</option>` +
    (list.length ? `<option value="__list__">My request list (${list.length} frame${list.length === 1 ? '' : 's'})</option>` : '') +
    `<optgroup label="Collections">${COLLECTIONS.map(c => `<option>${c.name}</option>`).join('')}</optgroup>` +
    `<optgroup label="Frames">${PRODUCTS.map(p => `<option>${p.name}</option>`).join('')}</optgroup>` +
    (prev && ![...sel.options].some(o => o.value === prev) ? `<option>${esc(prev)}</option>` : '');
  sel.value = prev && [...sel.options].some(o => o.value === prev) ? prev : '';
}
function goToConsult(type, interest) {
  if (type) { const r = $$('input[name="type"]').find(x => x.value === type); if (r) r.checked = true; clearErr('type'); }
  if (interest) {
    const sel = $('#f-interest');
    if (![...sel.options].some(o => o.value === interest)) sel.insertAdjacentHTML('beforeend', `<option>${esc(interest)}</option>`);
    sel.value = interest;
  }
  $('#summary').hidden = true; form.hidden = false;
  $('#consult').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  setTimeout(() => $('#f-name').focus({ preventScroll: true }), reduceMotion ? 0 : 700);
}
$$('a[data-type]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); goToConsult(a.dataset.type); }));

/* calendar */
const today = new Date(); today.setHours(0, 0, 0, 0);
let view = new Date(today.getFullYear(), today.getMonth(), 1), picked = null, pickedTime = null;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const fmtDate = d => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
function renderCal() {
  const y = view.getFullYear(), m = view.getMonth();
  $('#cal-title').textContent = `${MONTHS[m]} ${y}`;
  const lead = (new Date(y, m, 1).getDay() + 6) % 7; // Monday-first
  const days = new Date(y, m + 1, 0).getDate();
  let html = '';
  for (let i = 0; i < lead; i++) html += '<span aria-hidden="true"></span>';
  for (let d = 1; d <= days; d++) {
    const dt = new Date(y, m, d), past = dt < today, isToday = +dt === +today, sel = picked && +dt === +picked;
    html += `<button type="button" class="cal-day${isToday ? ' today' : ''}" data-d="${d}" ${past ? 'disabled' : ''} aria-pressed="${!!sel}" aria-label="${fmtDate(dt)}${past ? ' (past date, unavailable)' : ''}${isToday ? ' (today)' : ''}">${d}</button>`;
  }
  $('#cal-grid').innerHTML = html;
  $('#cal-prev').disabled = y === today.getFullYear() && m === today.getMonth();
  $('#cal-next').disabled = (y - today.getFullYear()) * 12 + m - today.getMonth() >= 11;
}
$('#cal-prev').addEventListener('click', () => { view.setMonth(view.getMonth() - 1); renderCal(); });
$('#cal-next').addEventListener('click', () => { view.setMonth(view.getMonth() + 1); renderCal(); });
$('#cal-grid').addEventListener('click', e => {
  const b = e.target.closest('.cal-day'); if (!b || b.disabled) return;
  const d = new Date(view.getFullYear(), view.getMonth(), +b.dataset.d);
  picked = picked && +picked === +d ? null : d;
  $('#cal-picked').textContent = picked ? `Preferred: ${fmtDate(picked)}` : 'No date selected';
  renderCal(); const again = $(`.cal-day[data-d="${b.dataset.d}"]`); again && again.focus();
});
renderCal();
$('#times').innerHTML = TIMES.map(t => `<button type="button" class="time" role="radio" aria-checked="false" data-t="${t}">${t}</button>`).join('');
$('#times').addEventListener('click', e => {
  const b = e.target.closest('.time'); if (!b) return;
  pickedTime = pickedTime === b.dataset.t ? null : b.dataset.t;
  $$('.time').forEach(x => x.setAttribute('aria-checked', x.dataset.t === pickedTime));
});

/* validation */
function setErr(k, msg) { $(`#err-${k}`).textContent = msg; const f = $(`#f-${k}`); if (f) { f.closest('.field').classList.add('bad'); f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', `err-${k}`); } }
function clearErr(k) { $(`#err-${k}`).textContent = ''; const f = $(`#f-${k}`); if (f) { f.closest('.field').classList.remove('bad'); f.removeAttribute('aria-invalid'); } }
['name', 'email', 'phone'].forEach(k => $(`#f-${k}`).addEventListener('input', () => clearErr(k)));
form.addEventListener('change', e => { if (e.target.name === 'type') clearErr('type'); });
function validate() {
  let first = null; const fail = (k, m, el) => { setErr(k, m); first = first || el; };
  const type = $('input[name="type"]:checked');
  if (!type) fail('type', 'Choose what you’d like to request.', $('#rt-0'));
  const name = $('#f-name').value.trim();
  if (name.length < 2) fail('name', 'Please enter your full name.', $('#f-name'));
  const email = $('#f-email').value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) fail('email', 'Please enter a valid email address, like name@example.com.', $('#f-email'));
  const phone = $('#f-phone').value.trim(), digits = phone.replace(/\D/g, '');
  if (!/^[+\d][\d\s().-]*$/.test(phone) || digits.length < 7 || digits.length > 15) fail('phone', 'Please enter a phone or WhatsApp number (7–15 digits, + allowed).', $('#f-phone'));
  if (first) { first.focus(); return null; }
  let interest = $('#f-interest').value;
  if (interest === '__list__') interest = list.map(x => `${productById(x.id).name} — ${COLOURS[x.c].name}`).join('; ');
  return { type: type.value, name, email, phone, interest, message: $('#f-message').value.trim() };
}
function buildSummary(d) {
  return [
    `Consultation request — ${CONFIG.shopName}`,
    '',
    `Request type: ${d.type}`,
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Phone / WhatsApp: ${d.phone}`,
    `Preferred date: ${picked ? fmtDate(picked) : 'No preference'}`,
    `Preferred time: ${pickedTime || 'No preference'}`,
    `Product or collection: ${d.interest || 'Not sure yet'}`,
    `Message: ${d.message || '—'}`,
    '',
    'Preferred date and time are requests only — please confirm the appointment.'
  ].join('\n');
}
let summaryText = '';
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = validate(); if (!d) return;
  summaryText = buildSummary(d);
  $('#summary-text').textContent = summaryText;
  const wa = $('#send-wa'), em = $('#send-email'), note = $('#handoff-note');
  const notes = [];
  if (CONFIG.whatsappNumber) { wa.href = `https://wa.me/${CONFIG.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(summaryText)}`; wa.classList.remove('is-off'); wa.removeAttribute('aria-disabled'); }
  else { wa.href = '#'; wa.classList.add('is-off'); wa.setAttribute('aria-disabled', 'true'); notes.push('WhatsApp opens once the shop adds its number'); }
  if (CONFIG.contactEmail) { em.href = `mailto:${CONFIG.contactEmail}?subject=${encodeURIComponent(`Consultation request — ${d.type}`)}&body=${encodeURIComponent(summaryText)}`; em.classList.remove('is-off'); em.removeAttribute('aria-disabled'); }
  else { em.href = '#'; em.classList.add('is-off'); em.setAttribute('aria-disabled', 'true'); notes.push('email opens once the shop adds its address'); }
  note.textContent = notes.length ? `Concept preview: ${notes.join(' and ')} (see CONFIG in script.js). You can copy the summary meanwhile.` : 'WhatsApp and email open with your request pre-filled — nothing is sent until you press send there.';
  form.hidden = true; const s = $('#summary'); s.hidden = false; s.focus();
  s.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
});
$('#copy-summary').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(summaryText); toast('Request summary copied'); }
  catch (e) {
    const r = document.createRange(); r.selectNodeContents($('#summary-text'));
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    toast(document.execCommand && document.execCommand('copy') ? 'Request summary copied' : 'Select the text above and copy it');
  }
});
$('#edit-request').addEventListener('click', () => { $('#summary').hidden = true; form.hidden = false; $('#f-name').focus(); });

/* ---------- footer placeholders ---------- */
function ph(id, val, label) { const el = $(id); if (val) { el.textContent = val; } else { el.textContent = label; el.classList.add('empty-ph'); } }
ph('#ft-address', CONFIG.address, 'Address — to be added');
ph('#ft-hours', CONFIG.hours, 'Opening hours — to be added');
ph('#ft-phone', CONFIG.whatsappDisplay, 'Phone / WhatsApp — to be added');
ph('#ft-email', CONFIG.contactEmail, 'Email — to be added');
ph('#ft-social', CONFIG.instagram, 'Instagram — to be added');
$('#year').textContent = new Date().getFullYear();

renderList();
