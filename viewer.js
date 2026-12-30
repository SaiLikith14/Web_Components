// Viewer for the Foldkit library.
// library.js (names and summaries) loads first; library/<category>.js (code and prompts) loads when it is needed.
// Addresses: "#" front page, "#navbars" one category, "#navbars/01-masthead" one section, "#for/food" all that suit one trade, "#experiments".
(() => {
  // Desktop pages are drawn at least this wide, then scaled to fit
  const DEVICES = { desktop: { w: 1440, h: 900, label: 'Desktop' }, tablet: { w: 768, h: 1024, label: 'Tablet' }, mobile: { w: 390, h: 844, label: 'Mobile' } };
  // Short names for the menu
  const SHORT = { 'react': 'React', 'hero-sections': 'Heroes', 'illustrated-heroes': 'Illustrated', 'cards': 'Carousels', 'feature-sections': 'Features', 'pricing-sections': 'Pricing', 'cta-sections': 'Calls to action' };

  const $ = (s) => document.querySelector(s);
  const els = {
    home: $('#home'), board: $('#board'), menu: $('#menu'), find: $('#find'), wall: $('#wall'), detail: $('#detail'), more: $('#more'),
    nowTitle: $('#now-title'), nowSummary: $('#now-summary'), nowOpen: $('#now-open'), nowCopy: $('#now-copy'), nowNext: $('#now-next'), nowScreen: $('#now-screen'),
    title: $('#title'), summary: $('#summary'), good: $('#good'), facts: $('#facts'), theme: $('#theme'), themeWrap: $('#theme-wrap'),
    stage: $('#stage'), wrap: $('#frame-wrap'), frame: $('#frame'), size: $('#size'), devices: $('.devices'),
    code: $('#code'), prompt: $('#prompt'), openTab: $('#open-tab'), copyCode: $('#copy-code'), copyPrompt: $('#copy-prompt'), copyCss: $('#copy-css'),
    prev: $('#prev'), next: $('#next'), fullscreen: $('#fullscreen'), reload: $('#reload'), toast: $('#toast'),
    tabs: [...document.querySelectorAll('[role="tab"]')],
  };
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const icon = (name) => { const t = document.createElement('template'); t.innerHTML = `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`; return t.content.firstChild; };

  els.poster = els.wrap.insertBefore(el('img', { className: 'poster', alt: '' }), els.frame);

  const library = window.LIBRARY, themes = window.SectionThemes;
  if (!library || !library.categories) {
    els.board.hidden = true;
    els.wall.append(el('p', { className: 'empty', textContent: 'No sections yet. Run "node build.mjs" in this folder, then reload.' }));
    return;
  }

  const items = library.categories.flatMap((c) => c.items.map((i) => ({ ...i, cat: c.id, category: c.title })));
  const byId = new Map(items.map((i) => [i.id, i]));
  const inCat = (id) => items.filter((i) => i.cat === id);
  const trades = library.trades || [], tests = items.filter((i) => i.experiment);
  // The best known kinds of business first, as words under a picture
  const suits = (item) => { const t = (item.goodFor || '').split(', ').slice(0, 3).join(', '); return t && t[0].toUpperCase() + t.slice(1); };
  const picks = (library.featured || []).map((id) => byId.get(id)).filter(Boolean);
  const calm = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? { matches: false } : matchMedia('(prefers-reduced-motion: reduce)'), mouse = matchMedia('(hover: hover) and (min-width: 768px)');
  const narrow = () => innerWidth < 768;
  let current = null, view = '', homeKey = null, homeScroll = 0;

  function readPref(k) { try { return localStorage.getItem('sections:' + k); } catch { return null; } }
  function writePref(k, v) { try { localStorage.setItem('sections:' + k, v); } catch { /* storage off */ } }
  // A phone starts with the phone size, whatever was chosen on a wide window
  const deviceKey = () => (narrow() ? 'device-phone' : 'device');
  const firstDevice = () => { const d = readPref(deviceKey()); return DEVICES[d] ? d : narrow() ? 'mobile' : 'desktop'; };
  let device = firstDevice();
  let theme = readPref('theme');
  if (!themes.THEMES[theme]) theme = '';

  // Code and prompts, one file per category
  const waiting = {};
  function source(item) {
    const got = () => (window.LIBRARY_CODE || {})[item.cat];
    if (got()) return Promise.resolve(got()[item.id]);
    waiting[item.cat] ||= new Promise((ok, no) => {
      const s = el('script', { src: `library/${item.cat}.js`, onload: ok, onerror: () => { delete waiting[item.cat]; s.remove(); no(new Error('not loaded')); } });
      document.head.append(s);
    });
    return waiting[item.cat].then(() => got()[item.id]);
  }

  /* Live screens: a section in a small window, drawn at desktop size and scaled down */

  function live(box, item, touchable) {
    const f = el('iframe', { className: 'screen-live', title: `${item.title}, live`, tabIndex: -1, src: item.path });
    if (!touchable) { f.style.pointerEvents = 'none'; f.setAttribute('aria-hidden', 'true'); }
    f.addEventListener('load', () => { setTimeout(() => { f.dataset.ready = ''; }, 250); }, { once: true });
    const size = () => { const s = box.clientWidth / 1440; if (s) { f.style.width = '1440px'; f.style.height = `${box.clientHeight / s}px`; f.style.transform = `scale(${s})`; } };
    const ro = new ResizeObserver(size); ro.observe(box); size(); box.append(f);
    return () => { ro.disconnect(); f.remove(); };
  }

  // Rest the mouse on a picture and it starts to play. One at a time.
  let stopTile = null, tileTimer = 0;
  function quietTile() { clearTimeout(tileTimer); if (stopTile) { stopTile(); stopTile = null; } }
  function playTile(pic, item) { quietTile(); if (!mouse.matches || calm.matches) return; tileTimer = setTimeout(() => { stopTile = live(pic, item, false); }, 650); }

  /* Front page */

  let pick = 0, stopNow = null;
  function showNow(play) {
    const item = picks[pick % picks.length];
    els.nowTitle.textContent = item.title;
    els.nowSummary.textContent = item.summary;
    els.nowOpen.href = '#' + item.id;
    if (stopNow) { stopNow(); stopNow = null; }
    const img = el('img', { className: 'screen-pic', src: item.thumb, alt: '', width: 1080, height: 675 });
    const pic = narrow() || !mouse.matches ? el('a', { href: '#' + item.id }, img) : img;
    if (pic !== img) pic.setAttribute('aria-label', `Open ${item.title}`);
    els.nowScreen.replaceChildren(pic);
    // On a touch screen it stays a picture, so that a finger can scroll past it
    if (play && mouse.matches && !calm.matches) stopNow = live(els.nowScreen, item, true);
  }
  function restNow() { if (stopNow) { stopNow(); stopNow = null; } }
  els.nowNext.addEventListener('click', () => { pick++; showNow(true); });
  els.nowCopy.addEventListener('click', () => { const item = picks[pick % picks.length]; source(item).then((s) => copy(s.prompt, 'prompt'), failed); });

  function tile(item, showCategory) {
    const pic = el('span', { className: 'tile-pic' }, el('img', { src: item.thumb, alt: '', width: 1080, height: 675, loading: 'lazy', decoding: 'async' }));
    const link = el('a', { className: 'tile-link', href: '#' + item.id }, pic, el('span', { className: 'tile-name', textContent: item.title }));
    const under = showCategory ? item.category : suits(item);
    if (under) link.append(el('span', { className: 'tile-kind', textContent: under }));
    link.addEventListener('pointerenter', () => playTile(pic, item));
    link.addEventListener('pointerleave', quietTile);
    link.addEventListener('click', () => { opened = pic; });
    const copyBtn = el('button', { type: 'button', className: 'tile-copy', title: 'Copy prompt' }, icon('copy'));
    copyBtn.setAttribute('aria-label', `Copy the prompt for ${item.title}`);
    copyBtn.addEventListener('click', () => source(item).then((s) => copy(s.prompt, 'prompt'), failed));
    return el('li', { className: under ? 'tile has-kind' : 'tile' }, link, copyBtn);
  }

  // A row that scrolls sideways: by finger, trackpad, keyboard, or the arrows that show under a mouse
  function row(title, list, { all, showCategory, note } = {}) {
    const track = el('ul', { className: 'track' }, ...list.map((i) => tile(i, showCategory)));
    const back = el('button', { type: 'button', className: 'arrow back', tabIndex: -1 }, icon('left')), on = el('button', { type: 'button', className: 'arrow on', tabIndex: -1 }, icon('right'));
    for (const b of [back, on]) b.setAttribute('aria-hidden', 'true');
    const ends = () => { back.disabled = track.scrollLeft < 8; on.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 8; };
    const move = (d) => {
      const wide = track.children[0].offsetWidth + 12, by = Math.max(1, Math.floor((track.clientWidth - 40) / wide)) * wide;
      quietTile(); track.scrollBy({ left: d * by, behavior: calm.matches ? 'auto' : 'smooth' });
    };
    back.addEventListener('click', () => move(-1)); on.addEventListener('click', () => move(1));
    track.addEventListener('scroll', ends, { passive: true }); new ResizeObserver(ends).observe(track);
    const head = el('div', { className: 'row-head' }, el('h2', { textContent: title }));
    if (all) { const n = all === 'experiments' ? tests.length : inCat(all).length, a = el('a', { href: '#' + all, textContent: `See all ${n}` }); a.setAttribute('aria-label', `See all ${n}: ${title}`); head.append(a); }
    if (note) head.append(el('p', { textContent: note }));
    return el('section', { className: 'row' }, head, el('div', { className: 'row-view' }, back, track, on));
  }
  // Newest first; the illustrated ones already come in their own order. Experiments stand at the end.
  const ordered = (cat) => { const list = cat === 'illustrated-heroes' ? inCat(cat) : inCat(cat).reverse(); return [...list.filter((i) => !i.experiment), ...list.filter((i) => i.experiment)]; };
  const ready = (cat) => ordered(cat).filter((i) => !i.experiment);

  // "What is your website for?" One press shows everything that suits that kind of business.
  function chooser(now) {
    const list = el('ul', { className: 'trades' }, ...trades.map((t) => { const a = el('a', { href: '#for/' + t.id, textContent: t.name }); if (t.id === now) a.setAttribute('aria-current', 'page'); return el('li', {}, a); }));
    return el('nav', { className: 'chooser' }, el('h2', { id: 'chooser', textContent: now ? 'Or another kind' : 'What is your website for?' }), list);
  }
  const EXPERIMENTS = 'Experiments', PLAY = 'Fun to play with and to learn from. They need the right brand.';

  function renderHome(catId = '') {
    const q = els.find.value.trim(), key = catId + '|' + q;
    for (const a of els.menu.children) { if (a.dataset.cat === catId && !q) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
    const lit = els.menu.querySelector('[aria-current]');
    if (lit) els.menu.scrollLeft += lit.getBoundingClientRect().left - els.menu.getBoundingClientRect().left - 40;
    els.board.hidden = Boolean(catId || q) || !picks.length;
    if (els.board.hidden) restNow(); else showNow(true);
    if (key === homeKey) return; // the rows stay where they were scrolled to
    homeKey = key;
    const cat = library.categories.find((c) => c.id === catId), trade = trades.find((t) => 'for/' + t.id === catId);
    if (q) {
      const names = (i) => trades.filter((t) => (i.trades || []).includes(t.id)).map((t) => t.name), hits = items.filter((i) => { const text = [i.title, i.style, i.summary, i.brand, i.category, i.goodFor, ...names(i)].join(' ').toLowerCase(); return q.toLowerCase().split(/\s+/).every((w) => text.includes(w) || (w.length > 3 && text.includes(w.replace(/s$/, '')))); });
      els.wall.replaceChildren(
        el('h1', { className: 'page-title', textContent: hits.length ? `${hits.length} ${hits.length === 1 ? 'section' : 'sections'} for “${q}”` : `Nothing matches “${q}”` }),
        hits.length ? el('ul', { className: 'grid' }, ...hits.map((i) => tile(i, true))) : el('p', { className: 'empty', textContent: 'Try a business or a thing, such as hotel, coffee or map.' }), chooser());
    } else if (trade) {
      const fits = (c) => ready(c.id).filter((i) => (i.trades || []).includes(trade.id));
      els.wall.replaceChildren(el('h1', { className: 'page-title', textContent: trade.name }), ...library.categories.filter((c) => fits(c).length).map((c) => row(c.title, fits(c))), chooser(trade.id));
    } else if (catId === 'experiments') {
      els.wall.replaceChildren(el('h1', { className: 'page-title', textContent: EXPERIMENTS }), el('p', { className: 'page-note', textContent: PLAY }), el('ul', { className: 'grid' }, ...tests.map((i) => tile(i, true))));
    } else if (cat) {
      els.wall.replaceChildren(el('h1', { className: 'page-title', textContent: cat.title }), ...(cat.note ? [el('p', { className: 'page-note', textContent: cat.note })] : []), el('ul', { className: 'grid' }, ...ordered(cat.id).map((i) => tile(i, false))));
    } else {
      els.wall.replaceChildren(...(trades.length ? [chooser()] : []), ...(picks.length ? [row('Start with these', [...picks.slice(1), picks[0]])] : []), ...library.categories.map((c) => row(c.title, ready(c.id), { all: c.id })), ...(tests.length ? [row(EXPERIMENTS, tests, { all: 'experiments', showCategory: true, note: PLAY })] : []));
    }
  }

  els.menu.append(...library.categories.map((c) => {
    const a = el('a', { href: '#' + c.id, textContent: SHORT[c.id] || c.title });
    a.dataset.cat = c.id;
    return a;
  }));
  els.menu.addEventListener('click', () => { els.find.value = ''; });
  $('.wordmark').addEventListener('click', () => { els.find.value = ''; if (!location.hash.slice(1)) { route(); scrollTo(0, 0); } });

  /* Moving around */

  let opened = null;
  function swapTo(id) { history.replaceState(null, '', '#' + id); route(); }
  function route() {
    const hash = decodeURIComponent(location.hash.slice(1));
    if (hash === 'main') { $('#main').focus(); return; }
    quietTile();
    // The picture that was pressed grows into the player
    const from = opened; opened = null;
    if (from && byId.has(hash) && document.startViewTransition && !calm.matches) {
      from.style.viewTransitionName = 'screen';
      const t = document.startViewTransition(() => { from.style.viewTransitionName = ''; go(hash); els.stage.style.viewTransitionName = 'screen'; });
      t.finished.finally(() => { els.stage.style.viewTransitionName = ''; });
    } else go(hash);
  }
  function go(hash) {
    const item = byId.get(hash), was = view;
    view = item ? 'detail' : 'home';
    if (was === 'home' && item) homeScroll = scrollY;
    els.home.hidden = Boolean(item);
    els.detail.hidden = !item;
    if (item) {
      restNow(); select(item); scrollTo(0, 0);
      els.title.focus({ preventScroll: true });
      return;
    }
    document.title = 'Foldkit';
    if (current) blank();
    current = null;
    const cat = library.categories.some((c) => c.id === hash) || hash === 'experiments' || trades.some((t) => 'for/' + t.id === hash) ? hash : '', same = cat === els.home.dataset.cat;
    els.home.dataset.cat = cat;
    renderHome(cat);
    scrollTo(0, was === 'detail' && same ? homeScroll : 0);
  }
  function blank() { delete els.frame.dataset.ready; els.frame.removeAttribute('srcdoc'); els.frame.src = 'about:blank'; }

  function select(item) {
    current = item;
    document.title = `${item.title} | Foldkit`;
    els.title.textContent = item.title;
    els.summary.textContent = item.summary || '';
    const uses = (item.dependencies || []).map((d) => d.replace(/^Google Fonts: /, '')), fonts = (item.dependencies || []).some((d) => d.startsWith('Google Fonts'));
    els.good.textContent = [item.goodFor ? `Good for ${item.goodFor.includes(' and ') ? item.goodFor : item.goodFor.replace(/, ([^,]+)$/, ' and $1')}.` : '', item.experiment ? 'An experiment: it needs the right brand.' : ''].join(' ').trim();
    els.facts.textContent = [`${item.category}. ${item.style || ''}`.trim().replace(/\.?$/, '.'), uses.length ? `Uses ${uses.join(', ')}${fonts ? ' from Google Fonts' : ''}.`.replace(/, Unsplash photos from Google Fonts/, ' from Google Fonts, and Unsplash photos') : '', item.note || ''].filter(Boolean).join(' ');
    els.themeWrap.hidden = item.themes === false;
    // A React section is one or two files, each with its own button
    const react = item.cat === 'react';
    els.copyCode.textContent = react ? 'Copy code (.tsx)' : 'Copy code'; els.copyCss.hidden = !react || !!item.single;
    for (const a of els.menu.children) { if (a.dataset.cat === item.cat) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }
    els.code.textContent = els.prompt.textContent = 'Loading';
    els.code.parentElement.scrollTop = els.prompt.parentElement.scrollTop = 0;
    // The row under the player starts with the ones that follow this one
    const list = ordered(item.cat), at = list.indexOf(item);
    els.more.replaceChildren(row(`More: ${item.category}`, [...list.slice(at + 1), ...list.slice(0, at)], { all: item.cat }));
    show();
    fit();
  }

  // Puts the current section, in the current theme, into the preview and both text tabs
  let tabUrl = '';
  const dressed = (item) => (item.themes === false ? '' : theme);
  function themed(item, s) {
    const t = dressed(item);
    return t ? { code: themes.apply(s.code, t).code, prompt: themes.prompt(s.prompt, s.code, t) } : s;
  }
  async function show() {
    const item = current;
    delete els.frame.dataset.ready;
    els.frame.title = `${item.title}, live preview`;
    els.poster.src = item.thumb;
    els.poster.hidden = Boolean(dressed(item)) || device !== 'desktop';
    if (!dressed(item)) { els.frame.removeAttribute('srcdoc'); els.frame.src = item.path; els.openTab.href = item.path; }
    let s;
    try { s = themed(item, await source(item)); } catch { failed(); return; }
    if (current !== item) return;
    els.code.textContent = s.code;
    els.prompt.textContent = s.prompt;
    if (dressed(item)) {
      els.frame.srcdoc = s.code;
      URL.revokeObjectURL(tabUrl);
      tabUrl = URL.createObjectURL(new Blob([s.code], { type: 'text/html' }));
      els.openTab.href = tabUrl;
    }
  }
  els.frame.addEventListener('load', () => { if (current) els.frame.dataset.ready = ''; });
  function failed() { toast('That did not load. Check the library folder is next to this page, then try again.'); }

  function step(delta) {
    if (!current) return;
    const list = ordered(current.cat);
    swapTo(list[(list.indexOf(current) + delta + list.length) % list.length].id);
  }

  els.theme.append(...Object.entries(themes.THEMES).map(([k, t]) => el('option', { value: k, textContent: t.name })));
  els.theme.value = theme;
  els.theme.addEventListener('change', () => { theme = els.theme.value; writePref('theme', theme); if (current) show(); });

  // Desktop fills the window from edge to edge. Tablet and phone stand in the middle, except on a phone, where the phone size fills it too.
  function fit() {
    if (els.detail.hidden) return;
    const full = document.fullscreenElement === els.stage, W = els.stage.clientWidth, bar = $('.bar').offsetHeight;
    const room = full ? innerHeight : narrow() ? Math.max(380, Math.min(innerHeight * 0.68, innerHeight - bar - 60)) : Math.max(420, innerHeight - bar - 60 - (device === 'desktop' ? 88 : 16));
    let { w, h, label } = DEVICES[device], scale, inset = false;
    if (device === 'mobile' && narrow()) { w = W; h = room; scale = 1; }
    else if (device === 'desktop') { w = Math.max(w, W); scale = W / w; h = narrow() && !full ? Math.min(h, room / scale) : room / scale; }
    else { const pad = full ? 0 : 24; scale = Math.min(1, (W - pad) / w, (room - pad) / h); inset = true; }
    els.wrap.toggleAttribute('data-inset', inset);
    els.stage.style.height = full ? '' : `${Math.round(inset ? h * scale + 24 : h * scale)}px`;
    els.wrap.style.width = `${Math.round(w * scale)}px`;
    els.wrap.style.height = `${Math.round(h * scale)}px`;
    els.frame.style.width = `${w}px`;
    els.frame.style.height = `${h}px`;
    els.frame.style.transform = `scale(${scale})`;
    els.size.textContent = `${label}, ${Math.round(w)} wide${scale < 0.995 ? `, shown at ${Math.round(scale * 100)}%` : ''}`;
  }

  function setDevice(name, save) {
    device = name;
    if (save) writePref(deviceKey(), name);
    for (const b of els.devices.children) b.setAttribute('aria-pressed', String(b.dataset.device === name));
    els.poster.hidden = true;
    fit();
  }

  function setTab(name, focus = false) {
    for (const t of els.tabs) {
      const on = t.dataset.tab === name;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) t.focus();
    }
  }

  async function copy(text, what) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = el('textarea', { value: text, readOnly: true });
      t.style.position = 'fixed';
      t.style.opacity = '0';
      document.body.append(t);
      t.select();
      const ok = document.execCommand('copy');
      t.remove();
      if (!ok) { toast(`Could not copy. Open the section and copy the ${what} there.`); return; }
    }
    toast(`${what[0].toUpperCase() + what.slice(1)} copied${current && dressed(current) ? `, in the ${themes.THEMES[theme].name} colours` : ''}`);
  }

  let toastTimer;
  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2200);
  }

  /* Wiring */

  let findTimer;
  els.find.addEventListener('input', () => {
    clearTimeout(findTimer);
    findTimer = setTimeout(() => { if (current) { history.pushState(null, '', '#'); go(''); } else renderHome(els.home.dataset.cat || ''); scrollTo(0, 0); }, 140);
  });
  els.devices.addEventListener('click', (e) => { const b = e.target.closest('button[data-device]'); if (b) setDevice(b.dataset.device, true); });
  for (const t of els.tabs) {
    t.addEventListener('click', () => setTab(t.dataset.tab));
    t.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') setTab(els.tabs[(els.tabs.indexOf(t) + 1) % els.tabs.length].dataset.tab, true); });
  }
  const copyCurrent = (what) => { const item = current; if (item) source(item).then((s) => copy(themed(item, s)[what], what), failed); };
  const copyFile = (end) => { const item = current; if (item) source(item).then((s) => { const f = s.files.find((x) => x.name.endsWith(end)); copy(f.text, f.name); }, failed); };
  els.copyCode.addEventListener('click', () => (current && current.cat === 'react' ? copyFile('.tsx') : copyCurrent('code')));
  els.copyCss.addEventListener('click', () => copyFile('.css'));
  els.copyPrompt.addEventListener('click', () => copyCurrent('prompt'));
  els.reload.addEventListener('click', () => current && show());
  els.prev.addEventListener('click', () => step(-1));
  els.next.addEventListener('click', () => step(1));
  els.fullscreen.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', fit);
  let wasNarrow = narrow();
  addEventListener('resize', () => { if (narrow() !== wasNarrow) { wasNarrow = narrow(); setDevice(firstDevice()); } else fit(); });
  addEventListener('hashchange', route);
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (els.stage.requestFullscreen) els.stage.requestFullscreen().catch(() => window.open(els.openTab.href, '_blank'));
    else window.open(els.openTab.href, '_blank');
  }

  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input, select, textarea')) return;
    if (e.key === '/') { e.preventDefault(); els.find.focus(); return; }
    if (!current) return;
    if (e.key === ']') step(1);
    else if (e.key === '[') step(-1);
    else if (e.key === 'f' || e.key === 'F') toggleFullscreen();
  });

  setDevice(device);
  route();
})();
