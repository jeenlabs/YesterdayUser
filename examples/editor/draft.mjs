import assert from 'node:assert/strict'
const draft = 'Deliver the sample on Friday'
export async function prepare(page) {
  await page.locator('textarea').fill(draft)
  assert.equal(await page.locator('textarea').inputValue(),draft)
}
export async function afterDeploy(page) {
  await page.getByText('Check for update').click()
  await page.getByText('Version 2 available').waitFor({timeout:3000})
  assert.equal(await page.title(),'Editor v1')
}
export async function observe(page,stage) {
  if(stage==='persisted') assert.equal(await page.title(),'Editor v2')
  return [await page.locator('textarea').inputValue()]
}
