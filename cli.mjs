#!/usr/bin/env node
import {parseArgs} from 'node:util'
import {existsSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {chromium} from 'playwright'
import {staticBuild} from './src/static.mjs'
import {runUpgrade} from './src/upgrade.mjs'

import {basename} from 'node:path'
import {analyze, dashboard} from './src/report.mjs'
const usage = 'node cli.mjs --before DIR --after DIR --journey FILE.mjs [--report NEW.html]'
async function main() {
  const {values} = parseArgs({options:{
    report:{type:'string'},
    before:{type:'string'}, after:{type:'string'}, journey:{type:'string'}, help:{type:'boolean'}
  }})
  if (values.help) return console.log(usage)
  if (!values.before || !values.after || !values.journey) throw Error(usage)
  const before = await staticBuild(values.before)
  const after = await staticBuild(values.after)
  const {prepare, observe, afterDeploy, afterReload} = await import(pathToFileURL(values.journey).href)
  if (typeof prepare !== 'function' || typeof observe !== 'function')
    throw Error('Journey must export prepare(page) and observe(page)')
  const browser = await chromium.launch(existsSync(chromium.executablePath()) ? {} : {channel:'msedge'})
  try {
    const run = await runUpgrade(browser,{before, after, prepare, observe, afterDeploy, afterReload, capture:!!values.report})
    const result = analyze(run)
    if (values.report) await dashboard(values.report,browser,[{
      title:basename(values.journey), build:basename(values.before)+' → '+basename(values.after),
      ...result, images:run.images
    }])
    const {changes,...summary} = result
    console.log(JSON.stringify(summary,null,2))
    if (result.status==='FAIL') process.exitCode=1
  } finally {
    await browser.close()
  }
}
main().catch(error => {console.error(error.message); process.exitCode=2})
