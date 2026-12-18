import {arr,str,summary} from '../core/input.js'
function documentationSignals(readme){
 if(!readme)return []
 const blocks=[]
 const prose=readme.replace(/^[ \t]*(\x60{3,}|~{3,})[^\n]*\n([\s\S]*?)^[ \t]*\1[ \t]*$/gm,(_,fence,body)=>{blocks.push(body);return ''})
 const headings=Array.from(prose.matchAll(/^\s{0,3}#{1,6}\s+(.+)$/gm),m=>m[1])
 const hasHeading=pattern=>headings.some(h=>pattern.test(h))
 return [
  {title:'Quick start heading',status:hasHeading(/quick\s*start|install|setup|установ|быстрый\s+запуск/iu)?'present':'review',detail:'Give a fresh user an obvious starting section.'},
  {title:'Usage example heading',status:hasHeading(/example|usage|пример|использован/iu)?'present':'review',detail:'Show one complete input and expected result.'},
  {title:'Testing heading',status:hasHeading(/test|тест|проверк/iu)?'present':'review',detail:'Explain how to run the checks.'},
  {title:'Command block',status:blocks.some(x=>/^\s*(?:[$>]\s*)?(?:npm|npx|pnpm|yarn|node|python3?|pip3?|pytest|go|cargo|make|docker|git\s+clone|\.\s*\/)[ \t]+/m.test(x))?'present':'review',detail:'Show actual shell commands in a fenced block.'}
 ]
}

export function readiness(input){
 const files=arr(input.files,'files',300).map(f=>str(f,'path',260).replaceAll('\\','/').replace(/^\.\//,'').toLowerCase())
 const readme=input.readme?str(input.readme,'README'):''
 const rules=[
  ['README',files.some(f=>/^readme(\.[a-z]+)?$/.test(f)),'Document purpose, installation and one reproducible example.','P1 · onboarding'],
  ['Dependency manifest',files.some(f=>['pyproject.toml','requirements.txt','package.json','go.mod','cargo.toml'].includes(f)),'Record how dependencies are installed.','P1 · onboarding'],
  ['Test suite',files.some(f=>/^(tests?|__tests__)\/|\.(test|spec)\./.test(f)),'Add tests for happy paths and failure cases.','P2 · verification'],
  ['CI workflow',files.some(f=>/^\.github\/workflows\/.+\.ya?ml$/.test(f)||f==='.gitlab-ci.yml'),'Run tests automatically on changes.','P2 · verification'],
  ['Setup instructions',/(install|quick\s*start|setup|установ)/iu.test(readme),'Explain how to run the project from a clean checkout.','P1 · onboarding'],
  ['License',files.some(f=>/^licen[cs]e(\.[a-z]+)?$/.test(f)),'Choose a license before inviting others to reuse code.','P1 · distribution']
 ]
 const findings=rules.map(([title,ok,detail,priority])=>({title,detail,status:ok?'present':'missing',priority}))
 const nextSteps=findings.filter(x=>x.status==='missing').sort((a,b)=>a.priority.localeCompare(b.priority)).map(x=>({title:x.title,detail:x.detail,priority:x.priority}))
 const readmeSignals=documentationSignals(readme)
 return {...summary('Repository readiness',{Passed:rules.filter(x=>x[1]).length,Checks:rules.length,'Open actions':nextSteps.length},findings,'Static inventory only. No commands from the repository were run. README signals are hints, not proof that commands are correct. Confirm clean-environment behavior in CI.'),nextSteps,readmeSignals}
}
