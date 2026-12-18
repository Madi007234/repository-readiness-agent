import {inventory} from '../src/core/inventory.js'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile,mkdtemp,writeFile,mkdir,symlink,rm} from 'node:fs/promises'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {run} from '../src/core/registry.js'
const examples=JSON.parse(await readFile(new URL('../examples/fixtures.json',import.meta.url),'utf8'))
test('readiness handles Windows paths and distinguishes absent items',()=>{
 const r=run('readiness',{files:['README.md','tests\\smoke.js','.github\\workflows\\ci.yml'],readme:'Quick start'})
 assert.equal(r.metrics.Passed,4);assert.equal(r.findings.at(-1).status,'missing')
})
test('inventory skips repository metadata, dependencies, environment files and symlinks',async()=>{
 const root=await mkdtemp(join(tmpdir(),'atlas-inventory-'))
 try{
  for(const folder of ['.git','node_modules','tests'])await mkdir(join(root,folder))
  for(const name of ['.env','.env.local','.git/config','node_modules/pkg','tests/a.js','README.md'])await writeFile(join(root,name),'Install with Node.')
  if(process.platform!=='win32')await symlink(join(root,'.env'),join(root,'visible-link'))
  const r=await inventory(root);assert.deepEqual(r.files.sort(),['README.md','tests/a.js']);assert.equal(r.readme,'Install with Node.')
 }finally{await rm(root,{recursive:true,force:true})}
})
