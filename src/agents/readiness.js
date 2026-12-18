import {arr,str,summary} from '../core/input.js'
export function readiness(input){
 const files=arr(input.files,'files',300).map(f=>str(f,'path',260).replaceAll('\\','/').replace(/^\.\//,'').toLowerCase())
 const readme=input.readme?str(input.readme,'README'):''
 const rules=[
  ['README',files.some(f=>/^readme(\.[a-z]+)?$/.test(f)),'Document purpose, installation and one reproducible example.'],
  ['Dependency manifest',files.some(f=>['pyproject.toml','requirements.txt','package.json','go.mod','cargo.toml'].includes(f)),'Record how dependencies are installed.'],
  ['Test suite',files.some(f=>/^(tests?|__tests__)\/|\.(test|spec)\./.test(f)),'Add tests for happy paths and failure cases.'],
  ['CI workflow',files.some(f=>/^\.github\/workflows\/.+\.ya?ml$/.test(f)||f==='.gitlab-ci.yml'),'Run tests automatically on changes.'],
  ['Setup instructions',/(install|quick\s*start|setup|установ)/iu.test(readme),'Explain how to run the project from a clean checkout.'],
  ['License',files.some(f=>/^licen[cs]e(\.[a-z]+)?$/.test(f)),'Choose a license before inviting others to reuse code.']
 ]
 return summary('Repository readiness',{Passed:rules.filter(x=>x[1]).length,Checks:rules.length},rules.map(([title,ok,detail])=>({title,detail,status:ok?'present':'missing'})),'Static inventory only. No commands from the repository were run. Confirm clean-environment behavior in CI.')
}
