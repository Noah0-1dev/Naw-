import assert from 'node:assert/strict'
import vm from 'node:vm'
import app from '../dist/server/index.js'
const origin='https://example.org'
const get=path=>app.fetch(new Request(origin+path,{headers:{'oai-authenticated-user-id':'test-user'}}),{})
const handlers={},entries=new Map()
let downloads=0, fail=false
const cache={
 async keys(){return Array.from(entries.keys(),path=>new Request(origin+path))},
 async delete(request){return entries.delete(request.url.slice(origin.length))},
 async addAll(requests){
  for(const request of requests){
   assert.equal(request.credentials,'omit')
   const path=new URL(request.url).pathname
   assert(!['/','/index.html','/sw.js'].includes(path)&&!path.startsWith('/api/'))
   const response=await get(path)
   assert.equal(response.status,200,path)
   if(fail)throw Error('network interrupted')
   downloads++
   entries.set(request.url.slice(origin.length),await response.text())
  }
 },
 async match(path){return entries.get(path)}
}
const self={location:{origin},addEventListener:(k,v)=>handlers[k]=v,skipWaiting(){},clients:{claim(){}}}
const script=await (await get('/sw.js')).text()
const load=code=>vm.runInNewContext(code,{self,URL,Request,Response,caches:{open:async()=>cache,keys:async()=>[]},fetch:async()=>{throw Error('offline')}})
load(script)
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
const dictionary=html.match(/name="naw-lexicon" content="([^"]+)"/)[1]
assert(!html.includes('src="data/lexicon.js'))
assert.match(await offline('/'+dictionary,'cors'),/function nawLexicon/)
for(const match of html.matchAll(/(?:src|href)="([^"]+)"/g)){
 const path=new URL(match[1],origin).href.slice(origin.length)
 assert(path.includes('?v='),path)
 assert.equal(typeof await offline(path,'cors'),'string',path)
}
for(const route of ['/api/progress','/signin-with-chatgpt','/callback','/signout-with-chatgpt'])assert.equal(offline(route),undefined)
assert.equal(offline('/js/start.js?v=unknown','cors'),undefined)
assert(!Array.from(entries.keys()).some(k=>k.includes('.woff2')))
const install=()=>{handlers.install({waitUntil:p=>task=p});return task}
const styles=Array.from(html.matchAll(/href="(css\/[^"]+)"/g),m=>m[1])
assert.equal(styles.length,4)
assert(html.includes('id="skin34"')&&html.includes('id="fix1"'))
for(const file of styles)assert((await offline('/'+file,'cors')).length>0)
const first=downloads
await install()
assert.equal(downloads,first)
const next=script.replace(/("\/data\/news.js":")[a-f0-9]+/, '$1changed')
 .replace(/("\/offline.html":")[a-f0-9]+/, '$1updated')
assert.notEqual(next,script)
const previousFetch=handlers.fetch
load(next)
fail=true
await assert.rejects(install(),/network interrupted/)
const newFetch=handlers.fetch
handlers.fetch=previousFetch
assert.equal(await offline('/'),html)
handlers.fetch=newFetch
fail=false
await install()
assert.equal(downloads,first+2)
handlers.activate({waitUntil:p=>task=p})
await task
assert.equal(entries.size,first)
assert(entries.has('/data/news.js?v=changed'))
console.log('OK offline, anonymous shell, initial assets',first,'unchanged 0, news + shell 2, interrupted install')
