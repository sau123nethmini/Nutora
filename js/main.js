/* ================== EDIT THESE ================== */
const WHATSAPP = '';                       // your number with country code, e.g. '94771234567'
/* footer details. These are SAMPLES: replace them with the real ones */
const CONTACT = {
  phone: '+94 77 000 0000',
  email: 'hello@nutora.example',
  address: 'Colombo, Sri Lanka',
  hours: [['Monday to Friday', '9.00 am to 6.00 pm'], ['Saturday', '9.00 am to 2.00 pm'], ['Sunday', 'Closed']],
  social: [['Instagram', 'https://www.instagram.com/'], ['Facebook', 'https://www.facebook.com/'], ['TikTok', 'https://www.tiktok.com/']]      // put your page links here
};
const SIZES = ['100 g', '250 g', '500 g'];
/* PRICES in rupees, one for each size above (100 g, 250 g, 500 g). These are SAMPLES: put the real ones here,
   then change SAMPLE_PRICES to false to remove the "sample prices" note in the cart */
const SAMPLE_PRICES = true;
const DELIVERY = 400;                      // delivery charge for one order, 0 shows "Free"
const PRICES = {
  mixed:     [780, 1850, 3550],
  pistachio: [1150, 2750, 5300],
  cashew:    [850, 2000, 3850],
  almond:    [750, 1780, 3400],
  walnut:    [880, 2100, 4000],
  hazelnut:  [980, 2350, 4500],
  pecan:     [1250, 2950, 5700],
  macadamia: [1400, 3350, 6500],
  peanut:    [220, 480, 900],
  mango:     [480, 1120, 2150],
  pineapple: [450, 1050, 2000],
  apricot:   [620, 1480, 2850],
  raisin:    [280, 640, 1200],
  dates:     [320, 740, 1400],
  cranberry: [680, 1620, 3100],
  sultana:   [290, 680, 1280],
  fig:       [690, 1650, 3150],
  banana:    [240, 540, 1000],
  pumpkin:   [520, 1240, 2380],
  sunflower: [260, 590, 1100]
};
/* group: tab it belongs to. bg: background colour. split: left and right colour of the detail page.
   Photos: img/pouch-ID.webp, img/heap-ID.webp and img/nut-ID.webp */
const PRODUCTS = [
  { id: 'mixed',     group: 'Nuts', name: 'Mixed',     bg: '#ffcf1f', text: 'Almonds, cashews, pistachios and walnuts. The one that empties first.',
    about: 'Four favourites in one bag: crunchy almonds, creamy cashews, half open pistachios and rich walnuts. No need to choose, and good to put in the middle of a table when people come over.',
    split: ['#ffdf9e', '#1d6b42'], fact: ['4', 'kinds', 'of nuts in one pouch'], goodWith: ['Morning porridge', 'Film nights', 'Long bus rides'] },
  { id: 'pistachio', group: 'Nuts', name: 'Pistachio', bg: '#ff9fbd', text: 'Bright green inside, half open already. Good luck stopping at ten.',
    about: 'These come in their shells, split open and easy to pop with your fingers. Inside is a bright green nut with a mild, slightly sweet taste. Good on their own, or shelled and crushed over desserts.',
    split: ['#cfe08f', '#b92c5d'], fact: ['20', 'g', 'protein in 100 g'], goodWith: ['Ice cream', 'Rice dishes', 'Dark chocolate'] },
  { id: 'cashew',    group: 'Nuts', name: 'Cashew',    bg: '#4fd6c8', text: 'Soft, buttery and curved. Eat it plain or throw it in a curry.',
    about: 'Whole, curved cashews with a soft bite and a buttery taste. They turn golden in a hot pan in a few minutes, and blend into a smooth, creamy base for curries and sauces.',
    split: ['#f7d684', '#0d6f74'], fact: ['18', 'g', 'protein in 100 g'], goodWith: ['Curries', 'Fried rice', 'A cup of tea'] },
  { id: 'almond',    group: 'Nuts', name: 'Almond',    bg: '#9ad7ff', text: 'Firm bite, deep brown skin. The one for your desk drawer.',
    about: 'Whole almonds with the brown skin on, firm and full of crunch. Eat them as they are, soak them overnight for a softer bite, or chop them over breakfast.',
    split: ['#f3cf9c', '#2450b8'], fact: ['21', 'g', 'protein in 100 g'], goodWith: ['Yoghurt', 'Banana smoothies', 'Dates'] },
  { id: 'walnut',    group: 'Nuts', name: 'Walnut',    bg: '#ffdc52', text: 'Rich and a little bitter. Made for cakes, salads and slow evenings.',
    about: 'Walnuts have deep folds, a soft crunch and a rich, slightly bitter taste. They work in sweet baking and in savoury salads, and they are lovely with a little honey.',
    split: ['#e3c595', '#55701f'], fact: ['15', 'g', 'protein in 100 g'], goodWith: ['Banana bread', 'Green salads', 'Honey'] },
  { id: 'hazelnut', group: 'Nuts', name: 'Hazelnut', bg: '#ffb870', text: 'Round, crisp and toasty. Tastes like the best part of a chocolate bar.',
    about: 'Round, whole hazelnuts with their thin brown skin on. Toast them lightly and the skin rubs off, the kitchen smells wonderful and the taste gets deeper.',
    split: ['#f3c9a2', '#9c4716'], fact: ['15', 'g', 'protein in 100 g'], goodWith: ['Dark chocolate', 'Coffee', 'Brownies'] },
  { id: 'pecan', group: 'Nuts', name: 'Pecan', bg: '#ffa89c', text: 'Buttery and tender, with deep ridges that hold on to honey.',
    about: 'Long, ridged pecan halves with a tender bite and a natural sweetness. Warm them in a pan with a little butter and sugar, or fold them into cakes and pancakes.',
    split: ['#f5cdb8', '#a83c2a'], fact: ['9', 'g', 'protein in 100 g'], goodWith: ['Pancakes', 'Honey', 'Baked pumpkin'] },
  { id: 'macadamia', group: 'Nuts', name: 'Macadamia', bg: '#a8dcf7', text: 'Creamy, smooth and mild. The softest crunch in the range.',
    about: 'Large, pale and smooth, with a creamy bite unlike any other nut. The taste is gentle and buttery, so it goes well with white chocolate, coconut and tropical fruit.',
    split: ['#cfe6f2', '#226490'], fact: ['8', 'g', 'protein in 100 g'], goodWith: ['White chocolate cookies', 'Mango', 'Ice cream'] },
  { id: 'peanut', group: 'Nuts', name: 'Peanut', bg: '#ffe066', text: 'Roasted, golden and hard to put down. Some skins on, some off.',
    about: 'Roasted peanuts, some with their red skins and some without. Crisp, warm in taste and good at any time of day. Crush a handful over noodles, salads or a bowl of ice cream.',
    split: ['#ffe08f', '#a06405'], fact: ['24', 'g', 'protein in 100 g'], goodWith: ['Noodles', 'Spicy snacks', 'Cricket matches'] },
  { id: 'mango',     group: 'Dried fruits', name: 'Mango',     bg: '#c5b5ff', text: 'Long golden slices, chewy and sweet. Sunshine you can keep in a bag.',
    about: 'Long slices of mango, dried until chewy and golden. The taste is deep and sweet, close to the ripe fruit. Eat it straight from the pouch, or cut it into strips for muesli.',
    split: ['#ffd27a', '#5e2a94'], fact: ['2', 'g', 'fibre in 100 g'], goodWith: ['Cashews', 'Coconut', 'Lunch boxes'] },
  { id: 'pineapple', group: 'Dried fruits', name: 'Pineapple', bg: '#8fe3a8', text: 'Whole rings with a sharp, sweet bite. Tear and share, or don\u2019t.',
    about: 'Whole pineapple rings, dried so the sweetness gets stronger and a little sharpness stays. Tear off pieces as a snack, or chop them into cakes and trail mix.',
    split: ['#f7e58c', '#0f7a55'], fact: null, goodWith: ['Cakes', 'Trail mix', 'Iced tea'] },
  { id: 'apricot',   group: 'Dried fruits', name: 'Apricot',   bg: '#ffb27a', text: 'Soft in the middle with a gentle tang. Lovely next to almonds.',
    about: 'Plump dried apricots with a soft centre and a gentle tang. Slice them into porridge, cook them slowly with rice or meat, or eat them with a few almonds.',
    split: ['#ffbe7d', '#c24d14'], fact: ['7', 'g', 'fibre in 100 g'], goodWith: ['Almonds', 'Porridge', 'Cheese boards'] },
  { id: 'raisin',    group: 'Dried fruits', name: 'Raisins',   bg: '#ffe07a', text: 'Dark, sticky and sweet. For rice, for baking, for small hands.',
    about: 'Dark, wrinkled raisins with a sticky, deep sweetness. They plump up beautifully in warm rice, cakes and puddings, and a small handful is an easy snack.',
    split: ['#e6cdf0', '#96640f'], fact: ['4', 'g', 'fibre in 100 g'], goodWith: ['Yellow rice', 'Milk toffee', 'Oat biscuits'] },
  { id: 'dates',     group: 'Dried fruits', name: 'Dates',     bg: '#7fdfd4', text: 'Deep caramel taste in every bite. One with tea is never one.',
    about: 'Large, soft dates with a glossy skin and a taste close to caramel. Lovely with plain tea, filled with a nut, or blended into a thick milkshake.',
    split: ['#eec08f', '#14666a'], fact: ['7', 'g', 'fibre in 100 g'], goodWith: ['Black tea', 'Walnuts', 'Milkshakes'] },
  { id: 'cranberry', group: 'Dried fruits', name: 'Cranberry', bg: '#a9d3ff', text: 'Ruby red and tart. Wakes up porridge, salads and trail mix.',
    about: 'Bright red dried cranberries, sweet first and tart after. They bring colour and a little sharpness to salads, porridge, biscuits and nut mixes.',
    split: ['#ffc6cd', '#2b5f93'], fact: ['5', 'g', 'fibre in 100 g'], goodWith: ['Porridge', 'Salads', 'Pistachios'] },
  { id: 'sultana', group: 'Dried fruits', name: 'Sultanas', bg: '#d9b8ff', text: 'Golden, plump and honey sweet. Lighter in taste than a dark raisin.',
    about: 'Golden sultanas, lighter and softer than dark raisins, with a honey-like sweetness. A classic in fruit cake and yellow rice, and just as good over yoghurt.',
    split: ['#ffe19a', '#65359a'], fact: null, goodWith: ['Fruit cake', 'Yellow rice', 'Yoghurt'] },
  { id: 'fig', group: 'Dried fruits', name: 'Figs', bg: '#aee87f', text: 'Chewy outside, jammy inside, with a gentle crackle of seeds.',
    about: 'Whole dried figs, chewy on the outside with a sweet, seedy centre. Cut them in half for a cheese board, or chop them into bread, biscuits and porridge.',
    split: ['#ecd0b4', '#27704a'], fact: ['10', 'g', 'fibre in 100 g'], goodWith: ['Cheese boards', 'Walnuts', 'Warm milk'] },
  { id: 'banana', group: 'Dried fruits', name: 'Banana chips', bg: '#ffb09c', text: 'Thin, crunchy rounds with real banana flavour.',
    about: 'Thin rounds of banana, dried until they snap. Light, sweet and very easy to share. Drop a few on cereal, or mix them with peanuts for the road.',
    split: ['#ffe694', '#bf4126'], fact: ['8', 'g', 'fibre in 100 g'], goodWith: ['Cereal', 'Peanuts', 'School snacks'] },
  { id: 'pumpkin', group: 'Seeds', name: 'Pumpkin seeds', bg: '#b9c6ff', text: 'Green, nutty and light. Scatter them on almost anything.',
    about: 'Flat green pumpkin seeds, already out of the shell, with a light crunch and a nutty taste. Toast them for a minute and scatter them over soup, salad or bread dough.',
    split: ['#dbe6a0', '#2e4196'], fact: ['30', 'g', 'protein in 100 g'], goodWith: ['Soups', 'Salads', 'Homemade bread'] },
  { id: 'sunflower', group: 'Seeds', name: 'Sunflower seeds', bg: '#ff9db4', text: 'Crack the shell, eat the seed, repeat. Made for slow evenings.',
    about: 'Striped sunflower seeds still in their shells. Crack one between your teeth, enjoy the small nutty seed inside, and reach for the next. Made for long talks.',
    split: ['#f4dda0', '#8c1d45'], fact: ['21', 'g', 'protein in 100 g, shelled'], goodWith: ['Road trips', 'Movie nights', 'A good chat'] }
];
const PROTEIN = [['almond', 21], ['cashew', 18], ['pistachio', 20], ['walnut', 15]];        // around the hands, grams in 100 g
/* best sellers on the home page: product and card colour, in this order */
const BEST = [['pistachio', '#ff8fb4'], ['cashew', '#35cfc0'], ['almond', '#9ad7ff'], ['mango', '#c8f03c'], ['mixed', '#ffcf1f'], ['dates', '#ffa24a'], ['fig', '#a5e67e'], ['walnut', '#f5c842']];
/* ================================================ */


const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const { sin, cos, min, max, round, PI } = Math, { mix, step } = Nuts3D;
gsap.registerPlugin(ScrollTrigger);

/* ---------- Smooth scrolling ---------- */
let lenis = null;
if (!calm && window.Lenis) {
  lenis = new Lenis({ lerp: .09, wheelMultiplier: .9 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
}
const scrollTo = (to, now) => lenis ? lenis.scrollTo(to, { immediate: now, force: true, duration: 1.4 }) : typeof to === 'number' ? window.scrollTo(0, to) : to.scrollIntoView();
const scrub = calm ? true : matchMedia('(pointer:coarse)').matches ? .5 : .25;

/* ---------- Order list (shared by both pages) ---------- */
let cart = {}, page = 'home';
try { cart = JSON.parse(localStorage.getItem('nutora-cart')) || {}; } catch (e) {}
const byId = id => PRODUCTS.find(p => p.id === id);
const priceOf = (id, size = SIZES[1]) => PRICES[id][SIZES.indexOf(size)], rs = n => 'Rs\u00a0' + n.toLocaleString('en-US'), money = n => `<small>Rs</small>&nbsp;${n.toLocaleString('en-US')}`;
function add(id, size, n = 1) {
  const k = id + '|' + size; cart[k] = (cart[k] || 0) + n; if (cart[k] < 1) delete cart[k];
  try { localStorage.setItem('nutora-cart', JSON.stringify(cart)); } catch (e) {}
  drawBasket();
}
function drawBasket() {
  const rows = Object.entries(cart).filter(([k]) => { const [id, size] = k.split('|'); return byId(id) && SIZES.includes(size); }).map(([k, n]) => { const [id, size] = k.split('|'); return { k, n, id, size, p: byId(id), each: priceOf(id, size), t: byId(id).name + ', ' + size }; });
  const count = rows.reduce((s, r) => s + r.n, 0), sub = rows.reduce((s, r) => s + r.n * r.each, 0), total = sub + DELIVERY;
  const msg = 'Hi Nutora, I would like to order:\n' + rows.map(r => `- ${r.n} x ${r.t}: ${rs(r.n * r.each)}`).join('\n') + `\n\nSub total: ${rs(sub)}\nDelivery: ${DELIVERY ? rs(DELIVERY) : 'Free'}\nTotal: ${rs(total)}`;
  const html = !rows.length ? '<div class="none"><img src="img/basket.webp" alt=""><p>Your cart is empty. Add a pouch to start.</p><a class="btn" href="#products">See all products</a></div>'
    : `<div class="lines">${rows.map(r => `<div class="line"><a href="#p-${r.id}" style="--c:${r.p.bg}" aria-label="${r.p.name}, see details"><img src="img/pouch-${r.id}.webp" alt=""></a>
        <div><h3>${r.p.name} (${r.size})</h3><p>${r.p.group}</p><b class="price">${money(r.each)}</b>
        <div class="count"><span><button data-k="${r.k}" data-n="-1" aria-label="One less ${r.t}">&minus;</button><b>${r.n}</b><button data-k="${r.k}" data-n="1" aria-label="One more ${r.t}">+</button></span>${r.n > 1 ? `<em>${money(r.n * r.each)}</em>` : ''}</div></div></div>`).join('')}</div>
      <div class="sum"><dl><div><dt>Sub total</dt><dd>${money(sub)}</dd></div><div><dt>Delivery</dt><dd>${DELIVERY ? money(DELIVERY) : 'Free'}</dd></div><div class="all-in"><dt>Total</dt><dd>${money(total)}</dd></div></dl>
      <a class="btn" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}">Order on WhatsApp</a>${SAMPLE_PRICES ? '<p>Sample prices for this concept version.</p>' : ''}</div>`;
  const box = $('.basket'), at = document.activeElement, held = at && at.dataset.k && [at.dataset.k, at.dataset.n], old = box.querySelector('.lines'), y = old ? old.scrollTop : 0;
  box.innerHTML = html;
  if (y) box.querySelector('.lines') && (box.querySelector('.lines').scrollTop = y);
  if (held) ([...box.querySelectorAll('[data-k]')].find(b => b.dataset.k === held[0] && b.dataset.n === held[1]) || $('#cartBox .shut')).focus({ preventScroll: true });      // keep the keyboard place
  badge('#navCart', 'Cart', count);
}
/* number on the cart and heart buttons */
function badge(sel, name, n) {
  const b = $(sel), i = b.querySelector('i'), up = n > +i.textContent; i.textContent = n; i.hidden = !n; b.setAttribute('aria-label', n ? `${name}, ${n}` : name);
  if (up && document.documentElement.dataset.ready) { if (!calm) gsap.fromTo(b, { scale: 1.35 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.5)', clearProps: 'transform' }); }
}

/* ---------- Favourites ---------- */
let favs = [];
try { favs = (JSON.parse(localStorage.getItem('nutora-favs')) || []).filter(byId); } catch (e) {}
const HEART = $('#navFavs svg').outerHTML;
const heart = p => `<button class="fav" data-fav="${p.id}" aria-pressed="${favs.includes(p.id)}" aria-label="Favourite: ${p.name}">${HEART}</button>`;
function toggleFav(id) {
  favs = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id];
  try { localStorage.setItem('nutora-favs', JSON.stringify(favs)); } catch (e) {}
  drawFavs();
}
function drawFavs() {
  $$('[data-fav]').forEach(b => b.setAttribute('aria-pressed', favs.includes(b.dataset.fav)));
  $('#favList').innerHTML = favs.length ? favs.map(id => { const p = byId(id); return `<div class="pick" data-id="${id}"><a href="#p-${id}"><img src="img/pouch-${id}.webp" alt=""><span>${p.name}<b class="price">${money(priceOf(id))}</b></span></a><button class="add">Add ${SIZES[1]}</button>${heart(p)}</div>`; }).join('') : '<p>Nothing here yet. Tap the heart on any product to keep it here.</p>';
  badge('#navFavs', 'Favourites', favs.length);
}

/* ---------- Product cards ---------- */
const GROUPS = [...new Set(PRODUCTS.map(p => p.group))];
const card = p => `<article class="card" data-id="${p.id}" style="background:${p.bg}"><a href="#p-${p.id}" aria-label="${p.name}, see details"><img alt="" loading="lazy" src="img/pouch-${p.id}.webp"><h4>${p.name}</h4></a>${heart(p)}<b class="price">${money(priceOf(p.id))}</b><div class="sizes">${SIZES.map((s, i) => `<button aria-pressed="${i === 1}">${s}</button>`).join('')}</div><button class="add">Add to cart</button></article>`;
$('#best').innerHTML = BEST.map(([id, col]) => { const p = byId(id); return `<article class="tile" data-id="${id}"><a href="#p-${id}" style="--c:${col}" aria-label="${p.name}, see details"><img src="img/pouch-${id}.webp" alt="" loading="lazy"></a>${heart(p)}<div><div><h4>${p.name}</h4><b class="price">${money(priceOf(id))}</b></div><button class="add" aria-label="Add ${p.name}, ${SIZES[1]}">Add ${SIZES[1]}</button></div></article>`; }).join('');
{
  const row = $('#best'), prev = $('#bestPrev'), next = $('#bestNext'), move = d => row.scrollBy({ left: d * (row.firstElementChild.offsetWidth + 20) * (innerWidth > 1000 ? 2 : 1), behavior: calm ? 'auto' : 'smooth' });
  const ends = () => { prev.disabled = row.scrollLeft < 8; next.disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 8; };
  prev.onclick = () => move(-1); next.onclick = () => move(1); row.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();
}
$('#groups').innerHTML = GROUPS.map(g => { const list = PRODUCTS.filter(p => p.group === g); return `<div data-group="${g}"><h3>${g}</h3><div class="cards" style="--n:${min(6, max(5, list.length > 6 ? 5 : list.length))}">${list.map(card).join('')}</div></div>`; }).join('');
$('.all').textContent = `See all ${PRODUCTS.length} products`;
$('#filter').innerHTML = ['All', ...GROUPS].map((g, i) => `<button aria-pressed="${!i}">${g}</button>`).join('');
$('#filter').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('#filter button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('#groups>div').forEach(d => d.hidden = b.textContent !== 'All' && d.dataset.group !== b.textContent); };
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.k) return add(...b.dataset.k.split('|'), +b.dataset.n);
  if (b.dataset.fav) return toggleFav(b.dataset.fav);
  const box = b.closest('[data-id]'); if (!box) return;
  if (b.className === 'add') {
    const pic = box.querySelector('img');
    const label = b.dataset.label = b.dataset.label || b.textContent, on = box.querySelector('[aria-pressed=true]');
    add(box.dataset.id, on ? on.textContent : SIZES[1]);
    b.textContent = 'Added'; clearTimeout(b.timer); b.timer = setTimeout(() => b.textContent = label, 1100);
    if (!calm && (box.classList.contains('card') || box.classList.contains('tile'))) gsap.fromTo(pic, { y: -34, rotation: 9 }, { y: 0, rotation: 0, duration: .8, ease: 'bounce.out', clearProps: 'transform' });
  } else if (b.closest('.sizes')) { box.querySelectorAll('.sizes button').forEach(x => x.setAttribute('aria-pressed', x === b)); box.querySelector('.price').innerHTML = money(priceOf(box.dataset.id, b.textContent)); }
});
drawBasket(); drawFavs();

/* ---------- Pages: home, all products (#products) and one page for each product (#p-mango) ---------- */
const PAGES = { products: 'shop', about: 'about', contact: 'contact' }, seen = { home: 0, shop: 0, item: 0, about: 0, contact: 0 };                       // where you were on each page
let item = null;
function route() {
  const hash = location.hash.slice(1), p = hash.startsWith('p-') && byId(hash.slice(2)), to = p ? 'item' : PAGES[hash] || 'home', from = page;
  if (to === 'home' && from === 'home') return;
  if (from !== to) { seen[from] = scrollY; page = to; for (const n in seen) $('#' + n).hidden = n !== to; if (lenis) lenis.resize(); if (to === 'home') { measure(); ScrollTrigger.refresh(); } }
  if (p) openItem(p, from === 'item');
  const el = to === 'home' && hash && document.getElementById(hash);
  if (from !== to || to === 'item') scrollTo(to === 'item' ? 0 : el || (to === 'home' || (from === 'item' && to === 'shop') ? seen[to] : 0), from !== to);
  if (!calm && from !== to && to !== 'item') gsap.from(to === 'home' ? '#home main' : '#' + to, { opacity: 0, duration: .45, clearProps: 'opacity' });
  document.title = p ? p.name + ', Nutora' : to === 'about' ? 'About us, Nutora' : to === 'contact' ? 'Contact, Nutora' : 'Nutora nut shop'; markMenu();
}
/* menu: underline the page you are on, open and close on phones */
function markMenu() { $$('#menu a').forEach(a => { const id = a.getAttribute('href').slice(1); if ((PAGES[id] || 'home') === page) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); tone(); }
/* on a product page the bar sits on a deep colour, so its text turns light */
function tone() {
  const y = scrollY + 40, split = $('.split').offsetHeight, on = page === 'item' && y < split;
  $('header').classList.toggle('light', on); $('header').classList.toggle('lightlogo', on && !wide && y > $('.half').offsetHeight);
}
addEventListener('scroll', tone, { passive: true }); addEventListener('resize', tone);
markMenu();
const openMenu = on => { $('#menu').classList.toggle('open', on); $('#navMenu').setAttribute('aria-expanded', on); };
$('#navMenu').onclick = () => openMenu(!$('#menu').classList.contains('open'));
document.addEventListener('click', e => { if (!e.target.closest('#navMenu')) openMenu(false); });
addEventListener('scroll', () => { openMenu(false); $('#top').classList.toggle('on', scrollY > innerHeight * .8); }, { passive: true });
$('#top').onclick = () => scrollTo(0);

/* side panels */
for (const [btn, box] of [['#navCart', '#cartBox'], ['#navFavs', '#favBox']]) {
  const d = $(box);
  $(btn).onclick = () => { d.showModal(); if (lenis) lenis.stop(); };
  d.onclick = e => { if (e.target.closest('.shut, a[href^="#"]') || (e.target === d && e.clientX < d.getBoundingClientRect().left)) d.close(); };      // cross, a product link, or a click beside the panel
  d.onclose = () => { if (lenis) lenis.start(); };
}

/* about page: the three ranges */
$('#kinds').innerHTML = [['Nuts', '#ffb870', 'nuts'], ['Dried fruits', '#ff9fbd', 'fruits'], ['Seeds', '#b9c6ff', 'seeds']].filter(k => GROUPS.includes(k[0])).map(([g, col, pic]) => {
  const names = PRODUCTS.filter(p => p.group === g && p.id !== 'mixed').map(p => p.name.replace(' seeds', '').replace(' chips', '').toLowerCase()), few = names.slice(0, 3).join(', ') + (names.length > 3 ? ' and more' : ''), text = names.length > 3 ? few : names.join(' and ');
  return `<a href="#products" data-g="${g}" style="--c:${col}"><h3>${g}</h3><p>${text[0].toUpperCase() + text.slice(1)}</p><img src="img/pile-${pic}.webp" alt="" loading="lazy"></a>`;
}).join('');

/* contact page form: writes the WhatsApp message. The draft is kept until the tab is closed */
{
  const name = $('#askName'), topic = $('#askTopic'), text = $('#askText'), note = $('#askNote'), send = $('#askSend'), first = note.textContent;
  try { const d = JSON.parse(sessionStorage.getItem('nutora-ask')); if (d) { name.value = d[0]; topic.value = d[1]; text.value = d[2]; } } catch (e) {}
  const write = () => {
    send.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi Nutora${name.value.trim() ? ', this is ' + name.value.trim() : ''}.\n${topic.value}: ${text.value.trim()}`)}`;
    if (text.value.trim()) { note.textContent = first; note.className = ''; }
    try { sessionStorage.setItem('nutora-ask', JSON.stringify([name.value, topic.value, text.value])); } catch (e) {}
  };
  $('#ask').addEventListener('input', write); write();
  $('#ask').onsubmit = e => e.preventDefault();
  send.onclick = e => { if (!text.value.trim()) { e.preventDefault(); note.textContent = 'Please write your message first.'; note.className = 'bad'; text.focus(); } };
}

/* contact details in the footer and on the contact page */
{
  const el = (tag, text, attrs = {}) => Object.assign(document.createElement(tag), { textContent: text }, attrs), li = x => { const l = el('li', ''); l.append(x); return l; };
  $('#fChat').href = `https://wa.me/${WHATSAPP}`;
  for (const k of ['f', 'c']) {
    $(`#${k}Contact`).append(li(el('a', CONTACT.phone, { href: 'tel:' + CONTACT.phone.replace(/ /g, '') })), li(el('a', CONTACT.email, { href: 'mailto:' + CONTACT.email })), li(el('a', CONTACT.address, { href: 'https://www.google.com/maps/search/' + encodeURIComponent(CONTACT.address), target: '_blank', rel: 'noopener' })));
    CONTACT.hours.forEach(([d, t]) => { const r = el('div', ''); r.append(el('dt', d), el('dd', t)); $(`#${k}Hours`).append(r); });
    CONTACT.social.forEach(([n, u]) => $(`#${k}Social`).append(el('a', n, { href: u, target: '_blank', rel: 'noopener' })));
  }
  $('#fOrder').onclick = () => $('#navCart').click();
  $$('footer [data-g], #kinds [data-g]').forEach(a => a.addEventListener('click', () => { const b = $$('#filter button').find(x => x.textContent === a.dataset.g); if (b) b.click(); }));
}

/* opening animation: only on the home page. A click skips it */
{
  const box = $('#intro'), end = () => { if (box.isConnected) { box.remove(); if (lenis && !$('dialog[open]')) lenis.start(); } };
  if (calm || location.hash) end();
  else {
    if (lenis) lenis.stop();
    const q = s => box.querySelectorAll(s), t = gsap.timeline(), lift = () => gsap.to(box, { yPercent: -100, duration: .8, ease: 'power4.inOut', onComplete: end });
    const svg = box.firstElementChild, nut = q('.nut')[0], v = svg.viewBox.baseVal, n = nut.parentNode.transform.baseVal.getItem(0).matrix;
    const mid = (v.x + v.width / 2 - n.e) / nut.parentNode.transform.baseVal.getItem(1).matrix.a;                       // start in the middle of the screen
    t.set(q('.hl'), { svgOrigin: '0 54', rotation: 5 }).set(q('.hr'), { svgOrigin: '0 54', rotation: -5 }).set(q('.kn'), { svgOrigin: '0 33', scale: 0 })
      .set(nut, { x: mid, scale: 2.1, svgOrigin: '0 0' }).set(q('.lt'), { opacity: 0, y: 60 })
      .from(nut, { opacity: 0, duration: .25 }).to(nut, { rotation: 9, duration: .09, repeat: 5, yoyo: true, ease: 'sine.inOut' })
      .set(nut, { rotation: 0 }).to(q('.hl,.hr'), { rotation: 0, duration: .5, ease: 'back.out(3)' }).to(q('.kn'), { scale: 1, duration: .5, ease: 'back.out(2.5)' }, '<')
      .to(nut, { x: 0, scale: 1, duration: .6, ease: 'power3.inOut' }, '+=.1').to(q('.lt'), { opacity: 1, y: 0, duration: .5, stagger: .05, ease: 'back.out(2)' }, '-=.3')
      .add(() => { const start = performance.now(), wait = () => document.documentElement.dataset.ready || performance.now() - start > 3000 ? lift() : setTimeout(wait, 100); setTimeout(wait, 450); });
    box.onclick = () => { t.kill(); lift(); };
  }
}

addEventListener('hashchange', route);
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href').slice(1);
  if (id.startsWith('p-')) return;
  if (PAGES[id]) { if (page === PAGES[id]) { e.preventDefault(); scrollTo(0); } return; }
  if (page === 'home') { e.preventDefault(); scrollTo(id === 'hero' ? 0 : document.getElementById(id)); }     // glide on the home page
});

/* detail page: real pieces on the left half, pouch on the right. The halves slide in opposite directions */
let way = 1;
function openItem(p, slide) {
  if (item === p) return; if (item && slide) way = way || 1; item = p;
  const L = $('.half.left'), R = $('.half.right'), old = [L.lastElementChild, R.lastElementChild];
  L.insertAdjacentHTML('beforeend', `<div class="pane" style="background:${p.split[0]}"><h1 style="--n:${p.name.length}">${p.name}</h1><img src="img/heap-${p.id}.webp" alt=""></div>`);
  R.insertAdjacentHTML('beforeend', `<div class="pane" style="background:${p.split[1]}"><img src="img/pouch-${p.id}.webp" alt="${p.name} pouch"></div>`);
  $('.split').style.setProperty('--right', p.split[1]);
  const info = $('.info'), write = () => {
    info.dataset.id = p.id;
    info.innerHTML = `<a class="back" href="#products">All products</a><p class="lead">${p.text}</p><p>${p.about}</p>
      <div class="deal">${p.fact ? `<div class="num"><b>${p.fact[0]}<small> ${p.fact[1]}</small></b><span>${p.fact[2]}</span>${p.fact[1] === 'g' ? '<small>About. Source: USDA FoodData Central.</small>' : ''}</div>` : ''}
      <div class="buy"><b class="price">${money(priceOf(p.id))}</b><div class="sizes">${SIZES.map((s, i) => `<button aria-pressed="${i === 1}">${s}</button>`).join('')}</div><div class="acts"><button class="add">Add to cart</button>${heart(p)}</div></div></div>`;
  };
  gsap.killTweensOf(info);
  if (calm || !slide) write(); else gsap.to(info, { opacity: 0, y: -24, duration: .25, onComplete: write });
  if (!calm) gsap.fromTo(info, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .7, delay: slide ? .6 : .5, ease: 'power3.out', immediateRender: !slide, overwrite: false });
  $('#with').innerHTML = p.goodWith.map(t => `<li>${t}</li>`).join('');
  const others = PRODUCTS.filter(q => q !== p), k = PRODUCTS.indexOf(p); $('#moreCards').innerHTML = [0, 5, 10, 15].map(n => card(others[(k + n) % others.length])).join('');
  const l = L.lastElementChild, r = R.lastElementChild, clear = () => old.forEach(el => el && el.remove());
  [L, R].forEach(h => { while (h.children.length > 2) h.firstElementChild.remove(); });
  if (calm) return clear();
  const go = { duration: 1, ease: 'expo.inOut' }, w = way;
  gsap.fromTo(l, { yPercent: 100 * w }, { yPercent: 0, ...go }); gsap.fromTo(r, { yPercent: -100 * w }, { yPercent: 0, ...go, onComplete: clear });
  if (slide && old[0]) { gsap.to(old[0], { yPercent: -100 * w, ...go }); gsap.to(old[1], { yPercent: 100 * w, ...go }); } else clear();
  r.firstChild.animate([{ rotate: -14 * w + 'deg' }, { rotate: 2 * w + 'deg', offset: .75 }, { rotate: '0deg' }], { duration: 1500, delay: 200, fill: 'backwards', easing: 'ease-out' });
}
function nextItem(d) { way = d; location.hash = 'p-' + PRODUCTS[(PRODUCTS.indexOf(item) + d + PRODUCTS.length) % PRODUCTS.length].id; }
$('#itemNext').onclick = () => nextItem(1); $('#itemPrev').onclick = () => nextItem(-1);

/* ---------- Backgrounds ---------- */
$('#skyHero').style.background = '#ffcf1f';
$('#skyA').style.background = PRODUCTS[0].bg; $('#skyB').style.opacity = 0;
function changeSky(bg) {
  const A = $('#skyA'), B = $('#skyB'); gsap.killTweensOf(B);
  if (+B.style.opacity > .5) A.style.background = B.style.background;
  B.style.background = bg;
  gsap.fromTo(B, { opacity: 0 }, { opacity: 1, duration: calm ? 0 : .8, ease: 'power1.inOut', onComplete() { A.style.background = B.style.background; B.style.opacity = 0; } });
}

/* ---------- Product slider ---------- */
let now = 0, refill = () => {};
$('#tabs').innerHTML = GROUPS.map(g => `<button>${g}</button>`).join('');
$('#picks').innerHTML = PRODUCTS.map(p => `<button>${p.name}</button>`).join('');
const picks = [...$('#picks').children], tabs = [...$('#tabs').children];
function mark() {
  const g = PRODUCTS[now].group;
  tabs.forEach((b, i) => b.setAttribute('aria-pressed', GROUPS[i] === g));
  picks.forEach((b, i) => { b.setAttribute('aria-pressed', i === now); b.hidden = PRODUCTS[i].group !== g; });
  const on = picks[now], box = $('#picks'); box.scrollTo({ left: on.offsetLeft - box.offsetLeft - 20, behavior: calm ? 'auto' : 'smooth' });
}
mark();
function show(i, dir) {
  i = (i + PRODUCTS.length) % PRODUCTS.length; if (i === now) return;
  dir = dir || (i > now ? 1 : -1); now = i; const p = PRODUCTS[i];
  mark(); changeSky(p.bg); refill(p.id, dir);
  gsap.killTweensOf('#pName,#pText');
  gsap.timeline().to('#pName,#pText', { x: -50 * dir, opacity: 0, duration: calm ? 0 : .22, stagger: .04 })
    .add(() => { const q = PRODUCTS[now]; $('#pName').textContent = $('#ghost').textContent = q.name; $('#pText').textContent = q.text; $('#pMore').href = '#p-' + q.id; })
    .fromTo('#pName,#pText', { x: 60 * dir }, { x: 0, opacity: 1, duration: calm ? 0 : .5, stagger: .06, ease: 'power3.out' });
}
tabs.forEach((b, i) => b.onclick = () => show(PRODUCTS.findIndex(p => p.group === GROUPS[i])));
picks.forEach((b, i) => b.onclick = () => show(i));
$('#next').onclick = () => show(now + 1, 1);
$('#prev').onclick = () => show(now - 1, -1);
$('#pAdd').onclick = e => { add(PRODUCTS[now].id, SIZES[1]); e.target.textContent = 'Added, ' + SIZES[1]; setTimeout(() => e.target.textContent = 'Add to cart', 1200); };
addEventListener('keydown', e => { if (page === 'item') { if (e.key === 'ArrowRight') nextItem(1); if (e.key === 'ArrowLeft') nextItem(-1); } if (page !== 'home') return; const r = $('#nuts').getBoundingClientRect(); if (r.top < 200 && r.bottom > 300) { if (e.key === 'ArrowRight') show(now + 1, 1); if (e.key === 'ArrowLeft') show(now - 1, -1); } });

/* ---------- Decoration ---------- */
/* loose nuts in the lower sections: section, nut, left %, top %, size, turn, drift */
[].forEach(([where, nut, l, t, size, r, move]) => {
  const im = new Image(); im.src = `img/nut-${nut}.webp`; im.alt = ''; im.className = 'deco'; im.style.cssText = `left:${l}%;top:${t}%;width:min(${size}px,${size / 9}vw)`; $(where).prepend(im);
  gsap.set(im, { rotation: r }); if (!calm) gsap.fromTo(im, { y: move }, { y: -move, rotation: r + 50, ease: 'none', scrollTrigger: { trigger: where, start: 'top bottom', end: 'bottom top', scrub: 1 } });
});

/* ---------- Scroll position: a = hero (0..1), b = pour (0..1) ---------- */
const S = { a: 0, b: 0, d: 0 };
gsap.to(S, { a: 1, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', endTrigger: '#pour', end: 'top top', scrub } });
gsap.to(S, { b: 1, ease: 'none', scrollTrigger: { trigger: '#pour', start: 'top top', endTrigger: '#protein', end: 'top top', scrub } });
gsap.to(S, { d: 1, ease: 'none', scrollTrigger: { trigger: '#nuts', start: 'top bottom', end: 'top top', scrub } });
/* protein numbers slide in from both sides and count up while the hands stay in the middle */
$('#facts').innerHTML = PROTEIN.map(([id, g], i) => `<div class="fact ${i < 2 ? 'l' : 'r'} ${i % 2 ? 'b' : 't'}"><img src="img/nut-${id}.webp" alt=""><div><b><em style="font-style:normal">${g}</em><small> g</small></b><span>${byId(id).name}</span></div><i></i></div>`).join('');
if (!calm) {
  const t = gsap.timeline({ defaults: { ease: 'power2.out' }, scrollTrigger: { trigger: '#protein', start: 'top 8%', end: 'bottom bottom', scrub } });
  t.from('#protein h2', { opacity: 0, y: 40, duration: .3 }, 0);
  $$('.fact').forEach((el, i) => { const n = { v: 0 }, em = el.querySelector('em'), g = PROTEIN[i][1], at = .25 + i * .22, side = el.classList.contains('l') ? -1 : 1;
    t.from(el, { opacity: 0, x: 120 * side, duration: .35 }, at).from(el.querySelector('img'), { rotation: 200 * side, duration: .5 }, at).from(el.querySelector('i'), { scaleX: 0, duration: .3 }, at + .2)
      .to(n, { v: g, duration: .4, ease: 'none', onUpdate: () => em.textContent = round(n.v) }, at); });
  t.from('#protein .small', { opacity: 0, duration: .2 }, 1.1).to({}, { duration: .4 });
  gsap.fromTo('#protein .pin', { opacity: 1 }, { opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '#protein', start: 'bottom 98%', end: 'bottom 62%', scrub: true } });
}
for (const id of ['#hero', '#pour']) gsap.fromTo(id + ' .copy', { opacity: 1 }, { opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: id, start: 'bottom 98%', end: 'bottom 72%', scrub: true } });
for (const id of ['#pour', '#nuts']) gsap.from(id + ' .pin', { opacity: 0, ease: 'none', scrollTrigger: { trigger: id, start: 'top 30%', end: 'top 2%', scrub: true } });
let covered = false;                       // true once the solid sections hide the scene
ScrollTrigger.create({ trigger: '#best-sellers', start: 'top top', end: 'max', onToggle: t => { covered = t.isActive; $('#scene').style.visibility = covered ? 'hidden' : ''; } });

/* ---------- Pistachio film ---------- */
const FRAMES = 48;                         // img/hero/00.webp to 47.webp, cut from the cracking video
const crack = $('#crack'), crackCtx = crack.getContext('2d'), kernelImg = $('#kernel');
const film = Array.from({ length: FRAMES + 1 }, () => null); let drawn = -1;
async function load(i) {
  const im = new Image(); im.src = i === FRAMES ? 'img/shells.webp' : `img/hero/${String(i).padStart(2, '0')}.webp`;
  try { await im.decode(); film[i] = im; if (window.createImageBitmap) film[i] = await createImageBitmap(im, innerWidth < 760 ? { resizeWidth: 800, resizeHeight: 450 } : {}); } catch (e) {}   // ready to draw, so no stutter while scrolling
  drawn = -1;
}
load(0).then(async () => { await load(FRAMES); for (let i = 1; i < FRAMES; i += 4) await Promise.all([0, 1, 2, 3].map(k => i + k < FRAMES ? load(i + k) : 0)); });
function drawFilm(i) {
  while (i > 0 && !film[i]) i = i === FRAMES ? FRAMES - 1 : i - 1;
  if (i === drawn || !film[i]) return; drawn = i;
  crackCtx.clearRect(0, 0, 1120, 630); crackCtx.drawImage(film[i], 0, 0, 1120, 630);
}

/* sizes in "world units": the screen is always H units tall */
const H = 6.43; let under = 345, W = 6, wide = true, px1 = 100, SW = 0, SH = 0;
function measure() {
  SW = innerWidth; SH = $('#scene').clientHeight || innerHeight; px1 = SH / H; W = SW / px1; wide = SW > 760 || (SW > 560 && SW / SH > 1.3);      // same rule as the phone layout in style.css
  /* on phones the pistachio fills the space under the text, whatever the screen height */
  const copy = $('#hero .copy'); if (copy.offsetHeight) under = copy.offsetTop + copy.offsetHeight;
  crack.base = round((wide ? min(5.9, W * .56) : min(4.1, W * 1.22, (SH - under) / px1 * 1.12)) * px1); crack.style.height = crack.base + 'px'; crack.style.width = (crack.w = crack.base * 16 / 9) + 'px';
  kernelImg.base = round(crack.base * .483); kernelImg.style.height = kernelImg.base + 'px'; kernelImg.style.width = (kernelImg.w = kernelImg.base * 199 / 348) + 'px';
}
measure(); addEventListener('resize', measure); if (document.fonts) document.fonts.ready.then(measure);
const place = (el, x, y, h, turn) => { el.style.visibility = 'inherit'; el.style.transform = `translate3d(${SW / 2 + x * px1 - el.w / 2}px,${SH / 2 - y * px1 - el.base / 2}px,0) rotate(${turn}deg) scale(${h * px1 / el.base})`; };
const hide = el => { el.style.visibility = 'hidden'; };

const mouse = { x: 0, y: 0 };
if (!calm) { const mx = gsap.quickTo(mouse, 'x', { duration: 1 }), my = gsap.quickTo(mouse, 'y', { duration: 1 }); addEventListener('pointermove', e => { mx(e.clientX / innerWidth - .5); my(e.clientY / innerHeight - .5); }); }
/* what the bowl is doing: which product it holds, how far the fall has played (seconds), how far it has slid sideways, how far the overflow has played */
const Bowl = { holds: 'all', time: 0, slide: 0, spill: 0 };
let stage3D = () => {}, wanted = 'all';
const ghost = $('#ghost'), ground = $('#ground'), skyWrap = $('#skyWrap'), skyCream = $('#skyCream'), skyPour = $('#skyPour');

function frame() {
  if (page !== 'home' || covered) return;
  const T = calm ? 0 : gsap.ticker.time, { a, b, d } = S, cx = wide ? W * .22 : 0, mid = step(.7, 1, b), leave = step(.08, .78, d);
  skyWrap.style.opacity = step(.7, .97, a);
  skyPour.style.opacity = b < 1 ? step(.7, .97, a) : 0;
  skyCream.style.opacity = step(.68, .95, b) * (1 - step(.1, .7, d));
  ghost.style.transform = `translate3d(${mix(8, -34, (a + b) / 2)}vw,-50%,0)`;

  /* the bowl. u = world units for one pixel of the 1024 px bowl photo. On phones it moves below the buttons */
  const up = step(.22, .9, d), into = 1, free = (SH - 440) / px1;
  const u = wide ? min(4.3, W * .42) / 815 : mix(min(3, W * .86) / 815, min(2.75, W * .8, max(1.2, free * 1.02)) / 815, into);
  const bx = cx, by = mix(-6.5, wide ? -1 : mix(-1.5, H / 2 - 392 / px1 - 455 * u, into), up);
  ground.style.transform = `translate3d(0,${SH / 2 - (by - 150 * u) * px1}px,0)`;

  /* the hands. v = world units for one pixel of the hand photo, hx/py = the hollow of the palms. They come up, get filled, glide to the middle, then sink */
  const v = wide ? min(.0054, W * .00052) : min(.0041, W * .00132, (H - 336 / px1) / 969), handUp = step(.7, 1, a);
  const palm = min(mix(wide ? -.45 : -1.05, wide ? -.25 : -1.2, mid), -H / 2 + 632 * v - .06), hand = cx * (1 - mid), py = mix(-7, palm, handUp) - leave * 7;

  /* pistachio film. The shells float away, the kernel moves above the bowl and is then dropped by the physics */
  const open = step(.03, .64, a), away = step(.68, 1, a), fh = crack.base / px1 * (1 - open * (wide ? .22 : .26));
  const hx = cx, hy = (wide ? -.15 : H / 2 - (under + SH) / 2 / px1) + sin(T * .9) * .07;
  if (away < 1) { drawFilm(open >= .999 ? FRAMES : round(open * (FRAMES - 1))); place(crack, hx - mouse.x * .2, hy + away * 6.5, fh, away * -14); } else hide(crack);
  if (open >= .999 && b <= 0) place(kernelImg, hx, mix(hy + fh * .218, py + 235 * 2.2 * .53 * v, away), mix(fh * .483, 105 * v, away), 0); else hide(kernelImg);

  /* scrolling plays the fall into the hands. The basket is filled by itself when it arrives, and emptied again on the way back */
  if (d > .38 && wanted === 'all') refill(PRODUCTS[now].id, 1, true); else if (d < .12 && wanted !== 'all') refill('all');
  stage3D({ T, a, b, up, u, bx, by, away, v, hand, py, handUp, leave, handTime: max(0, b / .74) * HANDFALL.frames / HANDFALL.fps });
}
gsap.ticker.add(frame);

/* ---------- Loose nuts, dried fruits and the bowl ---------- */
/* real-life size of each piece compared with a pistachio, and size when a bowl holds only that */
const SIZE = { pistachio: 1, cashew: 1.1, almond: 1, walnut: 1.2, mango: 1.6, pineapple: 1.45, apricot: 1.1, raisin: .72, dates: 1.25, cranberry: .74, kernel: 1.05,
  hazelnut: .95, pecan: 1.2, macadamia: .95, peanut: .9, sultana: .72, fig: 1.3, banana: 1.1, pumpkin: .66, sunflower: .68 };
const BOWL = { ...SIZE, raisin: .92, cranberry: .94, mango: 1.5, pineapple: 1.35, walnut: 1.15, peanut: 1.05, sultana: .95, pumpkin: 1.02, sunflower: 1.05, hazelnut: 1.02, macadamia: 1.02 };
const NUTS = ['pistachio', 'cashew', 'almond', 'walnut'], ALL = ['pistachio', 'mango', 'cashew', 'cranberry', 'almond', 'apricot', 'walnut', 'raisin', 'pineapple', 'dates', 'hazelnut', 'sultana', 'pecan', 'banana', 'peanut', 'pumpkin', 'fig', 'macadamia', 'sunflower'];

/* recorded physics: position of piece i at time t. One unit is the inside radius of the basket, or of the hollow of the hands */
const unpack = f => { f.track = new Int16Array(Uint8Array.from(atob(f.data), c => c.charCodeAt(0)).buffer); f.length = f.frames / f.fps; };
unpack(FALL); unpack(HANDFALL); unpack(SPILL);
const at = [0, 0, 0, 0, 0];
function fall(F, i, t) {
  const f = min(F.frames - 1.001, max(0, t * F.fps)), k = f | 0, m = f - k, A = (k * F.pieces + i) * 5, B = A + F.pieces * 5;
  for (let c = 0; c < 5; c++) at[c] = (F.track[A + c] + (F.track[B + c] - F.track[A + c]) * m) / 1000;
  return at;
}

async function stage() {
  const canvas = $('#stage'), rnd = gsap.utils.random;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
  await Nuts3D.loadPhotos(PHOTOS);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 60); cam.position.z = 12;
  const shade = Nuts3D.shadow(), back = Nuts3D.picture(Nuts3D.photo('bowl')), front = Nuts3D.picture(Nuts3D.photo('bowlFront'));
  shade.renderOrder = 20; back.renderOrder = 21; front.renderOrder = 60; const hands = Nuts3D.picture(Nuts3D.photo('hands')), thumbs = Nuts3D.picture(Nuts3D.photo('handsFront'));
  hands.renderOrder = 100; thumbs.renderOrder = 190; scene.add(shade, back, front, hands, thumbs);
  const soft = Nuts3D.shadow().material.map;

  /* pieces that live in the bowl, each with its own soft shadow */
  const pieces = n => Array.from({ length: n }, (_, i) => {
    const home = i ? ALL[(i * 7) % ALL.length] : 'kernel', o = Nuts3D.make(home), s = Nuts3D.picture(soft); scene.add(s, o);
    return { o, s, home, type: home, turn: i ? rnd(0, 6.3) : 0, light: rnd(.93, 1.06), size: rnd(.93, 1.08) };
  });
  const pile = pieces(FALL.pieces), spill = pieces(SPILL.pieces), handful = pieces(HANDFALL.pieces);
  /* pieces that float around the pistachio */
  const floats = Array.from({ length: 32 }, (_, n) => { const type = ALL[(n * 7 + 3) % ALL.length], o = Nuts3D.make(type); scene.add(o); return { o, n, big: SIZE[type], u: (n * .7549 + .1) % 1, v: (n * .5698 + 1.3) % 1, z: mix(-6, .4, (n * .382 + 1) % 1), size: rnd(.4, .5) }; });
  function fit() { renderer.setPixelRatio(min(devicePixelRatio, wide ? 1.5 : 2)); renderer.setSize(SW, SH, false); cam.aspect = SW / SH; cam.updateProjectionMatrix(); }
  fit(); addEventListener('resize', fit);

  function swap(id) {
    Bowl.holds = id; const pick = i => id === 'mixed' ? NUTS[i % 4] : id;
    pile.forEach((n, i) => { const t = id === 'all' ? n.home : pick(i); if (t !== n.type) { n.type = t; n.o.material.map = Nuts3D.photo(t); } });
    if (id !== 'all') spill.forEach((n, i) => { n.type = pick(i); n.o.material.map = Nuts3D.photo(n.type); });
  }
  /* the full bowl slides away, an empty one slides in and is filled */
  let tl;
  refill = (id, dir, fresh) => {
    if (id === wanted) return; wanted = id; if (tl) tl.kill();
    if (id === 'all') { Bowl.time = Bowl.slide = Bowl.spill = 0; return; }
    if (calm) { swap(id); Bowl.slide = 0; Bowl.spill = SPILL.length; Bowl.time = FALL.length; return; }
    tl = gsap.timeline();
    if (fresh) { swap(id); Bowl.time = .1; Bowl.slide = Bowl.spill = 0; }
    else tl.to(Bowl, { slide: -dir, duration: .42, ease: 'power2.in' }, 0).add(() => { swap(id); Bowl.slide = dir; Bowl.spill = 0; Bowl.time = .1; });
    tl.to(Bowl, { slide: 0, duration: .6, ease: 'power3.out' }).to(Bowl, { time: FALL.length, duration: FALL.length - .1, ease: 'none' }, '<.12').to(Bowl, { spill: SPILL.length, duration: SPILL.length, ease: 'none' }, '<2.75');      // full, so the rest rolls over the rim
  };

  /* draw one recorded pile. cfg: where it is, how big, and the camera angle of its photo */
  function drawPile(list, F, time, sizes, c) {
    list.forEach((n, i) => {
      const on = c.on && time > F.start[i]; n.o.visible = n.s.visible = on; if (!on) return;
      const [x, y, z, turn, tip] = fall(F, i, time), sx = c.x + x * c.r, sy = c.y + (y * c.up - z * c.fw) * c.r;
      const depth = z * c.up + y * c.fw, size = c.size * sizes[n.type] * n.size * (1 + max(0, y - .3) * c.near), mat = n.o.material;
      n.o.position.set(sx, sy, 0); n.o.scale.set(size * (.74 + .26 * Math.abs(cos(tip))), size, 1); mat.rotation = n.turn + turn;      // looks narrower as it tumbles
      const order = c.order(y, z, x) + (depth + 1.2) * 12; n.o.renderOrder = order; n.s.renderOrder = order - .01;
      const l = (mix(1.02, c.dark, step(c.top, c.floor, y)) + depth * .05) * n.light; mat.color.setRGB(l, l, l); mat.opacity = 1 - step(c.roof - .5, c.roof, y);
      n.s.position.set(sx + size * .05, sy - size * .12, 0); n.s.scale.set(size * 1.25, size * 1.15, 1); n.s.material.opacity = .62 * step(.95, .35, y);
    });
  }
  stage3D = ({ T, a, b, up, u, bx, by, away, v, hand, py, handUp, leave, handTime }) => {
    cam.position.x = mouse.x * .3; cam.position.y = -mouse.y * .25; cam.lookAt(0, 0, 0);
    /* hands */
    const show = handUp > 0 && leave < 1, sway = sin(T * .8) * .025;
    for (const o of [hands, thumbs]) { o.visible = show; o.scale.set(864 * v, 1152 * v, 1); o.position.set(hand, py - 71 * v + sway, 0); }
    drawPile(handful, HANDFALL, handTime, SIZE, { on: show && b > 0, x: hand, y: py + sway, r: 235 * v, size: 98 * v, up: .53, fw: .85, near: .12, dark: .72, top: .1, floor: -.4, roof: wide ? 9 : 2.6, order: () => 110 });
    /* basket */
    bx += Bowl.slide * (W / 2 + 3 + (Bowl.slide > 0 ? -bx : bx));
    for (const o of [back, front]) { o.visible = up > 0; o.scale.setScalar(1024 * u); o.position.set(bx, by + 34 * u, 0); }
    shade.visible = up > 0; shade.position.set(bx, by - 288 * u, 0); shade.scale.set(900 * u, 190 * u, 1);
    const sizes = BOWL;
    drawPile(pile, FALL, Bowl.time, BOWL, { on: up > 0 && wanted !== 'all', x: bx, y: by + 132 * u, r: 384 * u, size: 152 * u, up: .9225, fw: .3859, near: 0, dark: .56, top: .1, floor: -.7, roof: wide ? 9 : 1.35, order: (y, z) => y < .12 || z < 0 ? 24 : 62 });
    /* overflow on the floor: behind the basket, in front of it, or still on top of the pile */
    drawPile(spill, SPILL, Bowl.spill, BOWL, { on: up > 0 && wanted !== 'all' && Bowl.spill > 0, x: bx, y: by + 132 * u, r: 384 * u, size: 152 * u, up: .9225, fw: .3859, near: 0, dark: .97, top: .1, floor: -.7, roof: wide ? 9 : 1.35, order: (y, z, x) => z < 0 && Math.hypot(x, z) > .98 ? 0 : 64 });
    for (const n of floats) {
      const o = n.o, zoom = (12 - n.z) / 12, rise = away * (9 + n.z * .5); o.visible = away < 1; if (!o.visible) continue;       // the camera moves down, so they leave upwards
      o.position.set((wide ? mix(-.04, .52, n.u) : mix(-.55, .55, n.u)) * W * zoom, (wide ? mix(-.55, .55, n.v) : mix(-.55, min(.02, .44 - under / SH), n.v)) * H * zoom + sin(T * .7 + n.n) * .12 + a * (wide ? 1.4 + n.z * .12 : .5) + rise, n.z);
      const c = mix(.7, 1, step(-5, 0, n.z)), s = n.size * 2 * (wide ? 1 : .78) * mix(n.big, 1, .35);
      o.renderOrder = n.z + 7; o.material.color.setRGB(c, c, c); o.scale.set(s * (.88 + .12 * cos(T * .5 + n.n * 2)), s, 1); if (!calm) o.material.rotation += .003 * (n.n % 2 ? 1 : -1);
    }
    renderer.render(scene, cam);
  };
  document.documentElement.dataset.ready = 1;
}
stage().catch(e => console.warn('3D is not available here:', e));
route();
