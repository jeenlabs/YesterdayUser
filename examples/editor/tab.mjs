import assert from 'node:assert/strict'
async function preview(page) {
  await page.getByText('Preview', {exact:true}).click()
  await page.locator('output[data-loaded]').waitFor({timeout:3000})
}
export async function prepare(page) {
  assert.equal(await page.title(),'Editor v1')
}
export async function observe(page,stage) {
  if(stage!=='baseline') return [await page.locator('output').textContent()]
  // Verify the original module in a separate tab without warming this page's module cache.
  const probe=await page.context().newPage()
  try {
    await probe.goto(page.url())
    await preview(probe)
    assert.equal(await probe.locator('output').textContent(),'Preview ready')
    return [await probe.locator('output').textContent()]
  } finally { await probe.close() }
}
export async function afterDeploy(page) {
  await preview(page)
  assert.equal(await page.title(),'Editor v1')
}
export async function afterReload(page) {
  assert.equal(await page.title(),'Editor v2')
  await preview(page)
}
