/* The introduction lives in a shadow tree so the learner's theme stays intact. */
;(()=>{
 const seen='naw-intro-seen'
 const direct=location.hash==='#gioi-thieu'
 let host
 function firstVisit(){
  if(nawProfile.signedIn||returning9||navigator.standalone||window.matchMedia('(display-mode: standalone)').matches)return false
  if(location.hash||location.search||!['/','/index.html'].includes(location.pathname))return false
  try{return ![seen,'hua-dict','hua31-done','isle-language','naw-level','mk_save','naw-backup-date','hua20','hua10'].some(k=>localStorage.getItem(k)!==null)}
  catch{return false}
 }
 function remember(){try{localStorage.setItem(seen,'1')}catch{}}
 window.addEventListener('DOMContentLoaded',()=>{
  if(!document.body.attachShadow||typeof HTMLDialogElement==='undefined')return
  if(direct||firstVisit())open()
 })
 window.addEventListener('hashchange',()=>{if(location.hash==='#gioi-thieu'&&!host)open()})
 window.nawIntro=open
 function open(){
  if(host)return
  host=document.createElement('div')
  const root=host.attachShadow({mode:'open'})
  document.body.append(host)
  const $=id=>root.getElementById(id)
  let language=[0,1,4].includes(lang9)?lang9:0
  let pos=0,goal='',rank='',voice
  const t=(vi,en,zh)=>[vi,en,,,zh][language]
  const original=document.documentElement.style.overflow
  const lessons=[
['Ở quán trà sữa','甜度冰塊呢？','Tiándù bīngkuài ne?','Bạn muốn uống ngọt thế nào, đá ra sao?','Bạn muốn ít đường, không đá. Bạn nói gì?','少糖去冰，謝謝。','全糖少冰，謝謝。','少糖 là ít đường, 去冰 là không đá.','全糖少冰 là đủ đường, ít đá.',0],
['Ở ga tàu','你要去哪裡？','Nǐ yào qù nǎlǐ?','Bạn muốn đi đâu?','Bạn muốn đến Cao Hùng. Bạn nói gì?','我要去臺北。','我要去高雄。','高雄 là Cao Hùng.','臺北 là Đài Bắc.',1],
['Khi phỏng vấn','你什麼時候可以上班？','Nǐ shénme shíhòu kěyǐ shàngbān?','Khi nào bạn có thể bắt đầu đi làm?','Bạn có thể đi làm từ tuần sau. Bạn trả lời sao?','下週就可以。','下週還不行。','就可以 cho biết bạn đã có thể đi làm từ lúc đó.','還不行 nghĩa là vẫn chưa được.',0]]

  const other=[
   [['Ordering tea','How sweet and how much ice?','How do you ask for less sugar and no ice?','少糖 means less sugar and 去冰 means no ice.','全糖少冰 means full sugar and less ice.'],['買飲料','想要幾分糖、多少冰？','想喝少糖、不加冰，怎麼說？','少糖是減少糖量，去冰是不加冰。','全糖少冰是正常糖量、少一點冰。']],
   [['At the station','Where are you going?','You are headed to Kaohsiung. What do you say?','高雄 is Kaohsiung.','臺北 is Taipei.'],['在車站','你要到哪一站？','你要到高雄，怎麼回答？','目的地是高雄。','臺北和高雄是不同的城市。']],
   [['Job interview','When can you start?','You can start next week. How do you reply?','就可以 means you can start as early as next week.','還不行 means not yet.'],['面試','你何時能來工作？','下週可以開始工作，怎麼說？','就可以表示下週能開始上班。','還不行表示下週不能上班。']]
  ]
  function stop(){if(voice){voice=null;window.speechSynthesis.cancel()}}
  function lesson(n){
   stop()
   pos=(n+lessons.length)%lessons.length
   const [topic,z,py,vi,question,a,b,right,wrong,key]=lessons[pos]
   const [title,meaning,ask,yes,no]=language?other[pos][language===1?0:1]:[topic,vi,question,right,wrong]
   for(const [id,value] of Object.entries({topic:title,han:z,pin:py,vi:meaning,ask,count:'0'+(pos+1)+' / 03',result:'',msg:''}))$(id).textContent=value
   $('help').open=false
   $('answers').replaceChildren()
   ;[a,b].forEach((label,i)=>{
    const btn=document.createElement('button')
    btn.lang='zh-TW';btn.textContent=label
    btn.onclick=()=>{
     const correct=i===key
     btn.className=correct?'yes':'no'
     $('result').textContent=correct?t('Đúng rồi! ','Correct! ','答對了！')+yes:t('Thử lại nhé. ','Try again. ','再試一次。')+no
     if(correct)for(const item of $('answers').children)item.disabled=true
    }
    $('answers').append(btn)
   })
  }
  function listen(){
   const fail=()=>$('msg').textContent=t('Thiết bị chưa có giọng đọc tiếng Hoa.','Chinese audio is unavailable.','目前無法播放語音。')
   stop()
   if(!window.speechSynthesis)return fail()
   voice=new SpeechSynthesisUtterance(lessons[pos][1]);voice.lang='zh-TW';voice.rate=.85
   voice.onerror=e=>{if(e.target===voice)fail()}
   $('msg').textContent='';speechSynthesis.speak(voice)
  }
  function finish(action){
   stop()
   const box=$('welcome')
   box.onclose=null
   if(box.open)box.close()
   host.remove();host=null
   document.documentElement.style.overflow=original
   if(location.hash==='#gioi-thieu')history.replaceState(history.state,'',location.pathname+location.search)
   if(action==='account')return document.getElementById('nawOpen').click()
   if(action!=='start')return
   if(rank!==''){choose27(+rank);band9=+rank+2}
   if(goal==='read'){tab30(2);read27(0)}
   else tab30(goal==='exam'?3:goal==='talk'?2:0)
  }
  const dialog=document.createElement('dialog')
  dialog.id='welcome';dialog.setAttribute('aria-label','Naw · 華語島')
  root.innerHTML='<style>'+`*{box-sizing:border-box}
dialog{--ink:#123931;--green:#007660;--paper:#fffaf0;--line:#dcded0;scroll-behavior:smooth}
dialog{margin:0;background:var(--paper);color:var(--ink);font:16px/1.65 'Be Vietnam Pro',sans-serif}
a,button{color:inherit;text-decoration:none;font:18px Bricolage,sans-serif;cursor:pointer}
a:hover,summary:hover{color:var(--green)}
header,nav,.logo,.actions,.top,.controls,.speech,footer,.start,.tag{display:flex;align-items:center;gap:16px}
header,footer,.top{justify-content:space-between}
header,footer,#more,.intro{width:min(88%,1220px);margin:auto}
header{height:86px}
.logo{gap:8px;font-size:34px;letter-spacing:-1.6px}
.logo small{font:bold 17px serif;letter-spacing:2px;padding:3px 0 3px 13px;border-left:1px solid #a7b4a6;margin-left:6px}
nav{gap:36px}
.login{border:1px solid #9eafa3;border-radius:40px;padding:11px 20px}
.hero{position:relative;isolation:isolate;min-height:clamp(515px,44vw,685px);display:grid;align-items:center}
.art{position:absolute;inset:0 0 0 auto;width:66%;z-index:-1;mask-image:linear-gradient(90deg,transparent,#000 32%)}
.art img{height:100%;width:100%;object-fit:cover;mask-image:linear-gradient(transparent,#000 16%)}
.intro{padding:45px 0 72px;animation:slide .7s both}
@keyframes slide{from{opacity:0;transform:translateY(10px)}}
.tag{font:14px Bricolage,sans-serif;color:var(--green);letter-spacing:2px;gap:11px}
i{background:#f87347;width:28px;height:3px}
h1,h2,h3{font-family:Bricolage,sans-serif;margin:0;line-height:1.12}
h1{font-size:clamp(54px,5.35vw,84px);letter-spacing:-.055em;margin:20px 0}
em{font-style:normal;color:var(--green)}
p{color:#49635c;margin:10px 0}
.intro p{font-size:clamp(16px,1.3vw,20px);max-width:min(38vw,465px)}
.actions{margin-top:32px;gap:28px}
.start{border-radius:40px;background:var(--green);color:white;padding:15px 25px;gap:23px;transition:.2s}
.start:hover{color:white;background:#095347;transform:translateY(-2px)}
.actions span,.start span{font:24px/1 sans-serif}
#try{padding:48px max(6%,(100% - 1220px)/2) 55px;background:#e8f1e8}
h2{font-size:clamp(32px,3.2vw,48px);letter-spacing:-.04em;margin-top:10px}
#count{color:#587269;font-weight:400;border-left:1px solid #92b4a2;padding-left:12px}
button{border:1px solid #afc6b6;background:transparent;border-radius:50%;width:46px;height:46px;font:24px sans-serif;display:grid;place-items:center}
button:hover:enabled{background:#d0e7db}
.lesson{background:#fffef9;border-radius:24px;padding:34px 4%;margin-top:24px;display:grid;grid-template-columns:1fr 1fr;gap:30px;box-shadow:0 5px 20px #16463707}
.lesson>div+div{border-left:1px dashed #c5d6cb;padding-left:7%}
.speech strong{font-size:clamp(26px,2.35vw,39px);line-height:1.4}
#listen{background:#e1f2e9;border:0;flex:none;color:var(--green)}
summary{cursor:pointer;color:var(--green);font:17px Bricolage,sans-serif}
#answers{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}
#answers button{width:auto;height:auto;padding:12px 16px;border-radius:14px;font-size:19px}
#answers .yes{background:#c5ebd8}
#answers .no{background:#ffdfd3}
#result{font-size:15px}
#more{padding:70px 0}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:36px;margin-top:40px}
article{border-top:1px solid var(--line);padding-top:24px}
article span{display:grid;place-items:center;float:left;width:44px;height:44px;font:bold 23px serif;background:#d2ebe2;border-radius:14px}
article:nth-child(3n+2) span{background:#ffdacf}
article:nth-child(3n) span{background:#ffe5a7}
h3{font-size:23px;margin:9px 0 16px 58px}
footer{border-top:1px solid var(--line);padding:35px 0}
@media(max-width:850px){
nav{display:none}.hero{display:flex;flex-direction:column-reverse}.intro{padding:36px 0 0}.intro p{max-width:490px}.art{position:relative;width:100%;height:clamp(245px,62vw,430px);mask-image:none;margin-top:-18px}.art img{mask-image:linear-gradient(transparent,#000 27%);object-position:center 55%}
header{height:72px;border-bottom:1px solid var(--line)}.logo{font-size:28px;gap:5px}.logo svg{width:36px}.logo small{font-size:14px;padding-left:9px}.login{padding:9px 13px;font-size:15px}
h1{font-size:clamp(38px,10.7vw,62px);margin:14px 0}
.actions{margin-top:22px;gap:20px}.start{padding:14px 19px;gap:16px}.actions a,footer a{font-size:17px}
.lesson,.grid{grid-template-columns:1fr;gap:20px}.lesson{padding:22px}.lesson>div+div{border:0;border-top:1px dashed var(--line);padding:18px 0 0}
.controls{gap:6px}.controls button{width:39px;height:39px}#try{padding-block:30px}h2{font-size:28px}.tag{font-size:12px}.speech{justify-content:space-between}.grid{margin-top:25px}#more{padding:35px 0}#answers button{font-size:17px;padding:12px 9px;flex-grow:1}
}
@media(prefers-reduced-motion:reduce){dialog{scroll-behavior:auto}.intro{animation:none}}
dialog{inset:0;padding:0;border:0;max-height:none;max-width:none;width:100%;height:100%;overflow:auto;overscroll-behavior:contain;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom);color-scheme:light}
button.login,button.start{width:auto;height:auto;display:flex;font:18px Bricolage,sans-serif;background:transparent}
button.start{background:#007660}
button.start:hover:enabled{background:#095347}
.plan,.counts{display:flex;gap:16px;margin-top:22px}
.plan label{font:15px Bricolage,sans-serif}
select{display:block;background:#fffdf7;color:#123931;border-radius:13px;padding:10px;font:16px 'Be Vietnam Pro',sans-serif;border:1px solid #9eafa3}
.plan select{margin-top:6px;min-width:122px}
header .actions{margin:0;gap:10px}
.counts{justify-content:space-between;max-width:670px;line-height:1.3}
.counts strong{display:block;color:var(--green);font:36px Bricolage,sans-serif}
.install{border-block:1px solid var(--line);margin-top:34px;padding:22px 0}
.speech{position:relative}
.lesson>div:first-child{border:1px solid #d2e1d6;border-top:5px solid #174939;padding:22px;border-radius:22px;background:linear-gradient(135deg,#ecf6e9,#fffef9)}
@media(max-width:850px){.logo small{display:none}header .actions{gap:6px}button.login,button.start{font-size:16px}button.login{padding:10px}#language{max-width:108px;padding-inline:4px}.lesson{padding:14px}.lesson>div:first-child{padding:15px}.speech strong{font-size:22px}.counts{font-size:14px}.intro{padding-top:25px}.actions{flex-wrap:wrap}.hero .actions{gap:16px}.plan select{min-width:105px}.tag{letter-spacing:1px}.art{pointer-events:none}}
@media(max-width:375px){.logo svg{display:none}.actions{gap:8px}.controls button{width:34px;height:34px}h2{font-size:24px}}
`+'</style>'
  root.append(dialog)
  function draw(){
   const start=t('Bắt đầu học','Start learning','開始學習')
   const more=t('Khám phá Naw','Explore Naw','探索 Naw')
   const trial=t('Học thử','Try a lesson','試學')
   const level=t('Cấp độ đọc','Reading level','閱讀等級')
   const goals=t(['Trang chủ','Giao tiếp','Đọc tin','Thi thử'],['Home','Conversation','Read news','Mock exams'],['首頁','會話','讀新聞','模擬考'])
   const terms=t(['từ vựng','bài đọc tin','trình độ'],['words','news lessons','levels'],['個單字','篇新聞課文','個等級'])
   const features=t([
    ['Từ điển','Tra chữ phồn thể, xem Pinyin, Zhuyin và ví dụ trong câu.'],
    ['Hội thoại AI','Đăng nhập trên trang Naw gốc bằng tài khoản được cấp quyền để luyện nói hoặc nhắn tin với AI.'],
    ['Đọc tin Đài Loan','Chọn độ khó từ A1 đến C2 cho cùng một bản tin.'],
    ['Thi thử TOCFL','Làm bài có tính giờ và xem lại câu sai.'],
    ['Khẩu ngữ','Học cách nói chuyện tự nhiên với bạn bè.'],
    ['Tiến độ cá nhân','Lưu từ mới để ôn lại và theo dõi kết quả học.']
   ],[
    ['Dictionary','Look up traditional characters, Pinyin, Zhuyin and examples.'],['AI conversation','Sign in on the original Naw site with an approved account for voice and text chat.'],['Taiwan news','Read one story at six levels from A1 to C2.'],['TOCFL','Practise timed exams and review mistakes.'],['Everyday speech','Learn how friends talk in Taiwan.'],['Progress','Save words and track your learning.']
   ],[
    ['字典','查繁體字、拼音、注音和例句。'],['AI 對話','使用已獲授權的帳戶登入 Naw 原站，以語音或文字練習。'],['臺灣新聞','同一則新聞，從 A1 到 C2 自選難度。'],['模擬考','計時練習 TOCFL，複習錯題。'],['生活口語','學習朋友之間的日常說法。'],['學習紀錄','收藏生詞，追蹤學習進度。']
   ])
   const launch='<button class="start">'+start+' <span>→</span></button>'
   dialog.lang=locales9[language]
   dialog.innerHTML=`
   <header><a class="logo" href="#"><svg viewBox="0 0 44 44" width="44"><circle fill="#ff8758" cx="24" cy="14" r="11"/><path fill="#087766" d="M1 32 15 10l9 15 6-7 13 14Q21 45 1 32"/><path fill="none" stroke="#fffbf1" stroke-width="2.3" d="M1 32Q12 25 23 31T44 30"/></svg>Naw <small lang="zh-TW">華語島</small></a>

   <nav><a href="#try">${trial}</a><a href="#more">${more}</a></nav>
   <div class="actions"><select aria-label="Language · 語言" id="language"><option value="0">Tiếng Việt</option><option value="4">繁體中文</option><option value="1">English</option></select>
   <button class="login" id="login">${nawProfile.signedIn?t('Quay lại','Back','返回'):t('Đăng nhập','Sign in','登入')} ↗</button></div></header>
   <main><section class="hero"><div class="art"><img src="images/naw-coast.webp" alt=""></div>
   <div class="intro"><div class="tag"><i></i> ${t('ĐẢO HOA NGỮ','MANDARIN ISLAND','華語島')}</div>
   <h1>${t('Học tiếng Hoa<br><em>kiểu Đài Loan.</em>','Learn Mandarin<br><em>the Taiwan way.</em>','學華語，<br><em>走進臺灣生活。</em>')}</h1>
   <p>${t('Từ gọi trà sữa đến đi phỏng vấn, luyện cách nói người Đài thường dùng và từng bước chinh phục TOCFL.','From ordering tea to a job interview, practise everyday Mandarin and prepare for the TOCFL.','從點飲料到面試，練習臺灣人常用的說法，一步步準備華語文能力測驗。')}</p>
   <div class="plan"><label>${t('Mục tiêu','Goal','目標')}<select id="goal">${['','talk','read','exam'].map((v,i)=>'<option value="'+v+'">'+goals[i]+'</option>').join('')}</select></label>
   <label>${level}<select id="rank"><option value="">${t('Để sau','Later','稍後選擇')}</option>${lvl27.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')}</select></label></div>
   <div class="actions">${launch}<a href="#try">${trial} ↓</a></div></div></section>
   <section id="try">
<div class="top"><div><div class="tag">${t('HỌC THỬ','TRY IT','試學')} <b id="count"></b></div><h2 id="topic"></h2></div><div class="controls"><button aria-label="${t('Câu trước','Previous','上一題')}" id="prev">←</button><button aria-label="${t('Câu tiếp','Next','下一題')}" id="next">→</button></div></div>
<div class="lesson"><div><div class="speech"><strong lang="zh-TW" id="han"></strong><button id="listen" aria-label="${t('Nghe phát âm','Listen','聽發音')}"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8M19 5q7 7 0 14"/></svg></button></div>
<p id="pin"></p><details id="help"><summary>${t('Xem nghĩa','Show meaning','看解釋')}</summary><p id="vi"></p></details><small role="status" id="msg"></small></div>
<div><b id="ask"></b><div id="answers"></div><div role="status" id="result"></div></div></div></section>
   <section id="more"><h2>${more}</h2>
   <div class="counts">${[words.length,feed27.reduce((n,row)=>n+row.lessons.length,0),lvl27.length].map((v,i)=>'<div><strong>'+v+'</strong> '+terms[i]+'</div>').join('')}</div>
   <details class="install"><summary>${t('Xem trước giao diện học','Preview the study screen','預覽學習畫面')}</summary>
   <div style="max-width:340px;margin:18px auto;padding:20px;border:2px solid #182545;border-radius:24px;background:#fff;color:#182545;text-align:center">
   <b>Naw · ${t('Từ hôm nay','Word of the day','每日一詞')}</b>
   <div style="font-size:36px;margin:12px 0" lang="zh-TW">提前</div>
   <strong style="color:#126858">tíqián · ㄊㄧˊ ㄑㄧㄢˊ</strong>
   <p>${t('sớm hơn dự kiến','ahead of schedule','比原定時間早')}</p>
   <div lang="zh-TW">我今天提前下班。</div>
   <p>${t('Hôm nay mình tan làm sớm.','I got off work early today.','我今天比平常早下班。')}</p>
   <div style="background:#182545;color:white;padding:12px;border-radius:14px;font-size:13px">${t('Trang chủ · Từ điển · Luyện tập · Thi thử · Cá nhân','Home · Dictionary · Practice · Exams · Profile','首頁 · 字典 · 練習 · 模擬考 · 個人')}</div></div></details>
   <div class="grid">${features.map(([h,p],i)=>'<article><span lang="zh-TW">'+'詞說報考聊習'[i]+'</span><h3>'+h+'</h3><p>'+p+'</p></article>').join('')}</div>
   <details class="install"><summary>${t('Thêm Naw vào màn hình chính','Install Naw','加入主畫面')}</summary>
   <p>iPhone · Safari → ${t('Chia sẻ → Thêm vào Màn hình chính → Thêm.','Share → Add to Home Screen → Add.','分享 → 加入主畫面 → 新增。')}</p>
   <p>Android · Chrome → ⋮ → ${t('Thêm vào màn hình chính.','Add to Home screen.','加到主畫面。')}</p></details>
   </section></main><footer><b>Naw · 華語島</b>${launch}</footer>`
   $('language').value=language
   $('language').onchange=e=>{language=+e.target.value;change9(language);draw();$('language').focus()}
   $('login').onclick=()=>finish(nawProfile.signedIn?'back':'account')
   $('goal').value=goal;$('goal').onchange=e=>goal=e.target.value
   $('rank').value=rank;$('rank').onchange=e=>rank=e.target.value
   for(const b of root.querySelectorAll('.start'))b.onclick=()=>finish('start')
   for(const a of root.querySelectorAll('a'))a.onclick=e=>{e.preventDefault();const el=$(a.hash.slice(1));if(el)el.scrollIntoView();else dialog.scrollTop=0}
   $('next').onclick=()=>lesson(pos+1);$('prev').onclick=()=>lesson(pos-1);$('listen').onclick=listen
   lesson(pos)
  }
  draw()
  dialog.onclose=()=>finish('back')
  dialog.showModal()
  document.documentElement.style.overflow='hidden'
  remember()
 }
})()
