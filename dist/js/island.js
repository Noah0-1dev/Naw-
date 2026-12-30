const dialogues=[["Trường học", "小安", "你叫什麼名字？", "Bạn tên gì?", "我叫小明。", "今天星期五。", "在二樓。", "Tôi tên Tiểu Minh."], ["Trường học", "小安", "我們在哪裡上課？", "Mình học ở đâu?", "在二樓的教室。", "早上八點。", "我姓李。", "Trong phòng học ở tầng hai."], ["Trường học", "小安", "下課後一起吃飯，好嗎？", "Tan học cùng đi ăn nhé?", "好，我在校門口等你。", "我的書包是藍色的。", "他是新老師。", "Được, mình đợi bạn ở cổng trường."], ["Trà sữa", "阿晴", "請問要什麼飲料？", "Bạn dùng đồ uống gì?", "我要一杯珍珠奶茶。", "我要兩張票。", "我搭捷運來。", "Cho tôi một ly trà sữa trân châu."], ["Trà sữa", "阿晴", "甜度和冰量呢？", "Đường và đá thế nào?", "微糖、去冰，謝謝。", "我要外帶。", "我用現金。", "Ít đường, bỏ đá, cảm ơn."], ["Trà sữa", "阿晴", "要內用還是外帶？", "Dùng tại đây hay mang đi?", "外帶，請不用給我吸管。", "半糖少冰。", "我要大杯的。", "Mang đi, không cần cho tôi ống hút."], ["Chợ đêm", "阿福", "雞排要什麼口味？", "Gà rán vị gì?", "胡椒就好，不要辣。", "用現金付。", "排了二十分鐘。", "Chỉ tiêu thôi, đừng cho cay."], ["Chợ đêm", "阿福", "這攤只收現金，你有帶嗎？", "Quầy này chỉ lấy tiền mặt, bạn có mang không?", "有，還有些零錢。", "我只想問路。", "我不吃辣。", "Có, còn ít tiền lẻ nữa."], ["Chợ đêm", "阿福", "雞排賣完了，要換別的嗎？", "Gà rán hết rồi, bạn đổi món khác không?", "那改成一份地瓜條吧。", "這裡不能停車。", "昨天沒下雨。", "Vậy đổi sang một phần khoai lang chiên."], ["Công ty", "林主任", "你週五的晚班怎麼辦？", "Ca tối thứ Sáu của bạn tính sao?", "我已經請同事代班了。", "這是我的履歷。", "這間公司剛成立。", "Tôi đã nhờ đồng nghiệp làm thay."], ["Công ty", "林主任", "調班前還得辦什麼手續？", "Trước khi đổi ca còn thủ tục gì?", "先填表，再請主管核准。", "我喜歡喝茶。", "昨天搭公車。", "Điền mẫu rồi xin quản lý duyệt."], ["Công ty", "林主任", "怎麼確保交接順利？", "Làm sao để bàn giao suôn sẻ?", "把待辦事項列清楚，再逐項確認。", "等到月底再說，什麼都不記。", "我從不看班表。", "Liệt kê việc còn lại và xác nhận từng mục."], ["Tòa soạn", "陳編輯", "這則消息只有匿名爆料，可以刊登嗎？", "Tin chỉ có nguồn ẩn danh, đăng được chưa?", "先找獨立來源交叉查證。", "標題夠吸引人就好。", "匿名就一定屬實。", "Trước hết đối chiếu các nguồn độc lập."], ["Tòa soạn", "陳編輯", "只摘最後一句有何風險？", "Chỉ trích câu cuối có rủi ro gì?", "可能脫離脈絡，造成誤解。", "可以保證內容完整。", "代表已經取得同意。", "Có thể tách khỏi ngữ cảnh, gây hiểu lầm."], ["Tòa soạn", "陳編輯", "若報導的數字有誤，該如何處理？", "Nếu số liệu đăng sai thì xử lý thế nào?", "核對後公開更正並說明原因。", "把錯誤歸咎於讀者。", "繼續轉載原文。", "Kiểm tra lại, đính chính và nêu lý do."], ["Đại học", "周教授", "兩者相關就足以斷定因果嗎？", "Tương quan có đủ để kết luận nhân quả?", "還得排除其他可能的解釋。", "相關就必然有因果。", "只看標題就知道了。", "Còn phải loại trừ cách giải thích khác."], ["Đại học", "周教授", "以單一個案論斷整個群體，問題何在？", "Dựa một ca phán đoán cả nhóm có vấn đề gì?", "恐有以偏概全之虞。", "樣本必然充分。", "結論無須驗證。", "E rằng đã khái quát phiến diện."], ["Đại học", "周教授", "有人提出反例，應如何回應？", "Nên phản hồi thế nào khi có phản ví dụ?", "重新檢視前提，限定論點的適用範圍。", "一概否定所有反例。", "以發言者的身分取代論證。", "Xem lại tiền đề và giới hạn phạm vi áp dụng."]]
const ranks=['A1','A2','B1','B2','C1','C2'], inks=['#116953','#1b648c','#8240aa','#ae4516','#843435','#3f4295']
const groups=ranks.map((_,n)=>words.slice(240+n*10,250+n*10))
decks.push(...ranks.map(r=>'Đảo '+r)); pools.push(...groups)
const new8=ranks.map((r,j)=>words.slice(300+10*j,310+10*j))
decks.push(...ranks.map(r=>'Nhật ký '+r));pools.push(...new8)
pools[4].push(...new8[3]);pools[5].push(...new8[4])
const ranges11=[360,380,400,420,440,460,480,490,500], topics11=ranges11.slice(1).map((end,k)=>words.slice(ranges11[k],end)), levels11=[topics11[0],topics11[1],topics11[2],topics11[3].concat(topics11[4]),topics11[5].concat(topics11[6]),topics11[7]]
const names11=[
['Chủ đề mới','Chào hỏi và đi lại','Mua sắm và dịch vụ','Ca làm ở quán','Đời sống đại học','Thông báo và ngoại lệ','Đọc số liệu','Tranh luận','Thành ngữ'],
['New topics','Greetings and travel','Shopping and services','A café shift','University life','Notices and exceptions','Reading data','Debate','Idioms'],
['Topik baru','Salam dan perjalanan','Belanja dan layanan','Kerja di kafe','Kehidupan kampus','Pengumuman dan pengecualian','Membaca data','Debat','Idiom'],
['新しいテーマ','あいさつと移動','買い物とサービス','カフェの仕事','大学生活','お知らせと例外','データの読み方','議論','慣用句']]
decks.push(...names11[0].slice(1));pools.push(...topics11);pools[4].push(...levels11[3]);pools[5].push(...levels11[4])
names11.push(['新主題','問候與交通','購物與服務','餐飲工作','大學生活','公告與例外','解讀數據','討論與辯論','成語與常用語'])
function menu11(){
 let [title,...topics]=names11[lang9]
 return '<details class="pack6"><summary>'+title+' · 140</summary>'+topics.map((t,k)=>'<article style="margin:10px 0;padding:12px"><strong>'+['A1','A2','B1','B2','B2','C1','C1','C2'][k]+' · '+t+'</strong><p lang="zh-TW" style="margin:5px 0 10px">'+topics11[k].slice(0,3).map(w=>w[0]).join(' · ')+'</p><div class="row"><button onclick="topic11('+k+',true)">'+(lang9?T9(12):'Lật thẻ')+' · '+topics11[k].length+'</button><button class="on" onclick="topic11('+k+',false)">'+(lang9?T9(9):'Điền từ')+' · 10</button></div></article>').join('')+'</details>'
}
function topic11(k,cards){
 let a=mix(topics11[k].map(w=>words.indexOf(w))).sort(sort11)
 if(lang9)return quiz9(cards?12:9,cards?a:a.slice(0,10))
 if(cards){kind='cards';deck=18+k;return launch()}
 begin(a.slice(0,10).map(j=>make(words[j],'fill')))
}
function stamp11(j){(state.last11??={})[j]=Date.now()}
function priority11(j){
 let t=state.last11?.[j],card=S[words[j][0]]
 if(t&&new Date(t).toDateString()===new Date().toDateString()||state.day===date(0)&&['v','h','a','f','m'].some(k=>state.today.includes(k+j)))return 3
 if(card?.t<=Date.now())return 0
 if(!t&&!card&&!['v','h','a','f','m'].some(k=>state.seen[k+j]))return 1
 return 2
}
function sort11(a,b){return priority11(a)-priority11(b)||(state.last11?.[a]||0)-(state.last11?.[b]||0)}
function rankQ11(q){return q.w?priority11(words.indexOf(q.w)):state.today.includes(q.id)?3:state.wrong[q.id]?0:state.seen[q.id]?2:1}

let island=state.island||={coins:20,stage:0,cleared:[],plots:[0,0,0],wear:0,animal:0,owned:[0,4],crops:0,log:[],claims:[],mood:0}
const escapeText=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
let at=0,session='',spot=0,depth=0,flowMode='',note5='',walk=false,recognizer=null,week=7
const npc=n=>dialogues[n*3]
const bag=['Áo xanh','Áo cam','Áo tím','Áo hồng','Mèo mun','Cún vàng','Thỏ trắng']
function character(){
 const jacket=['#13a793','#ec691a','#9164d7','#e8447a'][island.wear]
 return `<svg class="kid" viewBox="0 0 84 82" aria-hidden="true"><ellipse cx="36" cy="75" rx="29" ry="5" fill="#38213950"/><g stroke="#33283a" stroke-width="3" stroke-linejoin="round"><path fill="#354967" d="M21 58h26l2 15H36l-2-7-2 7H19Z"/><path fill="${jacket}" d="M18 43q16-12 32 0l7 13-9 5-2-6v9H21v-9l-3 5-9-5Z"/><circle fill="#ffd7ad" cx="33" cy="26" r="22"/><path fill="#422f39" d="M12 33Q1 3 31 3Q62 2 54 34L44 18L25 24L30 16L17 24Z"/><path d="M25 28v4m17-4v4m-12 5q3 4 7 0" stroke-linecap="round" fill="none"/></g><circle cx="19" cy="35" r="3" fill="#ed8c7d"/><circle cx="47" cy="35" r="3" fill="#ed8c7d"/><text x="48" y="74" font-size="29">${['🐈‍⬛','🐕','🐇'][island.animal]}</text></svg>`
}
function logSkill(category,ok){
 let d=date(0);island.log=island.log.filter(x=>x[0]>=date(29))
 let row=island.log.find(x=>x[0]===d&&x[1]===category)
 if(!row){row=[d,category,0,0];island.log.push(row)}
 row[2]+=+ok;row[3]++
}
function skill(q){
 if(q.skill)return q.skill
 if(q.pattern!=null||q.num)return 'Ngữ pháp'
 if(q.audio)return 'Nghe'
 if(q.k!=null)return /不正確|不符合|不是|錯的|未被|不符|不必|不需要/.test(q.q)?'Phủ định':/作者|暗示|意在|最可能|語氣/.test(q.q)?'Suy luận':'Đọc chi tiết'
 return 'Từ vựng'
}
function wins6(v=island){return [...new Set([...Array.from({length:v.stage},(_,i)=>i),...(v.wins||[])])]}
function islandStats(){
 return '<div class="wallet"><b>🪙 '+island.coins+'</b><b>🔥 '+state.streak+' ngày</b><b>🏅 '+wins6().length+'/6</b></div>'
}
function mapView(){
 clock()
 let pos=[[19,31],[50,31],[82,31],[18,74],[49,74],[82,74]]
 let can=pos[at]
 return `<div class="isle"><div class="isle21">${invite8()}${button9("Hội thoại thực tế","hub20(4)","12 địa điểm")}</div><div class="maphead"><h2>Đảo Hoa Ngữ</h2>${islandStats()}</div><div class="land ${phase7()}" id="land"><img alt="Khu phố ven cảng với trường học, quán trà, chợ đêm và ba tòa nhà" style="background:var(--art-island) center/cover no-repeat;width:100%;height:auto;aspect-ratio:3/2" src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="><div class="lantern7"></div>
<svg aria-hidden="true" class="scoot7" viewBox="0 0 80 70" stroke="#173546" stroke-width="4" stroke-linejoin="round"><ellipse cx="40" cy="63" rx="38" ry="4" fill="#22424b44" stroke="none"/><circle cx="16" cy="55" r="9" fill="#fff"/><circle cx="64" cy="55" r="9" fill="#fff"/><path fill="#e95843" d="M4 51Q1 33 31 36L40 49H51L50 27H62L72 44Q55 41 52 56H33L30 51Z"/><path fill="#ffd09d" d="M26 18H44Q48 35 29 28Z"/><path fill="#ffd14b" d="M21 21Q12 -1 36 4Q45 5 47 17H32L31 22Z"/><path fill="#0f977b" d="M19 39L23 24H34L50 30L48 36L33 32L35 41Z"/><rect x="1" y="19" width="18" height="20" rx="3" fill="#ffcd63"/></svg>
 ${pos.map(([x,y],j)=>`<button style="left:${x}%;top:${y}%;--pin:${inks[j]}" class="pin ${at===j?'here':''}" onclick="walkTo(${j})"><small>${wins6().includes(j)?'★ ':''}${ranks[j]}</small>${npc(j)[0]}</button>`).join('')}
 <div id="walker" style="left:${can[0]}%;top:${at>2?46:44}%">${character()}</div></div>
 <div class="mission" id="mission">${mission()}</div></div>`+
 '<div class="shortcuts"><button onclick="go(\'garden\')">🌱 Nông trại</button><button onclick="go(\'market\')">🐾 Bạn đồng hành</button><button onclick="go(\'awards\')">🏆 Nhiệm vụ</button><button onclick="go(\'insights\')">📊 Năng lực</button></div><p>Chọn bất kỳ khu nào từ A1 đến C2 để luyện.</p>'
}
function walkTo(n){
 at=n;let actor=$('walker')
 actor.style.left=[19,50,82][n%3]+'%';actor.style.top=n>2?'46%':'44%'
 document.querySelectorAll('.pin').forEach((el,j)=>el.classList.toggle('here',j===n))
 $('mission').innerHTML=mission()
}
function mission(){
 let done=island.cleared.includes(at)
 return `<div class="row"><h2>${ranks[at]} · ${npc(at)[0]}</h2><b>${wins6().includes(at)?'Đã vượt ải':'Đã mở'}</b></div><p>${'Gặp '+npc(at)[1]+' · Hội thoại 3 lượt. Đúng 2/3 để gặp Boss.'}</p>
 <button class="mist8" onclick="chapter8(${at})"><b>Nhật ký · ${locales8[at]} →</b>${stories8[at*2][1]} hoặc ${stories8[at*2+1][1]}</button><div class="choices"><button onclick="go('studyZone')">10 từ</button><button class="on" onclick="chatStory()">Hội thoại</button><button class="${done?'on':''}" ${done?'':'disabled'} onclick="boss()">${done?'⚔':'🔒'} Boss</button></div>`
}
function studyZone(){
 return bar(npc(at)[0])+'<button class="next" onclick="begin(mix(groups[at]).map(w=>make(w,\'meaning\')))">Luyện 10 từ</button><p id="error"></p>'+groups[at].map(([zh,py,vi,ex,tr],j)=>`<details class="term"><summary><b>${zh}</b><em>${py}</em> ${vi}</summary>${ex}<p>${tr}</p><button onclick="talk(groups[at][${j}][3])">Nghe câu</button></details>`).join('')+backMap()
}
const backMap=()=>'<button class="next" onclick="go(\'mapView\')">Trở lại đảo</button>'
function dialogQ(j){
 let [loc,name,line,tr,key,a,b,vi]=dialogues[j]
 return {id:'d'+j,q:name+' · '+line+'<details><summary>Dịch câu hỏi</summary>'+tr+'</details>',opts:mix([key,a,b]),key,hint:vi,spoken:line,custom:true,skill:'Hội thoại'}
}
function chatStory(){begin([0,1,2].map(n=>dialogQ(at*3+n)),'story')}
function boss(){if(island.cleared.includes(at))begin(mix(groups[at]).slice(0,5).map((w,j)=>make(w,['meaning','han','fill','han','fill'][j])),'boss')}
function worldDone(){
 let story=session==='story',pass=points>=(story?2:4),gain=0
 if(pass&&story&&!island.cleared.includes(at)){island.cleared.push(at);gain=10}
 if(pass&&!story&&!wins6().includes(at)){island.wins=[...wins6(),at];while(island.wins.includes(island.stage))island.stage++;gain=30}
 island.coins+=gain;save();go('rewardView')
 if(pass&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)party()
}
function rewardView(){
 let story=session==='story',pass=points>=(story?2:4)
 return bar(npc(at)[0])+islandStats()+`<div class="center"><h2>${pass?story?'Có thể thách đấu Boss!':wins6().length===6?'Đã thắng cả 6 Boss!':'Đã vượt ải '+ranks[at]:'Thử lại nhé!'}</h2><strong>${points}/${list.length}</strong><p>Cần đúng ${story?'2/3':'4/5'} câu. Thưởng lần đầu qua ải · ${story?10:30} xu.</p><button class="next" onclick="${pass?story?'boss()':wins6().length===6?"go('awards')":"at=ranks.findIndex((_,j)=>!wins6().includes(j));go('mapView')":story?'chatStory()':'boss()'}">${pass?story?'Đấu Boss':wins6().length===6?'Xem thành tựu':'Đi tiếp':'Thử lại'}</button></div>`+backMap()
}
function garden(){
 return bar('Vườn ven cảng')+islandStats()+'<p>Mỗi ô cần 2 câu đúng mới để thu hoạch 6 xu.</p><div class="plots">'+island.plots.map((n,j)=>`<button onclick="plant(${j})"><span>${!n?'🪴':n<=state.xp?['🍓','🍅','🍊'][j]:'🌱'}</span>${!n?'Gieo hạt':n<=state.xp?'Thu hoạch':'Còn '+Math.ceil((n-state.xp)/10)+' câu'}</button>`).join('')+'</div><p>Đã thu hoạch '+island.crops+' lần</p><button class="next" onclick="daily()">Làm nhiệm vụ học</button>'+backMap()
}
function plant(j){
 let n=island.plots[j];if(!n)island.plots[j]=state.xp+20
 else if(state.xp>=n){island.crops++;island.coins+=6;island.plots[j]=0}else return daily()
 save();render()
}
function market(){
 return bar('Bạn đồng hành')+islandStats()+room8()+'<div class="portrait">'+character()+'</div><p>Bạn đồng hành sẽ gợi ý cách đọc đề trong thử thách hôm nay.</p>'+bag.map((b,j)=>{if(j<4&&!island.owned.includes(j))return ""
 let have=island.owned.includes(j),using=island.wear===j||island.animal+4===j
 return `<button class="unit" ${using||(!have&&island.coins<20)?'disabled':''} onclick="buy(${j})">${['🟢','🟠','🟣','🔴','🐈‍⬛','🐕','🐇'][j]} ${b}<small>${using?'Đang dùng':have?'Trang bị':'Mua · 20 xu'}</small></button>`
 }).join('')+backMap()
}
function buy(j){
 if(!island.owned.includes(j)){if(island.coins<20)return;island.coins-=20;island.owned.push(j)}
 if(j>=4)island.animal=j-4;else island.wear=j
 save();render()
}
function quests(){
 clock()
 return [['Đúng 5 câu khác nhau',state.today.length,5,5],['Đúng 10 câu khác nhau',state.today.length,10,10],['Chuỗi 7 ngày',state.streak,7,35],['Chuỗi 30 ngày',state.streak,30,150],['Thu hoạch 5 lần',island.crops,5,20],['Chinh phục 6 Boss',wins6().length,6,100]].map(([t,v,n,c],j)=>({t,v,n,c,id:'q'+j+(j<2?date(0):'')}))
}
function awards(){
 return bar('Nhiệm vụ và thành tựu')+islandStats()+'<p>Hai nhiệm vụ đầu làm mới theo giờ Đài Loan mỗi ngày. Thành tựu nhận thưởng một lần.</p>'+quests().map(({t,v,n,c,id},j)=>`<button class="unit" ${island.claims.includes(id)||v<n?'disabled':''} onclick="claim(${j})">${t}<small>${island.claims.includes(id)?'✓ Đã nhận':v>=n?'Nhận '+c+' xu':v+'/'+n+' · '+c+' xu'}</small></button>`).join('')+backMap()
}
function claim(j){const {id,v,n,c}=quests()[j];if(v<n||island.claims.includes(id))return;island.coins+=c;island.claims.push(id);save();render()}
function summary5(){
 let totals={}
 for(let [d,k,a,b] of island.log)if(d>=date(week-1)){let x=totals[k]||=[0,0];x[0]+=a;x[1]+=b}
 return Object.entries(totals).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1])
}
function insights(){
 let rows=summary5(),weak=rows.find(x=>x[1][1]>=3)
 return bar('Hồ sơ học tập')+btn20(2,'hub20(2)')+`<div class="tabs">${[7,30].map(n=>`<button class="${week===n?'on':''}" onclick="week=${n};render()">${n} ngày</button>`).join('')}</div><p>Tỷ lệ đúng theo lượt trả lời từ khi cập nhật. Các lần làm lại đều được tính.</p>`+
 rows.map(([k,[a,b]])=>`<div class="row intro"><b>${k}</b>${a}/${b} · ${Math.round(a/b*100)}%</div><div class="track"><div style="width:${100*a/b}%"></div></div>`).join('')+
 (weak?`<article>Ưu tiên · ${weak[0]}<p>${state.strict?'Chỗ yếu đây rồi. Đừng né bằng cách cày lại câu dễ. ':''}Luyện lại nhóm có tỷ lệ đúng thấp nhất trong các nhóm từ 3 lượt trở lên.</p><button class="next" onclick="focus5()">Luyện phần này</button></article>`:'<article>Hãy trả lời ít nhất 3 câu cùng kỹ năng để nhận đề xuất.</article>')+
 '<button class="unit" onclick="adaptive(3)">Luyện thích ứng · 12 câu</button><button class="unit" onclick="go(\'goal\')">Tính mục tiêu CAT</button>'
}
function focus5(){
 let k=summary5().find(x=>x[1][1]>=3)?.[0]
 if(k==='Viết'||k==='Nói')return go('studio')
 let all=[...units.flatMap(u=>u.qs),...patterns.map((_,j)=>patternQ(j)),...dialogues.map((_,j)=>dialogQ(j)),...words.map(w=>make(w,k==='Nghe'?'audio':'meaning'))]
 let qs=mix(all.filter(q=>skill(q)===k)).sort((a,b)=>(state.wrong[b.id]||0)-(state.wrong[a.id]||0))
 if(!qs.length)return daily()
 begin(qs.slice(0,8))
}
let adaptRank=0,bandTrail=[],studioIndex=0,exercise='Viết',feedback5='',said='',scored=false
function lab(){
 return bar('Luyện thích ứng')+'<h2 class="intro">Chọn mức khởi đầu</h2><p>12 câu từ vựng thích ứng. Hai câu đúng liên tiếp tăng một bậc, sai một câu giảm một bậc. Đây là trò luyện tập, không dự đoán điểm CAT.</p><div class="choices">'+ranks.map((r,j)=>`<button class="on" onclick="adaptive(${j})">${r}</button>`).join('')+'</div>'
}
function adaptive(n){adaptRank=n;bandTrail=[];depth=0;begin(Array.from({length:12},(_,j)=>j?null:adaptiveQ(0,[])),'adaptive')}
function adaptiveQ(j,prior){
 let ws=mix(pool9(adaptRank+2).map(j=>words[j])),w=ws.find(w=>!prior.some(q=>q?.w===w))||ws[0]
 bandTrail.push(ranks[adaptRank])
 return make(w,['meaning','han','fill'][j%3])
}
function progressNext(){
 if(!answer)return
 if(session==='adaptive'){
 if(answer!==list[i].key){depth=0;adaptRank=Math.max(0,adaptRank-1)}
 else if(++depth===2){adaptRank=Math.min(5,adaptRank+1);depth=0}
 if(i<11)list[i+1]=adaptiveQ(i+1,list)
 }
 answer=null;i++
 if(i<list.length)return go('practice')
 state.quit=0;save()
 if(session==='boss'||session==='story')return worldDone()

 go('finish')
}
function startLine(j,type){studioIndex=j;exercise=type;feedback5='';said='';scored=false;go('studio')}
function studio(){
 let [loc,name,line,tr,key,,,vi]=dialogues[studioIndex]
 sound=key
 return bar('Luyện nói và viết')+'<div class="choices">'+ranks.map((r,j)=>`<button class="${Math.floor(studioIndex/3)===j?'on':''}" onclick="startLine(${j*3},exercise)">${r}</button>`).join('')+`</div><div class="tabs"><button class="${exercise==='Viết'?'on':''}" onclick="startLine(studioIndex,'Viết')">Viết</button><button class="${exercise==='Nói'?'on':''}" onclick="startLine(studioIndex,'Nói')">Nói</button></div>
 <p>${loc} · ${name}</p><article>${line}<p>${tr}</p></article><p>${vi}</p>
 ${exercise==='Viết'?`<label>Viết lại câu trả lời theo mẫu đã nghe<textarea id="draft" lang="zh-TW" placeholder="請用繁體中文回答"></textarea></label><button class="next" onclick="checkLine($('draft').value)">Đối chiếu câu</button>`:
 `<h2>${key}</h2><p>Trình duyệt có thể gửi âm thanh đến dịch vụ nhận dạng giọng nói của thiết bị. Chỉ bấm nếu bạn đồng ý. Game so chữ nhận được với câu mẫu, chưa chấm thanh điệu.</p><button class="next" onclick="speakLine()">Bắt đầu nói</button>`}
 ${listen()}<div id="compare" role="status"></div><details><summary>Hỏi thêm trên ChatGPT</summary><p>Tạo lời nhắn từ câu vừa luyện. Bạn tự dán và gửi trong ChatGPT.</p><button onclick="askTutor()">Sao chép câu hỏi</button><textarea id="request5" readonly hidden></textarea><p id="copied5"></p><a target="_blank" rel="noopener" href="https://chatgpt.com/">Mở ChatGPT</a></details><details><summary>Câu mẫu</summary>${key}</details><button class="unit" onclick="startLine((studioIndex+1)%18,exercise)">Tình huống tiếp theo <small>${studioIndex+1}/18</small></button>`
}
function checkLine(text){said=text;
 let box=$('compare'),clean=t=>Array.from(t.replace(/[^\p{Script=Han}a-z0-9]/giu,'').slice(0,180)),a=clean(text),b=clean(dialogues[studioIndex][4])
 if(!a.length){box.textContent='Chưa có chữ để so sánh.';return}
 let d=Array.from({length:a.length+1},()=>[0]);d[0]=b.map(()=>0).concat(0)
 for(let x=1;x<=a.length;x++)for(let y=1;y<=b.length;y++)d[x][y]=a[x-1]===b[y-1]?1+d[x-1][y-1]:Math.max(d[x-1][y],d[x][y-1])
 let ok=a.join('')===b.join(''),pct=Math.round(200*d[a.length][b.length]/(a.length+b.length)),first=b.findIndex((ch,k)=>ch!==a[k])
 box.innerHTML=`<article>Khớp ${pct}% · ${ok?'Đúng mẫu':'Có khác biệt'}<p>Bạn · ${escapeText(text)}</p>Mẫu · ${b.map((ch,k)=>k===first?'<mark>'+ch+'</mark>':ch).join('')}<p>${ok?'Rất tốt!':first<0?'Kiểm tra chữ thừa cuối câu.':'Kiểm tra từ chữ thứ '+(first+1)+'. Cách nói khác vẫn có thể đúng.'}</p></article>`
 if(!scored){logSkill(exercise,ok);scored=true;save()}
 if(ok)record((exercise==='Viết'?'w':'o')+studioIndex,true)
}
function speakLine(){
 let R=window.SpeechRecognition||window.webkitSpeechRecognition,b=$('compare')
 if(!R){b.textContent='Trình duyệt không hỗ trợ nhận dạng giọng nói. Bạn có thể nghe mẫu và luyện viết.';return}
 if(recognizer)return
 try{const rec=recognizer=new R();rec.lang='zh-TW';rec.onresult=e=>{if(b.isConnected)checkLine(e.results[0][0].transcript)};rec.onerror=()=>b.textContent='Không nhận được giọng nói. Kiểm tra quyền micro và thử lại.';rec.onend=()=>{if(recognizer===rec)recognizer=null};rec.start();b.textContent='Đang nghe…'}catch{recognizer=null;b.textContent='Chưa thể mở micro.'}
}
function tutorText(){
 const [loc,name,line,tr,key,,,vi]=dialogues[studioIndex]
 return 'Hãy làm gia sư tiếng Trung phồn thể Đài Loan cho người Việt, trình độ luyện '+ranks[Math.floor(studioIndex/3)]+'. Ở '+loc+', '+name+' hỏi “'+line+'”. Tôi muốn nói “'+vi+'”. Tôi trả lời “'+($('draft')?.value.trim().slice(0,350)||said||key)+'”. Hãy nhận xét ngữ pháp, chấp nhận cách diễn đạt khác nếu tự nhiên, giải thích bằng tiếng Việt, kèm Pinyin và một ví dụ. Sau đó đóng vai '+name+' hỏi tiếp từng câu để tôi luyện hội thoại.'
}
async function askTutor(){
 const area=$('request5');area.value=tutorText();area.hidden=false
 try{await navigator.clipboard.writeText(area.value);$('copied5').textContent='Đã sao chép. Dán vào ChatGPT để được nhận xét.'}
 catch{area.select();$('copied5').textContent='Sao chép nội dung trong ô rồi dán vào ChatGPT.'}
}
// Mỗi đề trên đảo kiểm tra nghe và đọc trong cùng một chủ đề.
groups.forEach((group,j)=>{
 let rows=group.map(([zh,py,vi,ex,tr],k)=>{
 let others=group.filter(w=>w[0]!==zh)
 if(k<5)return [ranks[j],'L',ex,'剛才聽到哪一個詞？',zh,...others.slice(0,3).map(w=>w[0]),py+' · '+vi+'. '+tr]
 return [ranks[j],'R',ex,'「'+zh+'」在句子裡是什麼意思？',vi,...others.slice(0,3).map(w=>w[2]),tr]
 })
 papers.push({name:ranks[j]+' · '+npc(j)[0],band:ranks[j],rows})
})
