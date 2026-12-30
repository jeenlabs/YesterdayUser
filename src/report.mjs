import {readFile,writeFile} from 'node:fs/promises'

export function analyze({baseline,upgraded,persisted,errors}) {
  const counts = [baseline,upgraded,persisted].map(rows=>{
    if (!Array.isArray(rows) || !rows.every(value=>typeof value==='string'))
      throw Error('observe() must return an array of strings')
    return rows.length
  })
  if (!counts[0]) throw Error('Empty baseline')
  const differences = [], changes = []
  for (const [stage,rows] of Object.entries({upgraded,persisted})) {
    const start = changes.length
    for (let i=0;i<Math.max(rows.length,baseline.length);i++) {
      if (baseline[i]!==rows[i]) changes.push({
        stage,row:i+1,expected:baseline[i]??null,actual:rows[i]??null
      })
    }
    if (changes[start]) differences.push(changes[start])
  }
  return {status:changes.length||errors.length?'FAIL':'PASS',counts,differences,changes,errors}
}

export async function dashboard(path,browser,runs,demo=false) {
  if (!/\.html$/i.test(path)) throw Error('Choose a new .html report file')
  const data = {demo,time:new Date().toISOString(),engine:browser.version(),runs}
  const template = await readFile(new URL('../report.template.html',import.meta.url),'utf8')
  const html = template.replace('RUN_DATA',()=>JSON.stringify(data).replaceAll('<','\\u003c'))
  await writeFile(path,html,{flag:demo?'w':'wx'})
}
