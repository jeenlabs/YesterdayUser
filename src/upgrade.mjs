import {createServer} from 'node:http'
import {once} from 'node:events'

// Serve both releases at one origin so the browser keeps its own state.
export async function runUpgrade(browser, {before, after, prepare, observe, afterDeploy, afterReload, capture=false}) {
  const active = typeof afterDeploy === 'function'
  if (afterDeploy !== undefined && !active) throw Error('afterDeploy must be a function')
  if (afterReload !== undefined && (!active || typeof afterReload !== 'function'))
    throw Error('afterReload requires active mode and a function')
  let release = before
  const server = createServer(async (req, res) => {
    try {
      const asset = typeof release === 'function' ? await release(req.url) :
        req.url === '/' && {data:release,type:'text/html; charset=utf-8'}
      if (!asset) return res.writeHead(404).end()
      res.writeHead(200, {'Content-Type':asset.type, 'Cache-Control':'no-store'})
      res.end(asset.data)
    } catch (error) {
      res.writeHead(error.code === 'ENOENT' ? 404 : 400).end()
    }
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  let context
  try {
    context = await browser.newContext({serviceWorkers:'block'})
    const page = await context.newPage()
    const images = []
    let stage = 'baseline'
    async function snapshot() {
      const rows = await observe(page,stage)
      if (capture) images.push((await page.screenshot({animations:'disabled'})).toString('base64'))
      return rows
    }
    const errors = []
    page.on('pageerror', error => errors.push(stage+': '+error.message))
    page.on('response', response=>{
      if(response.status()>=400 && ['script','document','stylesheet'].includes(response.request().resourceType()))
        errors.push(stage+': HTTP '+response.status()+' '+new URL(response.url()).pathname)
    })
    await page.goto('http://127.0.0.1:' + server.address().port)
    await prepare(page)
    if (!active) await page.reload()
    const baseline = await snapshot()
    stage = 'upgraded'
    release = after
    if (active) await afterDeploy(page)
    else await page.reload()
    const upgraded = await snapshot()
    stage = 'persisted'
    await page.reload()
    if (afterReload) await afterReload(page)
    return {baseline, upgraded, persisted:await snapshot(), errors, images,active}
  } finally {
    server.close()
    await context?.close()
  }
}
