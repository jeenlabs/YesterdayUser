export async function prepare(page) {
  for (const text of ['Collect parcel', 'Return library books']) {
    await page.locator('input').fill(text)
    await page.getByRole('button').click()
  }
}

export async function observe(page) {
  await page.locator('body[data-ready]').waitFor()
  return page.locator('li').allTextContents()
}
