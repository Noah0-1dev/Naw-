import app from '../dist/server/index.js'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import fs from 'node:fs'
const db=new Map(),BUCKET={get:k=>db.get(k),put(k,v,{onlyIf}){
 if(onlyIf.etagMatches!==db.get(k)?.etag)return null
 const item={etag:crypto.randomUUID(),json:()=>JSON.parse(v)}
 db.set(k,item);return item
}}
const origin='https://example.org'
const call=(id,path='/',data)=>app.fetch(new Request(origin+path,{headers:{origin,'content-type':'application/json','oai-authenticated-user-id':id},method:data?'PUT':'GET',body:data?JSON.stringify(data):undefined}),{BUCKET})
async function load(id){
 const r=await call(id),html=await r.text()
 assert.equal(r.status,200)
 assert.match(r.headers.get('cache-control'),/no-store/)
 const content=html.match(/name="naw-session" content="([^"]+)"/)[1]
 return JSON.parse(Buffer.from(content,'base64').toString())
}
const url='/api/progress',a=await load('a')
a.values['hua-v2']='學習'
assert.equal((await call('',url,a)).status,401)
assert.equal((await call('b',url,a)).status,403)
assert.equal((await call('a',url,a)).status,200)
assert.equal((await call('a',url,a)).status,409)
assert.deepEqual((await load('a')).values,a.values)
for(const id of ['','b'])assert.deepEqual((await load(id)).values,{})
for(const id of ['a','b','']){
 const content=Buffer.from(JSON.stringify(await load(id))).toString('base64')
 const localStorage={mk_save:'guest'}
 const ctx=vm.createContext({document:{querySelector:()=>({content,remove(){}}),addEventListener(){}},window:{addEventListener(){}},localStorage,TextDecoder,Uint8Array,atob,Blob,clearTimeout,setTimeout,fetch:(p,opt)=>call(id,p,JSON.parse(opt.body))})
 vm.runInContext(fs.readFileSync('dist/js/account.js','utf8'),ctx)
 assert.equal(vm.runInContext('nawStore().mk_save',ctx),id?undefined:'guest')
 if(id){vm.runInContext('nawStore().mk_save="'+id+'"',ctx);await new Promise(r=>setTimeout(r,450));assert.equal((await load(id)).values.mk_save,id);assert.equal(localStorage.mk_save,'guest')}
}
assert.equal((await load('a')).values.mk_save,'a')
assert.equal((await call('','/server/index.js')).status,404)
assert.match(await (await call('','/js/account.js')).text(),/nawProfile/)
console.log('OK guest, two identities, stale write, cross-account, assets')

// No live provider, credentials, charges or student data in this suite.
{
 const token=crypto.randomUUID(),env={BUCKET,GEMINI_API_KEY:token,NAW_TUTOR_EMAIL:'a@example.org'}
 const run=(user,body,opts={})=>app.fetch(new Request(origin+'/api/tutor',{
  method:'POST',headers:{origin:opts.origin||origin,'content-type':'application/json','oai-authenticated-user-id':user,'oai-authenticated-user-email':user+'@example.org'},
  body:JSON.stringify(body)}),opts.off?{BUCKET}:env)
 const text='明天可以跟我換班嗎？',data={text,adultConsent:true}
 const original=globalThis.fetch
 let requests=0
 try{
  globalThis.fetch=async(url,opts)=>{
   requests++
   assert.equal(new URL(url).hostname,'generativelanguage.googleapis.com')
   assert(!url.includes(token))
   assert.equal(opts.headers['x-goog-api-key'],token)
   const sent=JSON.parse(opts.body)
   assert.deepEqual(sent.contents,[{role:'user',parts:[{text}]}])
   assert(!opts.body.includes(token))
   return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{thought:true,text:'private'},{text:'Mai bạn đổi ca với mình được không?'}]}}]})
  }
  assert.equal((await run('',data)).status,401)
  assert.equal((await run('a',data,{off:true})).status,503)
  assert.equal((await run('a',{text})).status,403)
  assert.equal((await run('a',data,{origin:'https://other.example'})).status,403)
  assert.equal((await run('a',{...data,text:'字'.repeat(401)})).status,400)
  assert.equal((await run('a',{...data,text:'字'.repeat(1600)})).status,413)
  assert.equal(requests,0)
  const userPage=await app.fetch(new Request(origin,{headers:{'oai-authenticated-user-id':'a','oai-authenticated-user-email':'a@example.org'}}),env)
  const html=await userPage.text()
  assert(!html.includes(token))
  const profile=JSON.parse(Buffer.from(html.match(/name="naw-session" content="([^"]+)"/)[1],'base64').toString())
  assert(profile.tutor&&!JSON.stringify(profile).includes(token))
  const answer=await run('a',data)
  assert.equal(answer.status,200)
  assert.match(answer.headers.get('cache-control'),/no-store/)
  assert.deepEqual(await answer.json(),{answer:'Mai bạn đổi ca với mình được không?'})
  assert.equal((await run('a',data)).status,429)
  const quota=await db.get('quota/gemini.json').json()
  assert(!JSON.stringify(quota).includes(text))
  quota.users['u:a'].count=10
  quota.users['u:a'].last=0
  db.get('quota/gemini.json').json=()=>structuredClone(quota)
  assert.equal((await (await run('a',data)).json()).error,'daily')
  quota.total=50
  assert.equal((await run('b',data)).status,503)
  env.NAW_TUTOR_EMAIL='b@example.org'
  assert.equal((await run('b',data)).status,429)
  assert.equal(requests,1)
  quota.total=11
  globalThis.fetch=async()=>new Response(token,{status:400})
  const failure=await run('b',data)
  assert.equal(failure.status,502)
  assert(!(await failure.text()).includes(token))
  console.log('OK Gemini simulated response, disabled state, user consent, quotas, redaction')
 }finally{globalThis.fetch=original}
}

// Exercise the real Worker routes against an isolated in-memory R2 binding.
{
 const db=new Map()
 const env={NAW_TUTOR_EMAIL:'owner@example.org',GEMINI_API_KEY:crypto.randomUUID(),BUCKET:{
  get:k=>db.get(k),
  put(k,v,{onlyIf}){
   if(onlyIf.etagMatches!==db.get(k)?.etag)return null
   const next={etag:crypto.randomUUID(),json:()=>JSON.parse(v)}
   db.set(k,next);return next
  }
 }}
 const real=globalThis.fetch,clock=Date.now
 let now=Date.parse('2027-01-01T15:59:00Z'),calls=0
 Date.now=()=>now
 globalThis.fetch=async()=>{calls++;return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:'ok'}]}}]})}
 const callAI=async(who,body,status=200,path='/api/tutor-access',email=who,site=origin)=>{
  const res=await app.fetch(new Request(origin+path,{method:body?'POST':'GET',headers:{
   origin:site,'content-type':'application/json','oai-authenticated-user-id':who,
   'oai-authenticated-user-email':email+'@example.org'},body:body&&JSON.stringify(body)}),env)
  assert.equal(res.status,status,who+' '+path+' '+body?.action)
  assert.match(res.headers.get('cache-control'),/no-store/)
  const data=await res.json()
  assert(!JSON.stringify(data).includes(env.GEMINI_API_KEY))
  return data
 }
 const admin=(body,status)=>callAI('owner',body,status)
 const use=(who,status,email)=>callAI(who,{adultConsent:true,text:'請問'},status,'/api/tutor',email)
 const grant={action:'grant',email:'Test@EXAMPLE.ORG',role:'student',days:7,limit:1,version:0}
 try{
  await callAI('',undefined,401)
  await callAI('test',grant,403)
  await callAI('test',{action:'settings'},403)
  await callAI('test',{action:'use'},400)
  await callAI('owner',grant,403,undefined,'owner','https://other.example')
  await admin({...grant,email:'owner@example.org'},400)
  await admin({...grant,role:'admin'},400)
  await admin({...grant,limit:-1},400)
  await use('test',503)
  await callAI('test',{action:'request'},403)
  const pending=await callAI('test',{action:'request',adultConsent:true,email:'stranger@example.org'})
  assert.equal(pending.state,'pending')
  assert(!pending.entries)
  const p=await admin()
  assert.equal(p.entries[0].email,'test@example.org')
  await admin(grant,409)
  const allowed=await admin({...grant,version:p.version})
  const expiry=allowed.entries[0].until
  assert.equal(expiry,now+7*86400000)
  await use('other',503,'test')
  await use('test',200)
  now+=6000
  await use('test',429)
  assert.equal((await admin()).entries[0].used,1)
  now+=60000
  assert.equal((await admin()).entries[0].used,0)
  await use('test',200)
  const edited=await admin({...grant,days:'keep',limit:5,version:allowed.version})
  assert.equal(edited.entries[0].until,expiry)
  const settings={action:'settings',cap:10,enabled:false,ownerLimit:5,version:edited.version}
  const paused=await admin(settings)
  await use('owner',503)
  await use('test',503)
  await admin({...settings,enabled:true},409)
  const active=await admin({...settings,version:paused.version,enabled:true})
  now=expiry
  await use('test',503)
  assert.equal((await callAI('test')).state,'expired')
  const vip=await admin({...grant,days:0,role:'vip',limit:100,version:active.version})
  await use('test',200)
  const removed=await admin({action:'remove',email:grant.email,version:vip.version})
  await use('test',503)
  assert.equal(removed.entries.length,0)
  const direct=await admin({...grant,days:30,version:removed.version,email:'new@example.org'})
  assert.equal(direct.entries[0].until,now+30*86400000)
  assert.equal((await callAI('new')).allowed,true)
  assert.equal((await callAI('test')).allowed,false)
  const race=await Promise.all(['new','new'].map(id=>app.fetch(new Request(origin+'/api/tutor',{method:'POST',headers:{origin,'content-type':'application/json','oai-authenticated-user-id':id,'oai-authenticated-user-email':id+'@example.org'},body:JSON.stringify({text:'你好',adultConsent:true})}),env)))
  assert.deepEqual(race.map(r=>r.status).sort(),[200,429])
  assert.equal(calls,4)
  console.log('OK access requests, admin isolation, expiry, quota, midnight, stale writes, pause, revocation, concurrency')
 }finally{Date.now=clock;globalThis.fetch=real}
}

{
 const first=await load('two-devices'),second=await load('two-devices')
 const key='hua-v2'
 first.values[key]=JSON.stringify({saved23:['值班'],xp:10})
 second.values[key]=JSON.stringify({saved23:['同意'],level:'B2'})
 assert.equal((await call(first.id,url,first)).status,200)
 const stale=await call(second.id,url,second)
 assert.equal(stale.status,409)
 assert.match(stale.headers.get('cache-control'),/no-store/)
 const peer=await stale.json()
 assert.equal(peer.id,first.id)
 const merge=vm.runInNewContext(fs.readFileSync('dist/js/account.js','utf8').split('const nawProfile=')[0]+';mergeProgress')
 const merged=merge({},second.values,peer.values)
 assert.deepEqual(JSON.parse(merged[key]),{saved23:['同意','值班'],level:'B2',xp:10})
 assert.equal((await call(second.id,url,{...peer,values:merged})).status,200)
 assert.equal((await load(first.id)).values[key],merged[key])
 assert.throws(()=>merge({}, {tv:'{"xp":10}'},{tv:'{"xp":20}'}))
 const done='hua31-done'
 assert.equal(merge({[done]:'[1,2]'},{[done]:'[1,3]'},{[done]:'[1,2,4]'})[done],'[1,3,4]')
 assert.equal((await call('other-device',url,peer)).status,403)
 console.log('OK two devices, saved words, removals, conflicting scores, isolation')
}

// Isolate provider calls and quota counters for each study mode.
{
 const original=globalThis.fetch
 const sample={question:'昨天他＿＿了兩杯茶。',options:['買','比','的','從'],zh:'買是動詞。',vi:'Hôm qua anh ấy mua hai ly trà.'}
 const env={GEMINI_API_KEY:crypto.randomUUID(),NAW_TUTOR_EMAIL:'test@example.org',BUCKET:{get:()=>null,put:()=>({etag:'ok'})}}
 const send=(task,band='B2',adultConsent=true,history)=>app.fetch(new Request(origin+'/api/tutor',{
  method:'POST',headers:{origin,'content-type':'application/json','oai-authenticated-user-id':'test','oai-authenticated-user-email':env.NAW_TUTOR_EMAIL},
  body:JSON.stringify({task,band,text:'買',adultConsent,history})}),env)
 let calls=0,invalid=false
 try{
  globalThis.fetch=async(_,opts)=>{
   calls++
   const sent=JSON.parse(opts.body)
   if(sent.contents.length===3){
    assert.match(sent.systemInstruction.parts[0].text,/live conversation/)
    assert.deepEqual(sent.contents.map(m=>[m.role,m.parts[0].text]),[['user','我想喝茶。'],['model','你要自己泡還是買？'],['user','買']])
    return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:'那你想喝哪一種茶？'}]}}]})
   }
   assert.match(sent.systemInstruction.parts[0].text,/Level: B2/)
   assert.equal(sent.contents[0].parts[0].text,'買')
   const text=sent.generationConfig.responseMimeType==='application/json'?JSON.stringify(invalid?{...sample,options:['買','買','比','的']}:sample):'買 · mǎi · mua'
   return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text}]}}]})
  }
  assert.equal((await send('constructor')).status,400)
  assert.equal((await send('quiz','X')).status,400)
  assert.equal((await send('correct','B2',false)).status,403)
  const history=[['我想喝茶。','你要自己泡還是買？']]
  for(const bad of [[{role:'system'}],Array(6).fill(history[0]),[['a','']],[[1,2]]]){
   assert.equal((await send('dialogue','B2',true,bad)).status,400)
  }
  assert.equal((await send('dialogue','B2',false,history)).status,403)
  assert.equal((await send('compare','B2',true,history)).status,400)
  assert.equal(calls,0)
  assert.equal((await (await send('dialogue','B2',true,history)).json()).answer,'那你想喝哪一種茶？')
  for(const task of ['translate','correct','compare','dialogue'])assert.equal((await (await send(task)).json()).answer,'買 · mǎi · mua')
  assert.deepEqual((await (await send('quiz')).json()).exercise,sample)
  invalid=true
  assert.equal((await send('quiz')).status,502)
  console.log('OK five AI tasks, consent, level, malformed questions (simulated Gemini)')
 }finally{globalThis.fetch=original}
}
