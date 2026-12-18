import {test} from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {execFileSync} from 'node:child_process'
import {mkdtemp,mkdir,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {run} from '../src/core/registry.js'
import {makeServer} from '../src/server.js'

const files=['README.md','package.json','tests/smoke.js','.github/workflows/test.yml','LICENSE']
const readme=['# Example','## Quick start','~~~sh','npm start','~~~','## Usage example','## Tests'].join('\n')
const review=input=>run('readiness',input)
const cli=fileURLToPath(new URL('../src/cli.js',import.meta.url))

test('complete inventory clears all actionable items without hiding documentation signals',()=>{
 const result=review({files,readme})
 assert.deepEqual(result.metrics,{Passed:6,Checks:6,'Open actions':0})
 assert.deepEqual(result.nextSteps,[])
 assert.deepEqual(result.readmeSignals.map(x=>x.status),Array(4).fill('present'))
})

test('filename lookalikes do not satisfy manifest, test, CI, or license checks',()=>{
 const result=review({files:['README.md','docs/package.json','contest.txt','.github/workflows/no.txt','LICENSES'],readme})
 const missing=result.findings.filter(x=>x.status==='missing')
 assert.deepEqual(missing.map(x=>x.title),['Dependency manifest','Test suite','CI workflow','License'])
 assert.equal(result.metrics['Open actions'],4)
 assert.ok(result.nextSteps.slice(0,2).every(x=>x.priority.startsWith('P1')))
 assert.ok(result.nextSteps.slice(2).every(x=>x.priority.startsWith('P2')))
})

test('both Markdown fence styles exclude apparent headings inside examples',()=>{
 const text=['# Project',String.fromCharCode(96).repeat(3)+'sh','# Quick start','npm test',String.fromCharCode(96).repeat(3),'~~~text','# Usage example','# Testing','~~~'].join('\n')
 const result=review({files,readme:text})
 assert.deepEqual(result.readmeSignals.map(x=>x.status),['review','review','review','present'])
})

test('inventory counts stay independent from a separate README-quality checklist',()=>{
 const good=review({files,readme})
 const thin=review({files,readme:'Quick start'})
 assert.deepEqual(good.metrics,thin.metrics)
 assert.deepEqual(good.nextSteps,thin.nextSteps)
 assert.notDeepEqual(good.readmeSignals,thin.readmeSignals)
})

test('CLI inspect-repo handles paths with spaces and ignores oversize README content',async t=>{
 const root=await mkdtemp(join(tmpdir(),'repo-regression-'))
 t.after(()=>rm(root,{recursive:true,force:true}))
 const fixture=join(root,'sample repo')
 await mkdir(join(fixture,'tests'),{recursive:true})
 await writeFile(join(fixture,'README.md'),readme+'x'.repeat(24001))
 await writeFile(join(fixture,'package.json'),'{}')
 await writeFile(join(fixture,'tests','basic.js'),'// This file is only inventoried.')
 const result=JSON.parse(execFileSync(process.execPath,[cli,'inspect-repo',fixture],{encoding:'utf8'}))
 assert.equal(result.findings.find(x=>x.title==='README').status,'present')
 assert.equal(result.findings.find(x=>x.title==='Setup instructions').status,'missing')
 assert.equal(result.findings.find(x=>x.title==='Test suite').status,'present')
 assert.deepEqual(result.readmeSignals,[])
})

test('local API returns priority-ranked actions and quality hints for custom data',async t=>{
 const server=makeServer({model:''}).listen(0,'127.0.0.1')
 t.after(()=>new Promise(resolve=>server.close(resolve)))
 await once(server,'listening')
 const input={files:['README.md','requirements.txt'],readme}
 const url='http://127.0.0.1:'+server.address().port+'/api/run/readiness'
 const response=await fetch(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({input})})
 assert.equal(response.status,200)
 const result=await response.json()
 assert.deepEqual(result,review(input))
 assert.equal(result.nextSteps[0].title,'License')
 assert.equal(result.readmeSignals.length,4)
})
