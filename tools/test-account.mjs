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
