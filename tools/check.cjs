const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
process.chdir(__dirname+'/../dist')
const html=fs.readFileSync('index.html','utf8')
const paths=[...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>m[1])
assert.equal(paths.length,new Set(paths).size,'Duplicate imports')
const ctx=vm.createContext({TextEncoder,Buffer,console,assert,Intl,URL,setTimeout,clearTimeout,setInterval,clearInterval})
vm.runInContext(`const nodes={},location={protocol:'https:'},localStorage={},window={addEventListener(){},matchMedia(){return {matches:false}},scrollTo(){}},document={body:{classList:{contains(){},toggle(){}}},getElementById(k){return nodes[k]??={scrollIntoView(){},setAttribute(){},insertAdjacentHTML(){}}}};`,ctx)
for(const p of paths){
 assert(fs.existsSync(p),p)
 if(p.endsWith('.css'))for(const a of fs.readFileSync(p,'utf8').matchAll(/url\(\.\.\/([^)]+)\)/g))assert(fs.existsSync(a[1]),a[1])
 if(!p.endsWith('.js'))continue
 const script=new vm.Script(fs.readFileSync(p,'utf8'),{filename:p})
 // Browser-only closures require real event targets. Check their syntax above.
 if(!['js/exam.js','js/phrases.js','js/interface.js','js/export.js'].includes(p))script.runInContext(ctx)
}
vm.runInContext(`
initWords()
assert(words.length>=500&&tapBank.size>10000)
assert.equal(new Set(feed27.map(x=>x.source)).size,feed27.length)
assert(feed27.length>=4)
for(const [i,item] of feed27.entries()){
 assert.equal(item.lessons.length,6)
 for(let n=0;n<6;n++){
  rank27=n
  const lesson=item.lessons[n]
  assert.equal(lesson.length,6)
  assert(lesson.every(x=>typeof x==='string'&&x.trim()))
  const el=$('reader27')
  el.querySelector=()=>({textContent:lesson[0]})
  el.showModal=()=>{}
  el.querySelectorAll=()=>[]
  $('result27').querySelector=el.querySelector
  read27(i)
  assert.equal(current27.key,lesson[2].split('|')[0])
  assert.equal(new Set(current27.options).size,current27.options.length)
  check27(current27.options.indexOf(current27.key))
  assert($('result27').innerHTML.includes('正確'))
  assert(el.innerHTML.includes(escapeText(lesson[5])))
  check27(current27.options.findIndex(x=>x!==current27.key))
  assert($('result27').innerHTML.includes('✗'))
 }
}
for(const row of newsWords27){assert.equal(row.length,7);assert(row.every(Boolean));assert(quickVI.has(row[0]))}
assert(known32('我想申請助學金。'))
assert.equal(dir33('開學'),'zh')
assert.equal(dir33('lịch thi'),'vi')
assert(tapBank.get('通勤族').v.includes('nhà'))
console.log('OK',words.length,'words,',tapBank.size,'dictionary entries,',feed27.length*6,'news lessons')
`,ctx)
vm.runInContext(`
{
 const bank=nawMockBank((...groups)=>groups.map(s=>s.split('\\n').map(t=>({t}))),(...g)=>g)
 assert.deepEqual(Object.keys(bank.SETS).join(','),'A,B,C')
 for(const groups of Object.values(bank.SETS))for(const section of groups)assert.equal(section.length,50)
}
`,ctx)
