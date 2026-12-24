import items from './catalog.mjs'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const read = (f) => readFileSync(f, 'utf8')
function data(file) {
  const type = file.endsWith('.woff2') ? 'font/woff2' : 'image/webp'
  return 'data:' + type + ';base64,' + readFileSync(file).toString('base64')
}
const assets = {}
const ofl = '<!--\n' + read('assets/DM-Sans-OFL.txt').replaceAll('--', '—') + '\n-->'
for (const item of items) {
  item.html = read('heroes/' + item.id + '.html')
  item.thumb = data('studio/thumbs/' + item.id + '.webp')
  for (const [ref] of item.html.matchAll(/\.\.\/assets\/[\w.-]+/g)) {
    assets[ref] ??= data(ref.slice(3))
  }
}
const json = JSON.stringify({ items, assets, ofl }).replaceAll('<', '\\u003c')
const doc = read('studio/shell.html')
  .replace('/*STYLE*/', () =>
    read('studio/ui.css').replace('../assets/dm.woff2', assets['../assets/dm.woff2']),
  )
  .replace('/*APP*/', () => read('studio/ui.js'))
  .replace('/*CATALOG*/', () => json)
writeFileSync('index.html', doc)
console.log('Foldkit:', items.length, 'heroes,', Buffer.byteLength(doc), 'bytes')
