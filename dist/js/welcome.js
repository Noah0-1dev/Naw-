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
  let card=0,pos=0,goal='',rank='',voice
  const t=(vi,en,zh)=>[vi,en,,,zh][language]
  const original=document.documentElement.style.overflow
  const lessons=[
['Ở quán trà sữa','甜度冰塊呢？','Tiándù bīngkuài ne?','Bạn muốn uống ngọt thế nào, đá ra sao?','Bạn muốn ít đường, không đá. Bạn nói gì?','少糖去冰，謝謝。','全糖少冰，謝謝。','少糖 là ít đường, 去冰 là không đá.','全糖少冰 là đủ đường, ít đá.',0],
['Ở ga tàu','你要去哪裡？','Nǐ yào qù nǎlǐ?','Bạn muốn đi đâu?','Bạn muốn đến Cao Hùng. Bạn nói gì?','我要去臺北。','我要去高雄。','高雄 là Cao Hùng.','臺北 là Đài Bắc.',1],
['Khi phỏng vấn','你什麼時候可以上班？','Nǐ shénme shíhòu kěyǐ shàngbān?','Khi nào bạn có thể bắt đầu đi làm?','Bạn có thể đi làm từ tuần sau. Bạn trả lời sao?','下週就可以。','下週還不行。','就可以 cho biết bạn đã có thể đi làm từ lúc đó.','還不行 nghĩa là vẫn chưa được.',0],
['Đổi ca làm','明天可以跟我換班嗎？','Míngtiān kěyǐ gēn wǒ huànbān ma?','Mai bạn đổi ca với mình được không?','Bạn bận buổi sáng, chỉ đổi được ca chiều. Trả lời thế nào?','我只有下午可以。','我下午沒辦法。','只有 giới hạn thời gian bạn có thể đổi ca.','沒辦法 nghĩa là không thể đổi vào buổi chiều.',0],
['Ở cửa hàng tiện lợi','發票要存載具嗎？','Fāpiào yào cún zàijù ma?','Bạn có muốn lưu hóa đơn điện tử vào mã cá nhân không?','Bạn muốn lấy hóa đơn giấy. Nên nói gì?','好，我掃一下。','不用，請幫我印出來。','印出來 là in ra giấy.','掃一下 nghĩa là quét mã.',1],
['Thông báo ở trường','因為教室整修，週五的課改到圖書館。','Yīnwèi jiàoshì zhěngxiū, zhōuwǔ de kè gǎi dào túshūguǎn.','Phòng học đang sửa nên lớp thứ Sáu chuyển sang thư viện.','Theo thông báo, thứ Sáu bạn cần làm gì?','週五去圖書館上課。','週五不用上課。','改到 cho biết lớp đổi địa điểm.','Thông báo không nói lớp được nghỉ.',0]]

  const other=[
   [['Ordering tea','How sweet and how much ice?','How do you ask for less sugar and no ice?','少糖 means less sugar and 去冰 means no ice.','全糖少冰 means full sugar and less ice.'],['買飲料','想要幾分糖、多少冰？','想喝少糖、不加冰，怎麼說？','少糖是減少糖量，去冰是不加冰。','全糖少冰是正常糖量、少一點冰。']],
   [['At the station','Where are you going?','You are headed to Kaohsiung. What do you say?','高雄 is Kaohsiung.','臺北 is Taipei.'],['在車站','你要到哪一站？','你要到高雄，怎麼回答？','目的地是高雄。','臺北和高雄是不同的城市。']],
   [['Job interview','When can you start?','You can start next week. How do you reply?','就可以 means you can start as early as next week.','還不行 means not yet.'],['面試','你何時能來工作？','下週可以開始工作，怎麼說？','就可以表示下週能開始上班。','還不行表示下週不能上班。']]
  ]
  other.push(
   [['Shift swap','Can you swap shifts with me tomorrow?','You can only swap in the afternoon. What do you say?','只有 means only.','沒辦法 rules out the afternoon.'],['換班','明天能跟我換個班嗎？','你上午有事，只有下午有空。怎麼回答？','「只有」表示時間有限制。','「沒辦法」表示下午不行。']],
   [['At the checkout','Save your receipt to a digital carrier?','You want a paper receipt. What do you say?','印出來 means print it out.','掃一下 means scan the code.'],['便利商店','發票要存在電子載具裡嗎？','你想拿紙本發票，怎麼說？','「印出來」就是列印紙本。','「掃一下」指掃條碼。']],
   [['Campus notice','Friday’s class is moving to the library while the classroom is renovated.','What should you do on Friday?','改到 indicates a change of location.','The notice does not cancel class.'],['校園公告','教室施工，星期五改在圖書館上課。','星期五該怎麼做？','「改到」表示上課地點變了。','公告沒有說停課。']]
  )
  function stop(){if(voice){voice=null;window.speechSynthesis.cancel()}}
  function lesson(n){
   stop()
   pos=(n+lessons.length)%lessons.length
   const [topic,z,py,vi,question,a,b,right,wrong,key]=lessons[pos]
   const [title,meaning,ask,yes,no]=language?other[pos][language===1?0:1]:[topic,vi,question,right,wrong]
   for(const [id,value] of Object.entries({topic:title,han:z,pin:py,vi:meaning,ask,count:'0'+(pos+1)+' / 0'+lessons.length,result:'',msg:''}))$(id).textContent=value
   Array.from($('stops').children).forEach((b,i)=>{
    b.setAttribute('aria-pressed',String(i===pos))
    b.onclick=()=>lesson(i)
   })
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
 .art{overflow:hidden}
 .art svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
 .art img{object-position:center;display:block}
 .cloud{animation:floatCloud 21s ease-in-out infinite alternate}
 .gulls{animation:flyAcross 13s ease-in-out infinite alternate}
 .wing{animation:flap 1.6s ease-in-out infinite alternate}
 .lamp{transform-origin:502px 32px;animation:sway 3.6s ease-in-out infinite alternate}
 .train{animation:coast 16s linear infinite}
 @keyframes floatCloud{to{transform:translateX(52px)}}
 @keyframes flyAcross{to{transform:translate(69px,-18px)}}
 @keyframes flap{to{transform:rotate(21deg)}}
 @keyframes sway{from{transform:rotate(-4deg)}to{transform:rotate(5deg)}}
 @keyframes coast{from{transform:translateX(-86px)}to{transform:translateX(170px)}}
 .tour{margin:36px 0;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:24px;background:#e5f1e9;border-radius:32px;padding:32px 5%}
 .tour h3{margin:10px 0;font-size:clamp(26px,3vw,42px)}
 .phone{margin:auto;width:min(100%,307px);text-align:center;background:#fffcf4;color:#182545;border:7px solid;border-radius:38px;padding:8px;box-shadow:0 14px 28px #06352424}
 .phone:before{content:'';display:block;background:#182545;border-radius:14px;width:70px;height:15px;margin:0 auto 14px}
 .flash{border:2px solid;border-radius:18px;background:white;padding:16px 9px;box-shadow:3px 4px;margin:12px 5px;font-size:15px}
 .flash strong{display:block;font-size:36px}
 .flash p{font-size:14px;margin:6px 0}
 #meaning,#reading{color:#126858}
 .phone .controls{justify-content:space-around;margin:20px 0 12px}
 .phone .controls button{width:44px;height:44px}
 #miniDock{display:flex;background:#182545;border-radius:13px 13px 24px 24px;padding:5px}
 #miniDock button{flex:1;min-width:0;height:48px;font:bold 10px sans-serif;border:none;color:white;padding:2px;cursor:default;opacity:1}
 #miniDock .active{background:#ffc65d;color:#182545;border-radius:10px}
 #miniDock svg{width:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
 @media(max-width:850px){.tour{grid-template-columns:1fr;text-align:center;padding:22px 4%}.tour .tag{justify-content:center}.art{margin-top:0;aspect-ratio:3/2;height:auto}.art img{position:absolute;inset:0}}
 #playRide{background:#ffcd66;border:1px solid #d6a03a;color:#17233f;white-space:nowrap}
 #playRide:hover:enabled{background:#ffdc8d}
 .hero .intro .actions{gap:12px}
 @media(max-width:850px){.hero .intro .actions a{width:100%;text-align:center}}
 /* Taiwanese railway postcard */
 dialog{--ink:#102f3d;--green:#006b62;--paper:#fffaf1;--line:#cfd8ce}
 header{height:78px;border-bottom:1px solid var(--line)}
 .hero{width:min(88%,1220px);margin:auto;display:grid;grid-template-columns:46% 51%;gap:3%;min-height:0;padding:clamp(36px,5vw,72px) 0}
 .intro{grid-area:1/1;width:100%;padding:0}
 .postcard{grid-area:1/2;min-width:0;border-radius:26px;background:#fff;padding:10px;box-shadow:0 14px 30px #213e4019,0 0 0 1px #193a3f19;transform:rotate(1.5deg)}
 .hero .art{position:relative;inset:auto;aspect-ratio:3/2;width:100%;height:auto;mask-image:none;border-radius:19px 19px 6px 6px;z-index:auto}
 .hero .art img{position:absolute;inset:0;mask-image:none}
 .caption{display:flex;align-items:center;gap:12px;padding:14px 10px 5px;font:bold 15px serif;letter-spacing:2px}
 .line{height:2px;background:repeating-linear-gradient(90deg,#37736a 0 5px,transparent 5px 9px);flex:1;position:relative}
 .line:before,.line:after{content:'';position:absolute;top:-4px;width:10px;height:10px;background:var(--green);border-radius:50%}
 .line:after{right:0}
 .ticket{font:700 12px monospace;letter-spacing:1px;color:#ae4026;border-left:1px dashed #dab89d;padding-left:12px}
 h1{font-size:clamp(38px,4.5vw,66px);margin:16px 0;line-height:1.1}
 .intro p{font-size:17px}
 .plan{gap:10px}.plan label{flex:1;max-width:186px;min-width:0}.plan select{width:100%;min-width:0}
 .hero .actions{margin-top:20px;flex-wrap:wrap}
 .library{padding:32px max(6%,(100% - 1220px)/2);background:#123b41;color:#fffaf0}
 .library .tag{color:#9ae5cc;font-size:12px}
 .counts{max-width:none;display:grid;grid-template-columns:repeat(6,1fr);gap:0;font-size:14px}
 .counts>div{padding-left:18px;border-left:1px solid #ffffff38}
 .counts>div:first-child{border:0;padding:0}
 .counts strong{font:clamp(30px,3vw,43px) Bricolage,sans-serif;color:#ffce78;margin-bottom:6px;font-variant-numeric:tabular-nums}
 #try{background:#f7efde}
 #stops{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:30px}
 #stops button{width:auto;height:auto;min-height:44px;border-radius:30px;padding:9px 15px;font:15px Bricolage,sans-serif;border:1px solid #bfc7b9}
 #stops button[aria-pressed=true]{background:var(--ink);color:white}
 .lesson{border:1px solid #e2dccf;padding:26px;gap:24px}
 .lesson>div:first-child{background:#e0f1e8;border:0;border-radius:16px}
 #answers button{border-radius:12px;background:#fff;border-color:#bbcec3}
 #answers button:hover:enabled{border-color:var(--green)}
 .tour{background:#ffe5ab;border-radius:26px}
 .grid{gap:16px}
 article{background:#eef3eb;border-radius:20px;padding:24px;border:0}
 article:nth-child(3n+2){background:#fff0e8}
 article:nth-child(3n){background:#fff2d4}
 article p{margin-bottom:0}
 @media(max-width:850px){
  header{height:66px}.hero{display:flex;flex-direction:column;width:90%;gap:24px;padding:24px 0 30px}
  .postcard{width:100%;padding:6px;border-radius:20px;transform:none}
  .caption{font-size:12px;padding:9px 8px 4px}.ticket{font-size:10px}
  .hero .art{aspect-ratio:2.05;border-radius:16px 16px 6px 6px}
  .intro{padding:0}.intro p{font-size:15px;max-width:none;line-height:1.55}
  h1{font-size:clamp(34px,9.6vw,52px);margin:10px 0}
  .plan{margin-top:16px}.plan label{max-width:none}
  .hero .actions{margin-top:16px}.hero .start{flex:1;justify-content:center}
  .counts{grid-template-columns:repeat(3,1fr);row-gap:20px;font-size:13px}
  .counts>div{padding-left:10px}.counts>div:nth-child(4){border:0;padding:0}
  .counts strong{font-size:28px}.library{padding:24px 5%}
  #stops{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:24px}
  #stops button{padding:7px;font-size:14px;border-radius:12px}
  .lesson{padding:14px;gap:16px}#more{padding:32px 0}.tour{margin:22px 0}
  .grid{gap:12px;margin-top:18px}article{padding:18px}article p{font-size:15px}
  footer{flex-wrap:wrap}.logo svg{display:block;width:30px}header{width:92%}
 }
 @media(max-width:360px){.logo svg{display:none}.counts strong{font-size:24px}.logo{font-size:24px}button.login{font-size:14px;padding:8px}.plan select{padding-inline:5px}}
 @media(prefers-reduced-motion:reduce){.art *{animation:none}}
`+'</style>'
  root.append(dialog)
  const exams=nawMockBank((...groups)=>groups.map(s=>s.split('\n').map(()=>({}))),(...groups)=>groups).SETS
  const questions=Object.values(exams).flat().reduce((n,section)=>n+section.length,0)
  const newsCount=feed27.reduce((n,item)=>n+item.lessons.length,0)
  function populateDictionary(){
   if(!data20)return
   initWords()
   $('dictionarySize').textContent=tapBank.size.toLocaleString(locales9[language])
  }
  function showCard(){
   const [z,py,meaning,example,translation]=words[card]
   const en=[['Regular customer','He comes to our shop for coffee every day.'],['A mistaken impression','Is it just me, or are there more customers than usual today?'],['Selfish','It’s selfish to think only of yourself.']]
   const zh=['常來光顧的人','跟事實不符的感覺','只顧自己']
   $('word').textContent=z
   $('reading').textContent=py
   $('example').textContent=example
   $('meaning').textContent=t(meaning,en[card][0],zh[card])
   $('translation').textContent=t(translation,en[card][1],'')
   $('step').textContent=(card+1)+' / 3'
  }
  function draw(){
   const start=t('Bắt đầu học','Start learning','開始學習')
   const more=t('Khám phá Naw','Explore Naw','探索 Naw')
   const trial=t('Học thử','Try a lesson','試學')
   const level=t('Cấp độ đọc','Reading level','閱讀等級')
   const goals=t(['Trang chủ','Giao tiếp','Đọc tin','Thi thử'],['Home','Conversation','Read news','Mock exams'],['首頁','會話','讀新聞','模擬考'])
   const stats=[
    ['…',t('mục từ điển','dictionary entries','筆詞條')],
    [words.length,t('thẻ từ','flashcards','張單字卡')],
    [spokenIndex.size,t('câu khẩu ngữ','everyday phrases','句口語')],
    [newsCount,t('bài đọc tin','news lessons','篇新聞課文')],
    [units.length,t('bài đọc & ôn tập','reading & review units','篇閱讀與複習')],
    [questions,t('câu thi thử','mock exam questions','道模擬試題')]
   ]
   const features=t([
    ['Từ điển','Tra chữ phồn thể, xem Pinyin, Zhuyin và ví dụ trong câu.'],
    ['Hội thoại AI','Trò chuyện, luyện nói và nhờ AI sửa câu. Cần đăng nhập bằng tài khoản được cấp quyền trên trang Naw gốc.'],
    ['Đọc tin Đài Loan','Chọn độ khó từ A1 đến C2 cho cùng một bản tin.'],
    ['Thi thử TOCFL',Object.keys(exams).length+' bộ đề nghe và đọc. Bấm giờ khi làm bài, xem lại câu sai khi kết thúc.'],
    ['Khẩu ngữ','Học cách nói chuyện tự nhiên với bạn bè.'],
    ['Tiến độ cá nhân','Lưu từ mới để ôn lại và theo dõi kết quả học.']
   ],[
    ['Dictionary','Look up traditional characters, Pinyin, Zhuyin and examples.'],['AI conversation','Chat, practise speaking and ask AI to correct sentences. Requires an approved account on the original Naw site.'],['Taiwan news','Read one story at six levels from A1 to C2.'],['TOCFL','Practise timed exams and review mistakes.'],['Everyday speech','Learn how friends talk in Taiwan.'],['Progress','Save words and track your learning.']
   ],[
    ['字典','查繁體字、拼音、注音和例句。'],['AI 對話','使用已獲授權的帳戶登入 Naw 原站，與 AI 對話、練習口說，請它幫忙修改句子。'],['臺灣新聞','同一則新聞，從 A1 到 C2 自選難度。'],['模擬考','計時練習 TOCFL，複習錯題。'],['生活口語','學習朋友之間的日常說法。'],['學習紀錄','收藏生詞，追蹤學習進度。']
   ])
   const launch='<button class="start">'+start+' <span>→</span></button>'
   dialog.lang=locales9[language]
   dialog.innerHTML=`
   <header><a class="logo" href="#"><svg viewBox="0 0 44 44" width="44"><circle fill="#ff8758" cx="24" cy="14" r="11"/><path fill="#087766" d="M1 32 15 10l9 15 6-7 13 14Q21 45 1 32"/><path fill="none" stroke="#fffbf1" stroke-width="2.3" d="M1 32Q12 25 23 31T44 30"/></svg>Naw <small lang="zh-TW">華語島</small></a>

   <nav><a href="#try">${trial}</a><a href="#more">${more}</a></nav>
   <div class="actions"><select aria-label="Language · 語言" id="language"><option value="0">Tiếng Việt</option><option value="4">繁體中文</option><option value="1">English</option></select>
   <button class="login" id="login">${nawProfile.signedIn?t('Quay lại','Back','返回'):t('Đăng nhập','Sign in','登入')} ↗</button></div></header>
   <main><section class="hero"><div class="postcard"><div class="art"><img src="images/naw-coast.webp" alt="">
   <svg aria-hidden="true" viewBox="0 0 540 360" preserveAspectRatio="xMidYMid slice">
    <defs>
     <clipPath id="rail"><path d="M0 190H160L150 215H0Z"/></clipPath>
     <g id="car"><rect width="25" height="7" rx="1.5" fill="#ffefbb"/><path stroke="#c84627" stroke-width="2.4" d="M0 5.6H25"/><path stroke="#24434a" stroke-width="2.6" stroke-dasharray="3 1" d="M1 2.5H24"/></g>
     <g id="gull" fill="none" stroke="#183e43" stroke-width="1.5" stroke-linecap="round"><path class="wing" d="M0 0Q-4-5-10-4"/><path d="M0 0Q4-6 10-4"/></g>
    </defs>
    <path class="cloud" fill="#fff5d8" opacity=".85" d="M26 74q7-6 18-6c8-16 30-14 36-4q16-4 22 6l30 4Z M303 55q12-5 21-5c7-12 23-14 31-2q12-3 17 3l24 4Z"/>
    <g class="gulls"><use href="#gull" x="167" y="98"/><use href="#gull" transform="translate(150 88) scale(.65)"/></g>
    <g clip-path="url(#rail)"><path stroke="#846046" d="M0 211H155"/><g transform="translate(0 203)"><g class="train"><use href="#car"/><use href="#car" x="26"/><use href="#car" x="52"/></g></g></g>
    <g class="lamp"><path stroke="#f4ad32" stroke-width="2" d="M502 32V118"/><rect x="494" y="41" width="16" height="65" rx="3" fill="#88351b"/>
    <ellipse cx="502" cy="72" rx="31" ry="26" fill="#e3381e"/>
    <path stroke="#ffab43" fill="none" d="M502 46C470 47 470 97 502 98C534 97 534 47 502 46M502 46C489 47 489 97 502 98C515 97 515 47 502 46M472 68Q502 61 532 68M472 79Q502 72 532 79"/>
    <path fill="#ffbd43" d="M494 98h16v7h-16zM499 107h6l1 17h-8z"/></g>
   </svg></div>
   <div class="caption"><span>臺北</span><span class="line"></span><span>高雄</span><span class="ticket">NAW　/　TW</span></div></div>
   <div class="intro"><div class="tag"><i></i> ${t('ĐẢO HOA NGỮ','MANDARIN ISLAND','華語島')}</div>
   <h1>${t('Tiếng Hoa cho<br><em>đời sống Đài Loan</em>','Learn Mandarin<br><em>the Taiwan way.</em>','學華語，<br><em>走進臺灣生活。</em>')}</h1>
   <p>${t('Gọi trà sữa, đổi ca làm hay đọc thông báo ở trường. Chọn một tình huống và thử trả lời bằng tiếng Hoa.','From ordering tea to a job interview, practise everyday Mandarin and prepare for the TOCFL.','從點飲料到面試，練習臺灣人常用的說法，一步步準備華語文能力測驗。')}</p>
   <div class="plan"><label>${t('Mục tiêu','Goal','目標')}<select id="goal">${['','talk','read','exam'].map((v,i)=>'<option value="'+v+'">'+goals[i]+'</option>').join('')}</select></label>
   <label>${level}<select id="rank"><option value="">${t('Để sau','Later','稍後選擇')}</option>${lvl27.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')}</select></label></div>
   <div class="actions">${launch}<button id="playRide" class="login">▷ ${t('Chơi thử','Play','試玩')}</button><a href="#try">${trial} ↓</a></div></div></section>
   <section class="library">
    <div class="tag">華語島　/　${t('KHO HỌC LIỆU','LEARNING LIBRARY','學習資源')}</div>
    <div class="counts">${stats.map(([n,label],i)=>'<div><strong '+(i?'':'id="dictionarySize"')+'>'+n+'</strong>'+label+'</div>').join('')}</div>
   </section>
   <section id="try">
   <div id="stops">${lessons.map((row,i)=>'<button>'+t(row[0],other[i][0][0],other[i][1][0])+'</button>').join('')}</div>
<div class="top"><div><div class="tag">${t('HỌC THỬ','TRY IT','試學')} <b id="count"></b></div><h2 id="topic"></h2></div><div class="controls"><button aria-label="${t('Câu trước','Previous','上一題')}" id="prev">←</button><button aria-label="${t('Câu tiếp','Next','下一題')}" id="next">→</button></div></div>
<div class="lesson"><div><div class="speech"><strong lang="zh-TW" id="han"></strong><button id="listen" aria-label="${t('Nghe phát âm','Listen','聽發音')}"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8M19 5q7 7 0 14"/></svg></button></div>
<p id="pin"></p><details id="help"><summary>${t('Xem nghĩa','Show meaning','看解釋')}</summary><p id="vi"></p></details><small role="status" id="msg"></small></div>
<div><b id="ask"></b><div id="answers"></div><div role="status" id="result"></div></div></div></section>
   <section id="more"><h2>${more}</h2>
   <div class="tour"><div>
   <svg width="100" viewBox="0 0 110 105" aria-hidden="true">
   <g fill="#183442"><circle cx="25" cy="23" r="15"/><circle cx="85" cy="23" r="15"/><rect x="17" y="12" width="76" height="62" rx="30"/><rect x="23" y="56" width="64" height="46" rx="20"/></g>
   <path stroke="#fff5d8" stroke-width="7" fill="none" d="M34 72L55 85L76 72"/><ellipse cx="55" cy="52" rx="17" ry="12" fill="#ffdfa8"/><path fill="#183442" d="M48 47Q55 44 62 47Q55 61 48 47"/>
   <g fill="white"><circle cx="35" cy="40" r="4"/><circle cx="75" cy="40" r="4"/></g>
   <path fill="#f57b49" d="M30 17Q42-9 72 8L87 23Z"/><path stroke="#ffbf48" stroke-width="5" d="M25 16L93 24"/>
   </svg>
   <div class="tag">NAW · 華語島</div>
   <h3>${t('Mỗi ngày một câu, gần Đài Loan hơn.','One phrase a day, one step closer to Taiwan.','每天一句，更貼近臺灣。')}</h3>
   <p>${t('Bấm mũi tên để xem thử ba thẻ từ cùng gấu đen Đài Loan.','Join the Taiwan black bear and use the arrows to explore three flashcards.','跟臺灣黑熊一起按箭頭，試讀三張單字卡。')}</p></div>
   <div class="phone"><b>Naw · ${t('Luyện từ','Vocabulary','單字練習')}</b>
   <div class="flash" aria-live="polite"><strong id="word" lang="zh-TW"></strong><span id="reading"></span><p id="meaning"></p><div id="example" lang="zh-TW"></div><p id="translation"></p></div>
   <div class="controls"><button id="wordPrev" aria-label="${t('Từ trước','Previous word','上一個詞')}">←</button><b id="step"></b><button id="wordNext" aria-label="${t('Từ tiếp','Next word','下一個詞')}">→</button></div>
   <div id="miniDock" inert aria-hidden="true"></div></div></div>
   <div class="grid">${features.map(([h,p],i)=>'<article><span lang="zh-TW">'+'詞說報考聊習'[i]+'</span><h3>'+h+'</h3><p>'+p+'</p></article>').join('')}</div>
   <details class="install"><summary>${t('Thêm Naw vào màn hình chính','Install Naw','加入主畫面')}</summary>
   <p>iPhone · Safari → ${t('Chia sẻ → Thêm vào Màn hình chính → Thêm.','Share → Add to Home Screen → Add.','分享 → 加入主畫面 → 新增。')}</p>
   <p>Android · Chrome → ⋮ → ${t('Thêm vào màn hình chính.','Add to Home screen.','加到主畫面。')}</p></details>
   </section></main><footer><b>Naw · 華語島</b>${launch}</footer>`
   if(data20)populateDictionary()
   else fetch20().then(()=>{
    if(!dialog.open)return
    if(data20)populateDictionary()
    else $('dictionarySize').textContent='—'
   })
   $('miniDock').innerHTML=dock21(2)
   for(const item of $('miniDock').children){item.removeAttribute('onclick');item.disabled=true}
   $('wordNext').onclick=()=>{card=(card+1)%3;showCard()}
   $('wordPrev').onclick=()=>{card=(card+2)%3;showCard()}
   showCard()
   $('language').value=language
   $('language').onchange=e=>{language=+e.target.value;change9(language);draw();$('language').focus()}
   $('playRide').onclick=()=>{stop();nawAdventure(language,()=>finish('start'))}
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
