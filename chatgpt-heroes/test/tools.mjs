import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { readFileSync } from 'node:fs'
import { launch } from '../studio/browser.mjs'
import items from '../studio/tools.mjs'

const browser=await launch()
try{
 const page=await browser.newPage({reducedMotion:'reduce'})
 page.setDefaultTimeout(18000)
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
 const el=s=>page.locator(s)
 const text=s=>el(s).textContent()
 async function save(selector){
  const downloaded=page.waitForEvent('download')
  await el(selector).click()
  const file=await downloaded
  return readFileSync(await file.path(),'utf8')
 }
 for(const [id] of items){
  await page.goto(pathToFileURL('heroes/'+id+'.html').href)
  await page.evaluate(()=>document.fonts.ready)
  for(const [width,height] of [[1200,750],[768,850],[320,800],[390,800]]){
   await page.setViewportSize({width,height})
   const bounds=await page.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight])
   if(bounds[0]>width || bounds[1]>height)errors.push(id+' '+width+'×'+height+' used '+bounds.join('×'))
  }
  if(id==='overlap'){
   await el('#date').fill('2026-12-22')
   await el('#time').fill('8')
   await el('#time').press('ArrowRight')
   assert.equal(await text('#stamp'),'04:30 UTC')
   await el('.jump').click()
   assert.equal(await text('#stamp'),'17:00 UTC')
   assert.deepEqual(await el('.clock strong').allTextContents(),['09:00','12:00','17:00'])
   await el('#next').click()
   assert.equal(await text('#stamp'),'17:30 UTC')
   await el('#back').click()
   const meeting=await save('.calendar')
   assert.match(meeting,/DTSTART:20261222T170000Z/)
   assert.match(meeting,/DTEND:20261222T173000Z/)
  }else if(id==='redpen'){
   const rect=await el('.edit').boundingBox()
   await page.mouse.move(rect.x+70,rect.y+35)
   await page.mouse.down()
   await page.mouse.move(rect.x+155,rect.y+35,{steps:4})
   await page.mouse.up()
   assert.match(await text('#story'),/just as/)
   await el('.keep').click()
   await el('.accept').click()
   assert.match(await text('#story'),/turned the ferry.*singing/)
   assert.equal(await text('#progress'),'Draft reviewed')
   await el('#undo').click()
   assert.equal(await text('#progress'),'Suggestion 3 of 3')
   await el('#restart').click()
   assert.equal(await text('#progress'),'Suggestion 1 of 3')
   await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:undefined}))
   await el('#copy').click()
   assert.match(await el('textarea').inputValue(),/The last ferry/)
   await el('#done').click()
  }else if(id==='terminal'){
   await el('#cmd').fill('nope')
   await el('#cmd').press('Enter')
   assert.match(await text('#message'),/Try/)
   await el('#cmd').press('Tab')
   assert.equal(await el('#cmd').inputValue(),'orbit init')
   await el('#cmd').press('Enter')
   await el('.run').click()
   await el('.run').click()
   const frame=page.frameLocator('iframe')
   await frame.locator('button').click()
   assert.equal(await frame.locator('h1').textContent(),'Good evening.')
   await el('#close').click()
   const starter=await save('#starter')
   assert.match(starter,/Sunset/)
   await el('#restart').click()
   assert.equal(await text('#percent'),'0% ready')
  }else if(id==='receipt'){
   assert.equal(await text('#total'),'$28.49')
   await el('.printRow').nth(1).click()
   const field=el('.amount input').nth(1)
   assert.equal(await field.evaluate(input=>input===document.activeElement),true)
   await field.fill('6.25')
   assert.equal(await text('.status'),'Receipt matched')
   assert.equal(await text('#total'),'$26.49')
   const csv=await save('#export')
   assert.match(csv,/Sourdough,6\.25/)
   assert.match(csv,/Total,26\.49/)
   await field.fill('x')
   assert(await el('#export').isDisabled())
   await el('#reset').click()
   await el('#fix').click()
   assert.equal(await text('.status'),'Receipt matched')
  }
  console.log(id+' interactions passed')
 }
 assert.deepEqual(errors,[])
 console.log('Four tools passed')
}finally{
 await browser.close()
}
