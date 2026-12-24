import { launch } from '../studio/browser.mjs'
import { pathToFileURL } from 'node:url'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const browser = await launch()
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  const open = async (id) => {
    await page.goto(pathToFileURL('heroes/' + id + '.html').href)
    await page.evaluate(() => document.fonts.ready)
    for (const width of [320, 390, 768, 1200]) {
      await page.setViewportSize({ width, height: width === 1200 ? 750 : 800 })
      const actual = await page.evaluate(() => document.documentElement.scrollWidth)
      assert(actual <= width, id + ' overflow at ' + width + ' px (' + actual + ')')
    }
  }
  const text = (selector) => page.locator(selector).textContent()
  const click = (selector) => page.locator(selector).click()
  await open('fit')
  const initial = await text('#item')
  await click('#turn')
  assert.notEqual(await text('#item'), initial)
  await page.locator('#kind').selectOption({ label: 'Bed' })
  await page.locator('#wide').fill('250')
  assert.equal(await page.locator('main').getAttribute('data-fit'), 'false')
  await click('#find')
  assert.equal(await page.locator('main').getAttribute('data-fit'), 'true')
  const before = await page.locator('#item').getAttribute('transform')
  await page.locator('#item').press('ArrowLeft')
  assert.notEqual(await page.locator('#item').getAttribute('transform'), before)
  await click('#reset')
  assert.equal(await text('#item'), initial)
  console.log('Room to Fit passed')

  await open('parcel')
  await page.locator('#length').fill('48')
  assert.equal(await text('#size'), '50 × 24 × 14 cm')
  assert.equal(await text('#vol'), '16.8 L')
  await click('#fold')
  assert.equal(await page.locator('#fold').getAttribute('aria-pressed'), 'true')
  assert.match(await page.locator('canvas').getAttribute('aria-label'), /Folded parcel/)
  await click('#reset')
  assert.equal(await text('#size'), '32 × 24 × 14 cm')
  assert.equal(await page.locator('#fold').getAttribute('aria-pressed'), 'false')
  console.log('Parcel Studio passed')

  await open('seats')
  const view = await page.locator('#scene').getAttribute('transform')
  await click('[aria-label="Row A seat 7"]')
  assert.equal(await text('#seatName'), 'A7')
  assert.equal(await text('#price'), '$98')
  assert.notEqual(await page.locator('#scene').getAttribute('transform'), view)
  await page.locator('.seat.chosen').press('ArrowDown')
  assert.equal(await text('#seatName'), 'B7')
  await click('#preview')
  assert.match(await text('#details'), /Row B.*Seat 7/)
  await click('#close')
  console.log('Seat 14 passed')

  await open('trail')
  await page.locator('#from').selectOption('0')
  await page.locator('#to').selectOption('2')
  assert.equal(await text('#distance'), '2.8 km')
  assert.equal(await text('#climb'), '205 m')
  await page.locator('#finish').press('ArrowRight')
  assert.equal(await text('#distance'), '4.5 km')
  const saving = page.waitForEvent('download')
  await click('#save')
  const file = await saving
  assert.equal(file.suggestedFilename(), 'ridgeline-sample-route.csv')
  const csv = readFileSync(await file.path(), 'utf8')
  assert.match(csv, /High Camp,4.5,695/)
  assert(!csv.includes('Echo Pass'))
  assert.deepEqual(errors, [])
  console.log('Ridgeline passed')
} finally {
  await browser.close()
}
