import {chromium} from 'playwright'
import {existsSync} from 'node:fs'
import assert from 'node:assert/strict'

const browser=await chromium.launch(existsSync(chromium.executablePath())?{}:{channel:'msedge'})
try{
  const page=await browser.newPage()
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const base=process.argv[2]||new URL('../site/index.html',import.meta.url).href
  const response=await page.goto(base)
  if(base.startsWith('https:')) assert.equal(response.status(),200,'Site is not live')
  assert.equal(await page.title(),'YesterdayUser — Upgrade testing with Playwright')
  assert.ok(await page.locator('video').evaluate(async video=>{
    const img=new Image()
    img.src=video.poster
    await img.decode()
    return img.naturalWidth>0
  }))
  for(const [width,height] of [[1400,900],[390,844],[320,700]]){
    await page.setViewportSize({width,height})
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Overflow at '+width)
    if(width>320)await page.screenshot({path:'artifacts/site-'+width+'.png'})
    await page.getByText('Before',{exact:true}).click()
    assert.equal(await page.locator('#visible').innerText(),'2')
    await page.getByText('Upgrade',{exact:true}).click()
    assert.equal(await page.locator('#visible').innerText(),'0')
  }
  await page.locator('#replay').click()
  await page.waitForFunction(()=>document.querySelector('#log').textContent.startsWith('Reload'),null,{timeout:5500})
  await page.getByRole('link',{name:/Watch 48s demo/}).click()
  assert.equal(new URL(page.url()).hash,'#demo')
  await page.locator('video').evaluate(async el=>{
    el.muted=true
    await el.play()
    el.currentTime=43
  })
  await page.waitForFunction(()=>document.querySelector('video').currentTime>43.1)
  assert.equal(Math.round(await page.locator('video').evaluate(el=>el.duration)),48)
  for(const [file,count] of [['compatibility.html',6],['report.html',10]]){
    await page.goto(base)
    await page.getByRole('link',{name:count===6?/Explore the report/:/Try the 10 demo/}).click()
    await page.waitForURL(new URL(file,base).href)
    assert.equal(await page.locator('#list button').count(),count)
    if(count===6){
      assert.match(await page.locator('#errors').innerText(),/data.forEach/)
      await page.locator('#list button').last().click()
      assert.equal(await page.locator('#verdict').innerText(),'PASS')
    }
    await page.locator('#shots img').evaluateAll(xs=>Promise.all(xs.map(x=>x.decode())))
  }
  assert.deepEqual(errors,[])
  console.log('Passed layout checks, replay, 48-second video playback and seeking, and both interactive reports.')
}finally{await browser.close()}
