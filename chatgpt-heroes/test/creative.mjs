import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { launch } from '../studio/browser.mjs'

const browser = await launch()
const errors = []
try {
  for (const [width, height] of [[1200, 750], [390, 800], [320, 680]]) {
    const page = await browser.newPage({
      viewport: { width, height },
      reducedMotion: width === 320 ? 'reduce' : 'no-preference',
      hasTouch: width < 500,
    })
    page.setDefaultTimeout(15000)
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('request', (request) => {
      if (/^https?:/.test(request.url())) errors.push(request.url())
    })
    const go = async (id) => {
      await page.goto(new URL('../heroes/' + id + '.html', import.meta.url).href)
      await page.evaluate(() => document.fonts.ready)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width, id)
    }
    const click = (s) => width < 500 ? page.tap(s) : page.click(s)
    const download = async (button) => {
      const [file] = await Promise.all([page.waitForEvent('download'), click(button)])
      return readFileSync(await file.path(), 'utf8')
    }
    const value = (s) => page.locator(s).innerText()
    await go('loom')
    await click('.seeds button:nth-child(2)')
    await click('.palette button:nth-child(2)')
    await click('#plus')
    assert.equal(await value('output'), '9 repeats')
    const region = await page.locator('#draw').boundingBox()
    await page.mouse.move(region.x + region.width * .65, region.y + region.height * .6)
    await page.mouse.down()
    await page.mouse.move(region.x + region.width * .85, region.y + region.height * .4, { steps: 4 })
    await page.mouse.up()
    const svg = await download('#save')
    assert.match(svg, /stroke="#eb4828"/)
    assert.match(svg, /l\.1 0L/)
    assert.equal((svg.match(/<use /g) || []).length, 9)
    await click('#reset')
    assert.equal(await value('output'), '8 repeats')

    await go('radio')
    const start = await value('#show')
    await click('#next')
    assert.notEqual(await value('#show'), start)
    await page.locator('#tune').press('ArrowLeft')
    assert.equal(await value('#show'), start)
    await click('#play')
    await page.waitForFunction(() => document.querySelector('#progress').value > 0)
    await click('#prev')
    assert.notEqual(await value('#show'), start)
    await page.locator('#volume').press('Home')
    assert.equal(await page.inputValue('#volume'), '0')
    await click('#play')
    await page.waitForFunction(() => document.querySelector('#play').getAttribute('aria-pressed') === 'false')

    await go('garden')
    await click('.plants button:nth-child(3)')
    assert.match(await value('#week'), /Aloe/)
    await page.locator('#rain').press('End')
    await page.locator('#light').press('End')
    await click('#advance')
    assert.match(await value('#report'), /Too wet/)
    await page.locator('#rain').press('Home')
    await click('#advance')
    assert.match(await value('#report'), /New growth/)
    const card = await download('#download')
    assert.match(card, /Aloe/)
    assert.match(card, /Week 3/)
    await click('#reset')
    assert.match(await value('#week'), /Poppy.*Week 1/)
    await page.close()
    console.log('Creative heroes passed at', width, height)
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
