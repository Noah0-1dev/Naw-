const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
process.chdir(__dirname+'/../dist')
const html=fs.readFileSync('index.html','utf8')
const paths=[...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>m[1])
assert.equal(paths.length,new Set(paths).size,'Duplicate imports')
const ctx=vm.createContext({TextEncoder,Buffer,console,assert,Intl,URL,setTimeout,clearTimeout,setInterval,clearInterval})
vm.runInContext(`const nodes={},location={protocol:'https:'},localStorage={},window={addEventListener(){},matchMedia(){return {matches:false}},scrollTo(){}},document={addEventListener(){},body:{dataset:{},classList:{contains(){},toggle(){}}},getElementById(k){return nodes[k]??={scrollIntoView(){},setAttribute(){},insertAdjacentHTML(){}}}};`,ctx)
for(const p of paths){
 assert(fs.existsSync(p),p)
 if(p.endsWith('.css'))for(const a of fs.readFileSync(p,'utf8').matchAll(/url\(\.\.\/([^)]+)\)/g))assert(fs.existsSync(a[1]),a[1])
 if(!p.endsWith('.js'))continue
 const script=new vm.Script(fs.readFileSync(p,'utf8'),{filename:p})
 // Browser-only closures require real event targets. Check their syntax above.
 if(!['js/exam.js','js/phrases.js','js/interface.js','js/export.js'].includes(p))script.runInContext(ctx)
}
require('./news.cjs')(...vm.runInContext('[feed27, newsWords27]',ctx))
vm.runInContext(`
assert.equal(wordClasses.size,new Set(words.map(w=>w[0])).size)
for(const w of words){
 assert(wordClasses.has(w[0]),w[0])
 const q=make(w,'fill')
 assert.equal(new Set(q.opts).size,4,w[0])
 assert(q.opts.includes(w[0]))
 if(['noun','verb','adjective'].includes(wordClasses.get(w[0])))
  assert(q.opts.every(z=>wordClasses.get(z)===wordClasses.get(w[0])),w[0])
}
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
assert.equal(sourceLanguage('開學'),'zh')
assert.equal(sourceLanguage('lịch thi'),'vi')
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
vm.runInContext(`
{
 const terms=new Set(feed27.flatMap(article=>article.lessons.flatMap(lesson=>splitTap(lesson[0]))))
 for(const z of terms){
  if(!/[一-鿿]/u.test(z))continue
  assert(tapBank.has(z),'Chưa tách được từ · '+z)
  assert(tapBank.get(z).v,'Thiếu nghĩa Việt · '+z)
  assert(list25(z).length,'Thiếu ví dụ · '+z)
 }
 const testRow=['勞動部預告修法草案。','Bộ Lao động công bố dự thảo sửa luật.']
 for(const z of ['預告','性','經常性薪資','值班','同意']){
  const view=tapInfo(z,testRow)
  assert(!view.includes('EN · '),z)
  assert(view.includes('sample ex25'),z)
  assert(view.includes('<details class="vi28 wordTranslation">'),z)
 }
 assert(splitTap('職缺的經常性薪資未達四萬元').includes('經常性薪資'))
 assert.equal((directionPicker().match(/<option /g)||[]).length,3)
 console.log('News glossary checked', [...terms].filter(z=>tapBank.has(z)).length)
}
`,ctx)
// Verify the explicit select palette for both themes, including iOS text fill.
const css=fs.readFileSync('css/translation.css','utf8')
const luminance=hex=>hex.match(/../g).reduce((sum,part,i)=>{
 const c=parseInt(part,16)/255
 return sum+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4)
},0)
const themes=[...css.matchAll(/(?:^|\n)(body\.night )?:is\(#app,#lessonLookup\) \.dict #translationDirection,([^{]+)\{([^}]*)\}/g)]
assert.equal(themes.length,2)
assert(themes[1][1])
for(const [,theme,selectors,body] of themes){
 assert(selectors.includes('#translationDirection option'))
 const colors=['color','background-color'].map(name=>luminance(body.match(new RegExp('\\s'+name+':#([0-9a-f]{6}) !important'))[1]))
 assert((Math.max(...colors)+.05)/(Math.min(...colors)+.05)>=4.5,theme||'light')
}
assert(css.includes('-webkit-text-fill-color:currentColor !important'))
// Check both session engines, including the answer screen and timed activities.
vm.runInContext(`
{
 for (const group of Object.keys(spokenVietnamese)) {
  const quiz = new SpokenPractice(group)
  const unique = new Set(quiz.questions.map(q=>q.key))
  assert.equal(unique.size,Math.min(5,spokenVietnamese[group].split(String.fromCharCode(10)).length))
  quiz.advance()
  assert.equal(quiz.position,0)
  const first = quiz.current.key
  while (quiz.current) {
   const q = quiz.current
   assert.equal(q.choices.length,3)
   assert(q.choices.includes(q.key))
   assert(q.choices.every(z=>spokenIndex.get(z).group===group))
   names9.forEach((_,i)=>assert.equal(new Set(q.choices.map(z=>spokenIndex.get(z).meanings[i])).size,3))
   quiz.choose(q.choices.findIndex(z=>quiz.position===0?z!==q.key:z===q.key))
   quiz.choose(q.choices.indexOf(q.key))
   quiz.advance()
  }
  assert.deepEqual(quiz.missed,[first])
  const retry = new SpokenPractice(group,quiz.missed)
  assert.equal(retry.questions.length,1)
  assert.equal(retry.current.key,first)
  retry.choose(retry.current.choices.indexOf(first))
  retry.advance()
  assert.equal(retry.missed.length,0)
 }
 assert.equal(spokenIndex.size,Object.values(spokenVietnamese).reduce((n,v)=>n+v.split(String.fromCharCode(10)).length,0))
 assert(spokenIndex.size>=113)
 for(const z of ['幹！','廢物！','白目','你住海邊喔？'])assert(sensitiveSpoken.has(spokenIndex.get(z).group))
 assert.equal(spokenGroups.length,Object.keys(spokenVietnamese).length)
 for(const [phrase,row] of spokenIndex){
  assert.equal(row.meanings.length,names9.length,phrase)
  assert(row.meanings.every(v=>v&&v.trim()),phrase)
  if(row.notes.length)assert.equal(row.notes.length,names9.length)
 }
 $('app').querySelector=()=>null
 $('app').querySelectorAll=()=>[]
 const switchAll=()=>[4,0,1,2,3,4,0].forEach(n=>{
  change9(n)
  assert.equal(lang9,n)
  assert(!/undefined|NaN/.test($('app').innerHTML),'Bad UI in '+mode+' / '+n)
 })
 lang9=0
 begin([make(words[0],'meaning'),make(words[2],'meaning')])
 i=1;answer=list[1].key;points=1
 const original=list
 switchAll()
 assert.equal(mode,'practice');assert.equal(list,original);assert.equal(i,1)
 assert.equal(points,1);assert.equal(answer,list[1].key)
 lang9=4;view9=2
 quiz9(9,[0,1,2,3])
 session9.idx=1;prepare9();session9.choice=session9.opts[1]
 const snapshot=JSON.stringify(session9)
 switchAll()
 assert.equal(JSON.stringify(session9),snapshot)
 assert($('app').innerHTML.includes('2/4'))
 advance9()
 assert.equal(session9.idx,2)
 go9(2)
 assert.equal(mode,'learn')
 assert.equal(session9,null)
 setup('cards');launch();i=3;flipped=true
 switchAll()
 assert.equal(mode,'cards');assert.equal(i,3);assert(flipped)
 setup('match');launch();pick[0]=left[1]
 switchAll()
 assert.equal(mode,'match');assert.equal(pick[0],left[1])
 mode='testRun'
 const deadline=Date.now()+300000
 examState={index:1,end:deadline,items:[{}, {q:['','R','內文','題目'],opts:['甲','乙']}]}
 switchAll()
 assert.equal(mode,'testRun');assert.equal(examState.index,1);assert.equal(examState.end,deadline)
 mode='v20';page20=9
 active20={t:'exam',begin:Date.now(),i:1,total:3,qs:[{},{prompt:'問',key:'答',opts:['答','別'],kind:1}]}
 const originalRound=active20
 switchAll()
 assert.equal(active20,originalRound);assert.equal(page20,9);assert.equal(active20.i,1)
 console.log('OK spoken phrases, language swaps, sessions and timers')
}
`,ctx)

vm.runInContext(`
{
 const backup=JSON.stringify(state),clockNow=Date.now
 Date.now=()=>Date.parse('2026-12-31T15:59:00Z')
 state.revisit={}
 state.wrong={}
 reviewUpdate('v1',false)
 assert.equal(reviewLog().v1.due,'2027-01-01')
 reviewUpdate('v1',true)
 assert.equal(reviewLog().v1.stage,0)
 for(const days of [1,3,7,14,30]){
  const now=Date.now()
  Date.now=()=>now+86400000*days
  assert.equal(reviewLog().v1.due,date(0))
  assert(reviewLink(true))
  reviewUpdate('v1',true)
 }
 assert(!reviewLog().v1)
 reviewUpdate('v1',false)
 reviewUpdate('v1',false)
 assert.equal(reviewList().length,1)
 for(const id of ['v0','f1','h2','a3','s0','d0','g0','r0_0','speech:不好意思',newsKey(feed27[0],2)]){
  const card=reviewCard(id)
  assert(card.opts.includes(card.key),id)
 }
 assert(reviewCard('speech:幹！').locked)
 Date.now=clockNow
 state=JSON.parse(backup)
 assert.equal(known32('我今天已經下班了。'),'Hôm nay mình đã tan làm rồi.')
 assert.equal(known32('如果明天下雨，我就搭捷運。'),'Nếu ngày mai trời mưa, mình sẽ đi tàu điện.')
 assert.equal(known32('我還沒收到通知。'),'Mình vẫn chưa nhận được thông báo.')
 assert.equal(known32('如果下雨，我就看不懂這個詞。'),'')
 for(const [pattern,name,,,example,vi] of grammarGuides){
  assert(pattern.test(example),name)
  assert.equal(known32(example),vi,name)
  assert(grammarView(example).includes(name))
 }
 for(const [z,r] of quickVI){
  assert(r.v&&r.p,z)
  assert(list25(z).some(([a,b])=>a&&b),z)
 }
 for(const [z,rows] of localExamples)for(const [a,v] of rows){
  assert(a.includes(z)&&v&&fixed25.has(a),a)
 }
 assert(tapInfo('預告',['勞動部預告修法草案。','Bộ Lao động công bố dự thảo.']).includes('lấy ý kiến'))
 console.log('OK review schedules, grammar patterns',grammarGuides.length,'and bilingual entries',quickVI.size)
}
`,ctx)
vm.runInContext(`
for(const skin of ['classic','daily','glass']){
 applyLayout(skin)
 assert(['sun','gold','moon'].includes(document.body.dataset.sky))
}
assert(glassProgress(7).includes('70%'))
assert(glassReading().includes('read27(0)'))
`,ctx)
vm.runInContext(`
for(lang9=0;lang9<5;lang9++){
 const study=learn30(),profile=profile30()
 assert.equal(study.match(/class="skill"/g).length,5)
 assert(study.includes('read27(0)')&&study.includes('open23()'))
 assert(profile.includes('weekBars')&&profile.includes('openAppearance()'))
}
`,ctx)
vm.runInContext(`
for(lang9=0;lang9<5;lang9++){
 for(const skin of ['daily','glass','classic']){
  applyLayout(skin)
  assert.equal(document.body.dataset.layout,skin)
  const exam=arena21(),personal=profile30()
  assert.equal(exam.match(/onclick="selectExamBand/g).length,3)
  for(const id of ['mkh','mkw','mkc'])assert(exam.includes(id)&&personal.includes(id))
  assert(/launch27\\('[ABC]'\\)/.test(exam)&&exam.includes("launch27('REAL')")&&exam.includes("launch27('CAT')"))
  assert(personal.includes('open23()')&&personal.includes('openLanguages()'))
  assert(dView().includes('lookupPanel')&&!dView().includes('hero20'))
 }
}
console.log('OK dictionary, exam and profile controls across three layouts and five languages')
`,ctx)
vm.runInContext(`
{
 lang9=0
 const initial=state.saved23
 state.saved23=words.slice(0,15).map(w=>w[0])
 const snapshot=JSON.stringify(state.saved23)
 queue23=state.saved23.slice()
 at23=0
 startRecall()
 assert.equal(new Set(recallRound.items).size,10)
 rateRecall(true)
 assert.equal(recallRound.index,0)
 const first=recallRound.items[0]
 for(let i=0;i<10;i++){
  recallRound.shown=true
  draw23()
  rateRecall(i!==0)
 }
 assert.deepEqual(recallRound.missed,[first])
 startRecall(true)
 assert.deepEqual(recallRound.items,[first])
 recallRound.shown=true
 rateRecall(true)
 assert.equal(recallRound.missed.length,0)
 openSavedList()
 assert.equal(recallRound,null)
 assert.equal(JSON.stringify(state.saved23),snapshot)
 state.saved23=initial
 for(lang9=0;lang9<5;lang9++){
  assert.equal(nawPublicURL,'https://nawtw.pages.dev')
  assert(sharePanel().includes(nawShareQR))
  assert(!sharePanel().includes('>'+nawPublicURL+'<'))
  assert(sharePanel().includes('QR · Naw'))
  assert(sharePanel().includes('shareNaw(this,false)'))
  assert(sharePanel().includes('downloadStudyText'))
  assert(sharePanel().includes('github.com/Noah0-1dev/Naw-'))
 }
 const sample=publicStudyText()
 for(const lesson of feed27[0].lessons){
  assert(sample.includes(lesson[5])&&sample.includes(lesson[2].split('|')[0]))
 }
 assert(sample.includes(feed27[0].source))
 console.log('OK self-test, retry, saved list and TXT')
}
`,ctx)
vm.runInContext(`
{
 lang9=0
 for(const line of dailyUsage.split('\\n')){
  const [word,zh,pinyin,vi]=line.split('|')
  assert.equal(known32(zh),vi,word)
  assert.equal(exampleInChinese(vi),zh,word)
  assert.equal(fixed25.get(zh),pinyin)
  assert(contrastGuide(word)&&tapInfo(word).includes(vi),word)
 }
 assert.equal(exampleInChinese('TOI XIN NGHI'),'')
 for(const item of feed27)for(const lesson of item.lessons)assert.equal(known32(lesson[0]),lesson[5])
 const original=state.wrong
 state.wrong={v2:3,v3:1}
 const log={v1:{due:'2026-12-15',stage:1},v2:{due:'2026-12-25',stage:0},v3:{due:'2027-01-02',stage:0}}
 assert.deepEqual(priorityReview(Object.keys(log),log,'2027-01-01'),['v2','v1'])
 state.wrong=original
 for(const [word] of dailyTerms){
  const rows=rankedRows(dn(word))
  assert.equal(rows[0].z,word)
  rows.shift()
  assert.equal(rankedRows(dn(word))[0].z,word)
 }
 assert(recentMatches.size<=8)
 console.log('OK priority, search cache, 16 examples, 30 passages, reverse keys', [...reverseExamples.values()].filter(Boolean).length)
}
`,ctx)
vm.runInContext(`
{
 const oldLog=state.revisit,oldWrong=state.wrong,originalCard=reviewCard
 state.revisit={v1:{stage:0,due:date(0)}}
 state.wrong={v1:2}
 reviewCard=()=>({q:'test',opts:['yes','no'],key:'yes',note:'note'})
 const fakeButton=()=>({dataset:{},prepend(){},focus(){}})
 const buttons=[fakeButton(),fakeButton()],next=fakeButton(),retry=fakeButton()
 const result={querySelector:()=>next,scrollIntoView(){}}
 const elements={'.review-result':result,'[data-retry]':retry,'.reviewCounts':{},progress:{}}
 nodes.reviewQueue={showModal(){},querySelector:q=>elements[q],querySelectorAll:()=>buttons}
 openReview()
 buttons[1].onclick()
 const before=JSON.stringify(state.revisit)
 assert.equal(state.revisit.v1.due,date(-1))
 next.onclick()
 buttons.forEach(b=>b.disabled=false)
 retry.onclick()
 buttons[0].onclick()
 next.onclick()
 assert.equal(JSON.stringify(state.revisit),before)
 assert.equal(state.wrong.v1,2)
 assert(!nodes.reviewQueue.innerHTML.includes('data-retry'))
 state.revisit=oldLog;state.wrong=oldWrong;reviewCard=originalCard
 console.log('OK immediate retry leaves the next review unchanged')
}
`,ctx)
vm.runInContext(`
{
 const prior={...nawProfile}
 for(lang9=0;lang9<5;lang9++){
  nawProfile.signedIn=false
  assert.equal(aiAccessLink(),'')
  nawProfile.signedIn=true
  nawProfile.admin=false
  const learner=aiAccessLink()
  assert(learner.includes('openAIAccess()'))
  nawProfile.admin=true
  assert(learner!==aiAccessLink()&&profile30().includes('openAIAccess()'))
 }
 Object.assign(nawProfile,prior)
 console.log('OK guest, owner and learner access links in 5 languages')
}
`,ctx)
