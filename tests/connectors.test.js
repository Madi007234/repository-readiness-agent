import {test} from 'node:test'
import assert from 'node:assert/strict'
import {repositoryRef,githubInventory} from '../src/connectors/public-api.js'
test('GitHub connector rejects malformed provider URLs before making a request',()=>{
 for(const s of ['https://fake.example/a/b','https://github.com.evil/a/b','a/..','a/b?x=1','a/b/c'])assert.throws(()=>repositoryRef(s))
 assert.equal(repositoryRef('https://github.com/atlas/project/'),'atlas/project')
})
test('GitHub connector loads only public files and a decoded README',async()=>{
 const mock=[{default_branch:'main',private:false},{tree:[{type:'blob',path:'README.md'},{type:'tree',path:'src'}]},{encoding:'base64',content:'UXVpY2sgc3RhcnQ='}]
 let calls=0
 const r=await githubInventory('atlas/project',async url=>{assert.equal(new URL(url).origin,'https://api.github.com');return {ok:true,json:async()=>mock[calls++]}})
 assert.equal(calls,3);assert.deepEqual(r.input,{files:['README.md'],readme:'Quick start'})
})
