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
