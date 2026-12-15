// Run with node check-rules.mjs from the project root.
import { readFileSync } from 'node:fs'
const html=readFileSync('index.html','utf8')
const section=(start,end)=>html.slice(html.indexOf(start),html.indexOf(end,html.indexOf(start)))
const {build,inspectRules}=new Function(section('const rows=','const $=')+'\n'+section('function build(','function matches(')+'\n'+section('function inspectRules(','function showReview(')+'\nreturn {build,inspectRules}')()
const cases=[['',0],['禁止联网，必须联网',1],['Never ask. Always ask',1],['只读审查，自动修复',1],['{{repo}}',1],['回答简短。回答简短。',1],['用简单的话解释',0],['Read-only. Automatically edit',1],['不得提问，必须先提问',1],['{{name}}。禁止联网，必须联网',2]]
for(const [value,count] of cases){
 if(inspectRules(value).length!==count)throw Error(value)
}
for(let i=0;i<12;i++)for(let size=0;size<3;size++)for(let lang=0;lang<2;lang++){
 const rule=build([i],size,lang)
 if(!rule.trim()||rule.includes('undefined')||inspectRules(rule).length)throw Error(rule)
}
console.log('Passed 10 rule checks and 72 template checks')
