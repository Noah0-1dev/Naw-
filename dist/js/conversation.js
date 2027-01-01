function chatTitle(){return text30('Trò chuyện với AI','Chat with AI','Obrolan AI','AIと会話','跟 AI 聊天')}

// The transcript belongs only to this open dialog. Never put it in study backups.
function attachConversation(dialog,allowed){
 const body=dialog.querySelector('.aiBody'),band=dialog.querySelector('#aiBand')
 const old=[...body.children].slice(1),t=text30
 const chat=document.createElement('section')
 chat.className='liveConversation'
 const micText=t('Nói','Speak','Bicara','話す','說話')
 const listen=t('Nghe','Listen','Dengar','聞く','聽')
 const sendText=t('Gửi','Send','Kirim','送信','傳送')
 const resetText=t('Đoạn chat mới','New chat','Obrolan baru','新しい会話','新對話')
 const hint=t('Bạn muốn nói gì?','What’s on your mind?','Apa yang ingin kamu katakan?','話してみましょう','想聊什麼？')
 const info=t('Mỗi lần gửi dùng một lượt. Google nhận câu mới, trình độ và tối đa 5 cặp tin gần nhất, có thể dùng để cải thiện dịch vụ. Tránh thông tin cá nhân. Đóng cửa sổ sẽ xóa cuộc trò chuyện trên Naw.',
 'Each send costs one use. Google receives your message, level and up to five recent exchanges and may use them to improve services. Avoid personal data. Closing clears the chat in Naw.',
 'Satu kuota per pesan. Google menerima pesan, tingkat dan hingga lima pasang pesan untuk peningkatan layanan. Hindari data pribadi. Menutup menghapus obrolan di Naw.',
 '送信ごとに1回消費します。入力文、レベルと直近5往復までを Google に送信します。サービス改善に使われる場合があります。個人情報は避けてください。閉じると Naw の会話が消えます。',
 '每次送出扣一次額度。新訊息、程度及最近最多五輪對話會傳給 Google，可能用於改善服務。請勿輸入個資。關閉視窗會清除 Naw 中的對話。')
 chat.innerHTML=`<div class="chatBar"><button type="button" class="newChat">${resetText}</button><label><input type="checkbox" class="autoSpeak">${t('Tự đọc','Read aloud','Baca otomatis','自動読み上げ','自動朗讀')}</label></div>
 <div class="chatLog" role="log" aria-label="${chatTitle()}"></div>
 <div class="chatNotice" role="status"></div>
 <textarea rows="2" maxlength="400" placeholder="${hint}" aria-label="${hint}"></textarea>
 <div class="chatBar"><button type="button" class="mic">● ${micText}</button><button type="button" class="sendChat">${sendText}</button></div>
 <div class="chatPrivacy"><p>${info}</p>
 <label><input type="checkbox" class="agreeChat">${t('Tôi đủ 18 tuổi và đồng ý gửi các tin trong phiên này.','I am 18+ and agree to send messages this session.','Saya 18+ dan setuju mengirim pesan sesi ini.','18歳以上で、この会話の送信に同意します。','我已滿 18 歲，同意傳送本次對話。')}</label></div>`
 body.append(chat)
 const find=s=>chat.querySelector(s)
 const log=find('.chatLog'),note=find('.chatNotice'),input=find('textarea'),mic=find('.mic'),send=find('.sendChat'),auto=find('.autoSpeak'),agree=find('.agreeChat')
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition
 let history=[],ctrl=null,rec=null,visible=false,pendingTurn=null
 const initial=()=>{log.textContent=t('Bạn nói trước nhé. AI sẽ đáp bằng tiếng Trung phồn thể.','You start. AI replies in Traditional Chinese.','Mulailah. AI menjawab dalam bahasa Mandarin tradisional.','先に話しかけてください。繁体字で返答します。','你先開口吧，AI 會用臺灣華語回覆。')}
 initial()
 if(!allowed){
  find('.chatPrivacy').remove()
  send.textContent=old.find(e=>e.classList.contains('aiSend')).textContent
  input.disabled=true
  auto.disabled=true
  note.textContent=t('Cần tài khoản 18+ được cấp quyền AI.','Approved 18+ account required.','Perlu akun 18+ yang disetujui.','利用許可のある18歳以上の方限定です。','限已授權的成年帳戶。')
 }
 mic.hidden=!allowed||!Recognition
 if(allowed&&!Recognition)mic.replaceWith(document.createTextNode(t('Máy này chỉ hỗ trợ gõ.','Typing only','Ketik saja','文字入力のみ','僅支援打字')))
 function lock(busy){
  input.disabled=busy||!allowed
  mic.disabled=!!ctrl
  send.disabled=busy
  band.disabled=busy
 }
 function stop(){
  if(pendingTurn){
   pendingTurn.row.remove()
   input.value=pendingTurn.text
   pendingTurn=null
  }
  ctrl?.abort();ctrl=null
  const r=rec;rec=null;r?.abort()
  window.speechSynthesis?.cancel()
  mic.textContent='● '+micText
  lock(false)
 }
 function bubble(text,mine){
  const row=document.createElement('div')
  row.className=mine?'myTurn':'aiTurn'
  row.textContent=text
  if(!mine){
   row.lang='zh-TW'
   const button=document.createElement('button')
   button.type='button';button.textContent='▷ '+listen
   button.onclick=()=>{if(!rec)talk(text,false,note)}
   row.append(button)
  }
  log.append(row);log.scrollTop=log.scrollHeight
  return row
 }
 find('.newChat').onclick=()=>{
  if((history.length||ctrl||input.value)&&!confirm(t('Xóa đoạn chat này?','Clear this chat?','Hapus obrolan?','会話を消去しますか？','清除本次對話？')))return
  stop();history=[];input.value='';initial();agree.checked=false
  if(allowed)note.textContent=''
 }
 mic.onclick=()=>{
  if(rec){rec.stop();return}
  if(ctrl||!Recognition||!allowed)return
  window.speechSynthesis?.cancel()
  const error=t('Không nghe được. Kiểm tra quyền micro hoặc gõ tin nhắn.','Check microphone access or type.','Periksa mikrofon atau ketik.','マイクを確認するか入力してください。','請檢查麥克風權限或打字。')
  try{
   const r=rec=new Recognition()
   r.lang='zh-TW';r.continuous=false;r.interimResults=false
   r.onresult=e=>{
    if(rec!==r)return
    const text=input.value+e.results[0][0].transcript
    if(text.length>400){note.textContent='> 400';return}
    input.value=text
    note.textContent=t('Kiểm tra rồi bấm Gửi.','Review and send.','Periksa lalu kirim.','確認して送信してください。','確認後再傳送。')
   }
   r.onerror=()=>{if(rec===r)note.textContent=error}
   r.onend=()=>{if(rec===r){rec=null;lock(false);mic.textContent='● '+micText}}
   note.textContent='';lock(true);mic.textContent='■ '+t('Dừng','Stop','Stop','停止','停止');r.start()
  }catch{stop();note.textContent=error}
 }
 agree.onchange=()=>{if(!agree.checked)stop()}
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();send.click()}}
 send.onclick=async()=>{
  if(!allowed)return old.find(e=>e.classList.contains('aiSend')).click()
  if(ctrl||rec)return
  const text=input.value.trim()
  if(!text){input.focus();return}
  if(!agree.checked){agree.focus();note.textContent=t('Hãy xác nhận bên dưới trước khi gửi.','Please confirm below.','Konfirmasi dahulu.','先に同意してください。','請先勾選同意。');return}
  if(!navigator.onLine){note.textContent=t('Cần kết nối mạng.','Internet required.','Perlu internet.','接続が必要です。','需要網路。');return}
  if(new TextEncoder().encode(JSON.stringify({text,history})).length>16100){
   note.textContent=t('Hãy rút ngắn tin nhắn.','Shorten the message.','Persingkat pesan.','短くしてください。','請縮短訊息。')
   return
  }
  if(!history.length)log.replaceChildren()
  const pending=bubble(text,true)
  pendingTurn={row:pending,text}
  const request=ctrl=new AbortController()
  const timer=setTimeout(()=>request.abort(),23000)
  lock(true);input.value=''
  note.textContent=t('Đang trả lời…','Replying…','Menjawab…','返信中…','回覆中…')
  let success=false
  try{
   const res=await fetch('/api/tutor',{method:'POST',credentials:'same-origin',cache:'no-store',signal:request.signal,
    headers:{'Content-Type':'application/json'},body:JSON.stringify({task:'dialogue',text,band:band.value,history,adultConsent:true})})
   const data=await res.json()
   if(ctrl!==request)return
   if(res.status===429){
    note.textContent=data.error==='daily'?t('Hết lượt hôm nay.','Daily limit reached.','Batas harian tercapai.','本日の上限です。','今日額度已用完。'):t('Chờ 5 giây rồi gửi lại.','Retry in 5 seconds.','Coba lagi dalam 5 detik.','5秒後に再送してください。','請等五秒再傳送。')
    return
   }
   if([401,403,503].includes(res.status)){note.textContent=t('Kiểm tra đăng nhập và quyền AI ở Cá nhân.','Check sign-in and AI access.','Periksa login dan akses AI.','ログインと権限を確認してください。','請確認登入與權限。');return}
   if(!res.ok||!data.answer)throw Error()
   history=[...history,[text,data.answer]].slice(-5)
   note.textContent='';bubble(data.answer,false);success=true
   if(auto.checked)talk(data.answer,false,note)
  }catch{
   if(ctrl===request&&!success)note.textContent=t('Chưa có phản hồi. Bạn có thể gửi lại.','No reply. Try again.','Coba lagi.','再送してください。','尚未收到回覆，請重試。')
  }finally{
   clearTimeout(timer)
   if(!success&&ctrl===request){pending.remove();input.value=text}
   if(ctrl===request){pendingTurn=null;ctrl=null;lock(false)}
  }
 }
 return {
  setVisible(on){
   if(visible&&!on){stop();agree.checked=false;note.textContent=''}
   visible=on
   chat.hidden=!on
   old.forEach(el=>{el.style.display=on?'none':''})
   if(on)log.scrollTop=log.scrollHeight
  },
  dispose(){if(visible)stop();history=[]}
 }
}
