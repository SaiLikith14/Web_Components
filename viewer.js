// Viewer for the sections library.
// library.js (names and summaries) loads first; library/<category>.js (code and prompts) loads when it is needed.
// Addresses: "#" front page, "#navbars" one category, "#navbars/01-masthead" one section.
(() => {
  const DEVICES = {
    desktop: { w: 1440, h: 900, label: 'Desktop' },
    tablet: { w: 768, h: 1024, label: 'Tablet' },
    mobile: { w: 390, h: 844, label: 'Mobile' },
  };

  const $ = (s) => document.querySelector(s);
  const els = {
    home: $('#home'), intro: $('#intro'), chips: $('#chips'), find: $('#find'), wall: $('#wall'),
    detail: $('#detail'), back: $('#back'), pickerWrap: $('#picker-wrap'), theme: $('#theme'),
    list: $('#rail-list'), filter: $('#filter'), picker: $('#picker'),
    title: $('#title'), summary: $('#summary'), facts: $('#facts'),
    frame: $('#frame'), wrap: $('#frame-wrap'), stage: $('#stage'), size: $('#size'),
    code: $('#code'), prompt: $('#prompt'), openTab: $('#open-tab'),
    copyCode: $('#copy-code'), copyPrompt: $('#copy-prompt'),
    fullscreen: $('#fullscreen'), reload: $('#reload'), toast: $('#toast'),
    devices: $('.devices'), tabs: [...document.querySelectorAll('[role="tab"]')],
  };
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

  const library = window.LIBRARY, themes = window.SectionThemes;
  if (!library || !library.categories) {
    els.wall.append(el('p', { className: 'empty', textContent: 'No sections yet. Run "node build.mjs" in this folder, then reload.' }));
    return;
  }

  const items = library.categories.flatMap((c) => c.items.map((i) => ({ ...i, cat: c.id, category: c.title })));
  const byId = new Map(items.map((i) => [i.id, i]));
  let current = null, tab = 'preview', homeScroll = 0, view = '';
  let device = readPref('device');
  if (!DEVICES[device]) device = innerWidth < 700 ? 'mobile' : 'desktop';
  let theme = readPref('theme');
  if (!themes.THEMES[theme]) theme = '';

  function readPref(k) { try { return localStorage.getItem('sections:' + k); } catch { return null; } }
  function writePref(k, v) { try { localStorage.setItem('sections:' + k, v); } catch { /* storage off */ } }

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

  /* Front page */

  // big: the two double-size tiles have a taller picture of their own. soon: on the first screen, so do not wait.
  function tile(item, showCategory, big, soon) {
    const img = el('img', { alt: '', width: 1080, height: big ? 768 : 675, loading: soon ? 'eager' : 'lazy', decoding: 'async' });
    if (big) img.addEventListener('error', () => { img.src = `thumbs/${item.id}.webp`; }, { once: true });
    img.src = `thumbs/${item.id}${big ? '-big' : ''}.webp`;
    const name = el('span', { className: 'tile-name', textContent: item.title });
    const link = el('a', { className: 'tile-link', href: '#' + item.id }, el('span', { className: 'tile-pic' }, img), name);
    if (showCategory) link.append(el('span', { className: 'tile-kind', textContent: item.category }));
    const copyBtn = el('button', { type: 'button', className: 'tile-copy', textContent: 'Copy prompt' });
    copyBtn.setAttribute('aria-label', `Copy the prompt for ${item.title}`);
    copyBtn.addEventListener('click', () => source(item).then((s) => copy(s.prompt, 'prompt'), failed));
    return el('li', { className: 'tile' }, link, copyBtn);
  }
  const grid = (list, cls, showCategory) => el('ul', { className: cls }, ...list.map((item, i) => tile(item, showCategory, cls.includes('wall-best') && (i === 0 || i === 7), i < 3)));

  function renderHome(catId = '') {
    const q = els.find.value.trim().toLowerCase();
    els.intro.hidden = Boolean(catId || q);
    for (const a of els.chips.children) {
      if (a.dataset.cat === catId && !q) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    }
    // On a phone the chips scroll sideways: bring the chosen one into view
    const on = els.chips.querySelector('[aria-current]');
    if (on) els.chips.scrollLeft += on.getBoundingClientRect().left - els.chips.getBoundingClientRect().left - 16;
    const cat = library.categories.find((c) => c.id === catId);
    if (q) {
      const hits = items.filter((i) => q.split(/\s+/).every((w) => [i.title, i.style, i.summary, i.brand, i.category].join(' ').toLowerCase().includes(w)));
      els.wall.replaceChildren(
        el('h2', { className: 'wall-title', textContent: hits.length ? `${hits.length} ${hits.length === 1 ? 'section' : 'sections'} for “${els.find.value.trim()}”` : `Nothing matches “${els.find.value.trim()}”` }),
        grid(hits, 'wall', true));
    } else if (cat) {
      els.wall.replaceChildren(el('h1', { className: 'wall-title is-page', textContent: cat.title }), grid(cat.items.map((i) => byId.get(i.id)), 'wall', false));
    } else {
      const best = (library.featured || []).map((id) => byId.get(id)).filter(Boolean);
      els.wall.replaceChildren(
        ...(best.length ? [el('h2', { className: 'visually-hidden', textContent: 'Best of the library' }), grid(best, 'wall wall-best', true)] : []),
        ...library.categories.map((c) => el('section', { className: 'group' },
          el('div', { className: 'group-head' }, el('h2', { className: 'wall-title', textContent: c.title }), el('a', { className: 'group-all', href: '#' + c.id, textContent: `See all ${c.items.length}` })),
          grid(c.items.filter((i) => !best.some((b) => b.id === i.id)).slice(0, 6).map((i) => byId.get(i.id)), 'wall', false))));
    }
  }

  els.chips.append(...[{ id: '', title: 'All', items }, ...library.categories].map((c) => {
    const a = el('a', { className: 'chip', href: '#' + c.id }, c.title, el('span', { textContent: c.items.length }));
    a.dataset.cat = c.id;
    a.addEventListener('click', () => { els.find.value = ''; });
    return a;
  }));

  /* The list beside a section */

  function renderRail(query = '') {
    const q = query.trim().toLowerCase();
    els.list.textContent = '';
    for (const cat of library.categories) {
      const matches = cat.items.filter((i) => !q || [i.title, i.style, i.summary, String(i.number)].join(' ').toLowerCase().includes(q));
      if (!matches.length) continue;
      els.list.append(el('p', { className: 'group-title', textContent: `${cat.title} (${cat.items.length})` }), el('ol', {}, ...matches.map((item) => {
        const b = el('button', { type: 'button', className: 'rail-item' },
          el('span', { className: 'num', textContent: String(item.number).padStart(2, '0') }),
          el('span', { className: 'name', textContent: item.title }),
          el('span', { className: 'style', textContent: item.style || '' }));
        b.dataset.id = item.id;
        b.setAttribute('aria-current', String(Boolean(current && current.id === item.id)));
        b.addEventListener('click', () => swapTo(item.id));
        return el('li', {}, b);
      })));
    }
    if (!els.list.children.length) els.list.append(el('p', { className: 'empty', textContent: 'Nothing matches that filter.' }));
  }

  els.picker.append(...library.categories.map((cat) => {
    const g = el('optgroup', { label: cat.title });
    g.append(...cat.items.map((i) => el('option', { value: i.id, textContent: `${String(i.number).padStart(2, '0')} ${i.title}` })));
    return g;
  }));
  els.picker.addEventListener('change', () => swapTo(els.picker.value));

  /* Moving around */

  // From one section to the next: Back should still lead to the front page.
  function swapTo(id) { history.replaceState(null, '', '#' + id); route(); }

  function route() {
    const hash = decodeURIComponent(location.hash.slice(1));
    if (hash === 'main') { $('#main').focus(); return; }
    const item = byId.get(hash);
    const was = view;
    view = item ? 'detail' : 'home';
    if (was === 'home' && item) homeScroll = scrollY;
    els.home.hidden = Boolean(item);
    els.detail.hidden = els.back.hidden = els.pickerWrap.hidden = !item;
    if (item) { select(item); scrollTo(0, 0); if (was === 'home') els.title.focus({ preventScroll: true }); return; }
    document.title = 'Sections library';
    const cat = library.categories.some((c) => c.id === hash) ? hash : '';
    if (current && was === 'detail') { els.frame.removeAttribute('srcdoc'); els.frame.src = 'about:blank'; }
    renderHome(cat);
    scrollTo(0, was === 'detail' && cat === els.home.dataset.cat ? homeScroll : 0);
    els.home.dataset.cat = cat;
    els.back.href = '#' + cat;
    current = null;
  }

  function select(item) {
    current = item;
    document.title = `${item.title} | Sections library`;
    els.title.textContent = item.title;
    els.summary.textContent = item.summary || '';
    els.facts.textContent = [item.category, item.style, item.difficulty && `${item.difficulty} build`,
      item.dependencies && item.dependencies.length ? `uses ${item.dependencies.join(', ')}` : 'no dependencies'].filter(Boolean).join(', ');
    els.picker.value = item.id;
    for (const b of els.list.querySelectorAll('.rail-item')) b.setAttribute('aria-current', String(b.dataset.id === item.id));
    const active = els.list.querySelector(`[data-id="${CSS.escape(item.id)}"]`);
    if (active) active.scrollIntoView({ block: 'nearest' });
    els.code.textContent = els.prompt.textContent = 'Loading';
    show();
    fit();
  }

  // Puts the current section, in the current theme, into the preview and both text tabs
  let tabUrl = '';
  function themed(item, s) {
    if (!theme) return s;
    const { code } = themes.apply(s.code, theme);
    return { code, prompt: themes.prompt(s.prompt, s.code, theme) };
  }
  async function show() {
    const item = current;
    if (!theme) { els.frame.removeAttribute('srcdoc'); els.frame.src = item.path; els.openTab.href = item.path; }
    let s;
    try { s = themed(item, await source(item)); } catch { failed(); return; }
    if (current !== item) return;
    els.code.textContent = s.code;
    els.prompt.textContent = s.prompt;
    if (theme) {
      els.frame.srcdoc = s.code;
      URL.revokeObjectURL(tabUrl);
      tabUrl = URL.createObjectURL(new Blob([s.code], { type: 'text/html' }));
      els.openTab.href = tabUrl;
    }
  }
  function failed() { toast('That did not load. Check the library folder is next to this page, then try again.'); }

  function step(delta) {
    if (!current) return;
    const i = items.findIndex((x) => x.id === current.id);
    swapTo(items[(i + delta + items.length) % items.length].id);
  }

  els.theme.append(...Object.entries(themes.THEMES).map(([k, t]) => el('option', { value: k, textContent: t.name })));
  els.theme.value = theme;
  els.theme.addEventListener('change', () => { theme = els.theme.value; writePref('theme', theme); if (current) show(); });

  // Device sizing: render at true device pixels, scale down to fit the stage
  function fit() {
    if (els.detail.hidden) return;
    const d = DEVICES[device];
    const full = document.fullscreenElement === els.stage;
    const pad = full ? 0 : innerWidth < 900 ? 24 : 40;
    const availW = Math.max(200, els.stage.clientWidth - pad);
    const top = els.stage.getBoundingClientRect().top + scrollY;
    const availH = full ? innerHeight : Math.max(innerWidth < 900 ? 640 : 420, innerHeight - top - 64);
    const scale = Math.min(1, availW / d.w, availH / d.h);
    els.wrap.style.width = `${Math.round(d.w * scale)}px`;
    els.wrap.style.height = `${Math.round(d.h * scale)}px`;
    els.frame.style.width = `${d.w}px`;
    els.frame.style.height = `${d.h}px`;
    els.frame.style.transform = `scale(${scale})`;
    els.frame.style.transformOrigin = 'top left';
    els.size.textContent = `${d.label}, ${d.w} by ${d.h}${scale < 1 ? `, shown at ${Math.round(scale * 100)}%` : ''}`;
  }

  function setDevice(name, save) {
    device = name;
    if (save) writePref('device', name);
    for (const b of els.devices.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.device === name));
    fit();
  }

  function setTab(name, focus = false) {
    tab = name;
    for (const t of els.tabs) {
      const on = t.dataset.tab === name;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) t.focus();
    }
    els.devices.inert = name !== 'preview';
    if (name === 'preview') fit();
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
      if (!ok) { toast(`Could not copy. Open the ${what} tab and copy it there.`); return; }
    }
    toast(`${what[0].toUpperCase() + what.slice(1)} copied${theme && current ? `, in the ${themes.THEMES[theme].name} theme` : ''}`);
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
  els.find.addEventListener('input', () => { clearTimeout(findTimer); findTimer = setTimeout(() => renderHome(els.home.dataset.cat || ''), 120); });
  els.filter.addEventListener('input', () => renderRail(els.filter.value));
  els.devices.addEventListener('click', (e) => { const b = e.target.closest('button[data-device]'); if (b) setDevice(b.dataset.device, true); });
  for (const t of els.tabs) {
    t.addEventListener('click', () => setTab(t.dataset.tab));
    t.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const i = els.tabs.indexOf(t);
      setTab(els.tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + els.tabs.length) % els.tabs.length].dataset.tab, true);
    });
  }
  const copyCurrent = (what) => { const item = current; if (item) source(item).then((s) => copy(themed(item, s)[what], what), failed); };
  els.copyCode.addEventListener('click', () => copyCurrent('code'));
  els.copyPrompt.addEventListener('click', () => copyCurrent('prompt'));
  els.reload.addEventListener('click', () => current && show());
  els.fullscreen.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', fit);
  addEventListener('resize', fit);
  addEventListener('hashchange', route);
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  function toggleFullscreen() {
    if (tab !== 'preview') setTab('preview');
    if (document.fullscreenElement) document.exitFullscreen();
    else if (els.stage.requestFullscreen) els.stage.requestFullscreen().catch(() => window.open(els.openTab.href, '_blank'));
    else window.open(els.openTab.href, '_blank');
  }

  document.addEventListener('keydown', (e) => {
    if (!current || e.target.closest('input, select, textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === ']') step(1);
    else if (e.key === '[') step(-1);
    else if (e.key === 'f' || e.key === 'F') toggleFullscreen();
  });

  renderRail();
  setDevice(device);
  route();
})();
