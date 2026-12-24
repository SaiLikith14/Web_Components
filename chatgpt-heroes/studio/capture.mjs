import { launch } from './browser.mjs'
import { pathToFileURL } from 'node:url'
import { readdirSync, mkdirSync, writeFileSync } from 'node:fs'
const browser = await launch()
const names = process.argv.slice(2)
try {
  mkdirSync('studio/thumbs', { recursive: true })
  mkdirSync('test/screens', { recursive: true })
  for (const hero of names.length ? names : readdirSync('heroes').map((f) => f.split('.')[0])) {
    const page = await browser.newPage()
    console.log('Rendering', hero)
    page.on('pageerror', console.error)
    for (const [width, height] of [
      [1200, 750],
      [390, 800],
    ]) {
      await page.setViewportSize({ width, height })
      await page.goto(pathToFileURL('heroes/' + hero + '.html').href)
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(350)
      const report = await page.evaluate(() => [
        document.documentElement.scrollWidth,
        document.documentElement.scrollHeight,
      ])
      if (report[0] > width || report[1] > height) console.log(hero, width, report)
      const png = await page.screenshot({ path: 'test/screens/' + hero + width + '.png', fullPage: true })
      if (width === 1200) {
        const thumb = await page.evaluate(
          async (url) => {
            const i = new Image()
            i.src = url
            await i.decode()
            const c = document.createElement('canvas')
            c.width = 1080
            c.height = 675
            c.getContext('2d').drawImage(i, 0, 0, c.width, c.height)
            return c.toDataURL('image/webp', 0.93).split(',')[1]
          },
          'data:image/png;base64,' + png.toString('base64'),
        )
        writeFileSync('studio/thumbs/' + hero + '.webp', Buffer.from(thumb, 'base64'))
      }
    }
    await page.close()
  }
} finally {
  await browser.close()
}
