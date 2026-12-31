function directionPicker(){
 const options = [
  ['auto',local20('Tự nhận diện · Tra từ và dịch','自動辨識 · 查詞與翻譯','Auto · Look up or translate')],
  ['zh','中文 → Tiếng Việt'],
  ['vi','Tiếng Việt → 繁體中文']
 ]
 const label=local20('Chiều dịch','翻譯方向','Translation direction')
 return `<select id="translationDirection" aria-label="${label}" onchange="changeTranslationDirection(this.value)">
  ${options.map(([value,text])=>`<option value="${value}" ${translationDirection===value?'selected':''}>${text}</option>`).join('')}
 </select>`
}
let dQuery='',dRows=[],dLoaded=false,dFrom=0,dChosen='',dCap=10,dList=[],dTimer,dRecent=[]
try{dRecent=JSON.parse(nawStore().getItem('hua-dict')||'[]').filter(x=>typeof x==='string').slice(0,8)}catch{}
const dn=s=>s.toLowerCase().normalize('NFD').replace(/[đ]/g,'d').replace(/u\u0308/g,'v').replace(/[\u0300-\u036f\s.…ˊˇˋ˙'’]/g,'').replace(/([a-z])[1-5]/g,'$1')
function dBuild(){
 if(dLoaded||dRows.length&&!data20)return
 const seen=new Set()
 dRows=[]
 function add(z,p,v,b,g,id,en=''){
 if(seen.has(z))return
 v=v||readingGlosses[z]||'';const tw=quickVI.get(z);if(tw){p=tw.p||p;v=tw.v||v;b=tw.b||b}
 seen.add(z);dRows.push({z,p,v,b,g,id,en,keys:[z,p,v,b,en,dSimple[z]||""].map(dn)})}
 words.forEach(([z,p,v],i)=>add(z,p,v,zy20[i],vocab9[3][i],i,vocab9[0][i]))
 dMore.forEach(([z,p,v,,,g],i)=>add(z,p,v,'',g,-1-i))
 if(data20){data20.lex.forEach(([z,p,b,en],i)=>add(z,p,'',b,'',500+i,en));dLoaded=true}
 for(const [z,r] of quickVI)add(z,r.p,r.v,r.b,'',-10000)
}
function dLaunch(){return '<button class="open20" onclick="dOpen()"><b>字</b><strong>'+dTitle[L20()]+'</strong><span>漢字 · Pinyin　›</span></button>'}
function lessonDictionary(){
 if($('lessonLookup'))return
 const dialog=document.createElement('dialog')
 dialog.id='lessonLookup'
 dialog.setAttribute('aria-label',dTitle[L20()])
 dialog.innerHTML='<div class="u20"><div class="lookupReturn"><button type="button" autofocus>← '+
  text30('Trở lại bài','Back to lesson','Kembali ke pelajaran','学習に戻る','返回練習')+'</button></div>'+dView()+'</div>'
 const y=window.scrollY
 dialog.querySelector('button').onclick=()=>dialog.close()
 dialog.onclose=()=>{
  resetTutor()
  clearTimeout(dTimer)
  pending32?.abort()
  window.speechSynthesis?.cancel()
  dialog.remove()
  window.scrollTo({top:y,behavior:'instant'})
 }
 document.body.append(dialog)
 dialog.showModal()
 dResults()
}
function clearLookup(){
 const field=$('dFind')
 field.value=''
 field.dispatchEvent(new Event('input'))
 clearTimeout(dTimer)
 dResults()
 field.focus()
}
function dOpen(){
 if(['practice','quiz','match','cards','spaced','path10','previewUnit','setupMenu'].includes(mode)||
    (mode==='home'&&session9))return lessonDictionary()
 dFrom=mode==='testMenu'||(mode==='home'&&lang9&&view9===6)?-3:mode==='extras'||lang9&&view9===4?-4:mode==='v20'?page20:mode==='learn'||lang9&&view9===2?-2:-1;hub20(15)}
function dBack(){if(dFrom===-3)return tab30(3);if(dFrom===-4)return tab30(4);if(dFrom<0){if(lang9)go9(dFrom===-2?2:0);else go(dFrom===-2?'learn':'home')}else hub20(dFrom)}
function dView(){
 dBuild()
 if(!data20)fetch20().then(()=>{if($('dFind')){dBuild();dResults()}})
 return `<section class="dict"><div class="lookupPanel"><div class="hubTitle"><h2>${dTitle[L20()]}</h2><button type="button" class="clearLookup" onclick="clearLookup()">× ${text30('Xóa','Clear','Hapus','クリア','清除')}</button></div>${directionPicker()}<form onsubmit="event.preventDefault();submit32()"><textarea rows="2" id="dFind" aria-label="${dTitle[L20()]}" placeholder="${local20('Nhập từ, Pinyin hoặc câu Trung / Việt','輸入中文、越南文或拼音','Enter a word, Pinyin or a Chinese sentence')}" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search" maxlength="1500" onkeydown="if(event.key==='Enter'&&!event.isComposing&&!event.shiftKey&&event.keyCode!==229){event.preventDefault();submit32()}" oncompositionend="this.dispatchEvent(new Event('input'))" oninput="resetTutor();if(event.isComposing)return;pending32?.abort();dQuery=this.value;dCap=10;dChosen='';clearTimeout(dTimer);$('dOutput').innerHTML='';dTimer=setTimeout(dResults,240)">${escapeText(dQuery)}</textarea><button>${T20(18)}</button></form><label class="lookupConsent"><input id="ask33" type="checkbox" style="flex:none;width:20px;height:20px;min-width:20px;padding:0">${local20('Cho phép gửi nội dung chưa có bản dịch tới Google hoặc MyMemory khi bấm Tra.','按下搜尋時，允許將未收錄的內容傳給 Google 或 MyMemory 翻譯。','Allow Google or MyMemory translation of missing results on Search.')}</label></div>${tutorPanel()}<div id="dOutput" aria-live="polite"></div></section>`
}
function dPick(i,keep=false){
 resetTutor()
 let r=dList[i];if(!r)return
 dChosen=r.z; if(!keep)dQuery=r.z;dRecent=[r.z,...dRecent.filter(x=>x!==r.z)].slice(0,8)
 try{nawStore().setItem('hua-dict',JSON.stringify(dRecent))}catch{}
 $('dFind').value=dQuery;$('dFind').blur();dResults();load27('dOutput',r.z);if($('lessonLookup'))$('lessonLookup').scrollTop=0;else window.scrollTo(0,0)
}
function dChip(z){let i=dList.findIndex(r=>r.z===z);return i<0?'':`<button onclick="dPick(${i})">${escapeText(z)}</button>`}
function dRank(r,q){
 let [z,p,v,b,en,sm]=r.keys
 if(z===q)return 0
 if(sm===q)return 0; if(p===q||b===q||v===q||en===q)return 1
 if(r.v&&(v.startsWith(q)||z.startsWith(q)||p.startsWith(q)))return 2
 if(sm.startsWith(q)||z.startsWith(q)||p.startsWith(q)||b.startsWith(q)||en.startsWith(q))return 3
 if(sm.includes(q)||z.includes(q)||v.includes(q)||p.includes(q)||b.includes(q))return 4
 return en.includes(q)?5:6
}

let activeTutor
function tutorPanel(){
 if(!nawProfile.tutor)return ''
 const t=text30
 return `<details class="nawTutor">
 <summary>${t('Giải thích với Gemini','Ask Gemini','Tanya Gemini','Gemini に質問','請 Gemini 解說')} · 繁中 ⇄ Việt</summary>
 <p>${t('Chỉ gửi câu trong ô tra cho Google. Không nhập thông tin riêng tư. Google có thể dùng nội dung để cải thiện dịch vụ. AI có thể sai.',
 'Only the search text goes to Google. Avoid private information. Google may use it to improve services. AI can be wrong.',
 'Hanya teks pencarian dikirim ke Google. Hindari data pribadi. Google dapat menggunakannya untuk meningkatkan layanan. AI bisa salah.',
 '入力文だけを Google に送信します。個人情報は入力しないでください。サービス改善に使われる場合があります。AI は誤ることがあります。',
 '僅將輸入的句子傳送給 Google，請勿輸入個資。內容可能用於改善服務。AI 可能出錯。')}</p>
 <label><input type="checkbox"> ${t('Tôi đủ 18 tuổi và đồng ý gửi câu này.','I am 18+ and agree to send this text.','Saya berusia 18+ dan setuju mengirim teks ini.','18歳以上で送信に同意します。','我已滿 18 歲並同意傳送這段文字。')}</label>
 <button type="button" onclick="askTutor(this)">${t('Gửi cho Gemini','Send to Gemini','Kirim ke Gemini','Gemini に送信','傳送給 Gemini')}</button>
 <div role="status" dir="auto"></div></details>`
}
function resetTutor(){
 activeTutor?.abort()
 activeTutor=null
 const panel=document.querySelector?.('.nawTutor')
 if(!panel)return
 panel.querySelector('input').checked=false
 panel.querySelector('button').disabled=false
 panel.querySelector('[role=status]').textContent=''
}
async function askTutor(button){
 const field=$('dFind'),text=field.value.trim(),box=button.closest('details')
 const status=box.querySelector('[role=status]'),agree=box.querySelector('input')
 const say=(vi,en,id,ja,zh)=>status.textContent=text30(vi,en,id,ja,zh)
 if(!text||text.length>400)return say('Nhập từ 1 đến 400 ký tự.','Enter 1–400 characters.','Masukkan 1–400 karakter.','1〜400文字で入力してください。','請輸入 1 至 400 字。')
 if(!agree.checked)return say('Hãy xác nhận trước khi gửi.','Confirm before sending.','Konfirmasi dahulu.','送信前に確認してください。','請先勾選確認。')
 if(!navigator.onLine)return say('Gemini cần có mạng.','Internet required.','Perlu internet.','オンラインで利用できます。','請連上網路。')
 if(button.disabled)return
 activeTutor?.abort()
 const ctrl=activeTutor=new AbortController()
 const current=()=>field.isConnected&&activeTutor===ctrl&&field.value.trim()===text
 const timer=setTimeout(()=>ctrl.abort(),23000)
 button.disabled=true
 agree.checked=false
 say('Đang phân tích…','Analysing…','Menganalisis…','分析中…','分析中…')
 try{
  const res=await fetch('/api/tutor',{method:'POST',credentials:'same-origin',cache:'no-store',signal:ctrl.signal,
   headers:{'Content-Type':'application/json'},body:JSON.stringify({text,adultConsent:true})})
  const data=await res.json()
  if(!current())return
  if(res.ok&&data.answer){status.textContent=data.answer;return}
  if(res.status===429)return data.error==='daily'?
   say('Đã hết lượt hôm nay.','Daily limit reached.','Batas harian tercapai.','本日の上限です。','已達每日上限。'):
   say('Chờ 5 giây rồi thử lại.','Wait 5 seconds.','Tunggu 5 detik.','5秒お待ちください。','請等 5 秒。')
  if(data.error==='disabled'){
   nawProfile.tutor=false
   return say('AI chưa khả dụng. Kiểm tra quyền trong mục Cá nhân.','Check AI access in Profile.','Periksa akses AI di Profil.','プロフィールで利用権を確認してください。','請至個人頁確認 AI 使用權。')
  }
  if(res.status===401)return say('Hãy đăng nhập lại.','Please sign in.','Masuk kembali.','再ログインしてください。','請重新登入。')
  throw Error()
 }catch{
  if(current())say('Gemini tạm thời không trả lời. Bạn vẫn tra được từ bên dưới.','Gemini unavailable. Local lookup still works.','Gemini tidak tersedia. Kamus tetap aktif.','Gemini は利用できません。辞書は使えます。','Gemini 暫時無法回覆，仍可使用下方的字典。')
 }finally{
  clearTimeout(timer)
  if(activeTutor===ctrl){button.disabled=false;activeTutor=null}
 }
}
