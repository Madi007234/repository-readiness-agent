import {readdir,readFile,stat,realpath} from 'node:fs/promises'
import {join,relative,sep} from 'node:path'
const excluded=new Set(['.git','node_modules','.venv','dist','coverage','.env','.ssh'])
export async function inventory(directory){
 const root=await realpath(directory)
 const files=[]
 async function visit(dir,depth){
  if(depth>5||files.length>=300)return
  const entries=await readdir(dir,{withFileTypes:true})
  for(const item of entries.sort((a,b)=>a.name.localeCompare(b.name,'en'))){
   if(files.length>=300)break
   if(item.isSymbolicLink()||excluded.has(item.name)||item.name.startsWith('.env.'))continue
   const path=join(dir,item.name)
   if(item.isDirectory())await visit(path,depth+1)
   else if(item.isFile())files.push(relative(root,path).split(sep).join('/'))
  }
 }
 await visit(root,0)
 const name=files.find(f=>/^readme(\.[a-z]+)?$/i.test(f))
 let readme=''
 if(name){const file=join(root,name);if((await stat(file)).size<=24000)readme=await readFile(file,'utf8')}
 return {files,readme}
}
