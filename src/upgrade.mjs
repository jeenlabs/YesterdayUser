import {createServer} from 'node:http'
import {once} from 'node:events'

// Serve both releases at one origin so the browser keeps its own state.
export async function runUpgrade(browser, {before, after, prepare, observe, capture=false}) {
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
    async function snapshot() {
      const rows = await observe(page)
      if (capture) images.push((await page.screenshot({animations:'disabled'})).toString('base64'))
      return rows
    }
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto('http://127.0.0.1:' + server.address().port)
    await prepare(page)
    await page.reload()
    const baseline = await snapshot()
    release = after
    await page.reload()
    const upgraded = await snapshot()
    await page.reload()
    return {baseline, upgraded, persisted:await snapshot(), errors, images}
  } finally {
    server.close()
    await context?.close()
  }
}
