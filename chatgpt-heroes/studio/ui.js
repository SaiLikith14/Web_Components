const $ = (s) => document.querySelector(s)
const $$ = (s) => Array.from(document.querySelectorAll(s))
const { items, assets, ofl } = JSON.parse($('#catalog').textContent)
const icons = {
  eye: 'M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  copy: 'M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Zm6-3V4q0-2-2-2H4Q2 2 2 4v10q0 2 2 2h1',
  book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  dense:
    'M3 3h3v3H3zM10.5 3h3v3h-3zM18 3h3v3h-3zM3 10.5h3v3H3zM10.5 10.5h3v3h-3zM18 10.5h3v3h-3zM3 18h3v3H3zM10.5 18h3v3h-3zM18 18h3v3h-3z',
  bookmark: 'M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z',
  search: 'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5L21 21',
  moon: 'M21 13.2A9.1 9.1 0 0 1 10.8 3 9.1 9.1 0 1 0 21 13.2Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M19 19l-1.5-1.5M5 19l1.5-1.5M19 5l-1.5 1.5',
  sort: 'M3 5h12M3 10h9m-9 5h6M17 9v11m-4-4 4 4 4-4',
  down: 'm6 9 6 6 6-6',
  spark: 'M10 4c1 6.5 2.4 8 8.5 9-6.1 1-7.5 2.5-8.5 9-1-6.5-2.5-8-8.5-9C7.5 12 9 10.5 10 4ZM19 2v6m-3-3h6',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5m-3-13-4 16',
  arrow: 'M5 19 19 5M7 5h12v12',
  up: 'M12 21V3M5 10l7-7 7 7',
  back: 'M21 12H3m8-8-8 8 8 8',
  left: 'm15 6-6 6 6 6',
  right: 'm9 6 6 6-6 6',
  desktop: 'M4 3h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V5q0-2 2-2ZM8 21h8m-4-4v4',
  tablet: 'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM11 19h2',
  mobile: 'M8 2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2V4q0-2 2-2ZM11 19h2',
  reset: 'M3 4v6h6M3 10a9 9 0 1 1 2 8',
  expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  close: 'M5 5l14 14M5 19 19 5',
  download: 'M12 3v12m-6-6 6 6 6-6M4 16v5h16v-5',
  hand: 'm7 13-1-8a1.5 1.5 0 1 1 3-.5l1 6-.4-7a1.5 1.5 0 0 1 3-.2l.5 7V5a1.5 1.5 0 1 1 3 0l.2 6V8a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-12.5 4.5L2 13a1.7 1.7 0 0 1 2.4-2.4L7 13Z',
  check: 'M4 12l5 5L20 6',
}
function icon(id, n = 18) {
  return (
    '<svg width="' +
    n +
    '" height="' +
    n +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" aria-hidden="true"><path d="' +
    icons[id] +
    '"/></svg>'
  )
}
$$('[data-icon]').forEach(
  (el) => (el.innerHTML = icon(el.dataset.icon, el.dataset.icon === 'down' ? 15 : 18)),
)
if (/Mac|iPhone|iPad/.test(navigator.platform)) $('kbd').textContent = '⌘ K'
function get(key, d) {
  try {
    return JSON.parse(localStorage.getItem('foldkit.' + key)) ?? d
  } catch {
    return d
  }
}
function set(key, value) {
  try {
    localStorage.setItem('foldkit.' + key, JSON.stringify(value))
  } catch {}
}
let saved = new Set(get('saved', [])),
  filter = 'All',
  favorites = false,
  active = null,
  visible = [],
  slideList = []
const pressed = (el, value) => el.setAttribute('aria-pressed', value)
function theme(dark) {
  document.documentElement.classList.toggle('dark', dark)
  $('#theme').innerHTML = icon(dark ? 'sun' : 'moon', 21)
  $('#theme').ariaLabel = 'Enable ' + (dark ? 'light' : 'dark') + ' mode'
  set('dark', dark)
}
theme(get('dark', false))
$('#theme').onclick = () => theme(!document.documentElement.classList.contains('dark'))
function density(large) {
  $('#cards').classList.toggle('large', large)
  pressed($('#large'), large)
  pressed($('#dense'), !large)
  set('large', large)
}
density(get('large', false))
$('#dense').onclick = () => density(false)
$('#large').onclick = () => density(true)
let toastTimer
function toast(message) {
  const n = $('#notice')
  n.innerHTML = icon('check') + message
  n.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => n.classList.remove('show'), 2100)
}
function html(item) {
  return item.html.replace(/\.\.\/assets\/[\w.-]+/g, (key) => assets[key]) + '\n' + ofl
}
const source = $('#source'),
  tabs = $$('[data-view]')
let selectedTab = 'preview'
$('#guide').onclick = () => $('#help').showModal()

// Keep the code readable in the viewer. Export replaces the file references with data URLs.
function paintCode(text) {
  const node = document.createElement('pre')
  const marker =
    /(<!--.*?-->|\/\/.*$|\/\*.*?\*\/)|("[^"]*"|'[^']*'|`[^`]*`)|(<\/?[\w-]+|<!doctype)|\b(const|let|var|return|function|async|await|document|window|if|else|new|for|of|true|false|null)\b|(\b[\w-]+)(?=\s*:(?!:))|(#[\da-f]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|vh|vw|em|ms|s|%)?)/gi
  const colors = ['comment', 'string', 'element', 'keyword', 'prop', 'number']
  const lines = text.trimEnd().split('\n')
  for (const line of lines) {
    const row = document.createElement('span')
    row.className = 'line'
    let start = 0
    for (const match of line.matchAll(marker)) {
      row.append(line.slice(start, match.index))
      const fragment = document.createElement('span')
      fragment.className = colors[match.slice(1).findIndex((x) => x !== undefined)]
      fragment.textContent = match[0]
      row.append(fragment)
      start = match.index + match[0].length
    }
    row.append(line.slice(start) + '\n')
    node.append(row)
  }
  return node
}
function paintPrompt(text) {
  const body = document.createElement('div')
  body.className = 'instructions'
  for (const block of text.split('\n\n')) {
    const parts = block.split('\n')
    if (parts.length > 1) {
      const h = document.createElement('h3')
      h.textContent = parts.shift()
      body.append(h)
    }
    const para = document.createElement('p')
    para.textContent = parts.join('\n')
    body.append(para)
  }
  return body
}
function drawReader(kind) {
  const code = kind === 'code'
  $('#embed').hidden = !code
  $('#sourceTitle').textContent = active.name
  $('#sourceHint').textContent = active.hint
  $('#resume img').src = active.thumb
  $('#tags').replaceChildren(
    ...[active.category, ...active.tags].map((label) => {
      const tag = document.createElement('span')
      tag.textContent = label
      return tag
    }),
  )
  $('#fileName').textContent = code ? active.id + '.html' : 'AI prompt'
  $('#fileIcon').innerHTML = icon(code ? 'code' : 'spark')
  $('#explain').textContent = code ? 'Copy includes embedded assets' : 'Ready for your coding agent'
  $('#copySource span').textContent = code ? 'Copy code' : 'Copy prompt'
  $('#content').replaceChildren(code ? paintCode(active.html) : paintPrompt(active.prompt))
  $('#content').scrollTo(0, 0)
}
function pathFor(id, kind) {
  return '#' + id + (kind === 'preview' ? '' : '/' + kind)
}
function switchView(kind, writeUrl = true) {
  if (!tabs.some((b) => b.dataset.view === kind)) kind = 'preview'
  selectedTab = kind
  const live = kind === 'preview'
  for (const tab of tabs) {
    const selected = tab.dataset.view === kind
    tab.setAttribute('aria-selected', selected)
    tab.tabIndex = selected ? 0 : -1
    if (selected) $('#workspace').setAttribute('aria-labelledby', tab.id)
  }
  $('#previewActions').hidden = !live
  $('#copySource').hidden = live
  $('#preview').inert = !live
  $('#preview').classList.toggle('background', !live)
  source.hidden = live
  if (!live) drawReader(kind)
  if (writeUrl) history.replaceState(history.state, '', pathFor(active.id, kind))
  document.title =
    active.name + (live ? '' : ' · ' + (kind === 'code' ? 'Code' : 'AI prompt')) + ' — Foldkit'
}
tabs.forEach((tab, i) => {
  tab.onclick = () => switchView(tab.dataset.view)
  tab.onkeydown = (e) => {
    const position = {
      ArrowLeft: (i + tabs.length - 1) % tabs.length,
      ArrowRight: (i + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[e.key]
    if (position === undefined) return
    e.preventDefault()
    tabs[position].focus()
    tabs[position].click()
  }
})
$('#resume').onclick = () => {
  switchView('preview')
  $('#previewTab').focus()
}
$('#copySource').onclick = () => copy(active, selectedTab)
async function copy(item, kind) {
  const data = kind === 'code' ? html(item) : item.prompt
  try {
    await navigator.clipboard.writeText(data)
  } catch {
    const box = document.createElement('textarea')
    box.value = data
    box.style = 'position:fixed;left:-200%;top:0'
    const root = document.body
    const prev = document.activeElement
    root.append(box)
    box.select()
    let success = false
    try {
      success = document.execCommand('copy')
    } catch {}
    box.remove()
    prev?.focus({ preventScroll: true })
    if (!success) {
      if (!active) openHero(item)
      switchView(kind)
      $('#explain').textContent = 'Clipboard unavailable. Select and copy the text here.'
      $('#content').textContent = data
      const range = document.createRange()
      range.selectNodeContents($('#content'))
      getSelection().removeAllRanges()
      getSelection().addRange(range)
      return
    }
  }
  toast(kind === 'code' ? 'Code copied with assets' : 'AI prompt copied')
}
function download() {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([html(active)], { type: 'text/html;charset=utf-8' }))
  a.download = active.id + '.html'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 10000)
}
function save(item, button) {
  if (saved.has(item.id)) saved.delete(item.id)
  else saved.add(item.id)
  set('saved', [...saved])
  saveState(button, item)
  if (favorites) render()
  else {
    const cardSave = $('article[data-id="' + item.id + '"] .save')
    if (cardSave) saveState(cardSave, item)
    updateCount()
  }
}
function updateCount() {
  $('#numSaved').textContent = saved.size || ''
  $('#count').textContent = visible.length
}
function saveState(btn, item) {
  const yes = saved.has(item.id)
  pressed(btn, yes)
  btn.ariaLabel = yes ? 'Remove from saved' : 'Save hero'
}
for (const name of ['All', 'New', 'Minimal', 'Editorial', 'Illustrated', '3D', 'Experimental', 'Product']) {
  const b = document.createElement('button')
  b.dataset.filter = name
  b.textContent = name
  b.onclick = () => {
    filter = name
    render()
  }
  $('#filters').append(b)
}
function render() {
  const search = $('#search').value.trim().toLowerCase().split(/\s+/)
  visible = items.filter((i) => {
    const haystack = [i.name, i.category, i.hint, ...i.tags].join(' ').toLowerCase()
    return (
      (!favorites || saved.has(i.id)) &&
      (filter === 'All' || (filter === 'New' && i.isNew) || i.tags.includes(filter)) &&
      search.every((t) => haystack.includes(t))
    )
  })
  const sort = $('#sort').value
  if (sort !== 'featured') visible.sort((a, b) => a.name.localeCompare(b.name) * (sort === 'az' ? 1 : -1))
  pressed($('#saved'), favorites)
  pressed($('#all'), !favorites)
  $('#heading').textContent = favorites ? 'Saved heroes' : 'Hero sections'
  $('#subtitle').textContent = favorites
    ? 'Your bookmarked heroes, saved in this browser.'
    : 'Open a design to try it and copy the AI prompt or code for free.'
  $$('#filters button').forEach((b) => pressed(b, b.textContent === filter))
  updateCount()
  const grid = $('#cards')
  grid.replaceChildren()
  $('#empty').hidden = !!visible.length
  if (!visible.length) {
    const none = favorites && !saved.size
    $('#blankIcon').innerHTML = icon(none ? 'bookmark' : 'search', 34)
    $('#empty h2').textContent = none ? 'No saved heroes yet' : 'No matching heroes'
    $('#empty p').textContent = none
      ? 'Select the bookmark beside a hero to save it here.'
      : 'Try a different search or clear your filters.'
  }
  for (const item of visible) {
    const card = document.createElement('article')
    card.dataset.id = item.id
    card.innerHTML = `
      <a class="cover" href="#${item.id}" aria-label="Preview ${item.name}"><img alt="" width="1080" height="675">
        <span>${icon('eye', 17)} Live preview</span>
      </a>
      <div class="meta"><h2><a href="#${item.id}">${item.name}</a></h2>
        <button class="icon c" aria-label="Copy code">${icon('code', 19)}</button>
        <button class="icon p" aria-label="Copy AI prompt">${icon('spark', 18)}</button>
        <button class="icon save">${icon('bookmark', 18)}</button>
      </div>
      <p class="caption">${item.hint}</p>`
    const q = (s) => card.querySelector(s)
    q('img').src = item.thumb
    q('.cover').onclick = q('h2 a').onclick = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return
      event.preventDefault()
      openHero(item)
    }
    q('.c').onclick = () => copy(item, 'code')
    q('.p').onclick = () => copy(item, 'prompt')
    saveState(q('.save'), item)
    q('.save').onclick = () => save(item, q('.save'))
    grid.append(card)
  }
}
function collection(onlySaved) {
  favorites = onlySaved
  filter = 'All'
  $('#search').value = ''
  render()
}
$('#all').onclick = $('.logo').onclick = $('#empty button').onclick = () => collection(false)
$('#saved').onclick = () => collection(true)
$('#search').oninput = $('#sort').onchange = render
$('#backTop').onclick = () => window.scrollTo({ top: 0 })
let frame = $('#frame')
const stage = $('#stage'),
  viewer = $('#viewer')
let device = '',
  focusItem,
  scrollYBefore = 0
function size() {
  if (!active || document.fullscreenElement) return
  const w = stage.clientWidth,
    h = stage.clientHeight
  if (!w || !h) return
  const [vw, vh] =
    device === 'mobile'
      ? [Math.min(w, 390), w <= 480 ? h : Math.min(844, Math.max(700, h - 24))]
      : device === 'tablet'
        ? [768, Math.min(1024, Math.max(840, h - 24))]
        : [Math.max(1120, w), Math.max(660, Math.min(h, Math.max(1120, w) * 0.76), w * 0.485)]
  const scale = Math.min(1, w / vw, h / vh)
  frame.style.width = vw + 'px'
  frame.style.height = vh + 'px'
  frame.style.transform = 'translate(-50%, -50%) scale(' + scale + ')'
}
new ResizeObserver(size).observe(stage)
function setDevice(value) {
  device = value
  $$('[data-device]').forEach((b) => pressed(b, b.dataset.device === value))
  size()
}
$$('[data-device]').forEach((b) => (b.onclick = () => setDevice(b.dataset.device)))
function loadPreview() {
  // Reusing a loaded iframe for navigation adds its own Back entries.
  // Mount a fresh one for another hero and keep it alive across tabs.
  const next = frame.cloneNode(false)
  next.title = active.name + ' interactive preview'
  next.srcdoc = html(active)
  next.onload = () => next.contentDocument?.addEventListener('keydown', keys)
  frame.replaceWith(next)
  frame = next
}
function show(item, kind = 'preview') {
  const changed = active !== item
  if (!active) {
    focusItem = document.activeElement
    scrollYBefore = window.scrollY
    slideList = visible.includes(item) ? visible : items
    $('#library').hidden = true
    viewer.hidden = false
    $('#back').focus()
    device = innerWidth < 700 ? 'mobile' : innerWidth < 1000 ? 'tablet' : 'desktop'
  }
  active = item
  $('#heroTitle').textContent = item.name
  $('#hint').textContent = item.hint
  $('#prev').disabled = $('#next').disabled = slideList.length <= 1
  saveState($('#mark'), item)
  $('#mark').title = $('#mark').ariaLabel
  $('#back span').textContent = favorites ? 'Saved' : 'All heroes'
  setDevice(device)
  if (changed) loadPreview()
  switchView(kind, false)
}
function openHero(item) {
  history.pushState({ preview: true }, '', '#' + item.id)
  show(item)
}
function advance(step) {
  const index = slideList.indexOf(active)
  const item = slideList[(index + step + slideList.length) % slideList.length]
  history.replaceState(history.state, '', pathFor(item.id, selectedTab))
  show(item, selectedTab)
}
function route() {
  const [id, view] = location.hash.slice(1).split('/')
  const item = items.find((i) => i.id === id)
  if (item) {
    show(item, view)
    return
  }
  if (!active) return
  active = null
  viewer.hidden = true
  $('#library').hidden = false
  const empty = frame.cloneNode(false)
  empty.removeAttribute('srcdoc')
  frame.replaceWith(empty)
  frame = empty
  if (document.fullscreenElement) document.exitFullscreen()
  document.title = 'Foldkit — Hero sections'
  focusItem?.focus({ preventScroll: true })
  window.scrollTo(0, scrollYBefore)
}
function leave() {
  if (history.state?.preview) history.back()
  else {
    history.replaceState(null, '', location.href.split('#')[0])
    route()
  }
}
$('#back').onclick = (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  leave()
}
$('#mark').onclick = () => {
  save(active, $('#mark'))
  $('#mark').title = $('#mark').ariaLabel
  toast(saved.has(active.id) ? 'Saved to your library' : 'Removed from saved')
}
$('#prev').onclick = () => advance(-1)
$('#next').onclick = () => advance(1)
$('#download').onclick = download
const embedDialog = $('#embedDialog')
$('#embed').onclick = () => {
  const filename = active.id + '.html'
  $('#embedName').textContent = filename
  $('#snippet').value = `<iframe
  src="./${filename}"
  title="${active.name}"
  style="display:block;width:100%;height:clamp(740px,95svh,1024px);border:0"
  allow="clipboard-write; fullscreen"
></iframe>`
  $('#embedNote').textContent = ''
  embedDialog.showModal()
}
$('#embedDownload').onclick = download
$('#copyEmbed').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('#snippet').value)
    $('#embedNote').textContent = 'Embed copied. Remember to include the HTML file.'
  } catch {
    $('#snippet').focus()
    $('#snippet').select()
    $('#embedNote').textContent = 'Use your browser’s Copy command for the selected text.'
  }
}
$('#replay').onclick = loadPreview
$('#expand').onclick = async () => {
  try {
    if (!frame.requestFullscreen) throw Error()
    await frame.requestFullscreen()
  } catch {
    size()
    const url = URL.createObjectURL(new Blob([html(active)], { type: 'text/html' }))
    window.open(url, '_blank', 'noopener')
    setTimeout(() => URL.revokeObjectURL(url), 60000)
  }
}
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement) size()
})
function keys(e) {
  if ($('#help').open || embedDialog.open || e.defaultPrevented) return
  if (!active && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    $('#search').focus()
    $('#search').select()
  }
  if (
    active &&
    e.key === 'Escape' &&
    !document.fullscreenElement &&
    !frame.contentDocument?.querySelector('dialog[open]')
  )
    leave()
}
window.addEventListener('keydown', keys)
window.addEventListener('hashchange', route)
render()
route()
