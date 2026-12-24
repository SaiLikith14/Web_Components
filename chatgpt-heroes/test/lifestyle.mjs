import { launch } from '../studio/browser.mjs'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const browser = await launch()
try {
  const errors = []
  const page = await browser.newPage({ viewport: { width: 1200, height: 750 }, reducedMotion: 'reduce' })
  page.setDefaultTimeout(18000)
  page.on('pageerror', (e) => errors.push(e.message))
  const root = pathToFileURL('index.html').href
  const frame = page.frameLocator('#frame')
  const find = (sel) => frame.locator(sel)
  const click = (sel) => find(sel).first().click()
  const load = async (id, sel) => {
    await page.goto(root + '#' + id)
    await find(sel).first().waitFor()
    for (const width of [320, 390, 768, 1024, 1200]) {
      await page.setViewportSize({ width, height: width <= 390 ? 760 : 830 })
      await page
        .locator('[data-device="' + (width <= 390 ? 'mobile' : width === 768 ? 'tablet' : 'desktop') + '"]')
        .click()
      const dims = await find('body').evaluate(() => [innerWidth, document.documentElement.scrollWidth])
      assert(dims[0] >= dims[1], id + ' ' + dims)
    }
  }
  const download = async (sel) => {
    const event = page.waitForEvent('download')
    await click(sel)
    return readFileSync(await (await event).path())
  }
  await load('scent', '#match')
  await click('[aria-label="Add Bergamot"]')
  assert.equal(await find('output').first().textContent(), '4')
  const card = (await download('#save')).toString()
  assert(card.includes('4 of 11 parts'))
  await click('#clear')
  assert.equal(await find('output').first().textContent(), '3')
  console.log('Scent Lab passed')
  await load('espresso', '#brew')
  await find('#dose').press('ArrowRight')
  assert.equal(await find('#yield').innerText(), '38 g')
  await click('#brew')
  await page.waitForTimeout(210)
  await click('#brew')
  assert(parseFloat(await find('#seconds').innerText()) > 0)
  await click('#reset')
  assert.equal(await find('#seconds').innerText(), '00.0')
  await click('#real')
  assert.equal(await find('#brew').innerText(), 'Start timer')
  await click('#guide')
  await find('dialog[open]').waitFor()
  await page.keyboard.press('Escape')
  console.log('Espresso Pull passed')
  await load('postcard', '#stamps')
  await click('#stamps button:nth-of-type(2)')
  await click('#flip')
  assert.equal(await find('#trip').innerText(), 'Along the water')
  await click('#stamps button:nth-of-type(3)')
  assert((await download('#save')).toString().includes('Tiles & tales'))
  await click('#flip')
  assert.equal(await find('#flip').getAttribute('aria-expanded'), 'false')
  console.log('Postmarked passed')
  await load('darkroom', '#split')
  await find('#split').press('ArrowLeft')
  assert.equal(await find('#split').inputValue(), '42')
  await click('.filters button:nth-child(2)')
  assert.equal(await find('#which').innerText(), 'Amber 50')
  assert.equal((await download('#download')).readUInt16BE(0), 0xffd8)
  await find('#file').setInputFiles('assets/scent.webp')
  await find('#original[alt="Your selected photograph"]').waitFor()
  assert.equal((await download('#download')).readUInt16BE(0), 0xffd8)
  await click('#reset')
  assert.equal(await find('#which').innerText(), 'Silver 400')
  console.log('Darkroom passed')
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
