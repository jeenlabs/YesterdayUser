import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'

function run(target) {
  const result = spawnSync(process.execPath, ['cli.mjs','--before','examples/notes/v1',
    '--after','examples/notes/'+target,'--journey','examples/notes/journey.mjs'],
    {encoding:'utf8',timeout:60000})
  assert.ifError(result.error)
  return result
}
test('invalid build fails separately from a regression', () => {
  assert.equal(run('missing').status, 2)
})
test('catches changed text even when counts stay equal', () => {
  const r = run('broken')
  assert.equal(r.status, 1, r.stderr)
  const report = JSON.parse(r.stdout)
  assert.deepEqual(report.counts,[2,2,2])
  assert.deepEqual(report.errors,[])
  assert.deepEqual(report.differences.map(d=>d.stage), ['upgraded','persisted'])
  assert.equal(report.differences[0].actual, 'collect parcel')
  assert.equal(report.differences[0].expected, 'Collect parcel')
})
test('fixed upgrade preserves both notes', () => {
  const r = run('fixed')
  assert.equal(r.status,0,r.stderr)
  assert.deepEqual(JSON.parse(r.stdout).counts,[2,2,2])
})
