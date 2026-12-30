import {createServer} from 'node:http'
import {once} from 'node:events'

// Serve both releases at one origin so the browser keeps its own state.
export async function runUpgrade(browser, {before, after, prepare, observe}) {
  let html = before
  const server = createServer((req, res) => {
    if (req.url !== '/') return res.writeHead(404).end()
    res.writeHead(200, {'Content-Type':'text/html; charset=utf-8', 'Cache-Control':'no-store'})
    res.end(html)
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  let context
  try {
    context = await browser.newContext()
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto('http://127.0.0.1:' + server.address().port)
    await prepare(page)
    await page.reload()
    const baseline = await observe(page)
    html = after
    await page.reload()
    const upgraded = await observe(page)
    await page.reload()
    return {baseline, upgraded, persisted:await observe(page), errors}
  } finally {
    server.close()
    await context?.close()
  }
}
