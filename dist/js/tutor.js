let activeTutor
const tutorTasks=[
 ['translate','Dịch và giải thích','Translate and explain','Terjemahkan','翻訳と解説','翻譯與解析','明天可以跟我換班嗎？'],
 ['correct','Sửa câu','Correct a sentence','Koreksi kalimat','添削','修改句子','我昨天有去學校了。'],
 ['compare','Phân biệt từ','Compare words','Bandingkan kata','類義語の比較','詞語辨析','獎學金、助學金'],
 ['dialogue','Trò chuyện với AI','Chat with AI','Obrolan AI','AIと会話','跟 AI 聊天',''],
 ['quiz','Tạo câu trắc nghiệm','Quick quiz','Kuis','練習問題','出一道選擇題','與其……不如……']
]
function tutorTitle(){return text30('Gia sư AI','AI tutor','Tutor AI','AI講師','AI 家教')}
function tutorLink(source='practice'){
 return button9('✦ '+tutorTitle(),"openTutor('"+source+"')",'Gemini')
}
// Only the displayed exercise is offered. The learner can edit it before sending.
function explainNaw(question,pick,key,context=''){
 if(!pick||pick===key||!key)return ''
 const clean=(s,n)=>String(s??'').replace(/<[^>]*>/g,' ').replace(/@scene:(\w+)/g,(_,id)=>window.sceneDescriptionNaw?.(id)||'圖').replace(/[~¶]/g,' ').replace(/\s+/g,' ').trim().slice(0,n)
 const draft=['題目：'+clean(question,128),'誤選：'+clean(pick,69),'正解：'+clean(key,69),clean(context,105)].filter(Boolean).join('\n')
 return '<button type="button" class="explainNaw" data-example="'+escapeText(draft)+'" onclick="openTutor(\'mistake\',this.dataset.example)">'+text30('Nhờ AI giải thích','Explain with AI','Tanya AI','AIに聞く','請 AI 解釋')+' ↗</button>'
}
function openTutor(source,draft=''){
 if($('studyAI'))return
 const t=text30,d=document.createElement('dialog')
 d.id='studyAI'
 d.setAttribute('aria-labelledby','aiTitle')
 const allowed=nawProfile.tutor
 const access=nawProfile.signedIn?aiAccessLabel():t('Đăng nhập','Sign in','Masuk','ログイン','登入')
 const bands=['A1','A2','B1','B2','C1','C2']
 d.innerHTML=`<header class="aiTop"><strong id="aiTitle">✦ ${tutorTitle()}</strong>
 <button type="button" autofocus>× ${t('Đóng','Close','Tutup','閉じる','關閉')}</button></header>
 <div class="aiBody"><div class="aiChoices">
 <select id="aiMode" aria-label="${tutorTitle()}">${tutorTasks.map(row=>'<option value="'+row[0]+'">'+t(...row.slice(1,6))+'</option>').join('')}</select>
 <select id="aiBand" aria-label="TOCFL">${bands.map(v=>'<option>'+v+'</option>').join('')}</select></div>
 <textarea aria-label="${t('Nội dung','Text','Teks','入力','內容')}" rows="3" maxlength="400"></textarea>
 <button type="button" class="aiSample"></button>
 ${allowed?`<p>${t('Mỗi lần gửi dùng một lượt. Google nhận nội dung trên và cấp độ đã chọn, có thể dùng để cải thiện dịch vụ. Tránh thông tin cá nhân. AI có thể sai.',
 'One use per request. Google receives the text and level and may use them to improve services. Avoid personal data. AI can err.',
 'Satu kuota per kiriman. Google menerima teks dan tingkat untuk kemungkinan peningkatan layanan. Hindari data pribadi. AI bisa salah.',
 '送信ごとに1回消費します。入力文とレベルは Google に送信され、サービス改善に使われる場合があります。個人情報は入力しないでください。AI は誤ることがあります。',
 '每次送出使用一次額度。文字與程度將送至 Google，可能用於改善服務。請勿輸入個資。AI 可能出錯。')}</p>
 <label><input type="checkbox"> ${t('Tôi đủ 18 tuổi và đồng ý gửi nội dung này.','I am 18+ and agree to send this text.','Saya berusia 18+ dan setuju mengirim teks ini.','18歳以上で送信に同意します。','我已滿 18 歲並同意傳送這段文字。')}</label>`:
 '<p>'+t('Chỉ dành cho tài khoản từ 18 tuổi đã được cấp quyền AI.','AI requires approved access and age 18+.','Khusus akun 18+ yang disetujui.','利用許可のある18歳以上の方限定です。','限年滿 18 歲且已獲授權的帳戶使用。')+'</p>'}
 <button type="button" class="aiSend">${allowed?t('Gửi cho Gemini','Send to Gemini','Kirim ke Gemini','Gemini に送信','傳送給 Gemini'):access}</button>
 <div role="status" dir="auto"></div></div>`
 const field=d.querySelector('textarea'),modeSelect=d.querySelector('#aiMode'),band=d.querySelector('#aiBand')
 const sample=d.querySelector('.aiSample'),send=d.querySelector('.aiSend')
 band.value=bands.includes(level)?level:'B1'
 field.value=source==='dictionary'?$('dFind').value:source==='word'?$('wordTitle').textContent:''
 if(source==='mistake'){
  band.value=ranks[profile10().rank]||lvl27[rank27]||band.value
  field.value=draft.slice(0,400)
  field.rows=5
 }
 const chat=attachConversation(d,allowed)
 if(source==='chat')modeSelect.value='dialogue'
 function reset(){
  const chatting=modeSelect.value==='dialogue'
  chat.setVisible(chatting)
  if(chatting){activeTutor?.abort();activeTutor=null;return}
  activeTutor?.abort()
  activeTutor=null
  send.disabled=false
  if(allowed)d.querySelector('input').checked=false
  const example=tutorTasks[modeSelect.selectedIndex][6]
  field.placeholder=example
  sample.textContent=t('Dùng mẫu','Try sample','Contoh','例文','試用範例')+' · '+example
  sample.hidden=!!field.value.trim()
  d.querySelector('[role=status]').textContent=''
 }
 sample.onclick=()=>{field.value=field.placeholder;reset()}
 field.oninput=modeSelect.onchange=band.onchange=reset
 d.querySelector('header button').onclick=()=>d.close()
 send.onclick=()=>{
  if(allowed)return sendTutorTask(send)
  d.close()
  if(nawProfile.signedIn)openAIAccess()
  else $('nawOpen').click()
 }
 d.onclose=()=>{activeTutor?.abort();activeTutor=null;chat.dispose();d.remove()}
 document.body.append(d)
 reset()
 d.showModal()
}
function showExercise(box,q){
 box.textContent=''
 const line=document.createElement('strong')
 line.textContent=q.question
 box.append(line)
 const answer=q.options[0],buttons=[]
 for(const option of mix(q.options)){
  const b=document.createElement('button')
  b.type='button'
  b.textContent=option
  b.onclick=()=>{
   for(const item of buttons){
    item.disabled=true
    if(item.textContent===answer)item.textContent='✓ '+answer
    else if(item===b)item.textContent='✗ '+option
   }
   const why=document.createElement('p')
   why.textContent=(option===answer?text30('Đúng!','Correct!','Benar!','正解！','答對了！'):text30('Đáp án','Answer','Jawaban','正解','答案')+' · '+answer)+'\n'+q.zh+'\n'+q.vi
   box.append(why)
  }
  buttons.push(b)
  box.append(b)
 }
}
async function sendTutorTask(button){
 const box=button.closest('dialog'),field=box.querySelector('textarea'),text=field.value.trim()
 const task=box.querySelector('#aiMode').value,band=box.querySelector('#aiBand').value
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
   headers:{'Content-Type':'application/json'},body:JSON.stringify({text,task,band,adultConsent:true})})
  const data=await res.json()
  if(!current())return
  if(res.ok&&data.exercise){showExercise(status,data.exercise);return}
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
  if(current())say('Gemini chưa trả lời được. Bạn có thể thử lại hoặc tra từ trên máy.','Gemini unavailable. Local lookup still works.','Gemini tidak tersedia. Kamus tetap aktif.','Gemini は利用できません。辞書は使えます。','Gemini 暫時無法回覆，仍可使用字典。')
 }finally{
  clearTimeout(timer)
  if(activeTutor===ctrl){button.disabled=false;activeTutor=null}
 }
}
