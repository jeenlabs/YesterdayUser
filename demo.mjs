import {chromium} from 'playwright'
import {readFile} from 'node:fs/promises'
import {dashboard, analyze} from './src/report.mjs'
import {staticBuild} from './src/static.mjs'
import * as notes from './examples/notes/journey.mjs'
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
      const run = await runUpgrade(browser,{
        capture:true,
        before:build(fresh ? target : 'original'), after:build(target),
        prepare:async page => {
          const add = page.getByRole('button')
          for (let i=0;i<count;i++) await add.click({timeout:3000})
        },
        observe:page => page.locator('li').allTextContents()
      })
      const {baseline, upgraded, persisted, errors} = run
      assert.deepEqual(errors, [])
      assert.deepEqual(baseline, expected)
      const control = !fresh && target === 'faulty'
      assert.deepEqual(upgraded, control ? [] : expected)
      assert.deepEqual(persisted, control ? [] : expected)
      results.push({title:fresh?'Expenses · Fresh install':'Expenses · Returning user',
        build: fresh ? target+' → reload' : 'original → '+target, ...analyze(run), images:run.images})
    }
  }
  for (const target of ['broken','fixed']) {
    const run = await runUpgrade(browser,{before:await staticBuild('examples/notes/v1'),
      after:await staticBuild('examples/notes/'+target), ...notes, capture:true})
    const result = analyze(run)
    assert.equal(result.status,target==='broken'?'FAIL':'PASS')
    assert.deepEqual(result.errors,[])
    results.push({title:'Notes · Returning user',build:'v1 → '+target,...result,images:run.images})
  }
  for (const key of ['tab','draft']) {
    const journey=await import('./examples/editor/'+key+'.mjs')
    for (const target of ['broken','fixed']) {
      const run=await runUpgrade(browser,{before:await staticBuild('examples/editor/v1'),
        after:await staticBuild('examples/editor/'+target), ...journey,capture:true})
      const result=analyze(run)
      const broken=target==='broken'
      assert.equal(result.status,broken?'FAIL':'PASS')
      assert.deepEqual(result.changes.map(d=>d.stage),broken?[key==='tab'?'upgraded':'persisted']:[])
      if (broken && key==='tab') assert.ok(result.errors.some(e=>e.includes('HTTP 404 /preview-v1.js')))
      else assert.deepEqual(result.errors,[])
      if (broken && key==='draft') assert.deepEqual(run.persisted,[''])
      results.push({title:key==='tab'?'Editor · Open tab':'Editor · Unsaved draft',
        build:'v1 → '+target,...result,images:run.images})
    }
  }
  assert.equal(results.filter(r=>r.status==='FAIL').length,4)
  console.table(results.map(({title,build,status,counts})=>({title,build,status,counts:counts.join('/')})))
  await dashboard('report.html',browser,results,true)
} finally {
  await browser.close()
}
