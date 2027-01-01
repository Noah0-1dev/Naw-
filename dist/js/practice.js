// Điều hướng, ôn cách quãng và từ điển
let S={},timer=null,runGame=null,examState=null,cur,filter=0,lastCard='',batch=[],marked=[],pageSize=30
try{S=JSON.parse(nawStore().getItem('tv')||'{}')||{}}catch{}
function storeProgress(){try{nawStore().setItem('tv',JSON.stringify(S))}catch{persist=false}}
const navItems=[['home','Trang chủ','M3 10L12 3L21 10V21H15V14H9V21H3Z'],['mapView','Khám phá','M12 22S4 14 4 9A8 8 0 1 1 20 9Q20 14 12 22M15 9A3 3 0 1 1 9 9A3 3 0 1 1 15 9'],['learn','Học tập','M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20'],['testMenu','Phòng thi','M5 5H19V21H5ZM9 3H15V7H9ZM8 12H16M8 16H14'],['extras','Cá nhân','M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7M4 21Q4 14 12 14T20 21Z']]
const lineIcon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`
function menu(){
 const active=mode==='home'?'home':['testMenu','report','goal','testRun'].includes(mode)?'testMenu':['extras','transfer','market','awards','insights','social','roomView','duelView','sources'].includes(mode)?'extras':['journal8','build8','stamp8','mapView','studyZone','garden','rewardView'].includes(mode)||mode==='practice'&&['boss','story','voyage'].includes(session)?'mapView':'learn'
 $('dock').innerHTML=dock21(navItems.findIndex(x=>x[0]===active))
 $('dock').hidden=['race','testRun'].includes(mode)
 $('tools').hidden=mode==='practice'&&session==='voyage'||!['quiz','practice','setupMenu','match','cards','spaced','lexicon','raceIntro','previewUnit'].includes(mode)
 $('dir').hidden=!['match','cards','setupMenu'].includes(mode)
 $('theme').innerHTML=lineIcon(document.body.classList.contains('night')?'M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12':'M20 15A9 9 0 0 1 9 3A9 9 0 1 0 20 15Z')
}
function navigate(m){
 if((mode==='race'||mode==='testRun')&&!confirm('Thoát lượt đang chơi? Kết quả lượt này sẽ không được lưu.'))return
 if(m==='home')return leave()
 if(m==='spaced')cur=null;if(m==='mapView')at=profile10().rank>=0?profile10().rank:level==='B2'?3:level==='C1'?4:Math.min(5,island.stage)
 go(m)
}
function remember(w,ok){
 stamp11(words.indexOf(w));save()
 const prev=S[w[0]]
 if(ok&&prev?.n&&prev.t>Date.now())return
 const n=ok?(prev?.n||0)+1:0
 S[w[0]]={n,t:Date.now()+(ok?[1,3,7,14,30][Math.min(n,5)-1]*86400000:60000)}
 storeProgress()
}
function due(pool=words){return pool.filter(w=>S[w[0]]?.t<=Date.now()).sort((a,b)=>S[a[0]].t-S[b[0]].t)}
function bucket(){
 return '<div class="filters">'+decks.map((name,j)=>`<button class="${filter===j?'on':''}" onclick="filter=${j};cur=null;render()">${name}</button>`).join('')+'</div>'
}
function spaced(){
 const p=pools[filter],ready=due(p),fresh=p.filter(w=>!S[w[0]])
 cur=cur||ready[0]||fresh[0]
 const head=bar('Ôn cách quãng')+bucket()+'<p>Thẻ nhớ đúng được hẹn lại sau 1, 3, 7, 14 rồi 30 ngày.</p>'+`<p>${p.length-fresh.length}/${p.length} đã xem · ${ready.length} đến hạn · ${fresh.length} từ mới</p>`
 if(!cur)return head+'<article>Đã ôn xong gói này. Lượt kế tiếp lúc '+new Date(Math.min(...p.map(w=>S[w[0]].t))).toLocaleString('vi-VN')+'</article><button class="next" onclick="cur=null;render()">Kiểm tra lại</button>'
 sound=cur[0];let days=[1,3,7,14,30][Math.min(S[cur[0]]?.n||0,4)]
 return head+`<div class="study"><span class="label">${S[cur[0]]?'ÔN LẠI':'TỪ MỚI'}</span><h2 lang="zh-TW">${cur[0]}</h2><em>${cur[1]}</em><button onclick="talk(cur[0])">▶ Nghe từ</button><p id="error"></p><button class="next" onclick="this.hidden=true;$('reveal').hidden=false">Xem nghĩa</button>
 <div id="reveal" hidden><h3>${cur[2]}</h3><div lang="zh-TW">${cur[3]}</div><p>${cur[4]}</p><button onclick="talk(cur[3])">▶ Nghe câu</button><div class="row intro"><button onclick="rate(0)">Chưa nhớ · 1 phút</button><button class="on" onclick="rate(1)">Đã nhớ · ${days} ngày</button></div></div></div>`
}
function rate(ok){remember(cur,ok);cur=null;render();window.scrollTo(0,0)}
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s'’.-]/g,'').replaceAll('đ','d')
function lexicon(){return bar('Từ điển · '+words.length+' mục')+'<input id="query" aria-label="Tra từ" placeholder="Chữ Hán, Pinyin hoặc nghĩa tiếng Việt" oninput="pageSize=30;searchWords()"><div id="results"></div>'}
function searchWords(){
 let key=norm($('query').value),found=words.filter(w=>w.slice(0,3).some(s=>norm(s).includes(key)))
 $('results').innerHTML='<p id="error"></p><p>'+found.length+' kết quả</p>'+found.slice(0,pageSize).map(w=>{
 let j=words.indexOf(w)
 return `<details><summary><b lang="zh-TW">${w[0]}</b> <em>${w[1]} · ${zy20[j]}</em> ${w[2]}</summary><p>${w[3]}<br>${w[4]}</p><button onclick="talk(words[${j}][0])">▶ Từ</button> <button onclick="talk(words[${j}][3])">▶ Câu</button> <button onclick="remember(words[${j}],false);this.textContent='Đã hẹn ôn sau 1 phút'">Hẹn ôn</button></details>`
 }).join('')+(found.length>pageSize?'<button class="next" onclick="pageSize+=30;searchWords()">Xem thêm</button>':'')
}
function make(w,type){
 const j=words.indexOf(w),audio=type==='audio',side=audio||type==='meaning'?2:0,group=j>=360?topics11[ranges11.findIndex(n=>n>j)-1]:j>=300?new8[Math.floor((j-300)/10)]:j>=240?groups[Math.floor((j-240)/10)]:j<144?words.slice(0,144):pools[pools[4].includes(w)?4:5]
 const prompt={audio:'Nghe và chọn nghĩa của từ',meaning:w[0]+'<em>'+w[1]+'</em>',han:w[2],fill:w[0].split('...').filter(Boolean).reduce((s,a)=>s.replaceAll(a,' ＿＿ '),w[3])}
 let pool
 if(type==='fill'){
  const kind=wordClasses.get(w[0])
  const valid=x=>x[0]!==w[0]&&!w[3].includes(x[0])
  const related=x=>valid(x)&&wordClasses.get(x[0])===kind
  pool=mix(group.filter(related)).map(x=>x[0])
  if(pool.length<3)pool.push(...mix(words.filter(related)).map(x=>x[0]))
  if(new Set(pool).size<3)pool.push(...mix(group.filter(valid)).map(x=>x[0]))
 }else pool=mix(group.filter(x=>x!==w&&x[side]!==w[side])).map(x=>x[side])
 return {id:({audio:'a',meaning:'v',han:'h',fill:'f'})[type]+j,w,audio,side,q:prompt[type],key:w[side],opts:mix([w[side],...Array.from(new Set(pool)).slice(0,3)])}
}
function quick(type){let p=level==='Ôn tập'?words.slice(0,144):pools[level==='B2'?4:5];begin(mix(p).map(w=>make(w,type)).sort((a,b)=>rankQ11(a)-rankQ11(b)).slice(0,10))}
function raceIntro(){
 return bar('Đua từ 60 giây')+bucket()+'<article>Chọn nghĩa đúng để ghi 10 điểm. Mỗi lần đúng liên tiếp cộng thêm 2 điểm, tối đa 20 điểm mỗi câu. Sai 3 lần là hết lượt.</article><h3>Kỷ lục · '+(S._best||0)+' điểm</h3><button class="next" onclick="raceStart()">Bắt đầu đua</button>'
}
function raceStart(){runGame={end:Date.now()+60000,hp:3,total:0,combo:0,miss:[],queue:[],sum:0};raceNext();timer=setInterval(tick,200)}
function raceNext(){
 let g=runGame
 if(!g.queue.length){g.queue=mix(pools[filter]);if(g.queue.at(-1)===g.word)g.queue.reverse()}
 const w=g.queue.pop()
 g.word=w;g.options=mix([w,...mix(pools[filter].filter(x=>x!==w&&x[2]!==w[2])).slice(0,3)]);go('race');tick()
}
function race(){
 let g=runGame
 return `<div class="row"><button onclick="navigate('home')">${lang9?T9(23):'Thoát'}</button><strong id="timer"></strong><b class="danger">${'♥'.repeat(g.hp)}</b> ★ ${g.total}</div><div class="study"><span class="label">CHUỖI ${g.combo}</span><h2>${g.word[0]}</h2><em>${g.word[1]}</em></div>`+g.options.map((w,j)=>`<button class="opt" onclick="hit(${j})">${wordMeaning(w)}</button>`).join('')+'<p role="status">'+(g.message||'')+'</p>'
}
function hit(j){
 if(mode!=='race'||Date.now()>=runGame.end)return tick()
 let g=runGame,w=g.word,ok=g.options[j]===w;g.sum++
 beep(ok);record('v'+words.indexOf(w),ok)
 if(ok){let inc=10+2*Math.min(g.combo++,5);g.total+=inc;g.message='Chính xác! +'+inc}
 else{g.combo=0;g.hp--;remember(w,false);g.miss.push([w,g.options[j]]);g.message='Sai · '+w[0]+' nghĩa là '+w[2]}
 if(!ok&&state.strict)g.message+=' · Đừng để tay chạy nhanh hơn mắt!'
 if(!g.hp)return endRace()
 raceNext()
}
function endRace(){clearInterval(timer);S._best=Math.max(S._best||0,runGame.total);storeProgress();go('podium')}
function podium(){let g=runGame;return bar('Kỷ lục · '+S._best)+`<div class="center"><h2>${g.hp?'Hết giờ':'Hết mạng'}</h2><strong>${g.total} điểm</strong><p>Đúng ${g.sum-g.miss.length}/${g.sum} câu</p><button class="next" onclick="raceStart()">Đua lại</button></div>`+g.miss.map(([a,b])=>entry(b[0],false)+entry(a[0],true)).join('')}
function tick(){
 const raceMode=mode==='race'
 if(!raceMode&&mode!=='testRun')return
 const left=Math.max(0,Math.ceil(((raceMode?runGame:examState).end-Date.now())/1000))
 if(!left)return raceMode?endRace():grade()
 $('timer').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')
}
function testMenu(){return arena21()}
function short27(){
 return '<details class=pack6><summary>13 đề ngắn · 12 phút mỗi đề</summary><p>5 câu nghe và 5 câu đọc. Mỗi đoạn chỉ phát một lần khi có âm thanh. Nếu mở bản chữ dự phòng, kết quả sẽ ghi chú có hỗ trợ. 6 đề kiểm tra từ theo chủ đề. Đề luyện tự soạn, không quy đổi sang điểm CAT.</p>'+papers.map((p,j)=>{
 const score=S['_paper'+j]??(j<3&&!Object.keys(S).some(k=>k.startsWith('_paper'))?S['_'+p.band]:null)
 return `<button class="unit" onclick="beginTest(${j})"><span>${p.name}</span><small>${score==null?'Chưa thi':score+'/10'+(S['_assist'+j]?' · Có hỗ trợ':' lần trước')}</small></button>`
 }).join('')+'</details>'
}
function beginTest(j){
 let p=papers[j]
 examState={id:j,end:Date.now()+720000,items:p.rows.map(q=>({q,opts:mix(q.slice(4,8))})),index:0}
 go('testRun');timer=setInterval(tick,200);tick()
}
function testRun(){
 let e=examState,x=e.items[e.index],q=x.q
 return `<div class="row"><button onclick="navigate('home')">${lang9?T9(23):'Thoát'}</button>${q[1]==='L'?T9(16):T9(42)} · ${e.index+1}/10 <b id="timer">12:00</b></div><div class="track"><div style="width:${10*(e.index+1)}%"></div></div>`+
 (q[1]==='L'?`<button class="next" onclick="speakTest(this)">▶ ${T9(16)}</button><p id="error" role="status"></p><details ontoggle="if(this.open&&examState===currentExam(this))examState.items[${e.index}].help=true"><summary>${T9(47)}</summary>${q[2]}</details>`:q[2]?'<div class="pass">'+q[2]+'</div>':'')+
 '<h3>'+q[3]+'</h3>'+x.opts.map((a,j)=>`<button class="opt" onclick="selectTest(${j})"><b>${'ABCD'[j]}</b>${a}</button>`).join('')
}
function currentExam(el){return el.isConnected?examState:null}
function speakTest(btn){
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){$('error').textContent='Máy không hỗ trợ giọng đọc. Bạn có thể xem bản chữ.';return}
 const syn=window.speechSynthesis,x=examState.items[examState.index]
 const u=new SpeechSynthesisUtterance(x.q[2].replace(/[男女]：/g,' '));u.lang='zh-TW';u.rate=.87
 const voice=twVoice(syn.getVoices());if(voice)u.voice=voice;$('error').textContent=''
 let started=false
 btn.disabled=true;btn.textContent='Đang tải giọng đọc…'
 const retry=()=>{if(!btn.isConnected)return;btn.disabled=false;btn.textContent='Phát lại do lỗi';$('error').textContent='Chưa phát được tiếng Trung. Thử lại hoặc mở bản chữ.'}
 u.onstart=()=>{started=true;btn.textContent='Đang nghe…'}
 u.onend=()=>{started=true;btn.textContent='Đã nghe xong'}
 u.onerror=()=>{started=true;retry()}
 try{syn.speak(u)}catch{started=true;retry()}
 setTimeout(()=>{if(!started&&btn.isConnected){syn.cancel();retry()}},5500)
}
function selectTest(j){
 let e=examState;if(mode!=='testRun')return
 if(Date.now()>=e.end)return grade()
 let x=e.items[e.index];x.chosen=x.opts[j];if(!x.help)event20(x.q[1]==='L'?1:3,x.chosen===x.q[4],(Date.now()-watch20)/1000)
 if(++e.index===e.items.length)return grade()
 go('testRun');tick()
}
function grade(){
 clearInterval(timer)
 let e=examState,p=papers[e.id]
 for(let x of e.items)logSkill(x.q[1]==='L'?'Nghe':'Đọc chi tiết',x.chosen===x.q[4]);save()
 e.score=e.items.filter(x=>x.chosen===x.q[4]).length
 S['_assist'+e.id]=e.items.filter(x=>x.help).length;S['_paper'+e.id]=e.score;S['_'+p.band]=e.score;storeProgress()
 go('report')
}
function report(){
 let e=examState,p=papers[e.id],count=k=>e.items.filter(x=>x.q[1]===k&&x.chosen===x.q[4]).length
 return bar(p.name)+`<div class="center"><strong>${e.score}/10</strong><p>Nghe ${count('L')}/5 · Đọc ${count('R')}/5 · Dùng bản chữ ${e.items.filter(x=>x.help).length} câu</p><button class="next" onclick="go('testMenu')">Chọn đề khác</button></div>`+e.items.map(({q,chosen,help},j)=>`<div class="entry ${chosen===q[4]?'yes':'no'}"><small>Câu ${j+1} · ${chosen===q[4]?'Đúng':chosen?'Sai':'Chưa trả lời'}${help?' · Có hỗ trợ':''}</small><p>${q[2]}</p><b>${q[3]}</b><p>Bạn chọn · ${chosen||'Bỏ trống'}</p>Đáp án · ${q[4]}<div class="example">${q[8]}</div></div>`).join('')
}
let ac;function beep(ok){if(state.mute)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.connect(g);g.connect(ac.destination);o.frequency.setValueAtTime(ok?660:220,t);if(ok)o.frequency.setValueAtTime(990,t+.09);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.start(t);o.stop(t+.26)}catch(e){}}
function party(){for(let i=0;i<50;i++){const e=document.createElement('i');e.className='fx';e.style.cssText=`left:${Math.random()*100}vw;background:hsl(${i*47},85%,58%);animation-delay:${Math.random()*.5}s`;document.body.append(e);setTimeout(()=>e.remove(),2300)}}
