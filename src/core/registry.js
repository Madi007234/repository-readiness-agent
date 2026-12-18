import {InputError,obj} from './input.js'
import {readiness} from '../agents/readiness.js'
const rows=[
 ['readiness','Repository Readiness','Engineering','Check whether a README, test suite and CI workflow are visible.','⌘',readiness]
]
export const agents=rows.map(([id,name,category,description,icon])=>({id,name,category,description,icon}))
export function run(id,input){
 if(id!==agents[0].id)throw new InputError('Unknown workflow.')
 return readiness(obj(input))
}
