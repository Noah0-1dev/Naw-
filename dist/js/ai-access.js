// The client only displays permissions. All decisions are made by the Worker.
function aiAccessLabel(){
 return nawProfile.admin?text30('Quản trị AI','AI administration','Kelola AI','AI 管理','AI 管理'):
  text30('Quyền dùng AI','AI access','Akses AI','AI 利用権','AI 使用權')
}
function aiAccessLink(){
 return nawProfile.signedIn?button9(aiAccessLabel(),'openAIAccess()','Gemini'):''
}
function openAIAccess(){
 if(!nawProfile.signedIn||$('aiAccess'))return
 const d=document.createElement('dialog'),t=text30,e=escapeText
 d.id='aiAccess'
 d.setAttribute('aria-labelledby','aiAccessTitle')
 const close=t('Đóng','Close','Tutup','閉じる','關閉')
 const refresh=t('Làm mới','Refresh','Muat ulang','更新','重新整理')
 const send=t('Gửi yêu cầu','Request access','Minta akses','申請する','申請使用')
 const waiting=t('Đang chờ chủ trang duyệt','Waiting for approval','Menunggu persetujuan','承認待ち','等待審核')
 const adult=t('Tôi từ 18 tuổi và đồng ý gửi email tài khoản cho chủ trang xét duyệt.','I am 18+ and agree to share my account email with the site owner.','Saya berusia 18+ dan setuju membagikan email akun kepada pemilik situs.','18歳以上で、管理者にメールアドレスを共有します。','我已滿 18 歲，同意將帳號電子信箱交給管理員審核。')
 const until=t('Hết hạn','Expires','Kedaluwarsa','有効期限','到期')
 const forever=t('Không thời hạn','No expiry','Tanpa batas waktu','無期限','不限期')
 const today=t('Lượt hôm nay','Today','Hari ini','今日','今日用量')
 const edit=t('Sửa','Edit','Ubah','編集','編輯')
 const grant=t('Cấp quyền','Grant access','Beri akses','許可','授權')
 const save=t('Lưu','Save','Simpan','保存','儲存')
 const revoke=t('Thu hồi','Revoke','Cabut','解除','撤銷')
 const reject=t('Từ chối','Decline','Tolak','却下','拒絕')
 const paused=t('AI đang tạm dừng','AI paused','AI dijeda','AI 停止中','AI 暫停中')
 const label={member:t('Thành viên','Member','Anggota','会員','會員'),student:t('Học viên','Student','Pelajar','学習者','學員'),vip:'VIP'}
 const defaults={member:3,student:10,vip:100}
 const expires=n=>n?new Date(n).toLocaleString('vi-VN',{timeZone:'Asia/Taipei',hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit',year:'numeric'})+' · TW':forever
 d.innerHTML=`<header><strong id="aiAccessTitle">${aiAccessLabel()}</strong><button data-refresh>↻ ${refresh}</button><button data-close>× ${close}</button></header><p role="status"></p><div class="aiBody"></div>`
 document.body.append(d)
 const body=d.querySelector('.aiBody'),msg=d.querySelector('[role=status]')
 const find=s=>d.querySelector(s)
 let busy=false
 d.onclose=()=>d.remove()
 find('[data-close]').onclick=()=>d.close()
 find('[data-refresh]').onclick=()=>load()
 async function load(change){
  if(busy)return
  busy=true
  body.inert=true
  msg.textContent='…'
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000)
  try{
   const res=await fetch('/api/tutor-access',{cache:'no-store',signal:ctrl.signal,credentials:'same-origin',
    ...(change?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(change)}:{})})
   if(!d.open)return
   if(!res.ok){
    msg.textContent=res.status===409?t('Dữ liệu đã đổi. Hãy làm mới trước khi lưu.','Changes detected. Refresh first.','Muat ulang dahulu.','更新してください。','資料已變動，請重新整理。'):
     res.status===400?t('Kiểm tra email và hạn mức.','Check email and limits.','Periksa email dan batas.','入力内容を確認してください。','請檢查信箱與額度。'):
     t('Chưa thực hiện được. Hãy làm mới hoặc đăng nhập lại.','Refresh or sign in again.','Muat ulang atau masuk lagi.','更新または再ログインしてください。','請重新整理或重新登入。')
    return
   }
   const view=await res.json()
   if(!d.open)return
   nawProfile.tutor=view.allowed
   msg.textContent=change?'✓ '+t('Đã cập nhật','Updated','Diperbarui','更新済み','已更新'):''
   renderAccess(view)
   d.scrollTop=0
  }catch{msg.textContent=t('Kiểm tra mạng rồi làm mới.','Check connection and refresh.','Periksa koneksi.','接続を確認してください。','請檢查網路連線。')}
  finally{clearTimeout(timer);busy=false;body.inert=false}
 }
 function renderAccess(v){
  const summary=`<section class="usage"><strong>${v.enabled?'Gemini':paused}</strong> · ${today} ${v.used}/${v.limit}${v.state==='admin'?' · '+t('Toàn trang','Site','Situs','全体','全站')+' '+v.total+'/'+v.cap:''}</section>`
  if(v.state!=='admin'){
   body.innerHTML=summary+(v.state==='pending'?`<p>${waiting}</p>`:v.state==='granted'?
    `<p>${until} · ${expires(v.until)}</p>${v.allowed?'<button class="primary" data-open>'+label30(1)+' →</button>':''}`:
    `<form><label class="check"><input type="checkbox" required> ${adult}</label><button class="primary">${send}</button></form>`)
   if(find('form'))find('form').onsubmit=ev=>{ev.preventDefault();load({action:'request',adultConsent:true})}
   if(find('[data-open]'))find('[data-open]').onclick=()=>{d.close();dOpen()}
   return
  }
  const rows=v.entries.sort((a,b)=>Number(b.pending)-Number(a.pending)||a.email.localeCompare(b.email))
  const days=t('ngày','days','hari','日','天')
  const limit=t('Lượt/ngày','Daily limit','Batas harian','1日上限','每日上限')
  body.innerHTML=summary+`
   <details><summary>${t('Bật/tắt AI và hạn mức','AI settings','Pengaturan AI','AI 設定','AI 設定')}</summary>
   <form id="aiSettings"><label class="check"><input type="checkbox" name="enabled" ${v.enabledSetting?'checked':''}> ${t('Bật AI toàn trang','Enable AI','Aktifkan AI','AI を有効化','啟用 AI')}</label>
   <div class="aiPair"><label>Admin · ${limit}<input required type="number" min="1" max="1000" name="ownerLimit" value="${v.limit}"></label>
   <label>${t('Tổng lượt/ngày','Site limit/day','Total/hari','全体上限','全站每日上限')}<input required type="number" min="1" max="10000" name="cap" value="${v.cap}"></label></div>
   <small>${t('Mọi tài khoản dùng chung hạn mức tổng. Đặt lại lúc 0 giờ Đài Loan. Lượt lỗi từ Google vẫn tính.','Shared cap resets at midnight in Taiwan. Provider errors count.','Batas bersama direset tengah malam Taiwan. Kesalahan Google dihitung.','台湾時間の午前0時にリセット。API エラーも含みます。','共用上限每日臺灣時間零時重設，Google 錯誤也計次。')}</small><button>${save}</button></form></details>
   <details id="grantDetails"><summary>＋ ${grant}</summary>
   <form id="grantAI"><label>Email<input name="address" type="email" maxlength="254" autocomplete="off" required></label>
   <div class="aiPair"><label>${t('Nhóm','Role','Peran','区分','身分')}<select name="role">${Object.keys(label).map(k=>'<option value="'+k+'">'+label[k]+'</option>').join('')}</select></label>
   <label>${limit}<input name="quota" type="number" required min="1" max="1000" value="3"></label></div>
   <label>${until}<select name="duration"><option value="7">7 ${days}</option><option value="30">30 ${days}</option><option value="0">${forever}</option></select></label>
   <small class="capWarning"></small>
   <button class="primary">${grant}</button></form></details>
   <h3>${t('Chờ duyệt','Pending','Menunggu','申請中','待審')} · ${rows.filter(x=>x.pending).length}　/　${t('Đang cấp','Granted','Aktif','許可済み','已授權')} · ${rows.filter(x=>!x.pending&&!x.expired).length}</h3>
   ${rows.length>4?'<input type="search" aria-label="Email" placeholder="Email">':''}
   <div class="aiRows"></div>`
  const settings=find('#aiSettings'),form=find('#grantAI'),f=form.elements
  settings.onsubmit=ev=>{
   ev.preventDefault()
   const a=settings.elements
   load({action:'settings',version:v.version,enabled:a.enabled.checked,ownerLimit:+a.ownerLimit.value,cap:+a.cap.value})
  }
  function warn(){
   find('.capWarning').textContent=+f.quota.value>v.cap?t('Vượt hạn mức chung. Giới hạn toàn trang vẫn áp dụng.','The lower site cap still applies.','Batas situs tetap berlaku.','全体上限が優先されます。','仍受全站額度限制。'):''
  }
  f.role.onchange=()=>{f.quota.value=defaults[f.role.value];warn()}
  f.quota.oninput=warn
  form.onsubmit=ev=>{
   ev.preventDefault()
   const email=f.address.value.trim().toLowerCase()
   if(!confirm(grant+' · '+email+' · '+f.quota.value+' / '+days+' · '+f.duration.selectedOptions[0].textContent+'?'))return
   load({action:'grant',email,version:v.version,role:f.role.value,limit:+f.quota.value,days:f.duration.value==='keep'?'keep':+f.duration.value})
  }
  function showRows(filter=''){
   const list=find('.aiRows')
   list.replaceChildren()
   for(const row of rows){
    if(!row.email.includes(filter.toLowerCase()))continue
    const remove=row.pending?reject:revoke
    const card=document.createElement('article')
    card.innerHTML=`<strong>${e(row.email)}</strong><small>${row.pending?waiting:label[row.role]+' · '+today+' '+row.used+'/'+row.limit+' · '+(row.expired?'⌛ ':'')+expires(row.until)}</small><div class="aiPair"><button>${row.pending?grant:edit}</button><button>${remove}</button></div>`
    const [change,del]=card.querySelectorAll('button')
    change.onclick=()=>{
     find('#grantDetails').open=true
     f.address.value=row.email
     f.role.value=row.role||'member'
     f.quota.value=row.limit||3
     f.duration.querySelector('[value=keep]')?.remove()
     if(!row.pending&&!row.expired)f.duration.add(new Option(expires(row.until),'keep'))
     f.duration.value=row.pending||row.expired?'7':'keep'
     warn()
     find('#grantDetails').scrollIntoView({block:'center'})
    }
    del.onclick=()=>{if(confirm(remove+' · '+row.email+'?'))load({action:'remove',email:row.email,version:v.version})}
    list.append(card)
   }
  }
  if(find('[type=search]'))find('[type=search]').oninput=ev=>showRows(ev.target.value)
  showRows()
 }
 d.showModal()
 load()
}
