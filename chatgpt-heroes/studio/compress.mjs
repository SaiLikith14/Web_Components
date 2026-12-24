import { launch } from './browser.mjs'
import { readFileSync, writeFileSync } from 'node:fs'
const browser = await launch()
try {
  const page = await browser.newPage()
  for (let i = 2; i < process.argv.length; i += 2) {
    const name = process.argv[i]
    const url = 'data:image/png;base64,' + readFileSync(process.argv[i + 1]).toString('base64')
    const webp = await page.evaluate(async (src) => {
      const img = new Image()
      img.src = src
      await img.decode()
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      canvas.getContext('2d').drawImage(img, 0, 0)
      return canvas.toDataURL('image/webp', 0.89)
    }, url)
    writeFileSync('assets/' + name + '.webp', Buffer.from(webp.split(',')[1], 'base64'))
    console.log(name, webp.length)
  }
} finally {
  await browser.close()
}
