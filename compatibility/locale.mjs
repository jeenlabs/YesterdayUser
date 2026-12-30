import assert from 'node:assert/strict'

export async function prepare(page) {
  await page.getByText('English',{exact:true}).first().click({timeout:6000})
  await page.getByText('Français',{exact:true}).first().click({timeout:4000})
  await page.getByText('Français',{exact:true}).first().waitFor()
  assert.deepEqual(await observe(page),['Français'])
}
export async function observe(page) {
  const language=page.locator('.c-select-input').first()
  await language.waitFor({timeout:6000})
  return [(await language.innerText()).trim()]
}
