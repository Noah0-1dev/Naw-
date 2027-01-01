// Merge only disjoint edits and set-like lists. Other conflicts require a decision.
function mergeProgress(base,local,remote){
 const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
 const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
 function combine(path,a,b,c){
  if(equal(b,a))return c
  if(equal(c,a)||equal(b,c))return b
  if(['hua-v2.saved23','hua31-done'].includes(path)&&Array.isArray(b)&&Array.isArray(c)
      &&(a===undefined||Array.isArray(a))&&[...b,...c].every(x=>['string','number'].includes(typeof x))){
   const before=new Set(a),left=new Set(b),right=new Set(c)
   return [...new Set([...b,...c])].filter(x=>!before.has(x)||(left.has(x)&&right.has(x)))
  }
  if(object(b)&&object(c)&&(a===undefined||object(a))){
   const result=Object.create(null)
   for(const key of new Set([...Object.keys(b),...Object.keys(c)])){
    const get=o=>o&&Object.hasOwn(o,key)?o[key]:undefined
    const value=combine(path+'.'+key,get(a),get(b),get(c))
    if(value!==undefined)result[key]=value
   }
   return result
  }
  throw Error('conflict')
 }
 const result=Object.create(null)
 const parse=s=>s===undefined?undefined:JSON.parse(s)
 for(const k of new Set([...Object.keys(local),...Object.keys(remote)])){
  const a=base[k],b=local[k],c=remote[k]
  const value=b===a?c:c===a||b===c?b:JSON.stringify(combine(k,parse(a),parse(b),parse(c)))
  if(value!==undefined)result[k]=value
 }
 return result
}
const nawProfile=(()=>{
 const tag=document.querySelector?.('meta[name="naw-session"]')
 const hosted=!!tag&&tag.content!=='NAW_BOOT'
 const {id,email,values,etag,tutor,admin}=hosted?JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(tag.content),c=>c.charCodeAt(0)))):{values:{}}
 tag?.remove()
 let base={...values},pending=null
 let revision=etag,dirty=false,busy=false,timer,error='',ready=false
 const memory=(obj,notify)=>{
  const api={getItem:k=>obj[k]??null,setItem(k,v){if(obj[k]!==String(v)){obj[k]=String(v);notify()}},removeItem(k){if(Object.hasOwn(obj,k)){delete obj[k];notify()}}}
  return new Proxy(api,{get:(o,k)=>o[k]??obj[k],set(o,k,v){o.setItem(k,v);return true},deleteProperty(o,k){o.removeItem(k);return true}})
 }
 const store=memory(values,()=>{dirty=true;paint();clearTimeout(timer);timer=setTimeout(sync,300)})
 async function sync(){
  if(!id||busy||!dirty||pending||error==='reload')return
  busy=true;dirty=false;error='';paint()
  try{
   const body=JSON.stringify({id,etag:revision,values})
   const r=await fetch('/api/progress',{method:'PUT',headers:{'Content-Type':'application/json'},body,keepalive:new Blob([body]).size<60000})
   if([401,403].includes(r.status)){location.reload();return}
   if(r.status===409){
    const remote=await r.json()
    error='reload'
    if(remote.id===id&&remote.etag&&remote.values){
     mergeProgress(base,values,remote.values)
     pending=remote
     error='merge'
    }
    throw Error()
   }
   if(!r.ok)throw Error()
   base=JSON.parse(body).values
   revision=(await r.json()).etag
  }catch{dirty=true;error=error||'retry'}
  finally{busy=false;paint();if(!error&&dirty)sync()}
 }
 const by=k=>document.getElementById('naw'+k)
 async function acceptMerge(){
  if(!pending||busy)return
  const remote=pending
  pending=null
  const snapshot=JSON.stringify(values)
  let merged
  try{merged=mergeProgress(base,values,remote.values)}
  catch{error='reload';paint();return}
  busy=true;error='';document.body.inert=true;paint()
  try{
   const r=await fetch('/api/progress',{method:'PUT',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({id,etag:remote.etag,values:merged})})
   if(!r.ok){error='retry';return}
   if(snapshot!==JSON.stringify(values)){error='retry';return}
   dirty=false
   location.reload()
  }catch{error='retry'}
  finally{busy=false;document.body.inert=false;paint()}
 }
 function paint(){
  if(!ready)return
  const t=local20
  const label=id?t('Tài khoản','我的帳戶','Account'):t('Đăng nhập','登入','Sign in')
  const status=error==='merge'?t('Có thể gộp tiến độ','可合併進度','Merge available'):!id?t('Chế độ khách','訪客模式','Guest mode'):error==='reload'?t('Có bản mới · Tải lại','請重新整理','New version · Reload'):error?t('Chưa đồng bộ','尚未同步','Sync failed'):busy||dirty?t('Đang lưu…','儲存中…','Saving…'):t('Đã đồng bộ','已同步','Synced')
  by('Status').textContent=status
  by('Open').textContent=label
  by('Title').textContent=label
  by('Close').textContent=t('Đóng ×','關閉 ×','Close ×')
  by('Name').textContent=id?(email||'ChatGPT'):t('Góc học tập riêng','個人學習空間','Your study space')
  by('Text').textContent=id?t('Sổ từ, tiến độ và lịch sử thi được lưu theo tài khoản.','單字本、進度與測驗紀錄會儲存在你的帳戶中。','Your vocabulary, progress and test history are saved to your account.'):t('Đăng nhập để học tiếp trên thiết bị khác. Dữ liệu khách vẫn ở trình duyệt này và được giữ riêng.','登入後即可跨裝置接續學習。訪客紀錄會另外留在此瀏覽器。','Sign in to continue on other devices. Guest data stays separate on this browser.')
  if(!hosted)by('Text').textContent=t('Trên trang này, tiến độ chỉ lưu trong trình duyệt. Đăng nhập sẽ mở trang Naw gốc để đồng bộ và dùng AI nếu được cấp quyền. Tiến độ ở đây không tự chuyển sang đó.','此頁的進度只存在瀏覽器中。登入會開啟 Naw 原站，以同步進度並使用已授權的 AI 功能。此頁的進度不會自動轉移。','Progress here stays in this browser. Sign in on the original Naw site for sync and approved AI access. Progress here does not transfer automatically.')
  by('Info').textContent=error==='reload'?t('Tiến độ đã thay đổi ở tab khác. Tải lại sẽ bỏ các thay đổi chưa lưu tại đây.','另一分頁已更新，重新載入會捨棄本頁未儲存的變更。','Another tab updated your progress. Reloading discards unsaved changes.'):status
  if(error==='merge')by('Info').textContent=t('Có thay đổi từ thiết bị khác. Hãy hoàn thành bài đang làm trước khi gộp và tải lại trang.','其他裝置有更新。請先完成練習再合併並重新載入。','Finish this exercise before merging and reloading.')
  by('Retry').hidden=!error
  by('Retry').textContent=error==='merge'?t('Gộp và tải lại','合併並重新載入','Merge and reload'):error==='reload'?t('Tải lại','重新載入','Reload'):t('Thử lại','重試','Retry')
  by('Auth').textContent=id?t('Đăng xuất','登出','Sign out'):t('Đăng nhập bằng ChatGPT','使用 ChatGPT 登入','Sign in with ChatGPT')
 }
 window.addEventListener('DOMContentLoaded',()=>{
  const d=by('Account')
  d.innerHTML='<div class="nawTop"><strong id="nawTitle"></strong><button id="nawClose" autofocus></button></div><h2 id="nawName"></h2><p id="nawText"></p><p id="nawInfo" role="status"></p><button id="nawRetry" hidden></button><a id="nawAuth" target="_top"></a>'
  by('Close').onclick=()=>d.close()
  by('Open').onclick=()=>{paint();d.showModal()}
  by('Retry').onclick=()=>{
   if(error==='merge')return acceptMerge()
   if(error==='reload'){if(confirm(by('Info').textContent))location.reload();return}
   sync()
  }
  by('Auth').href=(hosted?'':'https://dao-hoa-ngu-v2-naw.adventurouspigeon33.chatgpt.site')+(id?'/signout':'/signin')+'-with-chatgpt?return_to=%2F'
  by('Auth').onclick=e=>{if(busy||dirty){if(!confirm(local20('Tiến độ chưa lưu xong. Vẫn đăng xuất?','進度尚未儲存，仍要登出嗎？','Unsaved progress. Sign out anyway?')))e.preventDefault()}}
  ready=true;paint()
  new MutationObserver(paint).observe(document.getElementById('lang9'),{childList:true,subtree:true})
 })
 if(hosted){
  window.addEventListener('online',sync)
  window.addEventListener('pagehide',sync)
  window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
  document.addEventListener('visibilitychange',async()=>{
   if(document.hidden)return sync()
   try{const r=await fetch('/api/progress',{cache:'no-store'})
   if(r.status===401&&id||r.ok&&(await r.json()).id!==id)location.reload()}catch{}
  })
 }
 return {hosted,admin:!!admin,tutor:!!tutor,signedIn:!!id,store:id?store:null,temp:id?memory({},()=>{}):null}
})()
function nawStore(){return nawProfile.store||localStorage}
function nawTemp(){return nawProfile.temp||sessionStorage}
