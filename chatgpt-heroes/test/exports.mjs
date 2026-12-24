import { launch } from '../studio/browser.mjs'
import { pathToFileURL } from 'node:url'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import items from '../studio/catalog.mjs'
const browser = await launch()
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('request', (r) => {
    if (/^https?:/.test(r.url())) errors.push(r.url())
  })
  page.setDefaultTimeout(12000)
  await page.goto(pathToFileURL('index.html').href)
  for (const width of [320, 390, 630, 768, 900, 1024, 1280]) {
    await page.setViewportSize({ width, height: 820 })
    const widthUsed = await page.evaluate(() => document.documentElement.scrollWidth)
    if (widthUsed > width) errors.push('gallery overflow ' + width + ' -> ' + widthUsed)
  }
  await page.locator('article .cover').first().click()
  for (const item of items) {
    await page.waitForFunction(
      (name) => document.querySelector('#heroTitle').textContent === name,
      item.name,
    )
    for (const section of ['prompt', 'code', 'preview']) {
      const tab = page.locator('#' + section + 'Tab')
      await tab.click()
      const hash = '#' + item.id + (section === 'preview' ? '' : '/' + section)
      await page.waitForURL((url) => url.hash === hash)
      assert.equal(await tab.getAttribute('aria-selected'), 'true', hash)
      if (section === 'preview') continue
      const content = await page.locator('#content').textContent()
      if (section === 'prompt')
        assert(content.includes(item.name), hash + ' prompt belongs to another hero')
      else {
        const title = readFileSync('heroes/' + item.id + '.html', 'utf8').match(
          /<title>([^<]+)<\/title>/,
        )[1]
        assert(content.includes(title), hash + ' displays the wrong source')
      }
    }
    const downloaded = page.waitForEvent('download')
    await page.locator('#download').click()
    const file = await downloaded
    assert.equal(file.suggestedFilename(), item.id + '.html')
    const source = readFileSync(await file.path(), 'utf8')
    assert(!source.includes('../assets/'))
    assert(source.includes('data:font/woff2;base64,'))
    assert(source.includes('SIL OPEN FONT LICENSE'))
    const demo = await browser.newPage({ viewport: { width: 390, height: 760 }, reducedMotion: 'reduce' })
    demo.on('pageerror', (e) => errors.push(item.id + ' ' + e.message))
    demo.on('request', (r) => {
      if (/^https?:/.test(r.url())) errors.push(r.url())
    })
    await demo.setContent(source)
    await demo.evaluate(() => document.fonts.ready)
    assert(await demo.locator('button').count())
    assert(
      await demo.evaluate(() => [...document.images].every((el) => el.complete && el.naturalWidth > 0)),
    )
    const size = await demo.evaluate(() => document.documentElement.scrollWidth)
    if (size > 390) errors.push(item.id + ' overflow ' + size)
    console.log(item.name, source.length)
    await demo.close()
    await page.locator('#next').click()
  }
  assert.deepEqual(errors, [])
  console.log('Standalone downloads passed')
} finally {
  await browser.close()
}
