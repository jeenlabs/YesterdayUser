import {readFile,writeFile} from 'node:fs/promises'

export function analyze({baseline,upgraded,persisted,errors,active=false}) {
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
  const status=changes.length||errors.length?'FAIL':'PASS'
  const result={status,active,counts,differences,changes,errors}
  if(status==='FAIL') result.repair=repairPrompt(result)
  return result
}

// Only use generated labels and numbers. Do not paste page text into model instructions.
function repairPrompt({active,counts,changes,errors}) {
  const steps = active
    ? 'Keep the old tab open while switching builds. Run afterDeploy before reloading, then verify the reloaded page.'
    : 'Save records in the old build, reload to confirm them, switch builds on the same origin and reload twice.'
  const mismatch = ['upgraded','persisted'].map(stage=>{
    const rows=changes.filter(c=>c.stage===stage)
    const label=stage==='persisted'?'Reload':active?'Open tab':'Upgrade'
    return label+': '+rows.length+' differences'+(rows.length?' starting at position '+rows[0].row:'')+'.'
  })
  const missingAsset=errors.some(e=>e.includes('HTTP 404'))
  const advice=missingAsset
    ? 'Inspect missing asset requests. Check whether previous build assets remain available. Preserve pending edits before any recovery reload.'
    : active
      ? 'Trace input state through the update and reload. Preserve permitted draft fields per tab and restore them without submitting. Exclude sensitive fields.'
      : 'Trace serialization, migration and rendering. Compare values and order before writing the new format. Avoid overwriting legacy records on read failure.'
  return ['Investigate the selected YesterdayUser journey. '+steps,
    'Observed counts: '+counts.join(' → ')+'. '+mismatch.join(' ')+' Browser errors: '+errors.length+'.',
    advice,'Confirm the cause before editing. Add a failing regression test and the smallest fix. Rerun the same journey. Require exact baseline values at both checkpoints and zero browser errors. Keep the original assertions.'].join('\n')
}

export async function dashboard(path,browser,runs,demo=false) {
  if (!/\.html$/i.test(path)) throw Error('Choose a new .html report file')
  const data = {demo,time:new Date().toISOString(),engine:browser.version(),runs}
  const template = await readFile(new URL('../report.template.html',import.meta.url),'utf8')
  const html = template.replace('RUN_DATA',()=>JSON.stringify(data).replaceAll('<','\\u003c'))
  await writeFile(path,html,{flag:demo?'w':'wx'})
}
