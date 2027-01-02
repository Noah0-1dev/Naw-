const places20=[
['🏡','家','請把@放在%吧。','好，我會把@放在%。','課本/鑰匙/雨傘/外套/信封','門口/書桌上/客廳/椅子上/鞋櫃上'],
['🧋','飲料店','我要一杯@，%，外帶。','您要的是@，%，外帶。','紅茶/奶茶/綠茶/烏龍茶/檸檬茶','無糖去冰/微糖少冰/半糖去冰/全糖少冰/無糖正常冰'],
['🏪','超商','我想買@，請問可以%嗎？','買@可以%。','牛奶/便當/麵包/咖啡/餅乾','刷卡/付現/用手機付款/用點數折抵/使用禮券'],
['🎓','大學','請在%以前繳交@。','好，我會在%以前交@。','成績單/報告/申請表/作業/在學證明','週一中午/週二下午三點/週三早上九點/週四晚上/週五下午五點'],
['🚇','捷運站','我要去@，應該在哪裡%？','去@的旅客，請到服務台旁邊%。','高雄車站/美麗島站/中央公園站/巨蛋站/左營站','買票/詢問票價/查看路線圖/排隊/加值'],
['🏥','醫院','請幫我確認，我約了%的@。','是的，您掛的是%的@。','眼科/皮膚科/牙科/耳鼻喉科/內科','星期一早上/星期二下午/星期三晚上/星期四上午/星期五下午'],
['🏦','銀行','我要辦理@，請問要去%嗎？','辦理@，請到%。','開戶/換匯/轉帳/存款/提款','一號櫃檯/二號櫃檯/三號櫃檯/四號櫃檯/五號櫃檯'],
['💼','公司','請把@寄給%，別寄錯了。','好，@要寄給%。','預算表/會議紀錄/報價單/合約/排班表','林經理/陳主任/小美/王先生/劉小姐'],
['🌱','農場','今天要在%採收@。','了解，我去%採收@。','番茄/玉米/地瓜/草莓/小黃瓜','一區/二區/三區/四區/五區'],
['🏮','夜市','我想買@，一份%可以嗎？','好，@一份%。','雞排/地瓜球/臭豆腐/蚵仔煎/鹽酥雞','四十五元/五十元/六十元/六十五元/七十元'],
['🏋️','健身房','請幫我預約%的@。','好，幫您登記%的@。','瑜伽課/飛輪課/舞蹈課/重量訓練課/伸展課','週一早上/週二下午/週三中午/週四早上/週五晚上'],
['🛵','機車行','麻煩幫我檢查@，%可以取車嗎？','我們會檢查@，您可以%來取車。','輪胎/煞車/電瓶/車燈/後照鏡','中午十二點/下午兩點/下午三點半/下午四點/晚上六點']
]
let district20=0,zoom20=1,job20
function city20(){
 let s=stats20(),p=places20[district20]
 return '<h2>'+T20(4)+' · '+s.jobs.length+'/300</h2><div class="pan20" id="pan20" style="--zoom:'+zoom20+'"><div class="sky20 '+phase7()+'"></div><div class="row">'+[11,0,1].map(n=>{let i=(district20+n)%12;return '<button onclick="district20='+i+';render()"><span>'+places20[i][0]+'</span>'+places20[i][1]+'</button>'}).join('')+'</div></div>'+
 '<div class="row"><button onclick="district20=(district20+11)%12;render()">◀</button><button onclick="zoom20=zoom20===1?1.5:1;render()">＋ / −</button><button onclick="district20=(district20+1)%12;render()">▶</button></div>'+
 '<h3>'+p[0]+p[1]+' · '+s.jobs.filter(n=>Math.floor(n/25)===district20).length+'/25</h3>'+cta20(14,'startJob20()')+'<div class="filters">'+places20.map(([emoji,name],n)=>'<button class="'+(n===district20?'on':'')+'" onclick="district20='+n+';render()">'+emoji+name+'</button>').join('')+'</div>'
}
function drag20(){let el=$('pan20'),x;el.onpointerdown=e=>{x=e.clientX;};el.onpointerup=e=>{if(Math.abs(x-e.clientX)>40){el.addEventListener("click",e=>{e.preventDefault();e.stopPropagation()},{capture:true,once:true});district20=(district20+(x>e.clientX?1:11))%12;render()}}}
function startJob20(){
 let ids=mix(Array.from({length:25},(_,n)=>district20*25+n)),id=ids.find(n=>!stats20().jobs.includes(n))??ids[0]
 let [emoji,place,line,reply,a,b]=places20[district20],x=Math.floor(id%25/5),y=id%5
 a=a.split('/');b=b.split('/')
 job20={id,emoji,place,x,y,a:mix(a),b:mix(b),prompt:line.replace('@',a[x]).replace('%',b[y]),key:reply.replace('@',a[x]).replace('%',b[y]),reply,correct:[a[x],b[y]],choices:[null,null]}
 hub20(11)
}
function order20(){
 let q=job20,txt=q.reply.replace('@',q.choices[0]||'＿＿').replace('%',q.choices[1]||'＿＿')
 return '<h2>'+q.emoji+' '+q.place+'</h2><article class="prompt20">'+q.prompt+'</article><button onclick="talk(job20.prompt)">▷ '+T20(21)+'</button><p class="prompt20">'+txt+'</p>'+[q.a,q.b].map((a,k)=>'<div class="filters">'+a.map((v,j)=>'<button class="'+(q.choices[k]===v?'on':'')+'" '+(q.done?'disabled':'')+' onclick="job20.choices['+k+']=job20.'+(k?'b':'a')+'['+j+'];render()">'+v+'</button>').join('')+'</div>').join('')+
 (q.done?'<article>'+T20(q.ok?12:13)+' '+(q.paid?'+3 XP':'')+'<p>'+q.key+'</p><button onclick="talk(job20.key)">▷ '+T20(21)+'</button></article>'+cta20(q.ok?10:9,q.ok?'startJob20()':'job20.done=false;render()'):q.choices.every(Boolean)?cta20(26,'checkJob20()'):'')+btn20(4,'hub20(4)')
}
function checkJob20(){
 let q=job20,s=stats20();if(q.done)return
 q.done=true;q.ok=q.correct.every((v,j)=>q.choices[j]===v)
 if(q.ok&&!s.jobs.includes(q.id)){s.jobs.push(q.id);state.xp+=3;q.paid=true}
 event20(3,q.ok,(Date.now()-watch20)/1000);render()
}
let pad20=0,puzzle20,offlineStatus20=''
function write20(){
 let w=words[pad20]
 return '<h2>'+T20(7)+'</h2><article class="prompt20">'+w[0]+' · '+w[1]+'<p>'+zy20[pad20]+'</p>'+gloss10(pad20)+'</article><div class="row">'+[...w[0]].filter(c=>c!=='.').map(c=>'<button onclick="draw20(this.textContent)">'+c+'</button>').join('')+'</div><div class="pad20"><span id="trace20"></span><canvas id="ink20" width="640" height="640"></canvas></div><div class="row"><button onclick="draw20($(\'trace20\').textContent)">'+T20(38)+'</button><button onclick="talk(words[pad20][0])">▷ '+T20(21)+'</button><button onclick="pad20=(pad20+1)%500;render()">'+T20(10)+'</button></div><p>'+w[3]+'</p><select aria-label="'+T20(15)+'" onchange="pad20=+this.value;render()">'+words.map((v,i)=>'<option value="'+i+'" '+(i===pad20?'selected':'')+'>'+v[0]+'</option>').join('')+'</select>'
}
function draw20(c=words[pad20][0][0]){
 $('trace20').textContent=c
 let el=$('ink20'),ctx=el.getContext('2d'),p=e=>{let b=el.getBoundingClientRect();return [(e.clientX-b.left)*640/b.width,(e.clientY-b.top)*640/b.height]},d=false
 ctx.clearRect(0,0,640,640);ctx.strokeStyle='#087b70';ctx.lineWidth=17;ctx.lineCap='round';ctx.lineJoin='round'
 el.onpointerdown=e=>{d=true;el.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...p(e))}
 el.onpointermove=e=>{if(d){ctx.lineTo(...p(e));ctx.stroke()}}
 el.onpointerup=el.onpointercancel=()=>d=false
}
function newPuzzle20(){
 let j=Math.floor(Math.random()*500),txt=words[j][3],v=Array.from(txt),parts=[]
 while(v.length){let p=v.splice(0,v.length<5?v.length:2+Math.floor(Math.random()*2));parts.push(p.join(''))}
 let bank=mix(parts);if(bank.join('')===txt)bank.reverse()
 puzzle20={j,txt,bank,selection:[]};hub20(13)
}
function puzzleView20(){
 let q=puzzle20,w=words[q.j],s=q.selection
 return '<h2>'+T20(37)+'</h2><p>'+w[0]+' · '+(L20()?gloss10(q.j):w[4])+'</p><button onclick="talk(puzzle20.txt)">▷ '+T20(21)+'</button><article class="prompt20">'+(s.map(i=>q.bank[i]).join('')||'＿＿')+'</article><div class="filters">'+q.bank.map((v,i)=>'<button '+(s.includes(i)||q.done?'disabled':'')+' onclick="puzzle20.selection.push('+i+');render()">'+v+'</button>').join('')+'</div>'+
 (q.done?'<article>'+T20(q.ok?12:13)+' · '+q.txt+'</article>'+cta20(10,'newPuzzle20()'):'<div class="row"><button onclick="puzzle20.selection.pop();render()">←</button><button onclick="newPuzzle20()">'+T20(39)+'</button></div>'+(s.length===q.bank.length?cta20(26,'judgePuzzle20()'):'' ))
}
function judgePuzzle20(){
 let q=puzzle20;if(q.done)return
 q.done=true;q.ok=q.selection.map(i=>q.bank[i]).join('')===q.txt
 remember(words[q.j],q.ok);event20(2,q.ok,(Date.now()-watch20)/1000);render()
}
function goals20(){
 let s=stats20(),today=date(0),week=Math.floor((Date.parse(today)/86400000+3)/7),month=today.slice(0,7)
 return [[T20(8)+' · 5',new Set(s.events.filter(x=>x[2]&&Math.floor((Date.parse(x[0])/86400000+3)/7)===week).map(x=>x[0])).size,5,35,'w'+week],
 [month+' · '+T20(12),s.events.filter(x=>x[2]&&x[0].startsWith(month)).length,150,90,'m'+month],
 [T20(4),new Set(s.jobs.map(i=>Math.floor(i/25))).size,12,80,'city'],
 [T20(6),s.best,100,300,'top'],...[100,365].map(n=>['🔥 '+n,state.streak,n,n*3,'st'+n])]
}
function rewards20(){
 return '<h2>'+T20(8)+' · '+island.coins+' 🪙</h2>'+goals20().map(([title,n,m,c,id],j)=>'<article><div class="row"><b>'+title+'</b>'+Math.min(n,m)+'/'+m+'</div>'+meter10(Math.min(n,m),m)+'<button '+(n<m||island.claims.includes('u'+id)?'disabled':'')+' onclick="reward20('+j+')">'+(island.claims.includes('u'+id)?'✓':T20(42)+' +'+c)+'</button></article>').join('')
}
function reward20(j){let [,n,m,c,id]=goals20()[j];if(n<m||island.claims.includes('u'+id))return;island.claims.push('u'+id);island.coins+=c;save();render()}
function offline20(){return "<h2>Offline · V30</h2><p>Đã tích hợp bài học, hình ảnh và từ điển. / Learning data is embedded.</p>";
 return '<h2>'+T20(45)+'</h2><p>'+local20('Tải bài học, từ điển và ảnh về trình duyệt. Muốn thêm vào iPhone, mở trang trong Safari rồi chọn Chia sẻ → Thêm vào MH chính. Phòng nhóm và đồng bộ cần mạng.','儲存教材與圖片。iPhone 可在 Safari 點選分享，再加入主畫面。群組與同步需要網路。','Save study materials and images in this browser. On iPhone use Safari → Share → Add to Home Screen. Groups and sync require a connection.')+'</p>'+cta20(46,'install20(this)')+'<p id="offline20" role="status">'+offlineStatus20+'</p>'
}
async function install20(el){
 el.disabled=true
 try{
 if(!navigator.serviceWorker)throw Error()
 let reg=await navigator.serviceWorker.register('/sw20.js',{scope:'/'})
 await Promise.race([navigator.serviceWorker.ready,new Promise((_,bad)=>setTimeout(()=>bad(Error()),22000))])
 let ch=new MessageChannel()
 await new Promise((res,rej)=>{let handle=setTimeout(rej,45000);ch.port1.onmessage=e=>{clearTimeout(handle);e.data?res():rej()};reg.active.postMessage('cache20',[ch.port2])})
 offlineStatus20='✓ '+T20(19)
 }catch{offlineStatus20='⚠ '+local20('Trình duyệt chưa lưu được. Mở trang trực tiếp bằng Safari hoặc Chrome rồi thử lại.','無法儲存，請在 Safari 或 Chrome 重試。','Unable to save. Retry in Safari or Chrome.')}
 el.disabled=false;if($('offline20'))$('offline20').textContent=offlineStatus20
}
const quick20=['一起練習吧！','這題我不太懂。','請再說一次。','我選好了。','加油！','謝謝你的幫忙。','明天見！','恭喜過關！']
let groupCode20='',match20=null
function group20(){
 return '<h2>'+T20(49)+'</h2><div id="club20">…</div><p id="message20" role="status"></p>'
}
async function loadGroup20(op='who',payload={}){
 let el=$('club20');if(!el)return
 let fail=$('message20');fail.textContent=''
 try{
 let a=await api5(op,payload)
 if(!el.isConnected)return
 if(a.guest||op==='who'&&!a.nick){el.innerHTML='<p>'+local20('Đăng nhập và tạo biệt danh ở mục Cộng đồng để tham gia nhóm.','請先登入並設定暱稱。','Sign in and choose a nickname in the community first.')+'</p>'+btn20('ChatGPT · VI',"changeForClub20()");return}
 if(op==='who'){
 el.innerHTML='<p>'+local20('Tạo nhóm bằng mã riêng cho tối đa 8 người. Mỗi ngày một bộ 8 câu chung. Chỉ chia sẻ mã với bạn học. Thành viên thấy biệt danh và điểm.','最多八人，每天八題。請只與朋友分享代碼，成員會看到暱稱和分數。','Private groups of up to eight. Eight daily questions. Members see nicknames and scores. Share the code only with friends.')+'</p>'+btn20('＋ '+T20(49),"loadGroup20('make20')")+'<input id="join20" placeholder="ABC12345" maxlength="8">'+btn20('→ '+T20(49),"join20()")+btn20('↻ '+T20(49),"loadGroup20('mine20')");return
 }
 if(a.groups){el.innerHTML=a.groups.map(({code})=>btn20(code,"loadGroup20('team20',{to:'"+code+"'})")).join('')+btn20(11,'loadGroup20()');return}
 if(a.code)return loadGroup20('team20',{to:a.code})
 if(a.pack){match20={pack:a.pack,answers:[],day:a.day};return showMatch20()}
 if(a.players){
 groupCode20=a.team
 el.innerHTML='<p>中文 → Tiếng Việt</p><h3>'+a.team+' · '+a.players.length+'/8</h3>'+btn20('↻ '+T20(49),'refreshGroup20()')+
 (a.played?'<p>✓ '+T20(28)+' · '+a.score+'/8</p>':cta20(14,"loadGroup20('pack20',{to:groupCode20})"))+
 '<h3>'+T20(8)+'</h3>'+a.players.map((v,j)=>'<p class="row"><b>'+(j+1)+' · '+escapeText(v.nick)+'</b><span>'+v.total+' ★</span></p>').join('')+
 '<article>'+a.chat.map(x=>'<p>'+escapeText(x.nick)+' · '+quick20[x.phrase]+'</p>').join('')+'</article><div class="filters">'+quick20.map((t,j)=>'<button onclick="loadGroup20(\'say20\',{to:groupCode20,body:'+j+'})">'+t+'</button>').join('')+'</div>'+btn20(11,'loadGroup20()')+btn20(local20('Rời nhóm','離開群組','Leave group'),'leaveGroup20()')
 }
 }catch(e){fail.textContent=e.message;el.innerHTML=btn20(11,'loadGroup20()')}
}
function changeForClub20(){language20=-1;lang9=0;setup9();go('social')}
function refreshGroup20(){loadGroup20('team20',{to:groupCode20})}
function join20(){loadGroup20('join20',{to:$('join20').value.trim().toUpperCase()})}
function showMatch20(){
 let a=match20,q=a.pack[a.answers.length]
 if(!q){$('club20').innerHTML='…';return loadGroup20('score20',{to:groupCode20,body:a.day,answers:a.answers})}
 $('club20').innerHTML='<h2>'+q.zh+' · '+(1+a.answers.length)+'/8</h2>'+q.opts.map((t,j)=>btn20(escapeText(t),'match20.answers.push('+j+');showMatch20()')).join('')
}
function drills20(audio){
 if(L20()!==0&&!data20){fetch20().then(()=>{if(data20&&((mode==='v20'&&page20===0)||(mode==='home'&&lang9&&view9===2)))drills20(audio);else if(!data20&&$('error'))$('error').textContent=T20(9)});return}
 let items=L20()===0?words.map(w=>[w[3],w[4]]):data20.grammar.map(r=>[r[2],r[4]])
 let qs=mix(items).slice(0,10).map(([prompt,key])=>({prompt,key,opts:mix([key,...[...new Set(mix(items).filter(v=>v[0]!==prompt&&v[1]!==key).slice(0,15).map(v=>v[1]))].slice(0,3)]),audio,why:prompt,kind:audio?1:3}))
 const band=lang9&&band9>=2?(band9-2)>>1:selectedExamBand??(level==='C1'?2:rank27>>1)
 const pictures=window.nawPictureRound('ABC'[band],audio)
 ;[0,4,7].forEach((slot,j)=>{qs[slot]=pictures[j]})
 start20(qs,'line',0)
}
function more20(n){
 $('languages9').close()
 language20=n
 if(mode==='v20')return render()
 if(mode==='home'&&!session9&&!view9)return hub20()
 // Extra languages belong to the training room only.
 menu()
}
function reviewHub20(){
 let s=stats20(),a=s.events.filter(e=>e[0]>=date(6)),recent=a.slice(-10)
 if(!a.length)return ''
 return '<details class="term"><summary>'+T20(29)+' · '+T20(32)+' '+a.length+'</summary>'+recent.reverse().map(e=>'<p>'+e[0].slice(5)+' · '+key20(e[1])+'　'+(e[2]?'✓':'✕')+' '+e[3]+' s</p>').join('')+'</details>'
}
function leaveGroup20(){
 if(confirm(local20('Rời nhóm này?','離開此群組？','Leave this group?')))loadGroup20('leave20',{to:groupCode20})
}
function saveActive20(){
 try{if(!active20||active20.done)nawTemp().removeItem('hua-session20');else nawTemp().setItem('hua-session20',JSON.stringify(active20))}catch{}
}
function recover20(){
 try{
 let a=JSON.parse(nawTemp().getItem('hua-session20'))
 if(a&&['exam','bank','line','tower'].includes(a.t)&&a.qs[a.i]&&![a.i,a.total,a.score,a.hp,a.base,a.back,a.begin].some(v=>!Number.isSafeInteger(v))&&a.qs.every(q=>Array.isArray(q.opts)&&q.opts.includes(q.key)&&[0,1,2,3,4,5].includes(q.kind)&&(q.idx==null||Number.isInteger(q.idx))&&(!q.id||validId(q.id)))){
 active20=a
 }
 }catch{}
}
recover20()

async function flag20(id,el){if(!confirm('Báo cáo và ẩn tin nhắn này?'))return;try{await api5('report20',{id});el.parentNode.remove()}catch(e){$('netmsg').textContent=e.message}}

if(state.p10?.rank>=0)band9=state.p10.rank+2
