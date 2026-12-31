(()=>{
const D=spokenVietnamese
const title=()=>text30('Người Đài hay nói','Everyday Taiwanese Mandarin','Mandarin sehari-hari di Taiwan','台湾でよく使う表現','臺灣常用口語')
const category=k=>lang9?spokenGroups[Object.keys(D).indexOf(k)][lang9-1]:k
function phrase(z){
 const {p,meanings,notes}=spokenIndex.get(z)
 const note=notes[lang9]
 return `<button class="slr" data-s="${z}"><b lang="zh-TW">${z}</b><i>${p}</i><span>${meanings[lang9]}</span>${note?'<small>'+note+'</small>':''}</button>`
}
const d=document.getElementById('sl');let tab='Hằng ngày',ok=false
window.spokenAllowed=()=>ok
let round=null, playing=null
const practiceLabel=()=>text30('Luyện nghe','Listening','Latihan menyimak','聞き取り','聽力練習')
const backLabel=()=>text30('Danh sách câu','Phrases','Daftar ungkapan','表現一覧','回到列表')
function stopVoice(){
 if(!playing)return
 playing=null
 window.speechSynthesis?.cancel()
}
function say(t,rate=.85){
 stopVoice()
 const question=round?.current
 const target=question?null:[...document.querySelectorAll('#sl[open] [data-s], #slhit [data-s]')].find(b=>b.dataset.s===t)
 const failed=()=>{
  if(target?.isConnected){
   if(!target.querySelector('[role=status]')){
    const note=document.createElement('small')
    note.setAttribute('role','status')
    note.textContent=text30('Chưa phát được giọng Đài Loan.','Taiwan voice unavailable.','Suara Taiwan tidak tersedia.','台湾の音声が使えません。','無法播放臺灣華語。')
    target.append(note)
   }
   return
  }
  if(!question||round?.current!==question||question.answer||!d.open)return
  question.unavailable=true
  question.reveal=true
  draw()
 }
 try{
  const synth=window.speechSynthesis
  if(!synth)return failed()
  const u=new SpeechSynthesisUtterance(t)
  const voices=synth.getVoices()
  const voice=twVoice(voices)
  if(voices.length&&!voice)return failed()
  target?.querySelector('[role=status]')?.remove()
  u.lang='zh-TW'
  if(voice)u.voice=voice
  u.rate=rate
  playing=u
  u.onend=()=>{if(playing===u)playing=null}
  u.onerror=()=>{if(playing===u){playing=null;failed()}}
  synth.speak(u)
 }catch{playing=null;failed()}
}
const startButton=()=>`<button class="sp-primary" data-action="start">▷ ${practiceLabel()} · ${Math.min(5,D[tab].split('\n').length)}</button>`
function practiceBody(){
 const q=round.current
 const total=round.questions.length
 const back=`<button data-action="back">← ${backLabel()}</button>`
 if(!q){
  const missed=round.missed
  return `<section class="sp-round"><strong>${category(tab)}</strong>
   <h2 role="status">${text30('Kết quả','Result','Hasil','結果','答對')} · ${total-missed.length}/${total}</h2>
   ${missed.length?`<button class="sp-primary" data-action="retry">${text30('Ôn câu sai','Review mistakes','Ulangi yang salah','間違いを復習','複習錯題')} · ${missed.length}</button>`:''}
   ${startButton()}${back}${missed.map(phrase).join('')}</section>`
 }
 const row=spokenIndex.get(q.key)
 const right=q.answer===q.key
 const feedback=right?text30('Chính xác!','Correct!','Benar!','正解！','答對了！'):text30('Chưa đúng','Not quite','Belum tepat','不正解','答錯了')
 const next=round.position+1===total?text30('Xem kết quả','Results','Hasil','結果を見る','看結果'):text30('Câu tiếp','Next','Berikutnya','次へ','下一題')
 return `<section class="sp-round">
  <strong>${category(tab)} · ${round.position+1}/${total}</strong>
  <progress value="${round.position+Number(!!q.answer)}" max="${total}"></progress>
  <div class="sp-voice"><button class="sp-primary" data-action="play">▷ ${text30('Nghe lại','Replay','Putar lagi','もう一度','重播')}</button>
  <button data-action="slow">${text30('Nghe chậm','Slow','Perlahan','ゆっくり','慢速')}</button></div>
  ${q.unavailable?`<small role="status">${text30('Chưa phát được giọng Đài Loan. Bạn có thể đọc câu để làm tiếp.','Taiwan voice unavailable. Read the phrase instead.','Suara Taiwan tidak tersedia. Baca kalimatnya.','台湾の音声が使えません。文字で練習できます。','無法播放臺灣華語，請先看文字作答。')}</small>`:''}
  ${q.answer||q.reveal?`<div class="sp-hint"><b lang="zh-TW">${q.key}</b><br>${row.p}</div>`:''}
  ${!q.answer?`<button data-action="hint" aria-pressed="${q.reveal}">${q.reveal?text30('Ẩn chữ','Hide text','Sembunyikan','文字を隠す','隱藏文字'):text30('Xem chữ và Pinyin','Show text and Pinyin','Teks dan Pinyin','文字とピンイン','顯示文字與拼音')}</button>`:''}
  ${q.choices.map((key,i)=>{
   const mark=!q.answer?'':key===q.key?'✓':key===q.answer?'✗':''
   return `<button data-choice="${i}" data-mark="${mark}" ${q.answer?'disabled':''}>${mark||'ABC'[i]} · ${spokenIndex.get(key).meanings[lang9]}</button>`
  }).join('')}
  ${q.answer?`<div role="status"><b>${feedback}</b> · ${row.meanings[lang9]}<br><small>${row.notes[lang9]||''}</small></div>
    <button class="sp-primary" data-action="next">${next} →</button>`:''}
  ${back}</section>`
}
function practiceAction(action){
 if(action==='play'||action==='slow')return say(round.current.key,action==='slow' ? .6 : .85)
 if(action==='hint'){round.current.reveal=!round.current.reveal;return draw()}
 stopVoice()
 if(action==='back')round=null
 if(action==='start'||action==='retry')round=new SpokenPractice(tab,action==='retry'?round.missed:null)
 if(action==='next')round.advance()
 draw()
 d.scrollTop=0
 if(round?.current)say(round.current.key)
}
d.addEventListener('close',()=>{stopVoice();round=null})
function draw(){
d.setAttribute("aria-label",title())
const lock=sensitiveSpoken.has(tab)&&!ok
const warning=text30('Một số câu rất thô. Chỉ nên học để hiểu khi nghe.','Some phrases are offensive. Learn to recognize them only.','Beberapa ungkapan kasar. Pelajari hanya untuk memahami.','失礼な表現もあります。聞いて理解するだけにしましょう。','部分用語很粗俗，建議聽懂就好。')
const confirmAge=text30('Tôi từ 16 tuổi, cho xem','I am 16 or older','Saya berusia minimal 16 tahun','16歳以上です','我已滿16歲，顯示內容')
const picker=names9.map((name,i)=>`<option value="${i}" ${i===lang9?'selected':''}>${name}</option>`).join('')
d.innerHTML=`<div class="slh"><h2>${title()}</h2><button data-x class="exit29">${exit29("close")}</button></div>
<select id="spokenLanguage" aria-label="${lang9?T9(57):'Đổi ngôn ngữ'}">${picker}</select>
${round&&!lock?practiceBody():`<div class="slt">${Object.keys(D).map(k=>`<button data-t="${k}" aria-pressed="${k===tab}">${category(k)}</button>`).join('')}</div>
${lock?`<p>${warning}</p><button data-ok>${confirmAge}</button>`:startButton()+D[tab].split('\n').map(row=>phrase(row.split('|')[0])).join('')}`}`
d.querySelector('select').onchange=event=>change9(Number(event.target.value))
}
d.onclick=e=>{const b=e.target.closest('button');if(!b)return
if('x' in b.dataset)return d.close()
if(b.dataset.s)return say(b.dataset.s)
if('choice' in b.dataset&&round){
 stopVoice()
 round.choose(Number(b.dataset.choice))
 reviewUpdate("speech:"+round.current.key,round.current.key===round.current.answer)
 draw()
 d.querySelector('[data-action="next"]')?.focus()
 return
}
if(b.dataset.action&&(!sensitiveSpoken.has(tab)||ok))return practiceAction(b.dataset.action)
stopVoice()
if(b.dataset.t)tab=b.dataset.t;else if('ok' in b.dataset){ok=true;document.getElementById('slhit')?.remove();hit()}else return
draw()}
const o=document.createElement('button');o.id='slo';o.onclick=()=>{draw();d.showModal()}
function refreshSpoken(){
 o.textContent=text30('口語','Speak','Lisan','会話','口語')
 o.setAttribute('aria-label',title())
 o.title=title()
 if(d.open){const y=d.scrollTop;draw();d.scrollTop=y}
 document.getElementById('slhit')?.remove()
 hit()
}
document.querySelector('main>header').append(o)
const norm=t=>t.replaceAll('噻','塞').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]/gu,'').toLowerCase()
function hit(){const i=document.getElementById('dFind'),out=document.getElementById('dOutput');if(!i||!out)return
const q=norm(i.value),old=document.getElementById('slhit')
const miss=()=>{out.hidden=!!document.getElementById('slhit')&&out.textContent.includes('Chưa thấy')}
if(old&&old.dataset.q===q&&old.nextSibling===out)return miss()
old?.remove();out.hidden=false;if(!q)return
const han=/\p{Script=Han}/u.test(q),rows=[]
for(const [k,v] of Object.entries(D))for(const r of v.split('\n')){const[z,p,vi,n]=r.split('|');if(han?norm(z).includes(q):norm(p)===q)rows.push({k,z,p,vi,n})}
if(!rows.length)return
const box=document.createElement('div');box.id='slhit';box.dataset.q=q
box.innerHTML='<h3>'+title()+'</h3>'+rows.filter((r,i)=>ok||!sensitiveSpoken.has(r.k)||i===rows.findIndex(x=>sensitiveSpoken.has(x.k))).map(r=>sensitiveSpoken.has(r.k)&&!ok?'<p>'+text30('Mở 口語 để xác nhận tuổi.','Open Speak to confirm your age.','Buka Lisan untuk konfirmasi usia.','会話で年齢を確認してください。','請開啟口語確認年齡。')+'</p>':phrase(r.z)).join('')
box.onclick=e=>{const b=e.target.closest('[data-s]');if(b)say(b.dataset.s)}
out.before(box);miss()}
refreshSpoken()
window.addEventListener('naw-language',refreshSpoken)
new MutationObserver(hit).observe(document.getElementById('app'),{childList:true,subtree:true})
document.addEventListener('input',()=>setTimeout(hit,150))
})()
