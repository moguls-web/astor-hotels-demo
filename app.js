/* Astor Hotels by Archer Hospitality. Content lives in data.js. */
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];
const iso = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const fmt = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const plural = (n, w, p = w + 's') => `${n} ${n === 1 ? w : p}`;
const full = h => h.name + (h.by ? ' ' + h.by : '');
const line = h => h.tagline.replace('<br>', ' ');
const count = city => { const n = CITIES.find(c => c[0] === city)[1].length; return n === 1 ? 'One hotel' : 'Three hotels'; };

function bookUrl(h, s) {
  const ci = iso(s.in), co = iso(s.out);
  if (h.book.type === 'swift') return `${h.book.url}&checkIn=${ci}&checkOut=${co}`;
  if (h.book.type === 'hilton') return `https://www.hilton.com/en/book/reservation/rooms/?ctyhocn=AGRDTDI&arrivalDate=${ci}&departureDate=${co}&room1NumAdults=${Math.min(4, Math.ceil(s.adults / s.rooms))}${s.children ? `&room1NumChildren=${s.children}` : ''}`;
  return h.book.url;
}

/* ───────── Booking bar ───────── */
function Booking(root, opts = {}) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const s = { dest: opts.dest || null, in: null, out: null, rooms: 1, adults: 2, children: 0, month: new Date(today.getFullYear(), today.getMonth(), 1) };
  let open = null;
  const field = (n, label, role) => `<div class="f" data-f="${n}"><button type="button" class="f-btn" aria-haspopup="${role}" aria-expanded="false"><small>${label}</small><span></span></button><div class="pop pop-${n === 'dates' ? 'cal' : n}" ${role === 'listbox' ? 'role="listbox"' : ''} hidden></div></div>`;
  root.innerHTML = field('dest', 'Destination', 'listbox') + field('dates', 'Check in — Check out', 'dialog') + field('guests', 'Guests', 'dialog') +
    '<button type="submit" class="caw-submit">Check rates</button><p class="caw-note" aria-live="polite"></p>';
  const F = n => $(`[data-f=${n}]`, root), btn = n => $('.f-btn', F(n)), pop = n => $('.pop', F(n));

  function show(n) {
    if (open && open !== n) hide();
    open = n; pop(n).hidden = false; btn(n).setAttribute('aria-expanded', 'true');
    if (n === 'dest') renderDest(); if (n === 'dates') renderCal(); if (n === 'guests') renderGuests();
  }
  function hide() { if (!open) return; pop(open).hidden = true; btn(open).setAttribute('aria-expanded', 'false'); open = null; }
  ['dest', 'dates', 'guests'].forEach(n => btn(n).addEventListener('click', () => open === n ? hide() : show(n)));
  document.addEventListener('pointerdown', e => { if (open && !F(open).contains(e.target)) hide(); });
  root.addEventListener('keydown', e => { if (e.key === 'Escape' && open) { const n = open; hide(); btn(n).focus(); } });

  function renderDest() {
    pop('dest').innerHTML = CITIES.map(([city, list]) => `<h5>${city}</h5>` + list.map(k =>
      `<button type="button" role="option" data-k="${k}" aria-selected="${s.dest === k}">${full(HOTELS[k])}<small>${HOTELS[k].place}</small></button>`).join('')).join('');
  }
  pop('dest').addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    s.dest = b.dataset.k; hide(); sync();
    if (!s.in) show('dates'); else btn('dest').focus();
  });

  function renderCal() {
    const y = s.month.getFullYear(), m = s.month.getMonth(), first = new Date(y, m, 1);
    const days = new Date(y, m + 1, 0).getDate();
    const atStart = y === today.getFullYear() && m === today.getMonth();
    let h = `<div class="cal-head"><button type="button" class="cal-nav prev" aria-label="Previous month" ${atStart ? 'disabled' : ''}></button>
      <b>${first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</b>
      <button type="button" class="cal-nav next" aria-label="Next month"></button></div><div class="cal-grid">`;
    h += ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => `<span>${d}</span>`).join('') + '<i></i>'.repeat(first.getDay());
    for (let d = 1; d <= days; d++) {
      const t = new Date(y, m, d).getTime();
      const cls = t === s.in ? 'in' : t === s.out ? 'out' : (s.in && s.out && t > s.in && t < s.out) ? 'mid' : '';
      h += `<button type="button" data-t="${t}" class="${cls}" ${t < today.getTime() ? 'disabled' : ''} aria-label="${new Date(t).toDateString()}">${d}</button>`;
    }
    const nights = s.in && s.out ? Math.round((s.out - s.in) / 864e5) : 0;
    h += `</div><p class="cal-foot">${!s.in ? 'Select your check-in date' : !s.out ? 'Now select your check-out date' : `${fmt(s.in)} to ${fmt(s.out)}, ${plural(nights, 'night')}`}</p>`;
    pop('dates').innerHTML = h;
  }
  pop('dates').addEventListener('click', e => {
    const nav = e.target.closest('.cal-nav'), day = e.target.closest('[data-t]');
    if (nav && !nav.disabled) { s.month = new Date(s.month.getFullYear(), s.month.getMonth() + (nav.classList.contains('next') ? 1 : -1), 1); renderCal(); }
    if (day && !day.disabled) {
      const t = +day.dataset.t;
      if (!s.in || s.out || t <= s.in) { s.in = t; s.out = null; } else s.out = t;
      renderCal(); sync();
      if (s.out) setTimeout(() => { if (open === 'dates') { hide(); $('.caw-submit', root).focus(); } }, 350);
    }
  });

  function renderGuests() {
    const row = (k, label, hint, min, max) => `<div class="step"><span>${label}${hint ? `<small>${hint}</small>` : ''}</span><div>
      <button type="button" data-k="${k}" data-d="-1" aria-label="Fewer ${label}" ${s[k] <= min ? 'disabled' : ''}>−</button><b>${s[k]}</b>
      <button type="button" data-k="${k}" data-d="1" aria-label="More ${label}" ${s[k] >= max ? 'disabled' : ''}>+</button></div></div>`;
    pop('guests').innerHTML = row('rooms', 'Rooms', '', 1, 5) + row('adults', 'Adults', '', s.rooms, 10) + row('children', 'Children', 'Under 12', 0, 6) +
      '<button type="button" class="pop-done">Done</button>';
  }
  pop('guests').addEventListener('click', e => {
    const b = e.target.closest('[data-k]');
    if (b && !b.disabled) { s[b.dataset.k] += +b.dataset.d; if (s.adults < s.rooms) s.adults = s.rooms; renderGuests(); sync(); }
    if (e.target.closest('.pop-done')) { hide(); btn('guests').focus(); }
  });

  function sync() {
    const h = HOTELS[s.dest], set = (n, t) => $('span', btn(n)).textContent = t;
    set('dest', h ? full(h) : 'Find a hotel');
    set('dates', s.in && s.out ? `${fmt(s.in)} to ${fmt(s.out)}` : s.in ? `${fmt(s.in)} to check out` : 'Add dates');
    set('guests', `${plural(s.rooms, 'room')}, ${plural(s.adults, 'adult')}${s.children ? `, ${plural(s.children, 'child', 'children')}` : ''}`);
    $('.caw-note', root).innerHTML = h ? (s.in && s.out ? `<a href="${bookUrl(h, s)}" target="_blank" rel="noopener">Continue to ${h.book.host} →</a>` : '') : '';
  }
  function nudge() { if (!s.dest) show('dest'); else if (!s.in || !s.out) show('dates'); else return false; return true; }
  root.addEventListener('submit', e => { e.preventDefault(); if (nudge()) return; try { window.open(bookUrl(HOTELS[s.dest], s), '_blank', 'noopener'); } catch (err) {} sync(); });
  sync();
  return { root, state: s, nudge, isOpen: () => !!open, setDest(k) { s.dest = k; sync(); } };
}

const ORDER = CITIES.flatMap(c => c[1]);
const tel = p => `tel:${p.replace(/[^\d+]/g, '')}`;
const esc = s => String(s).replace(/"/g, '&quot;');

/* thin line icons for promises */
const ICONS = {
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  glass: '<path d="M7 3.5h10l-.8 6.2a4.2 4.2 0 0 1-8.4 0z"/><path d="M12 14v6.5M8.5 20.5h7"/>',
  beach: '<path d="M3.5 12a8.5 8.5 0 0 1 17 0z"/><path d="M12 12v6.5a2 2 0 0 0 4 0"/>',
  guest: '<circle cx="9.5" cy="8" r="3.4"/><path d="M3 20a6.5 6.5 0 0 1 13 0"/><path d="M19 8.5v6M16 11.5h6"/>',
  music: '<path d="M9 18V5.5l10.5-2v12.5"/><circle cx="6.6" cy="18" r="2.4"/><circle cx="17.1" cy="16" r="2.4"/>',
  bell: '<path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 9V7M10 7h4"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
  cup: '<path d="M4.5 9h11v4.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M15.5 10.5h1.8a2.2 2.2 0 0 1 0 4.4h-1.8"/><path d="M8.5 3.5c0 1.4 1 1.4 1 2.8M12 3.5c0 1.4 1 1.4 1 2.8"/>'
};
const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ICONS.heart}</svg>`;

const homeBooking = PAGE === 'home' ? Booking($('#homeBooking')) : null;
let current = { booking: homeBooking };

/* ───────── Header: Destinations menu and mobile drawer ───────── */
(function header() {
  const head = $('.site-header'), li = $('.has-mega'), trig = $('.nav-trigger'), mega = $('#mega');
  const first = HOTELS[CITIES[0][1][0]];
  mega.innerHTML = CITIES.map(([city, list]) => `<div><h4><small class="label">${count(city)}</small>${city}</h4><ul>${list.map(k =>
    `<li><a href="${go(k)}" data-img="${HOTELS[k].card}" data-cap="${full(HOTELS[k])}">${full(HOTELS[k])}<small>${HOTELS[k].place}</small></a></li>`).join('')}</ul>
    ${city === 'Goa' ? `<a class="link" href="${go('goa')}" data-img="vagator-sunset" data-cap="Goa">Discover Goa</a>` : ''}</div>`).join('') +
    `<div class="mega-preview"><img id="megaImg" src="${img(first.card)}" alt=""><p id="megaCap">${full(first)}</p></div>`;
  const preview = e => { const a = e.target.closest('[data-img]'); if (a) { $('#megaImg').src = img(a.dataset.img); $('#megaCap').textContent = a.dataset.cap; } };
  mega.addEventListener('mouseover', preview); mega.addEventListener('focusin', preview);
  const set = on => { li.classList.toggle('open', on); trig.setAttribute('aria-expanded', on); };
  trig.addEventListener('click', () => { head.classList.remove('mega-off'); set(!li.classList.contains('open')); });
  li.addEventListener('mouseenter', () => trig.setAttribute('aria-expanded', 'true'));
  li.addEventListener('mouseleave', () => { set(false); head.classList.remove('mega-off'); });
  mega.addEventListener('click', e => { if (e.target.closest('a')) { set(false); head.classList.add('mega-off'); document.activeElement.blur(); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); closeDrawer(); } });
  document.addEventListener('pointerdown', e => { if (!li.contains(e.target)) set(false); });

  const drawer = $('#drawer'), mbtn = $('.menu-btn');
  drawer.innerHTML = `<div class="drawer-top"><img src="${ROOT}assets/img/astor-wordmark-dark.png" alt="The Astor"><button type="button" class="link" data-close>Close</button></div>` +
    CITIES.map(([city, list]) => `<h4 class="label">${city}</h4><ul>${list.map(k => `<li><a href="${go(k)}">${full(HOTELS[k])}</a></li>`).join('')}${city === 'Goa' ? `<li><a href="${go('goa')}">Discover Goa</a></li>` : ''}</ul>`).join('') +
    `<h4 class="label">Explore</h4><ul><li><a href="${homeLink('hotels')}">Hotels</a></li><li><a href="${homeLink('experiences')}">Dining</a></li><li><a href="${homeLink('story')}">Archer Hospitality</a></li><li><a href="#contact">Contact</a></li></ul>
    <a class="btn" href="#top" data-focus-booking>Check rates</a>`;
  function closeDrawer() { drawer.hidden = true; mbtn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  mbtn.addEventListener('click', () => { drawer.hidden = false; mbtn.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; });
  drawer.addEventListener('click', e => { if (e.target.closest('a,[data-close]')) closeDrawer(); });
})();

/* ───────── Hero slideshow ───────── */
(function hero() {
  if (PAGE !== 'home') return;
  const frame = $('.hero-frame'), order = ['astor-kolkata', 'astor-goa', 'doubletree-agra', 'casa-anjuna', 'casa-vagator'];
  const DUR = 6500, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, elapsed = 0, last = performance.now(), hover = false;
  frame.innerHTML = order.map((k, n) => { const h = HOTELS[k]; return `<a class="slide${n ? '' : ' on'}" href="${go(k)}" aria-label="${full(h)}" ${n ? 'tabindex="-1"' : ''}>
    <img src="${img(h.hero)}" alt="" ${n ? 'loading="lazy"' : ''}><span class="slide-cap"><small>${h.place}</small><b>${full(h)}</b><i>${h.tagline}</i></span></a>`; }).join('') +
    `<div class="hero-ctrl"><span id="heroCount"></span><button type="button" class="arrow prev" aria-label="Previous hotel"></button><button type="button" class="arrow next" aria-label="Next hotel"></button></div><div class="hero-bar"></div>`;
  const slides = $$('.slide', frame), bar = $('.hero-bar', frame);
  function goSlide(n) {
    i = (n + slides.length) % slides.length; elapsed = 0;
    slides.forEach((s, k) => { s.classList.toggle('on', k === i); s.tabIndex = k === i ? 0 : -1; });
    $('#heroCount').textContent = `${String(i + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  }
  $('.prev', frame).addEventListener('click', () => goSlide(i - 1)); $('.next', frame).addEventListener('click', () => goSlide(i + 1));
  frame.addEventListener('pointerenter', () => hover = true); frame.addEventListener('pointerleave', () => hover = false);
  (function tick(now) {
    const dt = now - last; last = now;
    const paused = reduce || hover || homeBooking.isOpen() || document.hidden || document.body.dataset.view !== 'home' || scrollY > innerHeight * .7;
    if (!paused) elapsed += Math.min(dt, 100);
    if (elapsed >= DUR) goSlide(i + 1);
    bar.style.width = Math.min(100, elapsed / DUR * 100) + '%';
    requestAnimationFrame(tick);
  })(last);
  goSlide(0);
})();

/* ───────── Shared pieces ───────── */
function card(k) {
  const h = HOTELS[k];
  return `<article class="hcard"><a class="hcard-img" href="${go(k)}" aria-label="${full(h)}"><img src="${img(h.card)}" alt="${full(h)}" loading="lazy"></a>
    <p class="label">${h.place}</p><h3 class="h3">${full(h)}</h3><p>${h.blurb}</p>
    <div class="hcard-links"><a class="link" href="${go(k)}">Discover</a><a class="link" href="${go(k)}" data-book="${k}">Check rates</a></div></article>`;
}
function railNav(scope) {
  const rail = $('.rail', scope), prev = $('.rail-nav .prev', scope), next = $('.rail-nav .next', scope);
  if (!rail || !prev) return () => {};
  const step = d => rail.scrollBy({ left: d * (rail.firstElementChild ? rail.firstElementChild.offsetWidth + 28 : 400), behavior: 'smooth' });
  const upd = () => { prev.disabled = rail.scrollLeft < 8; next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8; };
  prev.addEventListener('click', () => step(-1)); next.addEventListener('click', () => step(1)); rail.addEventListener('scroll', upd, { passive: true });
  upd(); return upd;
}
const navBtns = (what = 'items') => `<div class="rail-nav"><button type="button" class="arrow prev" aria-label="Previous ${what}"></button><button type="button" class="arrow next" aria-label="More ${what}"></button></div>`;
const head = (label, title, intro, center = true) => `<div class="sec-head${center ? ' center' : ''} rv"><div><p class="label">${label}</p><h2 class="h2">${title}</h2>${intro ? `<p class="lede">${intro}</p>` : ''}</div></div>`;

/* ───────── Home sections ───────── */
(function hotels() {
  if (PAGE !== 'home') return;
  const box = $('.filters'), rail = $('#hotelRail'), upd = railNav($('#hotels'));
  box.innerHTML = ['All', ...CITIES.map(c => c[0])].map(c => `<button type="button" role="tab" data-city="${c}">${c}</button>`).join('');
  function pick(city) {
    $$('button', box).forEach(b => b.setAttribute('aria-selected', b.dataset.city === city));
    rail.innerHTML = (city === 'All' ? ORDER : CITIES.find(c => c[0] === city)[1]).map(card).join('');
    rail.scrollLeft = 0; upd();
  }
  box.addEventListener('click', e => { const b = e.target.closest('[data-city]'); if (b) pick(b.dataset.city); });
  pick('All'); addEventListener('resize', upd);
})();

const DESTS = [
  ['Kolkata', 'kol-facade', 'A Heritage <i>Landmark</i> Since 1905', 'astor-kolkata', 'On Shakespeare Sarani, steps from Park Street, with kebabs, cocktails and the city’s underground nightlife under one roof.'],
  ['Goa', 'vagator-sunset', 'Three <i>Moods</i> of the Coast', 'goa', 'Fun in Vagator, laze in Anjuna, explore from Candolim. Three distinctive stays along the North Goa coast.'],
  ['Agra', 'agra-hero', 'Minutes from the <i>Taj Mahal</i>', 'doubletree-agra', 'A stay within sight of the monument, with an outdoor pool, a relaxed bar, and a ballroom and lawns made for celebrations.']
];
if (PAGE === 'home') $('#destSplits').innerHTML = DESTS.map(([city, pic, title, href, text], n) =>
  `<article class="split rv${n % 2 ? ' flip' : ''}"><a class="split-img" href="${go(href)}" aria-label="${city}"><img src="${img(pic)}" alt="" loading="lazy"></a>
  <div class="split-copy"><p class="label">${city} · ${count(city)}</p><h3 class="h2">${title}</h3><p>${text}</p><a class="link" href="${go(href)}">Explore ${city}</a></div></article>`).join('');

/* Photo drift: slow continuous glide, pauses on hover, drag or swipe, arrows step one photo */
(function drift() {
  const track = $('#driftTrack'); if (!track) return;
  const view = track.parentElement, sec = view.parentElement;
  const item = ([pic, k, alt, shape]) => `<li class="drift-item ${shape}"><a href="${go(k)}" draggable="false"><img src="${img(pic)}" alt="${esc(alt)}" loading="lazy" draggable="false"><span class="drift-cap label">${full(HOTELS[k])}</span></a></li>`;
  track.innerHTML = DRIFT.map(item).join('') + DRIFT.map(item).join('').replace(/<li /g, '<li aria-hidden="true" ');
  $$('li[aria-hidden] a', track).forEach(a => a.tabIndex = -1);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let x = 0, v = still ? 0 : 0.35, hover = false, drag = null, moved = 0, target = null, last = performance.now();
  const half = () => track.scrollWidth / 2;
  const wrap = () => { const h = half(); if (!h) return; let s = 0; while (x + s <= -h) s += h; while (x + s > 0) s -= h; if (s) { x += s; if (target !== null) target += s; if (drag) drag.x0 += s; } };
  const step = () => { const li = track.children[0]; return li ? li.offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0) : 300; };
  (function tick(t) {
    const dt = Math.min(64, t - last); last = t;
    if (target !== null) { const d = target - x; x += d * Math.min(1, dt / 160); if (Math.abs(d) < .5) { x = target; target = null; } }
    else if (!drag && !hover && !document.hidden) x -= v * dt / 16;
    wrap(); track.style.transform = `translate3d(${x}px,0,0)`; requestAnimationFrame(tick);
  })(last);
  view.addEventListener('mouseenter', () => hover = true); view.addEventListener('mouseleave', () => hover = false);
  view.addEventListener('pointerdown', e => { if (e.button) return; drag = { sx: e.clientX, x0: x, id: e.pointerId, cap: false }; moved = 0; target = null; });
  view.addEventListener('pointermove', e => { if (!drag) return; moved = Math.max(moved, Math.abs(e.clientX - drag.sx)); if (moved > 6 && !drag.cap) { drag.cap = true; view.setPointerCapture(drag.id); view.classList.add('grab'); } if (drag.cap) x = drag.x0 + e.clientX - drag.sx; });
  const end = () => { drag = null; view.classList.remove('grab'); };
  view.addEventListener('pointerup', end); view.addEventListener('pointercancel', end);
  view.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
  const nudge = d => { target = (target ?? x) - d * step(); };
  $('.drift-nav .prev', sec).addEventListener('click', () => nudge(-1)); $('.drift-nav .next', sec).addEventListener('click', () => nudge(1));
})();

if (PAGE === 'home') $('#tasteRail').innerHTML = TASTES.map(([pic, name, line, k]) =>
  `<a class="tcard" href="${go(k)}#dine"><div class="tcard-img"><img src="${img(pic)}" alt="${esc(name)}" loading="lazy"></div><h3 class="h3">${name}</h3><p class="label">${line}</p></a>`).join('');
if (PAGE === 'home') railNav($('#experiences'));

if (PAGE === 'home') $('#timeline').innerHTML = TIMELINE.map(([y, t]) => `<li class="rv"><b>${y}</b><span>${t}</span></li>`).join('');
$('#footerDest').innerHTML = CITIES.map(([city, list]) => `<div><h5>${city}</h5><ul>${list.map(k => `<li><a href="${go(k)}">${full(HOTELS[k])}</a></li>`).join('')}</ul></div>`).join('');

/* ───────── Hotel page sections ───────── */
const pageTop = (back, backHref, label, title, sub, pic, alt) => `
  <section class="p-hero"><img src="${img(pic)}" alt="${esc(alt)}"><div class="p-hero-copy">
    <a class="p-back label" href="${backHref}">← ${back}</a><p class="label">${label}</p><h1 class="h1">${title}</h1><em>${sub}</em></div></section>
  <div class="booking"><form class="caw" aria-label="Check rates"></form></div>`;

function subnav(items) {
  return `<nav class="subnav" aria-label="On this page"><div class="subnav-in">${items.map(([id, t]) => `<button type="button" data-jump="${id}">${t}</button>`).join('')}
    <button type="button" class="subnav-cta" data-focus-booking>Check rates</button></div></nav>`;
}

function overviewHTML(h) {
  return `<section class="sec p-over" id="overview"><div class="narrow rv">
      <p class="label">${h.tags}</p><h2 class="h2">${h.headline}</h2>${h.intro.map(p => `<p>${p}</p>`).join('')}</div>
    ${h.facts ? `<ul class="stats rv${h.x ? ' countup' : ''}">${h.facts.map(([v, l]) => `<li><b>${v}</b><span class="label">${l}</span></li>`).join('')}</ul>` : ''}</section>
    ${promisesHTML(h)}
    <div class="p-gallery${h.x ? ' zoomable' : ''}">${h.gallery.map((g, i) => h.x
      ? `<button type="button" class="pg rv" data-lb="${i}" aria-label="View photo ${i + 1} of ${h.gallery.length}"><img src="${img(g)}" alt="" loading="lazy"><span class="pg-zoom" aria-hidden="true"></span></button>`
      : `<img class="rv" src="${img(g)}" alt="" loading="lazy">`).join('')}</div>`;
}

function roomsHTML(k, h) {
  const R = h.rooms; if (!R) return '';
  const withImg = R.list.every(r => r.imgs);
  if (withImg) return `<section class="sec band p-rooms" id="stay">${head('Stay', R.title, R.intro)}
    <div class="rail">${R.list.map((r, i) => `<article class="rcard">
      <button type="button" class="rcard-img" data-room="${k}:${i}" aria-label="View ${esc(r.name)}"><img src="${img(r.imgs[0])}" alt="${esc(r.name)}" loading="lazy"><span class="rcard-count">${r.imgs.length} photos</span></button>
      ${r.sub ? `<p class="label">${r.sub}</p>` : ''}<h3 class="h3">${r.name}</h3><p class="rcard-line">${r.line}</p>
      <p class="rcard-meta">${r.meta.join('<i>·</i>')}</p>
      <div class="hcard-links"><button type="button" class="link" data-room="${k}:${i}">View details</button><a class="link" href="#" data-focus-booking>Check rates</a></div></article>`).join('')}</div>
    ${navBtns('rooms')}
    ${R.counts || R.policy ? `<p class="fine center p-counts">${[R.policy, R.counts].filter(Boolean).join('<br>')}</p>` : ''}</section>`;
  return `<section class="sec band" id="stay"><div class="wrap split rooms-split rv">
      <div class="split-img"><img src="${img(R.img)}" alt="" loading="lazy"></div>
      <div><p class="label">Stay</p><h2 class="h2">${R.title}</h2><p class="lede-l">${R.intro}</p>
      <ul class="rlist">${R.list.map(r => `<li><div><b>${r.name}</b><span>${r.meta.join(' · ')}</span></div><p>${r.text}</p></li>`).join('')}</ul>
      ${R.counts ? `<p class="fine">${R.counts}</p>` : ''}</div></div></section>`;
}

function diningHTML(h) {
  const D = h.dining; if (!D) return '';
  return `<section class="sec" id="dine">${head('Dine', D.title, D.intro)}
    <div class="splits">${D.list.map((v, n) => `<article class="split venue rv${n % 2 ? ' flip' : ''}">
      <div class="split-img"><img src="${img(v.img)}" alt="${esc(v.name)}" loading="lazy"></div>
      <div class="split-copy"><p class="label">${v.kind}</p><h3 class="h2">${v.name}</h3><p>${v.text}</p>
        ${v.sig ? `<p class="sig"><span class="label">Signatures</span>${v.sig}</p>` : ''}
        <p class="hours"><span class="label">Hours</span>${v.hours}</p></div></article>`).join('')}</div>
    ${D.reserve ? `<div class="reserve rv"><p class="label">Reserve a table</p><p>${D.reserve.note}</p>
      <p class="reserve-links"><a class="link" href="${tel(D.reserve.phone)}">${D.reserve.phone}</a><a class="link" href="mailto:${D.reserve.email}">${D.reserve.email}</a></p></div>` : ''}</section>`;
}

function spacesHTML(h) {
  const S = h.spaces; if (!S) return '';
  const pics = S.list.filter(s => s.img), words = S.list.filter(s => !s.img);
  const grid = h.x
    ? `<div class="panels rv">${pics.map((s, i) => `<button type="button" class="panel${i ? '' : ' on'}" aria-pressed="${!i}"><img src="${img(s.img)}" alt="${esc(s.name)}" loading="lazy">
        <span class="panel-copy"><span class="panel-n">0${i + 1}</span><span class="h3">${s.name}</span><span class="panel-p">${s.text}</span></span></button>`).join('')}</div>`
    : '';
  return `<section class="sec${h.dining ? ' band' : ''}" id="spaces">${head(S.label, S.title, S.intro)}
    ${grid}<div class="tiles n${pics.length}"${h.x ? ' hidden' : ''}>${pics.map(s => `<figure class="tile rv"><div class="tile-img"><img src="${img(s.img)}" alt="${esc(s.name)}" loading="lazy"></div>
      <figcaption><h3 class="h3">${s.name}</h3><p>${s.text}</p></figcaption></figure>`).join('')}</div>
    ${words.length || h.services ? `<div class="also rv">${words.map(s => `<p><b>${s.name}</b><span>${s.text}</span></p>`).join('')}
      ${h.services ? `<p><b>Services</b><span>${h.services.join(' · ')}</span></p>` : ''}</div>` : ''}
    ${S.contact ? `<p class="center rv" style="margin-top:44px"><span class="label">${S.contact.label}</span><br><a class="link" style="margin-top:12px" href="mailto:${S.contact.email}">${S.contact.email}</a> &nbsp; <a class="link" href="${tel(S.contact.phone)}">${S.contact.phone}</a></p>` : ''}</section>`;
}

function experiencesHTML(h) {
  const E = h.experiences; if (!E) return '';
  return `<section class="sec" id="experiences-p">${head('The Astor experience', E.title, E.intro)}
    <div class="xcards">${E.list.map(x => `<article class="xcard rv" tabindex="0" role="button" aria-expanded="false" aria-label="${esc(x.name)}: ${x.items.length} experiences">
      <img src="${img(x.img)}" alt="" loading="lazy"><div class="xcard-veil"></div>
      <div class="xcard-copy"><b class="xcard-t">${x.name}</b><span class="xcard-hint">${x.items.length} experiences<i></i></span>
        <ul class="xcard-list">${x.items.map((t, j) => `<li style="--j:${j}">${t}</li>`).join('')}</ul></div></article>`).join('')}</div>
    <p class="fine center" style="margin-top:34px"><span class="xcards-tip">Hover or tap a mood to see what’s on. </span>${E.note}</p></section>`;
}

const picon = ic => ic.startsWith('ic-') ? `<img src="${ROOT}assets/img/${ic}.png" alt="" width="64" height="64">` : icon(ic);

function promisesHTML(h) {
  const P = h.promises; if (!P) return '';
  return `<section class="promises theme-${P.theme || 'goa'}" id="promises"><div class="promises-in">
    <div class="sec-head center rv"><div><p class="label">${P.label || 'Included with your stay'}</p><h2 class="h2">${P.title}</h2>${P.sub ? `<p class="lede">${P.sub}</p>` : ''}</div></div>
    <ul class="picons rv">${P.items.map(([ic, t]) => `<li><span class="pring">${picon(ic)}</span><span class="ptxt">${t}</span></li>`).join('')}</ul>
    </div></section>`;
}

function recognitionHTML(R) {
  return `<section class="recog" id="recognition"><div class="sec-head center rv"><div><p class="label">${R.label}</p><h2 class="h2">${R.title}</h2><p class="lede">${R.sub}</p></div></div>
    <div class="awards-row">${R.awards.map(([pic, t, s]) => `<figure class="award rv"><div class="award-frame"><img src="${img(pic)}" alt="${esc(t)}" loading="lazy"></div>
      <figcaption><b>${t}</b><span>${s}</span></figcaption></figure>`).join('')}</div>
    <div class="logo-strip rv" aria-label="Press and guest recognition"><div class="logo-track">${[...R.logos, ...R.logos].map(([pic, alt], i) => `<img src="${ROOT}assets/img/${pic}.png" alt="${i < R.logos.length ? esc(alt) : ''}" ${i >= R.logos.length ? 'aria-hidden="true"' : ''} loading="lazy">`).join('')}</div></div>
    <p class="recog-years rv">${R.years}</p></section>`;
}

function proofHTML(h) {
  let out = '';
  if (h.recognition) out += recognitionHTML(h.recognition);
  if (h.quotes) out += `<section class="sec quotes">${h.quotes.map(([q, by]) => `<figure class="rv"><blockquote>“${q}”</blockquote><figcaption class="label">${by}</figcaption></figure>`).join('')}</section>`;
  return out;
}

function faqHTML(h) {
  if (!h.faq) return '';
  return `<section class="sec band" id="faq"><div class="wrap faq-wrap"><div class="rv"><p class="label">Good to know</p><h2 class="h2">Questions, <i>Answered</i></h2></div>
    <div class="faq rv">${h.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
}

const km = t => { const n = parseFloat(t.replace(/,/g, '')); return /km/.test(t) ? n : n / 1000; };

function locationHTML(h) {
  const c = h.contact;
  return `<section class="sec" id="location"><div class="wrap loc">
    <div class="rv"><p class="label">Location</p><h2 class="h2">Getting <i>Here</i></h2><address>${h.address}</address>
      <a class="link" href="${h.map}" target="_blank" rel="noopener">Get directions</a></div>
    <div class="rv"><h3 class="label">Nearby</h3><ul class="kv${h.x ? ' dist' : ''}">${h.nearby.map(([a, b]) => `<li${h.x ? ` style="--d:${(km(b) / Math.max(...h.nearby.map(n => km(n[1])))).toFixed(3)}"` : ''}>${a}<span>${b}</span></li>`).join('')}</ul></div>
    ${h.transit ? `<div class="rv"><h3 class="label">Airports and rail</h3><ul class="kv">${h.transit.map(([a, b]) => `<li>${a}<span>${b}</span></li>`).join('')}</ul></div>` : ''}
  </div></section>
  <section class="sec band p-cta"><div class="wrap rv"><p class="label">Reservations</p><h2 class="h2">${full(h)}</h2>
    ${c ? `<p class="p-contact">${c.phone.map(p => `<a href="${tel(p)}">${p}</a>`).join(' &nbsp;·&nbsp; ')} &nbsp;·&nbsp; <a href="mailto:${c.email}">${c.email}</a>${c.whatsapp ? ` &nbsp;·&nbsp; <a href="https://wa.me/${c.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>` : ''}</p>` : ''}
    <div class="btns"><a class="btn" href="#" data-focus-booking>Check rates</a>
    ${h.site ? `<a class="btn btn-line" href="${h.site[1]}" target="_blank" rel="noopener">Visit ${h.site[0]}</a>` : ''}</div></div></section>`;
}

const moreRail = (title, keys) => `<section class="more"><div class="sec-head rv"><div><p class="label">Keep exploring</p><h2 class="h2">${title}</h2></div></div><div class="rail">${keys.map(card).join('')}</div></section>`;

function propertyHTML(k) {
  const h = HOTELS[k];
  const nav = [['overview', 'Overview'], h.promises && ['promises', 'Promises'], h.rooms && ['stay', h.rooms.list.every(r => r.imgs) && k === 'astor-goa' ? 'Suites' : 'Rooms'], h.dining && ['dine', 'Dining'],
    h.spaces && ['spaces', h.spaces.label.split(' ')[0] === 'Celebrations' ? 'Events' : h.spaces.label], h.experiences && ['experiences-p', 'Experiences'],
    ['location', 'Location']].filter(Boolean);
  return pageTop('All hotels', homeLink('hotels'), h.place, full(h), h.tagline, h.hero, full(h)) + (h.noSubnav ? '' : subnav(nav)) +
    overviewHTML(h) + roomsHTML(k, h) + diningHTML(h) + spacesHTML(h) + experiencesHTML(h) + proofHTML(h) + faqHTML(h) + locationHTML(h) +
    moreRail('More Astor <i>Hotels</i>', ORDER.filter(x => x !== k));
}

/* ───────── Room detail dialog ───────── */
const dlg = document.createElement('dialog'); dlg.className = 'room-dlg'; document.body.appendChild(dlg);
function openRoom(key) {
  const [k, i] = key.split(':'), h = HOTELS[k], r = h.rooms.list[+i];
  let n = 0; dlg.className = 'room-dlg';
  dlg.innerHTML = `<button type="button" class="dlg-x" aria-label="Close">Close</button>
    <div class="dlg-media"><img id="dlgImg" src="${img(r.imgs[0])}" alt="${esc(r.name)}">
      ${r.imgs.length > 1 ? `<div class="dlg-ctrl"><button type="button" class="arrow prev" aria-label="Previous photo"></button><span id="dlgN">1 / ${r.imgs.length}</span><button type="button" class="arrow next" aria-label="Next photo"></button></div>` : ''}</div>
    <div class="dlg-body"><p class="label">${full(h)}${r.sub ? ' · ' + r.sub : ''}</p><h2 class="h2">${r.name}</h2><p class="rcard-line">${r.line}</p><p>${r.text}</p>
      <dl class="glance">${r.glance.map(([a, b]) => `<div><dt class="label">${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
      ${r.perks ? `<h3 class="label">Penthouse privileges</h3><ul class="ticks">${r.perks.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
      ${r.incl ? `<h3 class="label">Included</h3><ul class="ticks">${r.incl.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
      <h3 class="label">In the room</h3><ul class="ticks two">${r.amen.map(x => `<li>${x}</li>`).join('')}</ul>
      <a class="btn" href="#" data-focus-booking>Check rates</a></div>`;
  const show = d => { n = (n + d + r.imgs.length) % r.imgs.length; $('#dlgImg', dlg).src = img(r.imgs[n]); $('#dlgN', dlg).textContent = `${n + 1} / ${r.imgs.length}`; };
  dlg.querySelector('.prev')?.addEventListener('click', () => show(-1)); dlg.querySelector('.next')?.addEventListener('click', () => show(1));
  dlg.querySelector('.dlg-x').addEventListener('click', () => dlg.close());
  dlg.showModal(); document.body.style.overflow = 'hidden';
}
dlg.addEventListener('close', () => document.body.style.overflow = '');

/* Photo lightbox (Casa pages) */
function openLightbox(pics, start) {
  let n = start; dlg.className = 'room-dlg lb-dlg';
  dlg.innerHTML = `<button type="button" class="dlg-x" aria-label="Close">Close</button><img id="lbImg" src="${img(pics[n])}" alt="">
    <div class="dlg-ctrl"><button type="button" class="arrow prev" aria-label="Previous photo"></button><span id="lbN">${n + 1} / ${pics.length}</span><button type="button" class="arrow next" aria-label="Next photo"></button></div>`;
  const show = d => { n = (n + d + pics.length) % pics.length; $('#lbImg', dlg).src = img(pics[n]); $('#lbN', dlg).textContent = `${n + 1} / ${pics.length}`; };
  dlg.querySelector('.prev').addEventListener('click', () => show(-1)); dlg.querySelector('.next').addEventListener('click', () => show(1));
  dlg.querySelector('.dlg-x').addEventListener('click', () => dlg.close());
  dlg.onkeydown = e => { if (dlg.classList.contains('lb-dlg') && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) show(e.key === 'ArrowLeft' ? -1 : 1); };
  dlg.showModal(); document.body.style.overflow = 'hidden';
}

/* Experiences cards: hover on desktop, tap or keyboard everywhere */
function toggleX(c, on = !c.classList.contains('on')) {
  $$('.xcard.on').forEach(o => { if (o !== c) { o.classList.remove('on'); o.setAttribute('aria-expanded', 'false'); } });
  c.classList.toggle('on', on); c.setAttribute('aria-expanded', String(on));
}
document.addEventListener('keydown', e => { const c = e.target.closest?.('.xcard'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggleX(c); } });

/* Spaces panels: expand on hover or tap */
function panelOn(p) { $$('.panel', p.parentElement).forEach(o => { o.classList.toggle('on', o === p); o.setAttribute('aria-pressed', String(o === p)); }); }
document.addEventListener('mouseover', e => { const p = e.target.closest('.panel'); if (p && matchMedia('(hover:hover)').matches) panelOn(p); });

/* Stats count up once visible */
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  $$('b', e.target).forEach(b => {
    const m = b.textContent.match(/^([\d,]+)(.*)$/); if (!m) return;
    const end = +m[1].replace(/,/g, ''), t0 = performance.now(), dur = 1400;
    const step = t => { const k = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3))); b.textContent = v.toLocaleString('en-IN') + m[2]; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}), { threshold: .5 });
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); if (e.target.closest('[data-focus-booking]')) dlg.close(); });

/* ───────── Goa destination page ───────── */
const MOODS = [
  ['casa-vagator', 'vagator-pool2', 'Coastal charm, spectacular sunsets and the vibrant energy of North Goa. Your gateway to the beaches, cafés, beach clubs and nightlife that make Goa come alive.'],
  ['casa-anjuna', 'anjuna-pool', 'Portuguese-inspired architecture, vintage aesthetics and landscaped gardens. A charming retreat for those looking to slow down and stay awhile.'],
  ['astor-goa', 'goa-pool', 'An all-suite retreat in the heart of Candolim, bringing together the best of relaxation, dining and discovery.']
];
function goaHTML() {
  const goa = CITIES.find(c => c[0] === 'Goa')[1];
  return pageTop('All destinations', homeLink('destinations'), 'Goa · Three hotels', 'Discover Your <i>Kind</i> of Goa', 'Fun in Vagator, laze in Anjuna, explore from Candolim', 'vagator-sunset', 'Sunset over the Arabian Sea at Vagator') + `
  <section class="sec">${head('Three distinctive moods', 'One Astor <i>Experience</i>', 'Three hotels along the North Goa coast, each with its own rhythm, and the same Astor hospitality throughout.')}
    <div class="moods">${MOODS.map(([k, pic, text]) => `<a class="mood rv" href="${go(k)}"><div class="mood-img"><img src="${img(pic)}" alt="" loading="lazy"><b>${HOTELS[k].mood}</b></div>
      <h3 class="h3">${full(HOTELS[k])}</h3><p>${text}</p><span class="link">Explore ${HOTELS[k].place.split(',')[0]}</span></a>`).join('')}</div></section>
  <section class="sec band"><div class="sec-head center rv"><div><p class="label">Astor Promises</p><h2 class="h2">More Than a Stay. A Little <i>Extra</i> to Enjoy.</h2></div></div>
    <div class="promise-cols">${goa.map(k => `<div class="rv"><h3 class="h3">${full(HOTELS[k])}</h3><ul class="picons small">${HOTELS[k].promises.items.map(([ic, t]) => `<li>${icon({'ic-breakfast':'clock','ic-minibar':'glass','ic-beach':'beach','ic-guest':'guest'}[ic] || ic)}<span>${t}</span></li>`).join('')}</ul></div>`).join('')}</div>
    <p class="fine center" style="margin-top:34px">*Terms and conditions apply.</p></section>
  ${recognitionHTML(HOTELS['astor-goa'].recognition)}` + moreRail('<i>Beyond</i> Goa', ['astor-kolkata', 'doubletree-agra']);
}

/* ───────── Router, header state, reveals ───────── */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
const reveal = () => $$('.rv:not(.in)').forEach(el => io.observe(el));
let pendingJump = null;

function jump(id) {
  const t = document.getElementById(id); if (!t) return;
  const off = $('.site-header').offsetHeight + ($('.subnav')?.offsetHeight || 0) - 1;
  scrollTo({ top: t.getBoundingClientRect().top + scrollY - off, behavior: 'smooth' });
}

function route() {
  if (PAGE === 'home') {
    /* old #hotel links (e.g. #casa-anjuna) now live at their own URL */
    const m = location.hash.match(/^#\/?([\w-]+)$/);
    if (m && (HOTELS[m[1]] || m[1] === 'goa')) { location.replace(go(m[1])); return; }
    document.body.dataset.view = 'home'; current = { booking: homeBooking };
  } else {
    const prop = $('#property'), goa = PAGE === 'goa';
    prop.innerHTML = goa ? goaHTML() : propertyHTML(PAGE); prop.hidden = false; document.body.dataset.view = 'property';
    current = { booking: Booking($('.caw', prop), goa ? {} : { dest: PAGE }) };
    $$('.rail', prop).forEach(r => railNav(r.parentElement));
    /* header and footer links that point at homepage sections */
    $$('.site-header a[href^="#"], .footer a[href^="#"]').forEach(a => {
      const id = a.getAttribute('href').slice(1);
      if (!a.hasAttribute('data-focus-booking') && id !== 'contact') a.setAttribute('href', id === 'top' || !id ? ROOT : ROOT + '#' + id);
    });
    const id = location.hash.slice(1);
    if (id === 'book') setTimeout(() => { current.booking.root.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => current.booking.nudge(), 450); }, 200);
    else if (id && document.getElementById(id)) setTimeout(() => jump(id), 200);
  }
  reveal(); onScroll();
  $$('.countup').forEach(el => cio.observe(el));
}

function utilPhone(h) {
  const a = $('.util a'); if (!a) return;
  const c = h && h.contact ? h.contact.phone[0] : '+91 832 675 0000';
  a.href = tel(c); a.innerHTML = `Reservations&nbsp; ${c}`; a.parentElement.style.visibility = h && !h.contact ? 'hidden' : '';
}

function onScroll() {
  const hd = $('.site-header'); hd.classList.toggle('scrolled', scrollY > 60);
  document.documentElement.style.setProperty('--hh', hd.offsetHeight + 'px');
  const sn = $('.subnav'); if (!sn) return;
  const btns = $$('[data-jump]', sn), off = hd.offsetHeight + sn.offsetHeight + 40;
  let on = btns[0];
  btns.forEach(b => { const t = document.getElementById(b.dataset.jump); if (t && t.getBoundingClientRect().top - off <= 0) on = b; });
  btns.forEach(b => b.classList.toggle('on', b === on));
}
addEventListener('scroll', onScroll, { passive: true });

document.addEventListener('click', e => {
  const j = e.target.closest('[data-jump]'); if (j) { jump(j.dataset.jump); return; }
  const r = e.target.closest('[data-room]'); if (r) { openRoom(r.dataset.room); return; }
  const lb = e.target.closest('[data-lb]'); if (lb) { openLightbox(HOTELS[PAGE].gallery, +lb.dataset.lb); return; }
  const xc = e.target.closest('.xcard'); if (xc) { toggleX(xc); return; }
  if (!e.target.closest('.xcard')) $$('.xcard.on').forEach(o => toggleX(o, false));
  const pn = e.target.closest('.panel'); if (pn) { panelOn(pn); return; }
  const fb = e.target.closest('[data-focus-booking]'), bk = e.target.closest('[data-book]');
  if (!fb && !bk) return;
  e.preventDefault();
  if (bk && PAGE !== 'home' && bk.dataset.book !== PAGE) { location.href = go(bk.dataset.book) + '#book'; return; }
  if (bk && PAGE === 'home') homeBooking.setDest(bk.dataset.book);
  const b = bk && PAGE === 'home' ? homeBooking : current.booking;
  setTimeout(() => { b.root.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => b.nudge() || $('.caw-submit', b.root).focus(), 450); }, bk ? 60 : 0);
});

route();
