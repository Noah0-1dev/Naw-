import assert from 'node:assert/strict'
import vm from 'node:vm'
import app from '../dist/server/index.js'
const origin='https://example.org'
const get=path=>app.fetch(new Request(origin+path,{headers:{'oai-authenticated-user-id':'test-user'}}),{})
const handlers={},entries=new Map()
const cache={
 async addAll(requests){
  for(const request of requests){
   assert.equal(request.credentials,'omit')
   const path=new URL(request.url).pathname
   assert(!['/','/index.html','/sw.js'].includes(path)&&!path.startsWith('/api/'))
   const response=await get(path)
   assert.equal(response.status,200,path)
   entries.set(path,await response.text())
  }
 },
 async match(path){return entries.get(path)}
}
const self={location:{origin},addEventListener:(k,v)=>handlers[k]=v,skipWaiting(){},clients:{claim(){}}}
const script=await (await get('/sw.js')).text()
vm.runInNewContext(script,{self,URL,Request,Response,caches:{open:async()=>cache,keys:async()=>[]},fetch:async()=>{throw Error('offline')}})
let task
handlers.install({waitUntil:p=>task=p})
await task
const offline=(path,mode='navigate')=>{
 let response
 handlers.fetch({request:{method:'GET',mode,url:origin+path},respondWith:p=>response=p})
 return response
}
const html=await offline('/')
assert.match(html,/content="NAW_BOOT"/)
assert(!html.includes('test-user'))
for(const match of html.matchAll(/(?:src|href)="([^"]+)"/g)){
 const path=new URL(match[1],origin).pathname
 assert(await offline(path,'cors'),path)
}
for(const route of ['/api/progress','/signin-with-chatgpt','/callback','/signout-with-chatgpt'])assert.equal(offline(route),undefined)
console.log('OK offline, anonymous shell, assets',entries.size)
