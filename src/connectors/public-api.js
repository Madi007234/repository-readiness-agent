import {str} from '../core/input.js'
const field=(v,length=300)=>typeof v==='string'?v.slice(0,length):''
async function json(url,fetcher){
 const res=await fetcher(url,{headers:{accept:'application/json'},signal:AbortSignal.timeout(10000),credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'})
 if(!res.ok)throw Error('Provider returned HTTP '+res.status+'. Try again later.')
 return res.json()
}
export function repositoryRef(input){
 const ref=str(input,'GitHub repository',180).replace(/^https:\/\/github\.com\//i,'').replace(/\/$/,'')
 if(!/^[a-z0-9][a-z0-9-]{0,38}\/[a-z0-9_.-]{1,100}$/i.test(ref)||ref.endsWith('/.')||ref.endsWith('/..'))throw Error('Use owner/repo or a public github.com repository URL.')
 return ref
}
export async function githubInventory(input,fetcher=fetch){
 const ref=repositoryRef(input),base='https://api.github.com/repos/'+ref
 const meta=await json(base,fetcher)
 if(meta.private||typeof meta.default_branch!=='string')throw Error('Only public repositories are supported.')
 const tree=await json(base+'/git/trees/'+encodeURIComponent(meta.default_branch)+'?recursive=1',fetcher)
 if(!Array.isArray(tree.tree))throw Error('Unexpected GitHub inventory response.')
 const paths=tree.tree.filter(a=>a.type==='blob'&&typeof a.path==='string'&&a.path.length<=260).map(a=>a.path)
 const readmePath=paths.find(p=>/^readme(\.[a-z]+)?$/i.test(p))
 const priority=paths.filter(p=>/^(readme|licen[cs]e|tests?\/|__tests__\/|\.github\/workflows\/|package\.json|pyproject\.toml|requirements\.txt|go\.mod|cargo\.toml)/i.test(p))
 let readme=''
 if(readmePath){
  const data=await json(base+'/readme',fetcher)
  if(data.encoding==='base64'&&typeof data.content==='string'&&data.content.length<33000){
   try{readme=new TextDecoder().decode(Uint8Array.from(atob(data.content),x=>x.charCodeAt(0)))}catch{}
  }
 }
 return {input:{files:[...new Set([...priority,...paths])].slice(0,300),readme},notice:tree.truncated||paths.length>300?'Repository inventory was truncated. Review missing items in context.':'Public GitHub file inventory loaded. No code was executed.'}
}
