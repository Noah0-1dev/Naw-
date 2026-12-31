const nav21=[
 ['Hôm nay','Khám phá','Học tập','Thi đấu','Cá nhân','Tiếp tục','Thẻ đến hạn','Ôn lỗi đọc hiểu','Thêm vào ôn tập','Đã lưu để ôn','Bài tiếp theo','Đã xong hôm nay'],
 ['Today','Explore','Study','Compete','Profile','Continue','Cards due','Reading review','Save for review','Saved for review','Next lesson','Daily goal met'],
 ['Hari ini','Jelajah','Belajar','Lomba','Profil','Lanjutkan','Kartu jatuh tempo','Ulas bacaan','Simpan untuk diulang','Tersimpan','Pelajaran berikut','Target tercapai'],
 ['今日','探索','学習','対戦','マイページ','再開','復習カード','読解の復習','復習に追加','追加しました','次のレッスン','本日の目標達成'],
 ['今天','探索','學習','挑戰','我的','繼續','到期單字卡','閱讀錯題','加入複習','已加入複習','下一課','今日目標達成']
]
const n21=i=>nav21[lang9][i]




function recommendation21(){
 const a=active20,r=state.route13,p=profile10(),count=due().length,read=lang9?miss9(true).length:due8().length
 if(a&&!a.done)return [T20(a.t==='exam'?5:a.t==='bank'?3:a.t==='tower'?6:1),Math.min(a.i+1,a.total)+' / '+a.total,n21(5),'resume20()']
 if(r&&course[r.j])return [lesson13(r.j),r.at+' / 8',n21(5),'resume13()']
 if(p.test&&p.test.a.length<18)return [tr10(2),(p.test.a.length+1)+' / 18',n21(5),"open10('test')"]
 if(p.round&&p.round.i<p.round.ids.length||!lang9&&savedDaily())return null
 if(count)return [n21(6),count+' · '+due().slice(0,2).map(w=>w[0]).join(' / '),lang9?T9(31):'Ôn ngay','due21()']
 if(read)return [n21(7),String(read),lang9?T9(5):'Ôn lại',lang9?'readStart9(-1)':'revisit8()']
 if(state.today.length>=10&&reached()<46)return [lesson13(reached()),n21(11),n21(10),'openUnit('+reached()+')']
 return null
}
function due21(){
 filter=0;cur=null
 if(!lang9)return navigate('spaced')
 let ids=due().map(w=>words.indexOf(w))
 if(ids.length)quiz9(12,ids);else go9(3)
}
function card21(j){
 let w=words[j]
 return `<div class="word7 today21"><div class="between7"><b>${lang9?T9(14):'Từ của ngày'}</b>${voice9safe21(j)}</div><strong lang="zh-TW">${w[0]}</strong><em>${w[1]} · ${zy20[j]}</em><div>${gloss10(j)}</div><details><summary>${lang9?T20(22):'Xem ví dụ'}</summary><div lang="zh-TW">${w[3]}</div>${lang9?'':w[4]}</details><button class="more21" onclick="dQuery=words[${j}][0];dChosen=dQuery;dOpen()">${dTitle[lang9]}　→</button></div>`
}
function voice9safe21(j){return '<button aria-label="'+T20(21)+'" onclick="talk(words['+j+'][0])">'+lineIcon('M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 5Q25 12 19 19')+'</button>'}
function summary29(){
 let a;try{a=JSON.parse(nawStore().mk_save)}catch{}
 const h=['Chọn đề thi','Mock exams','Simulasi ujian','模擬試験','模擬考與複習'][lang9]
 const desc=a?.P?n21(5)+' · '+(a.s?'閱讀':'聽力')+' '+(Number(a.i)+1)+' / '+(a.real?35:50):'Band A · B · C　/　CAT'
 return `<button class="exam29" onclick="openExam29()"><span>試</span><div><strong>${h}</strong><small>${desc}</small></div><b>›</b></button>`
}

function saved23(){
 if(!Array.isArray(state.saved23))state.saved23=[]
 return state.saved23
}
function saveText23(on){
 return on?text30('✓ Đã lưu','✓ Saved','✓ Disimpan','✓ 保存済み','✓ 已儲存'):text30('＋ Lưu để ôn','＋ Save for review','＋ Simpan untuk diulang','＋ 復習用に保存','＋ 加入複習')
}
function setSaved23(z,on){
 const a=saved23(),was=a.includes(z)
 if(on===was)return true
 const next=on?[z,...a]:a.filter(k=>k!==z)
 try{nawStore().setItem('hua-v2',JSON.stringify({...state,saved23:next}))}
 catch{return false}
 state.saved23=next
 if(on&&Object.hasOwn(dict,z)&&!S[z]){S[z]={t:Date.now(),n:0};storeProgress()}
 return true
}
function paintSave23(el,z){
 const on=saved23().includes(z)
 el.textContent=saveText23(on)
 el.setAttribute('aria-pressed',String(on))
 el.onclick=()=>toggle23(el,z)
}
function toggle23(el,z){
 const on=!saved23().includes(z)
 if(!setSaved23(z,on)){el.textContent=text30('Không lưu được · Thử lại','Save failed · Retry','Gagal · Coba lagi','保存できません','無法儲存，請重試');return}
 paintSave23(el,z)
}
function saveLink21(z){
 const on=saved23().includes(z)
 return '<button class="keep21" aria-pressed="'+on+'" onclick="toggle23(this,dList[0].z)">'+saveText23(on)+'</button>'
}
function deckLabel23(){return text30('Ôn từ đã lưu','Review saved words','Ulangi kata tersimpan','保存した単語を復習','複習已儲存的詞')}
let queue23=[],at23=0,revealed23=false
function open23(){
 recallRound=null
 initWords()
 queue23=saved23().filter(z=>tapBank.has(z));at23=0;revealed23=false
 draw23();$('deck23').showModal()
}
function step23(by){
 at23=(at23+by+queue23.length)%queue23.length
 revealed23=false;draw23()
}
function draw23(){
 const z=queue23[at23],box=$('body23')
 $('deckTitle23').textContent=deckLabel23()
 $('close23').textContent=exit29('close');$('close23').setAttribute('aria-label',text30('Đóng','Close','Tutup','閉じる','關閉'))
 $('status23').textContent=''
 if(!z){box.innerHTML='<p>'+text30('Chạm vào một từ trong bài đọc, rồi chọn “Lưu để ôn”.','Tap a word and choose Save for review.','Ketuk kata lalu simpan.','単語をタップして保存してください。','點選單字並加入複習。')+'</p>';return}
 if(recallRound)return drawRecall(box)
 const total=queue23.length
 box.innerHTML='<div class="row"><b>'+(at23+1)+' / '+total+'</b><button onclick="talk(queue23[at23],false,$(&quot;status23&quot;))">▷ '+T20(21)+'</button></div><div class="term23" lang="zh-TW">'+escapeText(z)+'</div>'+
 (revealed23?tapInfo(z):'<button class="show23" onclick="revealed23=true;draw23()">'+text30('Xem nghĩa','Show meaning','Lihat arti','意味を見る','查看詞義')+'</button>')+
 (total>1?'<div class="nav23"><button onclick="step23(-1)">‹ '+text30('Trước','Back','Sebelumnya','前','上一個')+'</button><button onclick="step23(1)">'+text30('Tiếp','Next','Berikutnya','次','下一個')+' ›</button></div>':'')+
 '<div class="row"><button id="keep23"></button><select id="jump23" aria-label="'+deckLabel23()+'">'+queue23.map((key,j)=>'<option value="'+j+'" '+(at23===j?'selected':'')+'>'+escapeText(key)+'</option>').join('')+'</select></div>'
 box.insertAdjacentHTML('beforeend','<button class="recallStart" onclick="startRecall()">'+recallLabel()+' →</button>')
 paintSave23($('keep23'),z);if(revealed23)load27('body23',z)
 $('jump23').onchange=ev=>step23(Number(ev.target.value)-at23)
 $('deck23').scrollTop=0
}

// In-memory self-assessment only. No XP or changes to the long-term review log.
let recallRound=null
function recallLabel(){
 return text30('Tự kiểm tra · tối đa 10 từ','Self-test · up to 10 words','Uji diri · maks. 10 kata','セルフテスト · 最大10語','自我測驗 · 最多10個詞')
}
function startRecall(retry=false){
 const pool=retry?recallRound.missed:queue23.filter(z=>saved23().includes(z))
 if(!pool.length){openSavedList();return}
 recallRound={items:mix(pool).slice(0,10),index:0,missed:[],shown:false}
 draw23()
}
function openSavedList(){
 const previous=queue23[at23]
 recallRound=null
 queue23=saved23().filter(z=>tapBank.has(z))
 at23=Math.max(0,queue23.indexOf(previous))
 revealed23=false
 draw23()
}
function rateRecall(known){
 const r=recallRound
 if(!r?.shown||r.index>=r.items.length)return
 if(!known)r.missed.push(r.items[r.index])
 r.index++
 r.shown=false
 draw23()
}
function drawRecall(box){
 const r=recallRound,z=r.items[r.index],total=r.items.length
 const yes=text30('Đã nhớ','Got it','Ingat','覚えた','記得')
 const no=text30('Chưa nhớ','Not yet','Belum','まだ','還不熟')
 const back=text30('Về sổ từ','Back to list','Kembali ke daftar','一覧へ','回單字本')
 const retry=text30('Ôn lại từ chưa nhớ','Retry missed words','Ulangi kata sulit','苦手な単語を復習','再練不熟的詞')
 const reveal=text30('Xem nghĩa','Show meaning','Lihat arti','意味を見る','查看詞義')
 const e=escapeText
 $('deckTitle23').textContent=recallLabel().split(' · ')[0]
 const top='<button onclick="openSavedList()">‹ '+back+'</button>'
 const progress='<progress class="recallProgress" aria-label="'+deckLabel23()+'" value="'+r.index+'" max="'+total+'"></progress>'
 if(!z){
  box.innerHTML=top+progress+'<h3 role="status">'+yes+' · '+(total-r.missed.length)+' / '+total+'</h3>'+
   (r.missed.length?'<p lang="zh-TW">'+r.missed.map(e).join('、')+'</p><button class="show23" onclick="startRecall(true)">'+retry+' · '+r.missed.length+'</button>':'')+
   '<button class="recallStart" onclick="startRecall()">'+recallLabel()+' →</button>'
 }else{
  box.innerHTML='<div class="row">'+top+'<b>'+(r.index+1)+' / '+total+'</b></div>'+progress+
   '<div class="term23" lang="zh-TW">'+e(z)+'</div><button class="recallStart" onclick="talk(recallRound.items[recallRound.index],false,$(&quot;status23&quot;))">▷ '+T20(21)+'</button>'+
   (r.shown?tapInfo(z)+'<div class="nav23 recallRate"><button onclick="rateRecall(false)">'+no+'</button><button class="show23" onclick="rateRecall(true)">'+yes+'</button></div>':
   '<button class="show23" onclick="recallRound.shown=true;draw23()">'+reveal+'</button>')
  if(r.shown)load27('body23',z)
 }
 $('deck23').scrollTop=0
}
