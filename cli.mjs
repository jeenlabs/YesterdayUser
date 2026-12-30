#!/usr/bin/env node
import {parseArgs} from 'node:util'
import {existsSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {chromium} from 'playwright'
import {staticBuild} from './src/static.mjs'
import {runUpgrade} from './src/upgrade.mjs'

const usage = 'node cli.mjs --before DIR --after DIR --journey FILE.mjs'
async function main() {
  const {values} = parseArgs({options:{
    before:{type:'string'}, after:{type:'string'}, journey:{type:'string'}, help:{type:'boolean'}
  }})
  if (values.help) return console.log(usage)
  if (!values.before || !values.after || !values.journey) throw Error(usage)
  const before = await staticBuild(values.before)
  const after = await staticBuild(values.after)
  const {prepare, observe} = await import(pathToFileURL(values.journey).href)
  if (typeof prepare !== 'function' || typeof observe !== 'function')
    throw Error('Journey must export prepare(page) and observe(page)')
  const browser = await chromium.launch(existsSync(chromium.executablePath()) ? {} : {channel:'msedge'})
  try {
    const {baseline, upgraded, persisted, errors} = await runUpgrade(browser,{before, after, prepare, observe})
    if (!Array.isArray(baseline) || !baseline.length || !baseline.every(v=>typeof v==='string'))
      throw Error('Expected a nonempty string array from baseline observe()')
    const differences = []
    for (const [stage, rows] of Object.entries({upgraded, persisted})) {
      if (!Array.isArray(rows) || !rows.every(v=>typeof v==='string')) throw Error('Invalid observation at '+stage)
      for (let i=0;i<Math.max(rows.length, baseline.length);i++) {
        if (baseline[i] !== rows[i]) {
          differences.push({stage, row:i+1, expected:baseline[i] ?? null, actual:rows[i] ?? null})
          break
        }
      }
    }
    const failed = differences.length > 0 || errors.length > 0
    console.log(JSON.stringify({status:failed?'FAIL':'PASS', counts:[baseline.length,upgraded.length,persisted.length], differences, errors}, null, 2))
    if (failed) process.exitCode=1
  } finally {
    await browser.close()
  }
}
main().catch(error => {console.error(error.message); process.exitCode=2})
