function chatTitle(){return text30('Trò chuyện với AI','Chat with AI','Obrolan AI','AIと会話','跟 AI 聊天')}

// The transcript belongs only to this open dialog. Never put it in study backups.
function attachConversation(dialog,allowed){
 const body=dialog.querySelector('.aiBody'),band=dialog.querySelector('#aiBand')
 const old=[...body.children].slice(1),t=text30
 const chat=document.createElement('section')
 chat.className='liveConversation'
 const micText=t('Bật mic','Start mic','Mulai mic','マイク開始','開啟麥克風')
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
 <div class="voiceOptions"><select class="micLanguage" aria-label="${t('Ngôn ngữ nói','Speech language','Bahasa lisan','音声言語','語音語言')}"><option value="zh-TW">繁中 · 臺灣</option><option value="vi-VN">Tiếng Việt</option></select><label class="handsLabel"><input type="checkbox" class="sendOnEnd"> ${t('Tự gửi khi nói xong','Send after speaking','Kirim setelah bicara','話し終わったら送信','說完自動傳送')}</label></div>
 <div class="chatLog" role="log" aria-label="${chatTitle()}"></div>
 <div class="chatNotice" role="status"></div>
 <textarea rows="2" maxlength="400" placeholder="${hint}" aria-label="${hint}"></textarea>
 <div class="chatBar"><button type="button" class="mic">● ${micText}</button><button type="button" class="sendChat">${sendText}</button></div>
 <div class="chatPrivacy"><details><summary>${t('Dữ liệu gửi cho Google','Data sent to Google','Data ke Google','Google への送信内容','傳給 Google 的資料')}</summary><p>${info}</p></details>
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
 const keyboard=t('Chạm ô nhập và dùng mic trên bàn phím hoặc gõ chữ.','Use the keyboard mic or type.','Gunakan mikrofon papan ketik Mandarin atau ketik.','中国語キーボードのマイクか文字入力をお使いください。','請用中文鍵盤的麥克風或打字。')
 const review=t('Đã nhận. Kiểm tra rồi bấm Gửi.','Review and send.','Periksa lalu kirim.','確認して送信してください。','請確認後傳送。')
 const noVoice=t('Chưa nhận được lời nói.','No speech detected.','Suara tidak terdeteksi.','音声が聞き取れません。','沒有辨識到語音。')
 const listening=t('Đang nghe tiếng Trung…','Listening for Mandarin…','Mendengarkan Mandarin…','中国語を聞いています…','正在聽華語…')
 const needConsent=t('Tích ô 18+ để cho phép gửi tin.','Confirm 18+ before sending.','Konfirmasi 18+ dulu.','18歳以上の確認が必要です。','請先勾選年滿 18 歲。')
 const hands=find('.sendOnEnd'),language=find('.micLanguage')
 let cancelMic=()=>{},finishMic=()=>{}
 mic.hidden=!allowed||!Recognition
 if(!allowed||!Recognition)find('.voiceOptions').remove()
 if(allowed&&!Recognition)note.textContent=keyboard
 function lock(busy){
  input.readOnly=busy
  input.disabled=!allowed
  mic.disabled=!!ctrl
  send.disabled=busy
  band.disabled=busy
  hands.disabled=language.disabled=busy
  mic.setAttribute('aria-pressed',String(!!rec))
 }
 function stop(){
  if(pendingTurn){
   pendingTurn.row.remove()
   input.value=pendingTurn.text
   pendingTurn=null
  }
  ctrl?.abort();ctrl=null
  cancelMic()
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
  stop();history=[];input.value='';initial();agree.checked=hands.checked=false
  if(allowed)note.textContent=Recognition?'':keyboard
 }
 mic.onclick=()=>{
  if(rec){finishMic();return}
  if(ctrl||!Recognition||!allowed)return
  if(hands.checked&&!agree.checked){note.textContent=needConsent;agree.focus();return}
  if(input.value.length>=400){note.textContent='400 / 400';return}
  window.speechSynthesis?.cancel()
  const prefix=input.value,canSend=hands.checked&&!prefix.trim()
  let r,timeout,settle,waiting=false,last='',final=false
  const stopLabel=t('Tắt mic','Stop mic','Matikan mic','マイク停止','關閉麥克風')
  const recording=language.value==='vi-VN'?t('Đang nghe tiếng Việt…','Listening for Vietnamese…','Mendengarkan bahasa Vietnam…','ベトナム語を聞いています…','正在聽越南語…'):listening
  const status=canSend?recording:recording+' '+t('Nhấn Tắt mic để xem câu.','Tap Stop mic to review.','Matikan mic untuk melihat teks.','停止して確認してください。','關閉麥克風後確認文字。')
  function draft(){
   if(!last)return prefix
   const gap=prefix&&!/\s$/.test(prefix)&&language.value==='vi-VN'?' ':''
   return prefix+gap+last
  }
  function showDraft(){
   input.value=draft().slice(0,400)
   input.scrollTop=input.scrollHeight
  }
  const pending=t('Đang bật mic…','Starting mic…','Menyalakan mikrofon…','マイク起動中…','正在啟動麥克風…')
  const denied=t('Hãy cấp quyền mic và nhận dạng giọng nói cho trình duyệt.','Allow microphone and speech recognition.','Izinkan mikrofon dan pengenalan suara.','マイクと音声認識を許可してください。','請允許麥克風和語音辨識。')
  const network=t('Lỗi mạng khi nhận giọng nói.','Speech service network error.','Jaringan bermasalah.','音声認識の通信エラーです。','語音辨識網路異常。')
  function end(reason=''){
   if(rec!==r)return
   clearTimeout(timeout);clearTimeout(settle)
   rec=null;cancelMic=finishMic=()=>{}
   try{r.abort()}catch{}
   mic.textContent='● '+micText;lock(false)
   if(reason==='cancel')return
   const error=['not-allowed','service-not-allowed','SecurityError','NotAllowedError'].includes(reason)?denied:reason==='network'?network:noVoice
   if(!last){note.textContent=error+' '+keyboard;return}
   showDraft()
   if(draft().length>400){note.textContent=t('Đã cắt ở 400 ký tự. Kiểm tra trước khi gửi.','Clipped at 400. Review first.','Terpotong di 400 karakter.','400文字で切り取りました。','已截至 400 字，請確認。');return}
   note.textContent=review
   if(canSend&&final&&!reason&&agree.checked&&visible&&dialog.open)send.click()
  }
  try{
   r=new Recognition();rec=r
   cancelMic=()=>end('cancel')
   finishMic=()=>{
    if(waiting)return
    waiting=true
    showDraft()
    note.textContent=t('Đang nhận chữ…','Transcribing…','Menyalin…','変換中…','辨識中…')
    settle=setTimeout(()=>end('timeout'),4200)
    try{r.stop()}catch{end('stop')}
   }
   r.lang=language.value;r.continuous=!canSend;r.interimResults=true
   r.onstart=r.onaudiostart=r.onspeechstart=()=>{if(rec===r&&!waiting)note.textContent=status}
   r.onresult=e=>{
    if(rec!==r)return
    const parts=Array.from(e.results)
    const text=parts.map(p=>p[0]?.transcript?.trim()||'').filter(Boolean).join(r.lang==='vi-VN'?' ':'')
    if(!text)return
    last=text
    final=parts.every(p=>p.isFinal)
    if(waiting)showDraft()
    else note.textContent=status
    if(canSend&&final)end()
   }
   r.onerror=e=>end(e.error||'error')
   r.onend=()=>end()
   lock(true);mic.textContent='■ '+stopLabel;note.textContent=pending
   mic.scrollIntoView({block:'nearest'})
   timeout=setTimeout(finishMic,60000)
   r.start()
  }catch(e){if(r)end(e.name);else note.textContent=keyboard}
 }
 agree.onchange=()=>{if(!agree.checked){stop();hands.checked=false;note.textContent=needConsent}else note.textContent=Recognition?'':keyboard}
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
   if(visible&&!on){stop();agree.checked=hands.checked=false;note.textContent=''}
   dialog.classList.toggle('chatMode',on)
   if(on&&allowed&&!Recognition)note.textContent=keyboard
   visible=on
   chat.hidden=!on
   old.forEach(el=>{el.style.display=on?'none':''})
   if(on)log.scrollTop=log.scrollHeight
  },
  dispose(){if(visible)stop();history=[]}
 }
}
