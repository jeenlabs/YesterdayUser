import {chromium} from 'playwright'
import {readFile, writeFile} from 'node:fs/promises'
import {existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import {runUpgrade} from './src/upgrade.mjs'

const template = await readFile('fixtures/expenses.html','utf8')
const build = name => template.replace('__BUILD__', name)
const browser = await chromium.launch(existsSync(chromium.executablePath()) ? {} : {channel:'msedge'})
const results = []
try {
  for (const target of ['faulty','fixed']) {
    for (const fresh of [true,false]) {
      const count = fresh ? 1 : 100
      const expected = Array.from({length:count}, (_,i) => 'EXP-' + (i+1) + ' / ' + (125+i*17) + ' cents')
      const {baseline, upgraded, persisted, errors} = await runUpgrade(browser,{
        before:build(fresh ? target : 'original'), after:build(target),
        prepare:async page => {
          const add = page.getByRole('button')
          for (let i=0;i<count;i++) await add.click({timeout:3000})
        },
        observe:page => page.locator('li').allTextContents()
      })
      assert.deepEqual(errors, [])
      assert.deepEqual(baseline, expected)
      const control = !fresh && target === 'faulty'
      assert.deepEqual(upgraded, control ? [] : expected)
      assert.deepEqual(persisted, control ? [] : expected)
      results.push({target, journey:fresh?'Fresh install':'Returning user', before:baseline.length,
        after:upgraded.length, reload:persisted.length, result:control?'LOSS DETECTED':'PASS'})
    }
  }
  console.table(results)
  await writeFile('report.html', await readFile('report.template.html','utf8').then(t=>t
    .replace('BROWSER_VERSION',browser.version()).replace('RUN_TIME',new Date().toISOString())
    .replace('RESULT_ROWS', results.map(r=>'<tr>'+Object.values(r).map(v=>'<td>'+v+'</td>').join('')+'</tr>').join(''))))
} finally {
  await browser.close()
}
