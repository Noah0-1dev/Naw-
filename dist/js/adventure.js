// Naw Adventure. Run the illustrated game in a sandbox, isolated from account data.
function nawAdventure(language=lang9,enterStudy){
 if(document.getElementById('nawRide'))return
 const labels=language===4?['在臺灣的一天','返回']:language===0?['Một ngày ở Đài Loan','Quay lại']:['A day in Taiwan','Back']
 const progress=state.adventure||{}
 const today=date(0)
 const initial={
  dailyIndex:Math.floor(Date.parse(today)/86400000)%6,
  dailyDone:progress.day===today,bonus:progress.bonus===true,unlocked:progress.unlocked===true,
  ai:!!nawProfile.tutor,
  language:language===4?2:language===0?0:1,
  stamps:Number.isInteger(progress.stamps)&&progress.stamps>=0&&progress.stamps<=6?progress.stamps:0,
  misses:Number.isSafeInteger(progress.misses)&&progress.misses>=0?progress.misses:0,
  sound:progress.sound!==false,listening:progress.listening===true,
  news:feed27.reduce((n,row)=>n+row.lessons.length,0)
 }
 const modal=document.createElement('dialog')
 modal.id='nawRide'
 modal.setAttribute('aria-label',labels[0])
 modal.style.cssText='position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;overflow:hidden;background:#fffaf0;border-radius:0'
 const root=document.createElement('div')
 root.style.height='100%'
 modal.append(root)
 const shadow=root.attachShadow({mode:'open'})
 shadow.innerHTML=`<style>
 :host{display:grid;grid-template-rows:auto minmax(0,1fr)}
 header{display:flex;align-items:center;gap:14px;padding:calc(5px + env(safe-area-inset-top)) 12px 5px;background:#17233f;color:#fff;font:600 14px system-ui}
 button{min-height:42px;border:0;border-radius:12px;background:#ffce55;color:#17233f;padding:0 14px;font:inherit;cursor:pointer}
 iframe{border:0;width:100%;height:100%;min-height:0}
 </style><header><button>← ${labels[1]}</button>${labels[0]}</header><iframe title="${labels[0]}" sandbox="allow-scripts"></iframe>`
 const frame=shadow.querySelector('iframe')
 const prior=document.documentElement.style.overflow
 function close(){
  window.removeEventListener('message',receive)
  window.speechSynthesis?.cancel()
  modal.close()
  modal.remove()
  document.documentElement.style.overflow=prior
 }
 function receive(event){
  if(event.source!==frame.contentWindow||!event.data)return
  const {action,stamps,misses,sound,listening}=event.data
  if(action==='stamp'){
   if(!Number.isInteger(stamps)||stamps<0||stamps>6||!Number.isSafeInteger(misses)||misses<0)return
   state.adventure={stamps,misses,sound:!!sound,listening:!!listening,
    unlocked:!!event.data.unlocked,bonus:!!event.data.bonus,day:event.data.dailyDone?today:''}
   save()
  }else if(action==='close'||action==='study'){
   close()
   if(action==='study')enterStudy?.()
  }else if(action==='ai'&&initial.ai){
   close()
   openTutor('chat')
  }else if(action==='site'){
   location.href='https://dao-hoa-ngu-v2-naw.adventurouspigeon33.chatgpt.site/'
  }
 }
 modal.oncancel=e=>{e.preventDefault();close()}
 shadow.querySelector('button').onclick=close
 window.addEventListener('message',receive)
 document.body.append(modal)
 document.documentElement.style.overflow='hidden'
 modal.showModal()
 frame.srcdoc=rideMarkup()+'<script>('+runRide.toString()+')('+JSON.stringify(initial)+')<\/script></body></html>'
}

function rideMarkup(){return `<!doctype html>
<html lang="vi"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Naw · Một ngày ở Đài Loan</title>
<style>
*{box-sizing:border-box}
:root{--ink:#17233f;--red:#d63a26;--yellow:#ffc93c;--jade:#0b7a62;--paper:#fffaf0}
html,body{margin:0;height:100%;overflow:hidden}
body{font:15px/1.5 'Be Vietnam Pro',system-ui,sans-serif;color:var(--ink);background:var(--paper)}
[lang=zh-TW]{font-family:'PingFang TC','Noto Sans TC','Microsoft JhengHei',sans-serif}
button,select{font:inherit;color:inherit;cursor:pointer;border:2.5px solid var(--ink);background:#fff;border-radius:12px;touch-action:manipulation}
button:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid #2463d6;outline-offset:2px}
h1,h2,h3,.big{font-family:Bricolage,'PingFang TC',sans-serif;line-height:1.15;margin:0}
p{margin:6px 0}
#app{position:fixed;inset:0;height:100dvh;display:flex;flex-direction:column}
#stage{position:relative;flex:1;min-height:170px;overflow:hidden;isolation:isolate}
.sky,.far,.mid,.road,#world,#fx{position:absolute;inset:0}
.sky{opacity:0;transition:opacity 1.6s}.sky.on{opacity:1}
.orb{position:absolute;width:56px;height:56px;border-radius:50%;transition:all 1.6s}
.far,.mid{top:auto;background-repeat:repeat-x;background-position-y:bottom;transition:background-position-x 1.7s cubic-bezier(.45,0,.25,1),filter 1.6s}
.far{bottom:40px;height:230px;background-size:600px 230px}
.mid{bottom:40px;height:120px;background-size:480px 120px}
.night .far,.night .mid{filter:brightness(.5) saturate(.8)}
.road{top:auto;height:44px;background:#3b4360;border-top:7px solid #cfc8b6}
.road:after{content:'';position:absolute;left:0;right:0;top:16px;height:4px;background:repeating-linear-gradient(90deg,#fff9 0 28px,transparent 28px 56px)}
.moving .road:after{animation:dash .28s linear infinite}
#world{display:flex;width:max-content;transition:transform 1.7s cubic-bezier(.45,0,.25,1);bottom:34px}
.place{position:relative;height:100%;padding-top:calc(54px + env(safe-area-inset-top));flex:none;display:flex;justify-content:center;align-items:flex-end}
.place>svg{height:min(100%,calc(100vw * .75),420px);aspect-ratio:4/3;max-width:100%;overflow:visible}
#hero{position:absolute;bottom:20px;width:var(--bw);height:calc(var(--bw)*1.14);left:var(--bx);z-index:3;border:0;background:none;padding:0;transition:left .5s}
#hero svg{width:100%;height:100%;overflow:visible}
.ride,.moving .stand{display:none}.moving .ride{display:inline}
.moving #hero{animation:bump .22s ease-in-out infinite alternate}
.wheel{transform-box:fill-box;transform-origin:center;animation:spin .35s linear infinite}
.puff{animation:puff .6s ease-out infinite;transform-box:fill-box}
.breathe{transform-origin:55px 120px;animation:breathe 1.1s ease-in-out infinite alternate}
.armL{transform-origin:32px 76px;animation:wave .7s ease-in-out infinite alternate}
.eyes{transform-origin:55px 40px;animation:blink 3.4s infinite}
.happy #hero{animation:jump .55s ease-out 3}
.sad #hero{animation:nope .3s ease-in-out 3}
.npc{transform-box:fill-box;transform-origin:50% 100%;animation:breathe 1.5s ease-in-out infinite alternate}
.happy .here .npc{animation:jump .4s ease-out 4}
.sad .here .npc{animation:nope .3s ease-in-out 3}
.talking .here .mouth{animation:talk .16s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}
.glow{transition:fill 1.6s}
.night .glow{fill:#ffe08a}
#fx{pointer-events:none;z-index:4;overflow:hidden}
.bit{position:absolute;width:9px;height:14px}
.drop{position:absolute;top:-30px;width:2px;height:22px;background:#d9edff99;animation:rain .6s linear infinite;rotate:12deg}
.spark{position:absolute;width:6px;height:6px;border-radius:50%}
.lantern{position:absolute;bottom:-150px;width:46px;min-height:104px;padding:10px 0;border-radius:23px 23px 9px 9px;background:linear-gradient(#ff7a3d,#ffd15c);box-shadow:0 0 28px 8px #ffa24566;writing-mode:vertical-rl;display:grid;place-items:center;font:700 13px/1 'PingFang TC','Noto Sans TC',sans-serif;color:#6b1508;animation:rise 13s linear infinite}
.stamp{position:absolute;right:12%;top:22%;width:138px;height:138px;border-radius:50%;border:6px double var(--red);color:var(--red);background:#fffaf0ee;display:grid;place-content:center;text-align:center;rotate:-14deg;z-index:5;animation:slam .45s cubic-bezier(.2,1.6,.4,1) both}
.stamp b{font:700 38px/1.1 serif}.stamp small{font-weight:700}
#hud{position:absolute;inset:0 0 auto;z-index:6;display:flex;gap:6px;align-items:center;padding:calc(8px + env(safe-area-inset-top)) 10px 8px}
#hud button,#hud select{height:38px;min-width:38px;padding:0 8px;font-size:14px;box-shadow:0 3px 0 var(--ink)}
#stamps{display:flex;gap:4px;margin-right:auto;background:#fffaf0ee;border:2.5px solid var(--ink);border-radius:20px;padding:4px 6px}
#stamps i{width:24px;height:24px;border-radius:50%;border:2px dashed #9a9484;font:700 14px/20px serif;text-align:center;font-style:normal;color:#9a9484}
#stamps i.got{border:2px solid var(--red);background:var(--red);color:#fff;animation:slam .5s both}
#stamps i.now{border-color:var(--ink);color:var(--ink)}
#panel{position:relative;z-index:7;background:var(--paper);border-top:4px solid var(--ink);padding:14px 14px calc(14px + env(safe-area-inset-bottom));max-height:62%;overflow:auto;flex:none}
.box{max-width:760px;margin:auto}
.row{display:flex;align-items:center;gap:10px}
.between{justify-content:space-between}
.where{font-size:13px;color:#5d6780}
.han{font-size:clamp(20px,5.6vw,30px);font-weight:700;line-height:1.4}
.pin{color:var(--jade);font-size:14px}
.round{width:44px;height:44px;border-radius:50%;flex:none;background:var(--yellow);font-size:18px}
summary{cursor:pointer;text-decoration:underline;color:#4b5874;font-size:13px;width:fit-content}
.task{font-weight:700;margin:10px 0 6px}
#line{display:flex;flex-wrap:wrap;gap:6px;min-height:54px;border-bottom:3px dashed #b9b29f;padding-bottom:6px;align-items:center}
#bank{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}
.tile{font-size:19px;min-height:46px;padding:6px 14px;box-shadow:0 4px 0 var(--ink);animation:pop .3s both}
.tile:active{translate:0 4px;box-shadow:none}
#bank .used{visibility:hidden}
.main{background:var(--red);color:#fff;font:700 18px Bricolage,'PingFang TC',sans-serif;min-height:52px;padding:10px 24px;box-shadow:0 5px 0 var(--ink);width:100%}
.main:active{translate:0 5px;box-shadow:none}
.main:disabled{background:#c9c3b4;cursor:default}
.plain{border:0;background:none;text-decoration:underline;padding:8px}
.note{border-radius:12px;padding:10px 12px;margin:8px 0}
.note.good{background:#d5efe4}.note.bad{background:#ffe0da}
.intro{text-align:center}.intro h1{font-size:clamp(30px,8vw,48px)}.intro .main{max-width:380px;margin-top:6px}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;margin:12px 0}
.stats div{background:var(--ink);color:#fff;border-radius:12px;padding:8px 4px;font-size:12px}
.stats b{display:block;font:700 22px Bricolage,sans-serif;color:var(--yellow)}
dialog{border:3px solid var(--ink);border-radius:18px;width:min(92vw,620px);max-height:86dvh;background:var(--paper);color:var(--ink);padding:18px}
dialog::backdrop{background:#0b1226aa}
article{border-top:2px solid #ddd5c0;padding:10px 0}article h3{font-size:18px}
@media(min-width:900px){
 #panel{position:absolute;right:24px;top:72px;bottom:64px;width:430px;max-height:none;height:max-content;max-height:calc(100% - 100px);border:4px solid var(--ink);border-radius:20px;box-shadow:0 10px 0 #17233f55}
 #stage{--side:470px}
 .place{padding-right:470px}
 .place>svg{height:min(80%,calc((100vw - 490px) * .75),600px)}
}
@media(max-width:899px){#panel{height:min(410px,60%)}}
@media(max-width:420px){#stamps{gap:2px;padding:3px 4px}#stamps i{width:19px;height:19px;font-size:11px;line-height:15px}#hud{gap:5px;padding-inline:6px}#hud select{max-width:62px}}
@media(max-height:620px) and (max-width:899px){#panel{max-height:66%;padding-block:8px}.tile{min-height:40px;font-size:17px}}
@keyframes dash{to{translate:-56px 0}}
@keyframes bump{to{translate:0 -4px}}
@keyframes spin{to{rotate:360deg}}
@keyframes puff{from{opacity:.9;translate:0 0;scale:.5}to{opacity:0;translate:-26px -8px;scale:1.6}}
@keyframes breathe{to{scale:1.03 .96}}
@keyframes wave{to{rotate:36deg}}
@keyframes blink{0%,92%,100%{scale:1 1}95%{scale:1 .1}}
@keyframes jump{40%{translate:0 -34px;scale:.94 1.08}80%{scale:1.08 .9}}
@keyframes nope{25%{rotate:-8deg}75%{rotate:8deg}}
@keyframes talk{to{scale:1.3 2.6}}
@keyframes rain{to{translate:-90px 110vh}}
@keyframes rise{to{transform:translate(30px,-120vh)}}
@keyframes slam{from{scale:2.6;opacity:0}}
@keyframes pop{from{scale:.5;opacity:0}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.lantern{bottom:40%}}
#app{height:100%} .intro label{display:flex;align-items:center;justify-content:center;gap:8px;margin:10px 0;min-height:42px}
.intro input{width:20px;height:20px;accent-color:#0b7a62}
#hint{padding:6px 12px;font-size:14px}
#hero{touch-action:manipulation}
</style></head><body>
<noscript>Hãy mở bằng trình duyệt có bật JavaScript.</noscript>
<div id="app">
 <div id="stage">
  <div id="skies"></div><div class="orb" id="orb"></div><div class="far" id="far"></div><div class="mid" id="mid"></div>
  <div class="road"></div><div id="world"></div><button id="hero"></button><div id="fx"></div>
  <div id="hud"></div>
 </div>
 <main id="panel"><div class="box" id="box" aria-live="polite"></div></main>
</div>
<dialog id="info"></dialog>
`}

function runRide(initial){

const $=id=>document.getElementById(id)
let lang=initial.language,pos=-1,picked=[],got=[],misses=0,sound=true,actx,state='intro',busy=false
let listening=initial.listening,bonus=initial.bonus,unlocked=initial.unlocked,dailyDone=initial.dailyDone
sound=initial.sound
got=Array.from({length:initial.stamps},(_,i)=>i)
misses=initial.misses
document.documentElement.lang=['vi','en','zh-TW'][lang]
const send=action=>parent.postMessage({action,stamps:got.length,misses,listening,sound,bonus,unlocked,dailyDone},'*')
const checkpoint=()=>send('stamp')
const t=(vi,en,zh)=>[vi,en,zh][lang]
const calm=matchMedia('(prefers-reduced-motion: reduce)')
const L=[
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
  const features=((...a)=>a)([
    ['Từ điển','Tra chữ phồn thể, xem Pinyin, Zhuyin và ví dụ trong câu.'],
    ['Hội thoại AI','Trò chuyện, luyện nói và nhờ AI sửa câu. Cần đăng nhập bằng tài khoản được cấp quyền trên trang Naw gốc.'],
    ['Đọc tin Đài Loan','Chọn độ khó từ A1 đến C2 cho cùng một bản tin.'],
    ['Thi thử TOCFL','3 bộ đề nghe và đọc. Bấm giờ khi làm bài, xem lại câu sai khi kết thúc.'],
    ['Khẩu ngữ','Học cách nói chuyện tự nhiên với bạn bè.'],
    ['Tiến độ cá nhân','Lưu từ mới để ôn lại và theo dõi kết quả học.']
   ],[
    ['Dictionary','Look up traditional characters, Pinyin, Zhuyin and examples.'],['AI conversation','Chat, practise speaking and ask AI to correct sentences. Requires an approved account on the original Naw site.'],['Taiwan news','Read one story at six levels from A1 to C2.'],['TOCFL','Practise timed exams and review mistakes.'],['Everyday speech','Learn how friends talk in Taiwan.'],['Progress','Save words and track your learning.']
   ],[
    ['字典','查繁體字、拼音、注音和例句。'],['AI 對話','使用已獲授權的帳戶登入 Naw 原站，與 AI 對話、練習口說，請它幫忙修改句子。'],['臺灣新聞','同一則新聞，從 A1 到 C2 自選難度。'],['模擬考','計時練習 TOCFL，複習錯題。'],['生活口語','學習朋友之間的日常說法。'],['學習紀錄','收藏生詞，追蹤學習進度。']
   ])


const places=[
 {time:'08:00',sign:'飲料',color:'#d63a26',seal:'茶',say:L[0][1],py:L[0][2],ok:['少糖','去冰','謝謝'],no:['全糖','少冰'],end:'。',
  name:['Quán trà sữa','Bubble tea shop','飲料店']},
 {time:'09:30',sign:'車站',color:'#0b7a62',seal:'車',ok:['我','要','去','高雄'],no:['臺北','來'],end:'。',name:['Ga tàu','Train station','車站']},
 {time:'11:00',sign:'公司',color:'#d9960b',seal:'職',ok:['下週','就','可以'],no:['還','不行'],end:'。',name:['Buổi phỏng vấn','Job interview','面試']},
 {time:'15:00',sign:'餐廳',color:'#5a4a9c',seal:'班',ok:['我','只有','下午','可以'],no:['上午','沒辦法'],end:'。',name:['Chỗ làm thêm, trời mưa','Part-time job, rainy','打工的餐廳']},
 {time:'18:30',sign:'超商',color:'#137a8c',seal:'票',ok:['不用','請幫我','印出來'],no:['掃一下','好'],end:'。',name:['Cửa hàng tiện lợi','Convenience store','便利商店']},
 {time:'20:00',sign:'學校',color:'#b03060',seal:'學',ok:['週五','去','圖書館','上課'],no:['不用','教室'],end:'。',name:['Lớp học tối','Evening class','夜間部']}
]
const N=places.length
// Each row contains a location, cue, answer tiles, distractors and VI/EN/繁體 prompts.
const second=[
 ['早餐','早','你要內用還是外帶？','Nǐ yào nèiyòng háishì wàidài?',['我','要','外帶'],['內用','不要'],
 ['Quán ăn sáng','Bạn ăn tại chỗ hay mang đi?','Bạn muốn mang đi.','外帶 là mang đi.'],
 ['Breakfast','For here or to go?','Order to go.','外帶 means to go.'],
 ['早餐店','在這裡吃還是帶走？','你想帶走，怎麼回答？','外帶就是帶走。']],
 ['診所','醫','你有帶健保卡嗎？','Nǐ yǒu dài jiànbǎokǎ ma?',['我','忘了','帶','健保卡'],['記得','有'],
 ['Phòng khám','Bạn có mang thẻ bảo hiểm y tế không?','Bạn quên mang thẻ. Hãy nói rõ bạn quên gì.','忘了帶 nghĩa là quên mang theo.'],
 ['Clinic','Did you bring your health insurance card?','Say which card you forgot to bring.','忘了帶 means forgot to bring.'],
 ['診所','健保卡帶了嗎？','說明你忘了帶哪張卡。','忘了帶就是沒記得帶來。']],
 ['租屋','家','房租包含水電費嗎？','Fángzū bāohán shuǐdiànfèi ma?',['水電費','要','另外','付'],['不用','包含'],
 ['Nhà thuê','Tiền thuê đã bao gồm điện nước chưa?','Giải thích rằng điện nước phải trả riêng.','另外付 là trả riêng.'],
 ['Rental','Are utilities included in the rent?','Explain that utilities cost extra.','另外付 means pay separately.'],
 ['租屋處','租金裡有算水電嗎？','說明水電費需另付。','另外付表示沒算在租金裡。']],
 ['餐廳','辣','這碗麵要加辣嗎？','Zhè wǎn miàn yào jiā là ma?',['請','不要','加辣'],['多','要'],
 ['Quán mì','Bạn có muốn thêm ớt vào tô mì này không?','Nhờ quán đừng cho ớt.','不要加辣 là đừng thêm cay.'],
 ['Noodle shop','Would you like chili in your noodles?','Politely ask for no chili.','不要加辣 means no added chili.'],
 ['麵店','麵裡要放辣椒嗎？','請店員別放辣椒。','不要加辣就是不放辣椒。']],
 ['夜市','市','這件衣服八百塊。','Zhè jiàn yīfu bābǎi kuài.',['可以','便宜','一點','嗎'],['貴','不要'],
 ['Chợ đêm','Áo này 800 Đài tệ.','Hỏi người bán có thể giảm giá chút không.','便宜一點 nghĩa là rẻ hơn một chút.'],
 ['Night market','This shirt is NT$800.','Ask for a small discount.','便宜一點 means a little cheaper.'],
 ['夜市','衣服一件八百元。','試著跟老闆殺價。','便宜一點就是少算一些。']],
 ['書店','書','你在找什麼書？','Nǐ zài zhǎo shénme shū?',['我','在找','華語','課本'],['賣','英文'],
 ['Hiệu sách','Bạn đang tìm sách gì?','Bạn đang tìm giáo trình tiếng Hoa.','華語課本 là giáo trình tiếng Hoa.'],
 ['Bookshop','What book are you looking for?','Ask for a Mandarin textbook.','華語課本 means Mandarin textbook.'],
 ['書店','你想找哪一種書？','說明你正在找中文教材。','華語課本是學華語的教材。']]
]
const firstRoute={places:places.slice(),lessons:L.slice(),other:other.slice()}
function setRoute(){
 for(let i=0;i<N;i++){
  if(!bonus){places[i]=firstRoute.places[i];L[i]=firstRoute.lessons[i];other[i]=firstRoute.other[i];continue}
  const [sign,seal,z,py,ok,no,vi,en,zh]=second[i]
  places[i]={...firstRoute.places[i],sign,seal,ok,no,name:[vi[0],en[0],zh[0]],end:i===4?'？':'。'}
  L[i]=[vi[0],z,py,vi[1],vi[2],'','',vi[3],'',0]
  other[i]=[en,zh]
 }
}
setRoute()

/* ---------- vẽ ---------- */
const url=svg=>'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")'
const farSvg=(()=>{let tower='';for(let i=0;i<8;i++){const y=160-i*15;tower+=`<path fill="#3f8f8a" d="M${288} ${y}L${283} ${y-15}H${321}L${316} ${y}Z"/>`}
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 230" width="600" height="230"><path fill="#86b9ad" d="M0 230V150Q70 80 150 140T320 120Q400 70 470 130T600 150V230Z"/>${tower}<path fill="#3f8f8a" d="M286 160H318V230H286ZM299 20H305V55H299Z"/><path fill="#5f9f93" d="M0 230V190Q90 150 180 190T380 185Q500 150 600 190V230Z"/></svg>`})()
const midSvg=(()=>{let s='';const c=['#e8a07a','#f0d9a6','#9fc4bd','#d98a8a','#b9b4d6','#e6c27e'];let x=0;[62,96,74,108,66,90].forEach((h,i)=>{s+=`<path fill="${c[i]}" d="M${x} ${120-h}h76v${h}h-76z"/><path fill="#17233f" opacity=".25" d="M${x} ${120-h}h76v7h-76z"/>`;for(let y=132-h;y<104;y+=22)for(let k=0;k<3;k++)s+=`<path fill="#fff6cf" d="M${x+10+k*22} ${y}h12v12h-12z"/>`;x+=80});return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 120" width="480" height="120">${s}</svg>`})()

function npc(i){
 const [fur,face,cloth,ears]=[['#e29a4a','#fff1d6','#2c8c6e','point'],['#d9b25f','#fff4d8','#24478f','round'],['#8a6a52','#f0dcc0','#3c3f55','tuft'],['#9a8f86','#f7e3d2','#c9501f','big'],['#f4f1ee','#ffffff','#0e8a63','long'],['#6f8f5a','#eef3d8','#8a3d6b','none']][i]
 const ear={point:`<path fill="${fur}" d="M-34-70L-28-108L-6-84ZM34-70L28-108L6-84Z"/>`,round:`<g fill="${fur}"><circle cx="-26" cy="-84" r="13"/><circle cx="26" cy="-84" r="13"/></g>`,tuft:`<path fill="${fur}" d="M-36-66L-34-106L-8-86ZM36-66L34-106L8-86Z"/>`,big:`<g fill="${fur}"><circle cx="-36" cy="-62" r="15"/><circle cx="36" cy="-62" r="15"/></g>`,long:`<g fill="${fur}" stroke="#d8cfc8"><ellipse cx="-15" cy="-108" rx="10" ry="30"/><ellipse cx="15" cy="-108" rx="10" ry="30"/></g>`,none:''}[ears]
 const extra=i===2?'<g fill="none" stroke="#17233f" stroke-width="3"><circle cx="-14" cy="-60" r="11"/><circle cx="14" cy="-60" r="11"/><path d="M-3-60h6"/></g>':i===1?'<path fill="#24478f" d="M-30-82Q-28-104 0-104T30-82Z"/><path fill="#17233f" d="M-34-85h68v8h-68z"/><circle cx="0" cy="-93" r="5" fill="#ffc93c"/>':i===5?'<path fill="#17233f" d="M0-108L42-93L0-79L-42-93Z"/><path stroke="#ffc93c" stroke-width="3" d="M0-93L32-86V-64"/>':''
 return `<g class="npc"><path fill="${cloth}" d="M-36 22V-18Q-34-34 0-34T36-18V22Z"/><path fill="#fff" d="M-12-34L0-16L12-34Z"/>${ear}<ellipse cx="0" cy="-58" rx="39" ry="35" fill="${fur}"/><ellipse cx="0" cy="-46" rx="25" ry="20" fill="${face}"/><g fill="#17233f"><circle cx="-14" cy="-61" r="4.5"/><circle cx="14" cy="-61" r="4.5"/><path d="M-5-52Q0-56 5-52Q0-45-5-52Z"/></g><ellipse class="mouth" cx="0" cy="-39" rx="6" ry="2" fill="#8c2f22"/>${extra}</g>`
}
const word=(x,y,s,size,fill='#fff',extra='')=>`<text x="${x}" y="${y}" font-family="PingFang TC,Noto Sans TC,sans-serif" font-weight="700" font-size="${size}" text-anchor="middle" fill="${fill}" ${extra}>${s}</text>`
const lamp=(x,y)=>`<g transform="translate(${x} ${y})"><path stroke="#17233f" d="M0-14V0"/><ellipse cy="14" rx="15" ry="14" fill="#e3462e"/><path stroke="#ffc93c" stroke-width="4" d="M-8 0H8M-8 28H8"/></g>`
function shop(i){
 const p=places[i],wall=['#fbe3b0','#d5e6df','#dbe4f3','#f3d3c4','#e4f2f0','#eaddd6'][i]
 let front=''
 if(i===0)front=`<g stroke="#17233f" stroke-width="3">${[0,1,2].map(k=>`<path fill="#f6e3c3" d="M${322+k*22} 186h17l-3 30h-11z"/><path stroke="${p.color}" d="M${331+k*22} 188l5-16"/>`).join('')}</g>`
 if(i===1)front=`<circle cx="346" cy="128" r="24" fill="#fff" stroke="#17233f" stroke-width="4"/><path stroke="#17233f" stroke-width="3" fill="none" d="M346 114v14l10 7"/><rect x="306" y="168" width="78" height="42" rx="5" fill="#17233f"/>${word(345,186,'高雄 10:05',12,'#ffc93c')}${word(345,202,'臺北 10:20',12,'#fff')}`
 if(i===2)front=`<path fill="#2c8c6e" d="M340 150q-22-6-16-30q20 2 18 26q4-34 28-36q4 30-24 40q24-6 30 12q-22 14-34-6z"/><path fill="#b6633c" d="M328 168h36l-6 46h-24z"/>`
 if(i===3)front=`<g fill="#fff" stroke="#17233f" stroke-width="3"><path d="M318 196h64q-6 20-32 20t-32-20z"/></g><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" d="M336 186q-8-10 0-20M356 186q-8-10 0-20"/>`
 if(i===4)front=`<g stroke="#17233f" stroke-width="3"><rect x="314" y="130" width="70" height="88" rx="6" fill="#fff"/>${[150,175,200].map(y=>`<path d="M314 ${y}h70"/>`).join('')}</g>${[0,1,2,3].map(k=>`<rect x="${320+k*15}" y="136" width="11" height="12" fill="#d63a26"/><rect x="${320+k*15}" y="160" width="11" height="13" fill="#ffc93c"/><rect x="${320+k*15}" y="185" width="11" height="13" fill="#0b7a62"/>`).join('')}`
 if(bonus&&i!==3)front=`<rect x="300" y="116" width="78" height="76" rx="9" fill="#fff8df" stroke="#17233f" stroke-width="4"/>${word(339,167,['蛋','✚','租','','衣','書'][i],38,p.color)}`
 else if(i===5)front=`<rect x="300" y="118" width="90" height="62" rx="4" fill="#25594a" stroke="#8a5a36" stroke-width="6"/>${word(345,145,'週五',16)}${word(345,167,'→圖書館',14,'#ffe08a')}`
 const awning=[0,1,2,3,4,5,6,7].map(k=>`<path fill="${k%2?'#fff6e4':p.color}" d="M${118+k*35.5} 74h35.5v24q-17.7 18-35.5 0z"/>`).join('')
 return `<svg viewBox="-6 0 418 300" aria-hidden="true">
 <rect x="122" y="30" width="276" height="270" rx="8" fill="${wall}" stroke="#17233f" stroke-width="4"/>
 <g class="glow" fill="#bfe0ea"><rect x="140" y="104" width="248" height="118" rx="6"/></g>
 <rect x="184" y="22" width="152" height="46" rx="8" fill="${p.color}" stroke="#17233f" stroke-width="4"/>${word(260,56,p.sign,32,'#fff','letter-spacing="8"')}
 <g transform="translate(233 205)">${npc(i)}</g>${front}${awning}
 <path fill="#a9683e" stroke="#17233f" stroke-width="4" d="M132 216H392V228H132Z"/><path fill="${p.color}" stroke="#17233f" stroke-width="4" d="M140 228H384V300H140Z"/>
 <g stroke="#fff" stroke-opacity=".4" stroke-width="3">${[181,221,261,301,341].map(x=>`<path d="M${x} 232v64"/>`).join('')}</g>
 ${lamp(128,100)}${lamp(390,100)}</svg>`
}
const finaleSvg=`<svg viewBox="0 0 400 300" aria-hidden="true"><path fill="#1d5560" d="M0 300V240Q100 190 200 235T400 225V300Z"/><g fill="#2c7d86">${[0,1,2,3,4,5,6,7].map(i=>{const y=250-i*25;return `<path d="M182 ${y}L174 ${y-25}H226L218 ${y}Z"/>`}).join('')}<path d="M180 250h40v50h-40zM197 14h6v40h-6z"/></g><g fill="#ffe08a">${[0,1,2,3,4,5,6,7].map(i=>`<path d="M186 ${232-i*25}h7v8h-7zM207 ${232-i*25}h7v8h-7z"/>`).join('')}</g></svg>`

const bear=`<svg viewBox="0 0 110 125" aria-hidden="true">
<g class="ride"><circle class="puff" cx="-6" cy="108" r="8" fill="#fff"/></g>
<g class="breathe">
<g class="stand" fill="#1b3441"><ellipse cx="36" cy="112" rx="15" ry="11"/><ellipse cx="74" cy="112" rx="15" ry="11"/></g>
<g class="armL"><rect x="12" y="70" width="22" height="34" rx="11" fill="#1b3441" transform="rotate(25 30 76)"/></g>
<rect x="76" y="70" width="22" height="34" rx="11" fill="#1b3441" transform="rotate(-25 80 76)"/>
<g fill="#1b3441"><rect x="25" y="60" width="60" height="50" rx="24"/><circle cx="25" cy="23" r="15"/><circle cx="85" cy="23" r="15"/><rect x="17" y="12" width="76" height="62" rx="30"/></g>
<path stroke="#fff5d8" stroke-width="7" fill="none" stroke-linecap="round" d="M37 79L55 91L73 79"/><ellipse cx="55" cy="54" rx="18" ry="13" fill="#ffdfa8"/><path fill="#1b3441" d="M48 49Q55 45 62 49Q55 61 48 49"/><ellipse cx="55" cy="62" rx="5" ry="1.6" fill="#8c2f22"/>
<g class="eyes"><circle cx="35" cy="40" r="7" fill="#fff"/><circle cx="75" cy="40" r="7" fill="#fff"/><circle cx="37" cy="41" r="4" fill="#101c2b"/><circle cx="77" cy="41" r="4" fill="#101c2b"/></g>
<path fill="#f57b49" stroke="#17233f" stroke-width="3" d="M22 25Q22-6 55-6T88 25Z"/><path stroke="#fff5d8" stroke-width="5" d="M24 17H86"/></g>
<g class="ride"><path fill="#e4492f" stroke="#17233f" stroke-width="4" d="M2 112Q0 84 30 86L48 102H76L86 66L98 66L112 112Z"/><path fill="#17233f" d="M4 84h34v9H8z"/><path stroke="#17233f" stroke-width="6" stroke-linecap="round" d="M92 66L82 58"/><circle cx="108" cy="80" r="6" fill="#ffe08a" stroke="#17233f" stroke-width="3"/>
<g class="wheel"><circle cx="22" cy="116" r="15" fill="#17233f"/><path stroke="#cfd6e4" stroke-width="4" d="M12 116h20M22 106v20"/></g><g class="wheel"><circle cx="96" cy="116" r="15" fill="#17233f"/><path stroke="#cfd6e4" stroke-width="4" d="M86 116h20M96 106v20"/></g></g></svg>`

/* ---------- âm thanh ---------- */
function tone(notes,type='triangle',vol=.15){
 if(!sound)return
 try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume()
  for(const [from,to,at,len] of notes){const o=actx.createOscillator(),g=actx.createGain(),s=actx.currentTime+at
   o.type=type;o.frequency.setValueAtTime(from,s);o.frequency.exponentialRampToValueAtTime(to,s+len)
   g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(vol,s+.01);g.gain.exponentialRampToValueAtTime(.0001,s+len)
   o.connect(g).connect(actx.destination);o.start(s);o.stop(s+len+.02)}
 }catch{}
}
const sfx={
 tap:i=>tone([[420+i*70,520+i*70,0,.09]]),
 drive:()=>tone(Array.from({length:14},(_,i)=>[85+i*5,55+i*4,i*.11,.09]),'sawtooth',.06),
 yes:()=>tone([[523,523,0,.14],[659,659,.1,.14],[784,784,.2,.14],[1047,1047,.3,.4]]),
 no:()=>tone([[220,140,0,.2],[180,100,.2,.25]],'square',.05),
 stamp:()=>tone([[180,45,0,.22]],'sine',.4),
 boom:()=>tone([[900,90,0,.5],[600,70,.07,.45]],'sawtooth',.05)
}
function speak(text,who){
 if(!window.speechSynthesis)return false
 speechSynthesis.cancel()
 const u=new SpeechSynthesisUtterance(text);u.lang='zh-TW';u.rate=.88;u.pitch=who==='bear'?1.5:1
 u.onstart=()=>$('app').classList.add('talking');u.onend=u.onerror=()=>$('app').classList.remove('talking')
 speechSynthesis.speak(u);return true
}

/* ---------- thế giới ---------- */
const skies=[['#ffd9a8','#fff1d2'],['#9fd8ee','#e9f8f4'],['#63c0ee','#d4f1fb'],['#7d8fa8','#c3cfd8'],['#f08a62','#ffd592'],['#1e2a5c','#63498a'],['#070d2a','#1d2f66']]
$('skies').innerHTML=skies.map(([a,b])=>`<div class="sky" style="background:linear-gradient(${a},${b})"></div>`).join('')
$('far').style.backgroundImage=url(farSvg);$('mid').style.backgroundImage=url(midSvg)
$('world').innerHTML=places.map((p,i)=>'<div class="place">'+shop(i)+'</div>').join('')+'<div class="place">'+finaleSvg+'</div>'
$('hero').innerHTML=bear

let W=0
function layout(){
 const st=$('stage'),wide=innerWidth>=900,area=st.clientWidth-(wide?470:0)
 W=st.clientWidth
 for(const el of $('world').children)el.style.width=W+'px'
 const h=$('world').clientHeight-54
 const frame=Math.min(area,(wide?Math.min(h*.8,600):Math.min(h,420))*4/3)
 const bw=Math.max(82,frame*.27)
 st.style.setProperty('--bw',bw+'px')
 st.style.setProperty('--bx',Math.max(4,(area-frame)/2+frame*.015)+'px')
 camera()
}
function camera(){
 const i=Math.max(0,pos)
 $('world').style.transform=`translateX(${-i*W}px)`
 $('far').style.backgroundPositionX=-i*130+'px';$('mid').style.backgroundPositionX=-i*310+'px'
 ;[...$('skies').children].forEach((s,k)=>s.classList.toggle('on',k===i))
 ;[...$('world').children].forEach((s,k)=>s.classList.toggle('here',k===i))
 $('stage').classList.toggle('night',i>=5)
 const orb=$('orb');orb.style.left=8+i*11+'%';orb.style.top=[38,22,14,20,40,18,14][i]+'%'
 orb.style.background=i>=5?'#fdf3c6':'#ffd24a';orb.style.boxShadow='0 0 40px 10px '+(i>=5?'#fdf3c655':'#ffd24a66');orb.style.opacity=i===3?0:1
}
function rain(on){
 $('fx').innerHTML=on?Array.from({length:55},()=>`<i class="drop" style="left:${Math.random()*115}%;animation-delay:-${Math.random()}s"></i>`).join(''):''
}
function burst(x,y,n=40){
 if(calm.matches)return
 for(let i=0;i<n;i++){const c=document.createElement('i');c.className='bit';c.style.cssText=`left:${x}px;top:${y}px;background:${['#d63a26','#ffc93c','#0b7a62','#2463d6','#ff8758'][i%5]}`;$('fx').append(c)
  const dx=(Math.random()-.5)*320,dy=-50-Math.random()*170
  c.animate([{},{transform:`translate(${dx*.7}px,${dy}px) rotate(${dx*2}deg)`,offset:.4},{transform:`translate(${dx}px,${dy+260}px) rotate(${dx*4}deg)`,opacity:0}],{duration:1400+Math.random()*500,easing:'cubic-bezier(.2,.6,.5,1)'}).onfinish=()=>c.remove()}
}
let works
function firework(){
 if(calm.matches)return
 const x=Math.random()*$('stage').clientWidth,y=60+Math.random()*$('stage').clientHeight*.35,col=['#ffc93c','#ff6b57','#6fe3c1','#8fb8ff','#ff9ae0'][Math.random()*5|0]
 for(let i=0;i<22;i++){const d=document.createElement('i');d.className='spark';d.style.cssText=`left:${x}px;top:${y}px;background:${col};box-shadow:0 0 8px ${col}`;$('fx').append(d)
  const a=i/22*Math.PI*2,r=50+Math.random()*45
  d.animate([{},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px)`,offset:.6},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r+30}px)`,opacity:0}],{duration:1100,easing:'ease-out'}).onfinish=()=>d.remove()}
 sfx.boom()
}

/* ---------- giao diện ---------- */
const line=p=>p.ok.join('').replace(/(謝謝|請幫我)/,m=>m==='謝謝'?'，謝謝':'，請幫我').replace(/^，/,'')+p.end
const info=i=>{const [title,meaning,ask,yes,no]=lang===1?other[i][0]:lang===2?other[i][1]:[L[i][0],L[i][3],L[i][4],L[i][7],L[i][8]];return{title,meaning,ask,yes,no}}
function hud(){
 $('hud').innerHTML=`<div id="stamps" aria-label="${t('Con dấu','Stamps','紀念章')}">${places.map((p,i)=>`<i lang="zh-TW" class="${got.includes(i)?'got':i===pos?'now':''}">${p.seal}</i>`).join('')}</div>
 <select id="lang" aria-label="Language"><option value="0">VI</option><option value="2">中文</option><option value="1">EN</option></select>
 <button id="mute" aria-pressed="${sound}" aria-label="${t('Âm thanh','Sound','音效')}">${sound?'🔊':'🔇'}</button>
 <button id="more" aria-label="${t('Trong Naw có gì','About Naw','關於 Naw')}">☰</button>`
 $('lang').value=lang
 $('lang').onchange=e=>{lang=+e.target.value;document.documentElement.lang=['vi','en','zh-TW'][lang];render()}
 $('mute').onclick=()=>{sound=!sound;checkpoint();if(!sound&&window.speechSynthesis)speechSynthesis.cancel();hud();sfx.yes()}
 $('more').onclick=about
}
const stats=()=>`<div class="stats">${[[(12561).toLocaleString(t('vi','en','zh-TW')),t('mục từ điển','dictionary entries','筆詞條')],[500,t('thẻ từ','flashcards','張單字卡')],[113,t('câu khẩu ngữ','everyday phrases','句口語')],[initial.news,t('bài đọc tin','news lessons','篇新聞課文')],[33,t('bài đọc & ôn tập','reading units','篇閱讀與複習')],[300,t('câu thi thử','exam questions','道模擬試題')]].map(([n,l])=>`<div><b>${n}</b>${l}</div>`).join('')}</div>`
function about(){
 const d=$('info')
 d.innerHTML=`<div class="row between"><h2>Naw · 華語島</h2><button class="round" id="x" aria-label="${t('Đóng','Close','關閉')}">✕</button></div>${stats()}
 ${features[lang].map(([h,p])=>`<article><h3>${h}</h3><p>${p}</p></article>`).join('')}
 <article><h3>${t('Thêm vào màn hình chính','Add to Home Screen','加入主畫面')}</h3><p>iPhone · Safari: ${t('Chia sẻ → Thêm vào Màn hình chính.','Share → Add to Home Screen.','分享 → 加入主畫面。')}</p><p>Android · Chrome: ⋮ → ${t('Thêm vào màn hình chính.','Add to Home screen.','加到主畫面。')}</p></article>
 <p><button class="main" id="go2">${t('Bắt đầu học','Start learning','開始學習')}</button></p><p><button class="plain" id="site">${t('Mở Naw gốc','Open the Naw site','開啟主站')} ↗</button></p>`
 d.showModal();$('x').onclick=()=>d.close();$('go2').onclick=()=>send('study');$('site').onclick=()=>send('site')
}
function render(){
 hud()
 const box=$('box');$('panel').scrollTop=0
 if(state==='intro'){
  box.innerHTML=`<div class="intro"><h1>${t('Một ngày ở Đài Loan','A day in Taiwan','在臺灣的一天')}</h1><p>${t('Cùng gấu chạy xe máy qua 6 địa điểm. Ghép câu tiếng Hoa để lấy đủ 6 con dấu.','Ride with the bear to 6 places. Build Mandarin sentences and collect 6 stamps.','跟小熊騎車走訪六個地方，拼出句子，集滿六個紀念章。')}</p><b>${t('Hôm nay','Today','今日任務')} · ${places[initial.dailyIndex].name[lang]} ${dailyDone?'✓':'☆'}</b><label><input type="checkbox"  id="ear" ${listening?'checked':''}>${t('Nghe trước, ẩn chữ','Listen first, hide text','先聽再看')}</label>
  <button class="main" id="go">${got.length===N?t('Xem kết quả','Results','看成績'):got.length?t('Tiếp tục','Resume','繼續')+' · '+got.length+'/'+N:t('Lên xe!','Hop on!','出發！')}</button><div><button class="plain" id="skip">${t('Vào học luôn','Skip to the app','直接開始學習')}</button></div></div>`
  $('ear').onchange=e=>{listening=e.target.checked;checkpoint()}
  $('go').onclick=()=>{sfx.tap(0);travel(got.length)};$('skip').onclick=()=>send('study');return
 }
 if(state==='drive'){box.innerHTML=`<div class="intro"><h2>${places[pos].time}</h2><p>${t('Đang đến: ','Heading to: ','前往：')}${places[pos].name[lang]}</p></div>`;return}
 if(state==='end')return finale()
 const p=places[pos],x=info(pos),done=state==='done'
 box.innerHTML=`<div class="row between"><div><div class="where">${p.time}, ${p.name[lang]}</div><div id="transcript" ${listening&&!done?'hidden':''}><div class="han" lang="zh-TW">${L[pos][1]}</div><div class="pin">${L[pos][2]}</div></div>
 ${listening&&!done?'<button id="hint">'+t('Hiện chữ & Pinyin','Show text and Pinyin','顯示文字與拼音')+'</button>':''}</div><button class="round" id="hear" aria-label="${t('Nghe','Listen','聽')}">🔊</button></div>
 <details><summary>${t('Xem nghĩa','Show meaning','看解釋')}</summary><p>${x.meaning}</p></details><small role="status" id="warn"></small>
 ${done?`<div class="note good"><div class="han" lang="zh-TW">${line(p)}</div>${x.yes}</div><button class="main" id="go">${pos===N-1?t('Thả đèn trời','Release the lanterns','放天燈'):t('Đi tiếp','Ride on','繼續出發')}</button>`
 :`<div class="task">${x.ask}</div><div id="line" lang="zh-TW"></div><div id="fb" role="status"></div><div id="bank" lang="zh-TW"></div><button class="main" id="check">${t('Kiểm tra câu','Check sentence','檢查句子')}</button>`}`
 if($('hint'))$('hint').onclick=()=>{$('hint').hidden=true;$('transcript').hidden=false}
 $('hear').onclick=()=>{if(!speak(L[pos][1]))$('warn').textContent=t('Thiết bị chưa đọc được tiếng Hoa.','Chinese audio is unavailable.','目前無法播放語音。')}
 if(done){$('go').onclick=()=>pos===N-1?travel(N):travel(pos+1);return}
 tiles()
 $('check').onclick=check
}
let order=[]
function tiles(){
 const p=places[pos],all=[...p.ok,...p.no]
 const tile=(k,on)=>{const b=document.createElement('button');b.className='tile';b.textContent=all[k];b.onclick=on;return b}
 $('line').replaceChildren(...picked.map(k=>tile(k,()=>{picked=picked.filter(j=>j!==k);$('fb').innerHTML='';sfx.tap(0);tiles()})))
 $('bank').replaceChildren(...order.map(k=>{const b=tile(k,()=>{picked.push(k);$('fb').innerHTML='';sfx.tap(picked.length);tiles()});if(picked.includes(k)){b.className='tile used';b.disabled=true}b.style.animation='none';return b}))
 $('check').disabled=!picked.length
}
function mood(m){const a=$('app');a.classList.remove('happy','sad');void a.offsetWidth;a.classList.add(m);setTimeout(()=>a.classList.remove(m),1800)}
function check(){
 const p=places[pos],all=[...p.ok,...p.no],x=info(pos)
 const answer=picked.map(k=>all[k]).join('')
 const variants=bonus?[[],[],[],[],[],[]][pos]:[['去冰少糖謝謝'],[],[],['只有下午我可以'],[],[]][pos]
 if(answer===p.ok.join('')||variants.includes(answer)){
  got.push(pos);if(pos===initial.dailyIndex)dailyDone=true
  if(got.length===N)unlocked=true
  checkpoint();state='done';mood('happy');sfx.yes();render()
  if(sound)speak(line(p),'bear')
  const s=document.createElement('div');s.className='stamp';s.innerHTML=`<b lang="zh-TW">${p.seal}</b><small>${p.time}</small>`;$('stage').append(s)
  if(innerWidth>=900)s.style.right='44%'
  setTimeout(()=>{sfx.stamp();burst($('stage').clientWidth*(innerWidth>=900?.45:.65),$('stage').clientHeight*.4)},250)
 }else{
  misses++;checkpoint();mood('sad');sfx.no()
  const first=p.ok[0]
  $('fb').innerHTML=`<div class="note bad">${t('Chưa đúng. Câu bắt đầu bằng ','Not yet. It starts with ','還不對。開頭是 ')}<b lang="zh-TW">${first}</b>${t('. Chạm vào ô để gỡ ra.','. Tap a tile to remove it.','。點詞塊可以拿掉。')}</div>`
  $('check').scrollIntoView({block:'nearest'})
 }
}
function travel(to){
 if(busy)return
 busy=true;document.querySelector('.stamp')?.remove();rain(false);if(window.speechSynthesis)speechSynthesis.cancel()
 pos=to;picked=[];state=to===N?'end':'drive'
 if(to<N){order=[...places[to].ok,...places[to].no].map((_,k)=>k).sort(()=>Math.random()-.5)}
 $('stage').classList.add('moving');sfx.drive();camera();layout()
 if(state==='drive')render();else hud()
 setTimeout(()=>{
  busy=false;$('stage').classList.remove('moving')
  if(to<N){state='talk';render();layout();rain(to===3);if(sound)speak(L[to][1])}
  else{render();layout()}
 },calm.matches?50:1750)
}
function finale(){
 const stars=misses===0?3:misses<=3?2:1
 $('box').innerHTML=`<div class="intro"><h2>${t('Bạn đã đi hết một ngày!','You made it through the day!','一天走完了！')}</h2><div class="big" style="font-size:34px;color:#d9960b" aria-label="${stars}/3">${'★'.repeat(stars)+'☆'.repeat(3-stars)}</div><p>${t(`6 con dấu, ${misses} lần ghép sai.`,`6 stamps, ${misses} wrong tries.`,`六個紀念章，答錯 ${misses} 次。`)}</p><button class="main" id="newRoute">${bonus?t('Về hành trình đầu','First route','第一條路線'):t('Mở hành trình 2 · Chợ đêm','Route 2 · Night market','第二條路線 · 夜市')} →</button>
 ${initial.ai?'<button class="plain" id="chat">'+t('Hội thoại AI','Chat with AI','AI 對話')+'</button>':''}
 <button class="plain" id="start">${t('Học tiếp trong Naw','Keep learning in Naw','到 Naw 繼續學')}</button><div><button class="plain" id="again">${t('Chơi lại','Play again','再玩一次')}</button><button class="plain" id="what">${t('Trong Naw có gì','What is in Naw','Naw 有什麼')}</button></div></div>${stats()}`
 $('start').onclick=()=>send('study');$('what').onclick=about
 if(initial.ai)$('chat').onclick=()=>send('ai')
 $('newRoute').onclick=()=>{
  if(!unlocked||busy)return
  bonus=!bonus;setRoute()
  $('world').innerHTML=places.map((p,i)=>'<div class="place">'+shop(i)+'</div>').join('')+'<div class="place">'+finaleSvg+'</div>'
  $('again').onclick()
 }
 $('again').onclick=()=>{clearInterval(works);got=[];misses=0;checkpoint();$('fx').innerHTML='';travel(0)}
 $('fx').innerHTML=places.map((p,i)=>`<div class="lantern" lang="zh-TW" style="left:${4+i*(innerWidth>=900?9:16)}%;animation-delay:-${(i*5.3)%13}s">${p.ok.join('')}</div>`).join('')
 clearInterval(works);works=setInterval(firework,1100);firework();sfx.yes()
}
$('hero').setAttribute('aria-label','Naw bear')
$('hero').onclick=()=>{sfx.tap(4);mood('happy');speak(['加油！','你很棒！','我們走吧！'][Math.random()*3|0],'bear')}
addEventListener('resize',layout)
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('info').open)send('close')})
render();layout()
document.fonts.ready.then(layout)

}
