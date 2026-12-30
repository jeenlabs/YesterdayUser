import {chromium} from 'playwright'
import {existsSync} from 'node:fs'
import {mkdir,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {staticBuild} from '../src/static.mjs'
import {runUpgrade} from '../src/upgrade.mjs'
import {analyze,dashboard} from '../src/report.mjs'
import * as todo from './todo.mjs'
import * as locale from './locale.mjs'
import assert from 'node:assert/strict'
const root=process.argv[2]
if(!root)throw Error('Pass the directory of staged upstream applications. See compatibility/README.md.')
const browser=await chromium.launch(existsSync(chromium.executablePath())?{}:{channel:'msedge'})
const runs=[]
try{
 for(const [name,journey,versions,dirs] of [
   ['TodoMVC',todo,['604a76c','25a9e31'],['todo-604a76c','todo-25a9e31']],
   ['IT-Tools',locale,['May 2024','October 2024'],['it-2024.5.13-a0bc346/dist','it-2024.10.22-7ca5933/dist']]
 ]){
   const builds=await Promise.all(dirs.map(d=>staticBuild(join(root,d))))
   for(const [a,b] of [[0,0],[1,1],[0,1]]){
     const storage=[]
     const run=await runUpgrade(browser,{before:builds[a],after:builds[b],...journey,capture:true,
       observe:async (page,stage)=>journey.observe(page,stage,storage)})
     const result=analyze(run)
     const build=versions[a]+' → '+versions[b]
     console.log(name,build,result.status,run.baseline,run.upgraded,run.persisted,result.errors)
     runs.push({title:name+(a===b?' · Control':' · Upgrade'),build,...result,images:run.images,
        storage,observed:[run.baseline,run.upgraded,run.persisted]})
   }
 }
 await mkdir('artifacts',{recursive:true})
 const out=join('artifacts','compat-'+Date.now()+'.html')
 await dashboard(out,browser,runs)
 await writeFile('artifacts/results.json',JSON.stringify({browser:browser.version(),runs:runs.map(({images,...r})=>r)},null,2)+'\n')
 console.log(out)
 for(const r of runs)assert.equal(r.status,r.title==='TodoMVC · Upgrade'?'FAIL':'PASS')
 assert.ok(runs[2].errors.some(e=>e.includes('data.forEach')))
 assert.deepEqual(runs[2].counts,[2,0,0])
 assert.deepEqual(runs[2].storage.map(x=>x.count),[2,2,2])
 assert.deepEqual(runs[5].observed,[['Français'],['Français'],['Français']])
}finally{await browser.close()}
