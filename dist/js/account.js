const nawProfile=(()=>{
 const tag=document.querySelector?.('meta[name="naw-session"]')
 const hosted=!!tag&&tag.content!=='NAW_BOOT'
 const {id,email,values,etag,tutor,admin}=hosted?JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(tag.content),c=>c.charCodeAt(0)))):{values:{}}
 tag?.remove()
 let revision=etag,dirty=false,busy=false,timer,error='',ready=false
 const memory=(obj,notify)=>{
  const api={getItem:k=>obj[k]??null,setItem(k,v){if(obj[k]!==String(v)){obj[k]=String(v);notify()}},removeItem(k){if(Object.hasOwn(obj,k)){delete obj[k];notify()}}}
  return new Proxy(api,{get:(o,k)=>o[k]??obj[k],set(o,k,v){o.setItem(k,v);return true},deleteProperty(o,k){o.removeItem(k);return true}})
 }
 const store=memory(values,()=>{dirty=true;paint();clearTimeout(timer);timer=setTimeout(sync,300)})
 async function sync(){
  if(!id||busy||!dirty||error==='reload')return
  busy=true;dirty=false;error='';paint()
  try{
   const body=JSON.stringify({id,etag:revision,values})
   const r=await fetch('/api/progress',{method:'PUT',headers:{'Content-Type':'application/json'},body,keepalive:new Blob([body]).size<60000})
   if([401,403].includes(r.status)){location.reload();return}
   if(!r.ok){error=r.status===409?'reload':'retry';throw Error()}
   revision=(await r.json()).etag
  }catch{dirty=true;error=error||'retry'}
  finally{busy=false;paint();if(!error&&dirty)sync()}
 }
 const by=k=>document.getElementById('naw'+k)
 function paint(){
  if(!ready)return
  const t=local20
  const label=id?t('Tài khoản','我的帳戶','Account'):t('Đăng nhập','登入','Sign in')
  const status=!id?t('Chế độ khách','訪客模式','Guest mode'):error==='reload'?t('Có bản mới · Tải lại','請重新整理','New version · Reload'):error?t('Chưa đồng bộ','尚未同步','Sync failed'):busy||dirty?t('Đang lưu…','儲存中…','Saving…'):t('Đã đồng bộ','已同步','Synced')
  by('Status').textContent=status
  by('Open').textContent=label
  by('Title').textContent=label
  by('Close').textContent=t('Đóng ×','關閉 ×','Close ×')
  by('Name').textContent=id?(email||'ChatGPT'):t('Góc học tập riêng','個人學習空間','Your study space')
  by('Text').textContent=id?t('Sổ từ, tiến độ và lịch sử thi được lưu theo tài khoản.','單字本、進度與測驗紀錄會儲存在你的帳戶中。','Your vocabulary, progress and test history are saved to your account.'):t('Đăng nhập để học tiếp trên thiết bị khác. Dữ liệu khách vẫn ở trình duyệt này và được giữ riêng.','登入後即可跨裝置接續學習。訪客紀錄會另外留在此瀏覽器。','Sign in to continue on other devices. Guest data stays separate on this browser.')
  by('Info').textContent=error==='reload'?t('Tiến độ đã thay đổi ở tab khác. Tải lại sẽ bỏ các thay đổi chưa lưu tại đây.','另一分頁已更新，重新載入會捨棄本頁未儲存的變更。','Another tab updated your progress. Reloading discards unsaved changes.'):status
  by('Retry').hidden=!error
  by('Retry').textContent=error==='reload'?t('Tải lại','重新載入','Reload'):t('Thử lại','重試','Retry')
  by('Auth').textContent=id?t('Đăng xuất','登出','Sign out'):t('Đăng nhập bằng ChatGPT','使用 ChatGPT 登入','Sign in with ChatGPT')
 }
 window.addEventListener('DOMContentLoaded',()=>{
  const d=by('Account')
  d.innerHTML='<div class="nawTop"><strong id="nawTitle"></strong><button id="nawClose" autofocus></button></div><h2 id="nawName"></h2><p id="nawText"></p><p id="nawInfo" role="status"></p><button id="nawRetry" hidden></button><a id="nawAuth" target="_top"></a>'
  by('Close').onclick=()=>d.close()
  by('Open').onclick=()=>{paint();d.showModal()}
  by('Retry').onclick=()=>error==='reload'?location.reload():sync()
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
