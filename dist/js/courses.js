const patterns=[["雖然…但是…", "Tuy… nhưng…", "雖然很累，但是很開心。", "Tuy rất mệt nhưng rất vui."], ["不但…而且…", "Không những… mà còn…", "他不但會中文，而且會日文。", "Anh ấy không chỉ biết tiếng Trung mà còn biết tiếng Nhật."], ["只要…就…", "Chỉ cần… thì…", "只要多練習，就會進步。", "Chỉ cần luyện tập nhiều thì sẽ tiến bộ."], ["只有…才…", "Chỉ khi… mới…", "只有預約，才能進去。", "Bạn phải đặt chỗ trước mới vào được."], ["除非…否則…", "Trừ khi… nếu không…", "除非下雨，否則照常舉行。", "Trừ khi trời mưa, nếu không hoạt động vẫn diễn ra như thường lệ."], ["連…都…", "Ngay cả… cũng…", "他忙得連飯都沒吃。", "Anh ấy bận đến mức cơm cũng chưa ăn."], ["越…越…", "Càng… càng…", "中文越學越有趣。", "Tiếng Trung càng học càng thú vị."], ["一邊…一邊…", "Vừa… vừa…", "她一邊工作一邊念書。", "Cô ấy vừa đi làm vừa đi học."], ["不是…而是…", "Không phải… mà là…", "問題不是錢，而是時間。", "Vấn đề không phải là tiền mà là thời gian."], ["既然…就…", "Đã… thì…", "既然來了，就坐一下吧。", "Đã đến rồi thì ngồi một chút nhé."], ["寧可…也不…", "Thà… chứ không…", "我寧可走路，也不想擠車。", "Tôi thà đi bộ chứ không muốn chen chúc trên xe."], ["之所以…是因為…", "Sở dĩ… là vì…", "他之所以成功，是因為很努力。", "Anh ấy thành công là nhờ rất nỗ lực."], ["即使…也…", "Dù… vẫn…", "即使很忙，我也會回信。", "Dù rất bận tôi vẫn trả lời thư."], ["與其…不如…", "Thay vì… chi bằng…", "與其等車，不如走路。", "Thay vì đợi xe, chi bằng đi bộ."], ["一旦…就…", "Một khi… thì…", "一旦確認，就不能取消。", "Một khi xác nhận thì không thể hủy."], ["無論…都…", "Bất kể… đều…", "無論你在哪裡，我都支持你。", "Dù bạn ở đâu tôi đều ủng hộ."], ["由於…因此…", "Do… nên…", "由於下雨，因此活動延期。", "Do mưa nên hoạt động bị hoãn."], ["不僅…還…", "Không chỉ… còn…", "他不僅準時，還帶了早餐。", "Anh không chỉ đúng giờ còn mang bữa sáng."], ["才…就…", "Vừa mới… đã…", "他才坐下就睡著了。", "Anh vừa ngồi xuống đã ngủ."], ["既…又…", "Vừa… lại…", "這家店既便宜又好吃。", "Quán này vừa rẻ lại ngon."], ["一…就…", "Ngay khi… liền…", "他一到家就打電話給我。", "Anh vừa về tới nhà liền gọi tôi."], ["固然…卻…", "Đành rằng… nhưng…", "方法固然簡單，卻不實用。", "Cách làm tuy đơn giản nhưng không thực dụng."], ["倘若…便…", "Giả sử… thì…", "倘若證據不足，便無法下結論。", "Nếu bằng chứng không đủ thì không thể kết luận."], ["非但…反而…", "Chẳng những không… ngược lại…", "他非但沒道歉，反而怪我。", "Anh không xin lỗi mà còn trách tôi."]]
const copy13=[
'Lộ trình 500 từ|Bài|Học tiếp|Bắt đầu|Đã qua|Khóa|Đúng 6/8 câu để mở bài tiếp theo. Tiến độ được lưu sau mỗi câu.|Thử thách 8 câu|Ôn lại|Hoàn thành lộ trình!|Cần đúng ít nhất 6 câu|Tốt nhất|Làm lại|Bài kế tiếp|Học tập|Giai đoạn|Dừng và lưu|Ví dụ|Chọn nghĩa|Chọn chữ Hán|Điền từ|Trở về lộ trình|Thử lại các từ sai|Xong|Mở bài khác sẽ thay lượt đang dở. Tiếp tục?',
'500-word course|Lesson|Continue|Start|Passed|Locked|Get 6/8 to unlock the next lesson. Progress saves after each answer.|8 questions|Review|Course complete!|Get at least 6 correct|Best|Retry|Next lesson|Study|Stage|Save and exit|Example|Choose the meaning|Choose the characters|Fill the gap|Back to course|Retry missed words|Done|Starting another lesson replaces this attempt. Continue?',
'Kursus 500 kata|Pelajaran|Lanjutkan|Mulai|Lulus|Terkunci|Jawab 6 dari 8 soal dengan benar untuk membuka pelajaran berikutnya. Progres disimpan setiap kali menjawab.|8 soal|Ulangi|Kursus selesai!|Minimal 6 jawaban benar|Terbaik|Coba lagi|Berikutnya|Belajar|Tahap|Simpan dan keluar|Contoh|Pilih arti|Pilih aksara|Isi bagian kosong|Kembali ke kursus|Ulangi kata yang salah|Selesai|Memulai pelajaran lain akan mengganti sesi ini. Lanjutkan?',
'500語コース|レッスン|続ける|開始|合格|未開放|8問中6問正解で次に進めます。解答ごとに進捗を保存します。|8問に挑戦|復習|コース修了！|6問以上正解で合格です|最高得点|再挑戦|次のレッスン|学習|ステージ|保存して終了|例文|意味を選ぶ|漢字を選ぶ|空欄を埋める|コースに戻る|間違えた単語を復習|完了|別のレッスンを始めると今回の解答は消えます。続けますか？',
'500 詞學習路線|單元|繼續學習|開始|已通過|未解鎖|每次作答後自動儲存進度。答對 8 題中的 6 題，就能解鎖下一單元。|挑戰 8 題|複習|全程通關！|至少答對 6 題才能過關|最佳成績|再試一次|下一單元|學習|階段|儲存並離開|例句|選出詞義|選出詞語|選詞填空|回到學習路線|複習錯題|完成|開始其他單元會取代尚未完成的練習，確定繼續嗎？'
].map(s=>s.split('|'))
const c13=n=>copy13[lang9][n], lesson13=j=>c13(1)+' '+(j+1)
const blocks13=[ [240,300,360,370],[250,310,380,390],[260,320,400,410],[270,330,420,430,440,450],[280,340,460,470,480],[290,350,490] ]
const course=[...Array.from({length:20},(_,j)=>words.slice(j*12,j*12+12)),...blocks13.flat().map(n=>words.slice(n,n+10))]
const stages13=[4,4,4,4,4,...blocks13.map(a=>a.length)]
const reached=()=>Math.min(course.length,Math.max(0,Math.floor(Number(S._lv)||0)))
const currentUnit=()=>Math.min(reached(),course.length-1)
let unitNo=0
const courseMode13=()=>['roadmap','previewUnit','run13','unitEnd'].includes(mode)
function routeLink13(){
 let n=reached(),a=state.route13
 return `<button class="routeCard" onclick="go('roadmap')"><span class="ico">${lineIcon('M4 20V4M4 5Q9 1 14 5L21 4V14Q16 16 12 13T4 14')}</span><span style="flex:1"><strong>${c13(0)}</strong><small>${n} / 46 · ${a?lesson13(a.j)+' · '+a.at+'/8':n===46?'★':lesson13(n)}</small><span class="track" style="display:block"><div style="width:${100*n/46}%"></div></span></span><span class="resume">${c13(a||n&&n<46?2:n?8:3)} ›</span></button>`
}
function roadmap(){
 let n=reached(),a=state.route13,j=a?a.j:currentUnit(),offset=0
 return `<div class="row"><button onclick="lang9?go9(2):go('learn')">‹ ${c13(14)}</button><b>${n}/46</b></div><h2>${c13(0)}</h2>${meter10(n,46)}<p>${c13(6)}</p><button class="next" onclick="${a?'resume13()':'openUnit('+j+')'}">${c13(a?2:n===46?8:3)} · ${lesson13(j)} ${a?' · '+a.at+'/8':''}</button>`+
 stages13.map((len,k)=>{
 let start=offset;offset+=len
 let title=k<5?c13(15)+' '+(k+1):ranks[k-5],passed=Math.max(0,Math.min(len,n-start))
 return `<details class="stage" style="--tone:${['#007568','#2165af','#7151b5','#a4540c','#ab385d'][k%5]}" ${j>=start&&j<offset?'open':''}><summary>${title}　${passed}/${len}　${passed===len?'✓':''}</summary>`+
 course.slice(start,offset).map((group,v)=>{
 let m=start+v
 return `<button class="unit" onclick="openUnit(${m})" ${m>n?'disabled':''}><span>${lesson13(m)}<small style="display:block" lang="zh-TW">${group.slice(0,3).map(w=>w[0]).join(' · ')}</small></span><small>${m>n?c13(5):m<n?'✓ '+(S['_unit'+m]??'–')+'/8':c13(3)+' ›'}</small></button>`
 }).join('')+'</details>'
 }).join('')
}
function openUnit(j){if(!Number.isInteger(j)||!course[j]||j>reached())return;unitNo=j;go('previewUnit')}
function resume13(){unitNo=state.route13.j;go('run13')}
function previewUnit(){
 let ids=course[unitNo].map(w=>words.indexOf(w)),a=state.route13
 let start=`<button class="next" onclick="lesson()">${a?.j===unitNo?c13(2)+' · '+a.at+'/8':c13(7)}</button>`
 return button9('‹ '+c13(21),"go('roadmap')")+ '<h2>'+lesson13(unitNo)+'</h2>'+start+ids.map(j=>`<details class="term"><summary><b lang="zh-TW">${words[j][0]}</b> <em>${words[j][1]}</em> ${gloss10(j)}</summary>${card10(j)}<button onclick="talk(words[${j}][0])">▷ ${words[j][0]}</button> <button onclick="talk(words[${j}][3],true)">▷ ${lang9?T9(17):"Đọc chậm"}</button></details>`).join('')+start
}
function lesson(){
 let a=state.route13
 if(a?.j===unitNo)return resume13()
 if(a&&!confirm(c13(24)))return
 let ids=course[unitNo].map(w=>words.indexOf(w)),qs=mix(ids).sort(sort11).slice(0,8).map((j,k)=>({j,t:k%3,opts:mix([j,...mix(ids.filter(x=>x!==j&&words[x][2]!==words[j][2]&&vocab9.every(v=>v[j]!==v[x]))).slice(0,3)])}))
 state.route13={j:unitNo,at:0,qs};save();resume13()
}
function pick13(x){
 let a=state.route13,q=a.qs[a.at]
 if(q.pick!=null||!q.opts.includes(x))return
 q.pick=x;let ok=x===q.j
 event20(q.t===2?2:0,ok,(Date.now()-watch20)/1000);logSkill('Từ vựng',ok);remember(words[q.j],ok);record('vhf'[q.t]+q.j,ok);beep(ok);render();$('feedback').scrollIntoView({block:'nearest'})
}
function next13(){
 let a=state.route13
 if(!a||a.qs[a.at].pick==null)return
 if(++a.at<8){save();return resume13()}
 let j=a.j,score=a.qs.filter(q=>q.pick===q.j).length
 S['_unit'+j]=Math.max(score,S['_unit'+j]||0)
 if(score>=6)S._lv=Math.max(reached(),j+1)
 state.done13={j,score,miss:a.qs.filter(q=>q.pick!==q.j).map(q=>q.j)}
 delete state.route13;storeProgress();save();go('unitEnd')
 if(score>=6&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)party()
}
function run13(){
 let a=state.route13,q=a.qs[a.at],j=q.j,w=words[j],x=q.pick,ok=x===j
 let prompt=q.t===0?w[0]+(show?'<em> '+w[1]+'</em>':''):q.t===1?gloss10(j):make(w,'fill').q
 return `<div class="row"><button onclick="go('roadmap')">‹ ${c13(16)}</button><b>${a.at+1}/8</b></div>${meter10(a.at+1,8)}<p>${lesson13(a.j)} · ${c13(18+q.t)}</p><article style="font-size:1.25rem">${prompt}</article>`+
 q.opts.map((v,k)=>`<button class="opt ${x==null?'':v===j?'yes':v===x?'no':''}" onclick="pick13(${v})" ${x!=null?'disabled':''}><b>${'ABCD'[k]}</b>${q.t?words[v][0]:gloss10(v)}${x!=null&&v===j?' ✓':x===v?' ✕':''}</button>`).join('')+
 (x==null?'':`<div id="feedback" role="status"><h3>${tr10(ok?34:35)}</h3>${ok?'':tr10(22)+card10(x)}${tr10(23)}${card10(j)}<button onclick="talk(words[${j}][3])">▷ ${c13(17)}</button><button class="next" onclick="next13()">${tr10(a.at===7?17:16)} →</button></div>`)
}
function unitEnd(){
 let {j,score,miss}=state.done13
 return `<div class="center"><h2>${score<6?c13(10):c13(j===45?9:4)}</h2><strong>${score}/8</strong><p>${lesson13(j)} · ${c13(11)} ${S['_unit'+j]}/8</p>${score>=6&&j<45?'<button class="next" onclick="openUnit('+(j+1)+')">'+c13(13)+' →</button>':''}${button9(c13(12),'lesson()')}${button9(c13(21),"go('roadmap')")}</div>`+miss.map(n=>card10(n)).join('')
}
function display13(){
 menu();$('tools').hidden=true;$('dock').hidden=true
 $('app').innerHTML=({roadmap,previewUnit,run13,unitEnd})[mode]()+'<p id="error" role="status"></p>'
}
function grammar(){
 return bar('24 mẫu ngữ pháp')+'<h2 class="intro">Dùng từ nối trong câu</h2><p>Chọn mẫu để xem ví dụ và bản dịch.</p><button class="next" onclick="begin(mix(patterns.map((_,j)=>patternQ(j))))">Luyện 24 mẫu câu</button><p id="error" role="status"></p>'+patterns.map(([zh,vi,ex,tr],j)=>`<details class="term"><summary><b>${zh}</b> ${vi}</summary>${ex}<p>${tr}</p><button onclick="talk(patterns[${j}][2])">▶ Nghe câu</button></details>`).join('')
}
function patternQ(j){
 let [key,vi,ex,tr]=patterns[j]
 return {id:'g'+j,pattern:j,q:ex.replace(key.split('…')[0],'＿＿').replace(key.split('…')[1],'＿＿')+'<p>'+tr+'</p>',key,opts:mix([key,...mix(patterns.filter(p=>p[0]!==key)).slice(0,3).map(p=>p[0])])}
}
function patternEntry(k,ok){
 let [zh,vi,ex,tr]=patterns.find(p=>p[0]===k)
 return `<div class="entry ${ok?'yes':'no'}"><small>${ok?'✓ Đáp án đúng':'✕ Bạn đã chọn'}</small><div><strong>${zh}</strong> ${vi}</div><div class="example">${ex}<p>${tr}</p></div></div>`
}
let keep6=false
function extras(){return profile30()}
function settings30(){return `







 <details class="pack6" ${keep6?"open":""}><summary>Cài đặt và dữ liệu</summary>
 <button class="unit" aria-pressed="${state.strict}" onclick="keep6=true;state.strict=!state.strict;msg=state.strict?'Thầy khó tính đã vào lớp. Sai thì sửa, đừng bấm bừa cho xong.':'';save();render()">Thầy khó tính <small>${state.strict?'Bật':'Tắt'} · Chạm để đổi</small></button>
 <button class="unit" onclick="keep6=true;state.mute=!state.mute;save();render()">Âm báo <small>${state.mute?'Tắt':'Bật'}</small></button>
 <button class="unit" onclick="go('transfer')">Sao lưu và nhập tiến độ</button><button class="unit" onclick="go('sources')">Nguồn học liệu</button></details>`
}
// Chỉ nhận các trường dữ liệu tiến độ đã biết, không nhập mã thực thi.
function transfer(){
 return bar('Chuyển tiến độ')+`<h2 class="intro">Học tiếp trên máy khác</h2><p>Sao chép mã hoặc tải bản sao lưu. Mở mục này trên máy mới để nhập. Tệp gồm lịch sử thi thử, câu sai và thẻ ôn. Bài thi chưa nộp chỉ lưu trên trình duyệt đang dùng. Giữ riêng bản sao lưu.</p>
 <textarea readonly id="backup" aria-label="Mã sao lưu"></textarea><div class="row"><button class="on" onclick="copyBackup()">Sao chép mã</button><button onclick="downloadBackup()">Tải tệp JSON</button></div>
 <h3>Nhập tiến độ</h3><p>Nhận cả mã từ file lộ trình cũ. Game giữ bài cao nhất, điểm tốt nhất và gộp câu sai. XP lấy số lớn hơn để tránh cộng trùng.</p>
 <input type="file" accept=".json,application/json" onchange="readBackup(this)" aria-label="Chọn tệp sao lưu"><textarea id="restore" placeholder="Dán mã vào đây" aria-label="Mã cần nhập"></textarea>
 <button class="next" onclick="importBackup()">Gộp tiến độ</button><p id="transferStatus" role="status"></p>`
}
function backupData(){return JSON.stringify({format:"hua-4",study:state,game:S,mock29:window.export29?.()})}
function refreshCode(){$("backup").value=backupData()}
async function copyBackup(){
 const f=$('backup');try{await navigator.clipboard.writeText(f.value);$('transferStatus').textContent='Đã sao chép.'}catch{f.focus();f.select();f.setSelectionRange(0,f.value.length);$('transferStatus').textContent='Chọn Sao chép trong trình duyệt.'}
}
function downloadBackup(){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([backupData()],{type:'application/json'}));a.download='HoaNgu-'+date(0)+'.json';a.click();window.dispatchEvent(new Event("naw-backup"));setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
async function readBackup(el){let f=el.files[0];if(!f)return;try{if(f.size>1000000)throw Error();$('restore').value=await f.text()}catch{$('transferStatus').textContent='Không đọc được tệp. Hãy thử dán mã.'}}
const validId=id=>typeof id==='string'&&(/^d([0-9]|1[0-7])$/.test(id)||/^[vafhm]\d{1,3}$/.test(id)&&Number(id.slice(1))<words.length||/^s[0-9]$/.test(id)||/^g([0-9]|1[0-9]|2[0-3])$/.test(id)||units.some(u=>u.qs.some(q=>q.id===id)))
function mergeCode(raw){
 if(typeof raw!=='string'||raw.length>1000000)throw Error()
 let data=JSON.parse(raw),modern=data?.format==='hua-4',b=modern?data.game:data,a=modern?data.study:{}
 if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(b)||Array.isArray(a))throw Error()
 let next=JSON.parse(JSON.stringify(state)),deckCopy=JSON.parse(JSON.stringify(S)),found=false
 const integer=(x,max=1000000000)=>{if(!Number.isSafeInteger(x)||x<0||x>max)throw Error();return x}
 for(let [key,value] of Object.entries(b)){
 if(/^_(lv|best|A|B|C|paper([0-9]|1[0-2])|unit([0-9]|[1-3][0-9]|4[0-5]))$/.test(key)){
 const max=key==='_lv'?course.length:key==='_best'?1000000:key.startsWith('_unit')?8:10
 if(integer(value,max)>=(deckCopy[key]??-1)){
 deckCopy[key]=value
 if(key.startsWith('_paper'))deckCopy['_assist'+key.slice(6)]=integer(b['_assist'+key.slice(6)]??0,5)
 }
 found=true
 }else if(Object.hasOwn(dict,key)){
 let card={n:integer(value.n),t:integer(value.t,8640000000000000)}
 if(!deckCopy[key]||card.n>deckCopy[key].n||card.n===deckCopy[key].n&&card.t>deckCopy[key].t)deckCopy[key]=card
 found=true
 }}
 if(!found&&!modern&&b._xp==null&&b._st==null)throw Error()
 let xp=integer(a.xp??b._xp??0);next.xp=Math.max(xp,next.xp)
 let d=a.day||b._day||''
 if(!modern&&d){let dt=new Date(d);if(!isNaN(dt))d=[dt.getFullYear(),String(dt.getMonth()+1).padStart(2,'0'),String(dt.getDate()).padStart(2,'0')].join('-')}
 if([date(0),date(1)].includes(d)){
 let streak=integer(a.streak??b._st??0,100000)
 if(![date(0),date(1)].includes(next.day)||next.day<d){next.streak=streak;next.day=d;next.today=[]}
 else if(d===next.day)next.streak=Math.max(next.streak,streak)
 if(d===date(0))next.today=Array.from(new Set([...next.today,...(a.today||[]).filter(validId)]))
 }
 for(let key of Object.keys(a.seen||{}))if(validId(key))next.seen[key]=1
 for(let [key,v] of Object.entries(a.wrong||{}))if(validId(key)&&integer(v))next.wrong[key]=Math.max(next.wrong[key]||0,v)
  if(a.island){
 const old=next.island,v=a.island
 let safeList=(l,m)=>l.map(z=>integer(z,m)),keys=['Từ vựng','Nghe','Nói','Viết','Đọc chi tiết','Ngữ pháp','Suy luận','Phủ định','Hội thoại']
 let active=integer(v.stage,6)>=old.stage&&a.xp>=state.xp
 let board={...old,stage:Math.max(old.stage,integer(v.stage,6)),coins:active?integer(v.coins):old.coins,crops:Math.max(old.crops,integer(v.crops)),owned:[...new Set([...old.owned,...safeList(v.owned,6)])],cleared:[...new Set([...old.cleared,...safeList(v.cleared,5)])],claims:[...new Set([...old.claims,...v.claims.filter(k=>typeof k==='string'&&/^(?:q[0-5][0-9-]*|u(?:city|top|st100|st365|w[0-9]+|m[0-9-]+))$/.test(k))])]}
 board.wins=[...new Set([...wins6(old),...safeList(v.wins||[],5)])];while(board.wins.includes(board.stage))board.stage++
 if(active){board.wear=integer(v.wear,3);board.animal=integer(v.animal,2);board.plots=safeList(v.plots,1000000100);if(board.plots.length!==3)throw Error()}
 for(let [dt,k,x,y] of v.log){if(!keys.includes(k)||typeof dt!=='string'||!/^\d{4}-\d\d-\d\d$/.test(dt)||integer(x)>integer(y)||!y)throw Error()
 let row=board.log.find(l=>l[0]===dt&&l[1]===k);if(!row)board.log.push([dt,k,x,y]);else if(row[3]<y){row[2]=x;row[3]=y}}
 next.island=board
 }

 if(a.read8){next.read8??={};for(let [key,due] of Object.entries(a.read8))if(validId(key)&&key.startsWith('r')&&typeof due==='string'&&/^\d{4}-\d\d-\d\d$/.test(due))next.read8[key]=due}
 if(a.travel8){
 let v=a.travel8,d=next.travel8||{steps:Array(12).fill(0),friends:[0,0,0],keeps:[],names:['','',''],last:-1,skin:0}
 if(v.steps.length!==12||v.names.length!==3||v.friends.length!==3)throw Error()
 d.steps=d.steps.map((n,j)=>Math.max(n,integer(v.steps[j],5)))
 d.friends=d.friends.map((n,j)=>Math.max(n,integer(v.friends[j],12)))
 d.keeps=[...new Set([...d.keeps,...v.keeps.map(k=>integer(k,6))])]
 if(xp>=state.xp){d.names=v.names.map(x=>String(x).slice(0,16));d.last=v.last===-1?-1:integer(v.last,11);d.skin=integer(v.skin,6)}
 next.travel8=d
 }
 if(a.p10){
 let dest=next.p10??={goal:0,rank:-1,errors:{},history:[]},v=a.p10
 if(xp>=state.xp&&v.rank!==-1){let rank=integer(v.rank,5);if(rank!==dest.rank||dest.goal!==v.goal){dest.round=null;delete dest.paused;}dest.rank=rank;dest.goal=integer(v.goal,2);dest.history=v.history.slice(-30).map(n=>integer(n,5))}
 for(let [key,n] of Object.entries(v.errors))if(/^\d{1,3}$/.test(key)&&words[+key])dest.errors[key]=Math.max(dest.errors[key]||0,integer(n))
 }
 if(a.last11)for(let [key,t] of Object.entries(a.last11))if(/^\d{1,3}$/.test(key)&&words[+key]){
 let times=next.last11??={};times[key]=Math.max(times[key]||0,Math.min(Date.now(),integer(t,8640000000000000)))
 }
 if(a.route13&&!next.route13){
 let {j,at,qs}=a.route13
 integer(j,course.length-1);integer(at,7)
 let valid=n=>Number.isInteger(n)&&course[j].includes(words[n])
 if(!Array.isArray(qs)||qs.length!==8||new Set(qs.map(q=>q.j)).size!==8)throw Error()
 for(let [k,q] of qs.entries())if(!valid(q.j)||q.t!==k%3||!Array.isArray(q.opts)||q.opts.length!==4||new Set(q.opts).size!==4||!q.opts.every(valid)||!q.opts.includes(q.j)||q.pick!=null&&!q.opts.includes(q.pick)||k<at&&q.pick==null||k>at&&q.pick!=null)throw Error()
 if(j<=(deckCopy._lv||0))next.route13={j,at,qs}
 }
 if(a.u20){
 let u=a.u20,local=next.u20??={events:[],marks:[],miss:[],tests:[],jobs:[],style:1,best:0}
 for(let k of ['marks','miss','jobs'])local[k]=[...new Set([...local[k],...u[k].map(n=>integer(n,k==='jobs'?299:11975))])]
 local.best=Math.max(local.best,integer(u.best,100))
 if(xp>=state.xp)local.style=integer(u.style,2)
 for(let k of ['events','tests']){
 let rows=u[k].map(v=>{let [d,x,y,z,h]=v;if(typeof d!=='string'||!/^\d{4}-\d\d-\d\d$/.test(d)||typeof z!=='number'||!Number.isFinite(z)||z<0||z>1800)throw Error()
 if(k==='tests')return [d,integer(x,12),integer(y,12),z,integer(h,5)]
 return [d,integer(x,5),integer(y,1),z,validId(h)?h:'']})
 let seen=new Set(local[k].map(v=>JSON.stringify(v)));local[k]=local[k].concat(rows.filter(v=>!seen.has(JSON.stringify(v)))).sort((a,b)=>a[0].localeCompare(b[0])).slice(k==='events'?-1800:-30)
 }
 }
 if(Array.isArray(a.saved23)){
 initWords()
 next.saved23=[...new Set([...saved23(),...a.saved23.filter(z=>typeof z==='string'&&tapBank.has(z))])]
 }
 return [next,deckCopy]
}
async function importBackup(){
 const input=$('restore')
 if(!data20){
  const original=input.value
  await fetch20()
  if(input!==$('restore')||input.value!==original)return
  if(!data20){$('transferStatus').textContent=local20('Chưa tải được từ điển. Hãy thử lại.','字典載入失敗，請重試。','Dictionary unavailable. Please retry.');return}
 }
 let status=$('transferStatus')
 try{let [a,b]=mergeCode($('restore').value);window.import29?.(JSON.parse($('restore').value).mock29);state=a;island=state.island;S=b;cur=null;clock();save();storeProgress();stats();refreshCode();status.textContent=persist?'Đã gộp · '+reached()+'/46 bài · '+state.xp+' XP.':'Đã gộp tạm thời. Trình duyệt chặn lưu, hãy tải bản sao lưu.'}
 catch{status.textContent='Mã không hợp lệ. Tiến độ hiện tại được giữ nguyên.'}
}
