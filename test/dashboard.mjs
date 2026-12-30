import {chromium} from 'playwright'
import {existsSync} from 'node:fs'
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'

const browser = await chromium.launch(existsSync(chromium.executablePath()) ? {} : {channel:'msedge'})
try {
  const page=await browser.newPage({viewport:{width:1360,height:980}})
  page.setDefaultTimeout(5000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(new URL('../report.html',import.meta.url).href)
  const list=page.locator('#list button')
  assert.equal(await list.count(),10)
  assert.equal(await page.locator('#rows td.bad').count(),100)
  await page.screenshot({path:'artifacts/desktop.png',fullPage:true})
  await page.locator('#filters').getByText('Failed').click()
  assert.equal(await list.count(),4)
  await list.nth(1).click()
  await page.locator('#stages').getByText('After reload').click()
  assert.equal(await page.locator('td.bad').first().innerText(),'"collect parcel"')
  await page.locator('#shots button').last().click()
  assert.equal(await page.locator('dialog').isVisible(),true)
  async function download(selector){
    const waiting=page.waitForEvent('download')
    await page.locator(selector).click()
    return readFile(await (await waiting).path())
  }
  assert.equal((await download('dialog a')).toString('hex',0,4),'89504e47')
  await page.keyboard.press('Escape')
  const results=JSON.parse(await download('#export'))
  assert.equal(results.runs.length,10)
  await list.nth(2).click()
  assert.match(await page.locator('#errors').innerText(),/404/)
  await page.locator('summary').click()
  assert.match((await download('#save')).toString(),/missing asset/)
  await page.screenshot({path:'artifacts/tab.png',fullPage:true})
  await list.last().click()
  assert.equal(await page.locator('td.bad').innerText(),'""')
  assert.doesNotMatch((await download('#save')).toString(),/Friday/)
  await page.screenshot({path:'artifacts/draft.png',fullPage:true})
  await page.locator('summary').click()
  assert.ok(results.runs.every(r=>!r.images))
  await page.locator('#filters').getByText('All').click()
  for(let i=0;i<10;i++){
    await list.nth(i).click()
    for(const button of await page.locator('#stages button').all()){
      await button.click()
      await page.locator('#shots img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())))
    }
  }
  await page.locator('#filters').getByText('Passed').click()
  assert.equal(await list.count(),6)
  assert.equal(await page.locator('#repair').isVisible(),false)
  await page.setViewportSize({width:375,height:812})
  await page.locator('#filters').getByText('Failed').click()
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await page.screenshot({path:'artifacts/mobile.png',fullPage:true})
  assert.deepEqual(errors,[])
  console.log('Dashboard passed: filters, 30 captures, changed text, PNG/JSON/prompt downloads, mobile layout.')
} finally {
  await browser.close()
}
