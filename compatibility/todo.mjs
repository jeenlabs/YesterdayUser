import assert from 'node:assert/strict'

export async function prepare(page) {
  const input=page.locator('.new-todo')
  for (const task of ['Check release notes','Verify draft']) {
    await input.fill(task)
    await input.press('Enter')
  }
  await page.locator('.todo-list li .toggle').first().check()
  assert.deepEqual(await observe(page),['done: Check release notes','open: Verify draft'])
}
export async function observe(page,stage,history) {
  await page.locator('.new-todo').waitFor({timeout:5000})
  const storage = await page.evaluate(()=>{
    const raw = JSON.parse(localStorage.getItem('todos-vanillajs'))
    return {format:Array.isArray(raw)?'array':'object',count:(raw?.todos??raw)?.length}
  })
  history?.push(storage)
  return page.locator('.todo-list li').evaluateAll(items=>items.map(item=>
    (item.querySelector('.toggle').checked?'done: ':'open: ')+item.querySelector('label').textContent))
}
