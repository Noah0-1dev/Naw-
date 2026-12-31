const stories8=[
  ["A1","Chuyến xe đầu tiên","小林","Đi tàu vào thành phố","Bạn vừa đến Cao Hùng. Xe buýt cuối đã chạy. Hãy tìm đường về trường.","你好！去學校可以坐捷運。請先去一樓買票，再到地下室坐車。最後一班車是晚上十一點。","我/想買/一張/車票","Tôi muốn mua một vé tàu.","Bạn kịp chuyến tàu cuối. Chủ nhà đã nhắn địa chỉ căn hộ."],
  ["A1","Chiếc vali màu xanh","小林","Tìm lại hành lý","Bạn đến sân bay và phát hiện thiếu một chiếc vali. Nhờ nhân viên kiểm tra.","你說你的行李是藍色的，對嗎？我們找到兩個箱子。藍色的在服務台，黑色的在門口。請帶護照來。","我的/行李/是/藍色的","Hành lý của tôi màu xanh lam.","Bạn nhận lại vali và tìm thấy chìa khóa phòng bên trong."],
  ["A2","Phòng trọ ở Tam Dân","陳太太","Xem phòng có ban công","Bạn muốn thuê chỗ ở gần trường. Đọc kỹ khoản nào phải trả riêng.","三民區的套房每月七千元，含水費，電費另計。房間有陽台，可以曬衣服。房東平日要上班，只有週六下午能帶你看房。","我/想在/週六下午/看房","Tôi muốn xem phòng vào chiều thứ Bảy.","Bạn có chỗ ở mới. Quán trà dưới nhà đang tuyển người."],
  ["A2","Hẹn thợ sửa nước","陳太太","Sửa vòi nước bị rò","Vòi nước bị rò. Hãy thống nhất giờ với chủ nhà trước khi đi làm.","水龍頭壞了，我請師傅明天上午十點來修。如果你不在家，可以把鑰匙放在一樓管理室。修完以後，師傅會把鑰匙放回原處。","請/把鑰匙/放在/管理室","Hãy để chìa khóa ở phòng quản lý.","Nước đã hết rò. Bạn có thể yên tâm đi làm ca đầu."],
  ["B1","Ca tối bất ngờ","阿凱","Giúp đồng nghiệp đổi ca","Bạn vừa vào làm ở quán trà. Đọc tin nhắn nhóm để tránh đi nhầm ca.","小安今晚臨時請假，小美原本要上早班，現在改上晚班。店長說，昨天已經加班的人今天不用留下來。阿志昨天多做了兩個小時，所以可以準時下班。","小美/今天/改上/晚班","Hôm nay Tiểu Mỹ chuyển sang ca tối.","Bạn sắp xếp xong ca làm và có thời gian chuẩn bị bài báo cáo."],
  ["B1","Đơn trà sữa số 17","阿凱","Xử lý đơn giao nhầm","Khách lấy nhầm đồ uống. Bạn trực quầy và cần xử lý trước khi khách đi.","十七號客人點了兩杯紅茶，一杯去冰，一杯少冰。店員卻把十八號的奶茶交給他。店長請我先跟客人道歉，再核對號碼，重新做兩杯紅茶，不必再收錢。","請/先核對/客人的/號碼","Hãy kiểm tra số của khách trước.","Khách nhận đủ hai ly. Bạn được mời kể lại trải nghiệm cho báo trường."],
  ["B2","Bổ sung hồ sơ xin học bổng","佳雯","Cứu hồ sơ học bổng","Bạn vừa nhận thư từ trường. Hãy xác định mình cần nộp gì để giữ suất xét học bổng.","本學期獎學金申請已於週一截止。凡於期限內完成線上登記但缺少成績單者，得於週五中午十二點前補交，逾時視同放棄。未曾登記者，即使備齊文件，亦不受理。已獲其他校內獎學金者無須重複申請，系統將自動擇優核發一項。","請/在週五中午以前/補交/成績單","Hãy nộp bổ sung bảng điểm trước trưa thứ Sáu.","Hồ sơ đã được tiếp nhận. Báo trường mời bạn chia sẻ kinh nghiệm."],
  ["B2","Bài báo sát hạn","佳雯","Nộp bài nhóm","Bạn là trưởng nhóm. Một thành viên muốn thay video ngay trước buổi thuyết trình.","各組須於週三晚間九點前將報告上傳至課程平台，檔名請註明組別。繳交後若僅修改錯字，無須通知助教；若更換影片，則須事先取得助教同意。因平台故障而無法上傳者，請於期限內寄出附有錯誤畫面的電子郵件。單憑口頭說明，恕不接受。","更換影片前/必須/取得/助教的同意","Trước khi đổi video phải được trợ giảng đồng ý.","Nhóm bạn kịp nộp bài. Đoạn phim được chọn giới thiệu trên báo trường."],
  ["C1","Tiêu đề gây hiểu lầm","林編輯","Kiểm chứng số liệu","Bạn thực tập tại tòa soạn. Biên tập viên đề nghị kiểm tra câu “Độc giả đã tăng gấp đôi”.","圖書館延長開放時間後，夜間入館人次較去年同期增加一倍。市府據此宣稱，閱讀人口大幅成長。然而，館方並未區分首次到訪者與重複入館者，白天的人次也略有下降。倘若只是原有讀者改在晚上借書，甚至一天進出數次，單看夜間人次，恐怕還不足以斷定閱讀習慣已普及。","入館人次/增加/未必代表/讀者變多","Số lượt vào thư viện tăng chưa chắc đồng nghĩa với có thêm độc giả.","Bạn sửa tiêu đề trước khi lên trang. Một nhóm khởi nghiệp mời bạn kiểm tra báo cáo."],
  ["C1","Lá thư của người bán hàng","林編輯","Điều tra ở chợ đêm","Một độc giả phản ánh bài báo về phố đi bộ chưa phản ánh đủ các bên. Bạn cần tìm tiếng nói còn thiếu.","商圈試辦假日徒步區，受訪遊客多半表示滿意，於是有媒體以「地方一致贊成」為題。攤商來信指出，問卷只在週日下午於入口發放，既未訪問因卸貨不便而暫停營業的店家，也未徵詢附近住戶的意見。他們並非反對徒步區，而是希望調整卸貨時段，讓人潮與生計得以並存。","攤商/並非反對/設置/徒步區","Tiểu thương không hề phản đối việc lập phố đi bộ.","Bài đính chính được đăng. Tiểu thương rủ bạn thử một dự án giao hàng chung."],
  ["C2","Cái giá của giao hàng nhanh","周經理","Đàm phán với đối tác","Bạn phụ trách dự án giao hàng. Đối tác chỉ muốn trả tiền theo số đơn.","平台擬以每小時送達件數作為獎金的唯一依據，理由是數字客觀，足以杜絕偏袒。惟偏遠地區路程較長，若不將距離納入考量，配送員勢必傾向承接市區短程訂單。屆時，帳面上的效率或有所提升，平台原先承諾的偏鄉服務卻可能名存實亡。所謂公平，難道只在於人人適用同一把尺？","把距離/納入考量/才有助於/公平分配訂單","Tính đến khoảng cách mới giúp phân đơn công bằng.","Bạn thuyết phục đối tác thử cách tính mới và nhận con dấu doanh nhân."],
  ["C2","Quỹ cho cảng xanh","周經理","Bảo vệ dự án trước hội đồng","Bạn có một buổi để thuyết phục hội đồng tài trợ dự án tái sử dụng bao bì.","為鼓勵業者回收容器，基金會原擬按回收總量發放補助。評審提醒，若忽略各店原先的回收水準，資源反而會集中於本就具備規模優勢的連鎖店。改按成長率核算，固然能讓小店出頭，卻也可能使起點極低者僅憑微幅增加便拔得頭籌。與其在兩者之間擇一，不如先設基本回收門檻，再就超出基準的幅度分級給付。","與其/只看總量/不如/分級給付","Thay vì chỉ xét tổng lượng, chi bằng chi trả theo từng bậc.","Hội đồng đồng ý thử nghiệm. Dự án của bạn chính thức khởi động bên bờ cảng."]
]
const locales8=['Sân bay','Nhà trọ','Quán trà','Giảng đường','Tòa soạn','Bến cảng']
const stamps8=['航','家','茶','學','報','港']
function memory8(){
 let d=diary8(),p=d.last
 if(p<0||d.steps[p]!==5||chap8!==(p>>1)+1)return ''
 return guide8(['Chuyến tàu đưa bạn tới Tam Dân. Chủ nhà mời bạn xem phòng.','Trong vali có chìa khóa phòng. Chủ nhà vừa nhắn về vòi nước.','Bạn nhận ca tối tại quán trà dưới nhà.','Thợ sửa xong rồi. Ra quầy kiểm tra đơn với 阿凱 nhé.','Sắp xếp xong ca làm, bạn có thể hoàn thiện hồ sơ học bổng.','Bạn đã có chuyện để kể trong video nhóm.','Bạn được mời kiểm tra số liệu trong một bản tin giáo dục.','Có thư độc giả gửi đến sau khi nhóm đăng video.','Có dự án mới cần bạn kiểm tra số liệu giao hàng.','Lá thư của tiểu thương mở đường cho dự án tái sử dụng bao bì.'][p])
}
function annotate8(passage){
 let bank=words.map((w,j)=>[w[0],j]).filter(([z])=>z.length>1&&!z.includes('.')&&passage.includes(z)).sort((a,b)=>b[0].length-a[0].length)
 if(!bank.length)return passage
 let indices=new Map(bank)
 return passage.replace(new RegExp(bank.map(x=>x[0]).join('|'),'g'),z=>`<button class="tap8" onclick="gloss8(${indices.get(z)})">${z}</button>`)
}
function gloss8(j){
 let w=words[j],el=$('gloss8')
 el.innerHTML=`<b>${w[0]} · ${w[1]}</b>　${w[2]}<div>${w[3]}</div><small>${w[4]}</small><button onclick="talk(words[${j}][0])">▶ Nghe từ</button> <button onclick="remember(words[${j}],false);this.textContent='Đã lưu vào Ôn thẻ';this.disabled=true">Lưu thẻ</button><div id="error"></div>`
 el.scrollIntoView({block:'nearest'})
}
function due8(){
 return Object.entries(state.read8||{}).filter(([id,d])=>d<=date(0)&&id.startsWith('r')&&validId(id)).map(([id])=>lookup(id))
}
function revisit8(){
 let old=due8(),pool=units.flatMap(u=>u.qs).filter(q=>q.k>=2&&!old.includes(q))
 let fresh=old.map(q=>mix(pool).find(x=>skill(q)===skill(x)&&x.k!==q.k&&!state.seen[x.id])).filter(Boolean)
 begin([...new Set([...old.slice(0,3),...fresh])].slice(0,6),'neg8')
}

function diary8(){return state.travel8??={steps:Array(12).fill(0),last:-1,names:['','',''],friends:[0,0,0],keeps:[],skin:0}}
function buddy8(){return escapeText(diary8().names[island.animal]||bag[4+island.animal])}
function pic8(n){return 'style="background-position:'+((n%2)*100)+'% '+Math.floor(n/2)*50+'%"'}
function next8(){
 let d=diary8(),j=d.last
 if(j>=0&&d.steps[j]<5)return j
 if(j<0&&profile10().rank>=0)return profile10().rank*2
 if(j>=0&&j<10&&d.steps[j+2]<5)return j+2
 let start=j>=0?(Math.floor(j/2)+1)*2%12:level==='C1'?8:level==='B2'?6:0
 for(let k=0;k<12;k+=2)for(let t=0;t<2;t++)if(d.steps[(start+k+t)%12]!==5)return (start+k+t)%12
 return start
}
function invite8(){
 let j=next8(),n=j>>1,d=diary8(),s=stories8[j]
 return `<button class="invite8" onclick="chapter8(${n})"><span class="face8" ${pic8(n)}></span><span><small>HÀNH TRÌNH · ${ranks[n]} · ${d.steps[j]}/5</small><strong>${s[1]}</strong></span><b>›</b></button>`
}
let chap8=3,trip8=0,tiles8=[],picked8=[],check8='',help8=false,replay8=false
function chapter8(n){chap8=n;go('journal8')}
function journal8(){
 let n=chap8,d=diary8(),a=stories8[2*n]
 return `<div class="journal8"><div class="row"><h2>Nhật ký Đài Loan</h2><b>${d.steps.filter(x=>x===5).length}/12</b></div>
 <div class="route8">${ranks.map((x,k)=>`<button class="${n===k?'on':''}" onclick="chapter8(${k})">${x}${d.steps[2*k]===5&&d.steps[2*k+1]===5?' ✓':''}</button>`).join('')}</div>
 <div class="cover8" ${pic8(n)}><span>CHƯƠNG 0${n+1}　·　${a[2]}</span><h2>${locales8[n]}</h2></div>
 ${memory8()}<p>Đọc tin, nghe và ghép lời đáp. Lần đầu hoàn thành mỗi tình huống, bạn nhận 15 xu và một con dấu.</p>
 ${(d.last>=0&&d.steps[d.last]===5&&n===(d.last>>1)+1&&d.last%2?[2*n+1,2*n]:[2*n,2*n+1]).map(j=>`<button class="unit choice8" onclick="start8(${j})"><span><strong>${stories8[j][3]}</strong><small>${stories8[j][4]}</small></span><b>${d.steps[j]===5?'✓ Ôn lại':d.steps[j]?d.steps[j]+'/5 →':'→'}</b></button>`).join('')}
 <div class="passport8">${locales8.map((l,k)=>`<button onclick="chapter8(${k})" aria-label="${l}" class="${d.steps[k*2]===5||d.steps[k*2+1]===5?'ink8':''}"><b>${stamps8[k]}</b><small>${d.steps.slice(k*2,k*2+2).filter(t=>t===5).length}/2</small></button>`).join('')}</div></div>`
}
function start8(j){
 trip8=j;let d=diary8();d.last=j;save();session='voyage';list=read9[j].qs
 replay8=d.steps[j]===5;i=replay8?0:d.steps[j];points=i;answer=null;step8()
}
function step8(){
 check8='';help8=false;picked8=[]
 if(i<3)return go('practice')
 if(i===5)return complete8()
 tiles8=i===3?words.slice(300+trip8*5,305+trip8*5).map(w=>w[0]):stories8[trip8][6].split('/')
 let right=tiles8.join('')
 tiles8=mix(tiles8);if(tiles8.join('')===right)tiles8.reverse()
 go('build8')
}
function advance8(){
 if(i<3&&answer!==list[i].key){answer=null;return go('practice')}
 i++;answer=null
 if(!replay8&&i<5){diary8().steps[trip8]=i;save()}
 step8()
}
function storyHeader8(){
 let n=trip8>>1,s=stories8[trip8]
 return `<div class="row"><button onclick="chapter8(${n})">‹ Nhật ký</button><b>${s[1]} · ${i+1}/5</b></div><div class="track"><div style="width:${(i+1)*20}%"></div></div><div class="sender8"><span class="face8" ${pic8(n)}></span><div><b>${s[2]}</b><small>${i<3?'Tin nhắn · Đọc kỹ yêu cầu':i===3?'Tin nhắn thoại':'Trả lời bằng tiếng Trung'}</small></div></div>`
}
function guide8(msg){
 let p=island.animal
 return `<div class="guide8">${pet7()}<span><b>${buddy8()}</b> · ${[state.strict?'Đừng đoán mò. ':'Nhìn cho kỹ nhé. ','Cố lên, bạn làm được! ','Mẹo nhỏ đây. '][p]}${msg}</span></div>`
}
function build8(){
 let s=stories8[trip8],audio=i===3,w=words[300+5*trip8],ok=check8==='yes'
 sound=audio?w[3]:s[6].replaceAll('/','')
 return storyHeader8()+(audio?'<h2>Nghe và chọn từ xuất hiện trong câu</h2>'+listen()+'<button onclick="help8=true;render()">Xem bản chữ</button>'+(help8?'<article>'+sound+'</article>':''):'<h2>Ghép lời đáp</h2><p>'+s[7]+'</p><div class="tray8">'+(picked8.map((q,k)=>`<button ${check8?'disabled':''} onclick="picked8.splice(${k},1);render()">${tiles8[q]}</button>`).join('')||'Chạm từng cụm theo thứ tự')+'</div>')+
 '<div class="bits8">'+tiles8.map((x,k)=>`<button class="${picked8.includes(k)?'sel':''}" ${check8||picked8.includes(k)?'disabled':''} onclick="picked8.push(${k});${audio?'judge8()':'render()'}">${x}</button>`).join('')+'</div>'+
 (check8?`<div id="feedback"><h2>${ok?'Chính xác!':'Chưa đúng'}</h2>${audio?(ok?'':entry(tiles8[picked8[0]],false))+entry(w[0],true):'<article>'+sound+'<p>'+s[7]+'</p></article>'+listen()}${guide8(ok?'Đọc lại cả câu một lần nữa.':audio?'Nghe lại và chú ý đến từ vừa được đánh dấu.':'Thử ghép theo câu mẫu ở trên.')}</div><button class="next" onclick="${ok?'advance8()':'step8()'}">${ok?audio?'Ghép lời đáp':'Nhận con dấu':'Làm lại'}</button>`:audio?'':'<button class="next" onclick="judge8()" '+(picked8.length===tiles8.length?'':'disabled')+'>Kiểm tra</button>')
}
function judge8(){
 if(check8)return
 let audio=i===3,s=stories8[trip8],w=words[300+5*trip8],v=picked8.map(k=>tiles8[k]).join('')
 let ok=audio?v===w[0]:v===s[6].replaceAll("/","")||({2:"週六下午我想看房",6:"在週五中午以前請補交成績單"})[trip8]===v
 check8=ok?'yes':'no'
 if(audio){if(!help8)logSkill('Nghe',ok);if(!ok||!S[w[0]])remember(w,ok);record('a'+(300+5*trip8),ok)}
 else{logSkill('Viết',ok);save()}
 beep(ok);render();$('feedback').scrollIntoView({block:'nearest'})
}
function complete8(){
 let d=diary8(),fresh=d.steps[trip8]<5
 d.steps[trip8]=5
 if(fresh){island.coins+=15;d.friends[island.animal]++;save()}
 go('stamp8')
 if(fresh&&typeof document.createElement==='function'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)party()
}
function stamp8(){
 let n=trip8>>1,s=stories8[trip8],k=next8()>>1
 return `<div class="cover8" ${pic8(n)}><span>${s[1]}</span><h2>Hoàn thành 5/5</h2></div><h2 class="stamp8">${stamps8[n]}</h2><p>${s[8]}</p>${guide8(replay8?'Đã ôn lại xong.':'Bạn nhận 15 xu và thêm 1 điểm thân thiết với mình!')}<button class="next" onclick="chapter8(${k})">Đến ${locales8[k].toLowerCase()} →</button><button class="unit" onclick="chapter8(${n})">Xem hộ chiếu và lựa chọn còn lại</button><details class="pack6" open><summary>5 từ trong chương</summary>${words.slice(300+5*trip8,305+5*trip8).map(w=>entry(w[0],true).replace('✓ Đáp án đúng','Từ vựng')).join('')}</details>`
}
function name8(){let name=$('nick8').value.trim().slice(0,16);diary8().names[island.animal]=name;save();render()}
function room8(){
 let d=diary8(),p=island.animal
 return `<div class="room8">${guide8('Thân thiết '+d.friends[p]+' · '+['Chuyên bắt lỗi','Cổ vũ bạn','Nhắc mẹo học'][p])}<div class="row"><input id="nick8" maxlength="16" aria-label="Tên thú cưng" placeholder="Tên thú cưng" value="${escapeText(d.names[p])}"><button onclick="name8()">Đặt tên</button></div><h3>Bưu thiếp trang chủ</h3><div class="skins8">${['Cảng','Sân bay','Nhà trọ','Quán trà','Thư viện','Tòa soạn','Văn phòng'].map((l,k)=>`<button ${d.skin===k||k&&!d.keeps.includes(k)&&island.coins<25?'disabled':''} onclick="skin8(${k})"><span class="face8" ${k?pic8(k-1):'style="background:var(--art-bay7) center/cover"'}></span>${l}<small>${d.skin===k?'Đang dùng':!k||d.keeps.includes(k)?'Chọn':'25 xu'}</small></button>`).join('')}</div></div>`
}
function skin8(k){
 let d=diary8()
 if(k&&!d.keeps.includes(k)){if(island.coins<25)return;island.coins-=25;d.keeps.push(k)}
 d.skin=k;save();render()
}
function neg8(){
 let qs=units.flatMap(u=>u.qs).filter(q=>skill(q)==='Phủ định')
 begin(mix(qs).sort((a,b)=>(state.wrong[b.id]||0)-(state.wrong[a.id]||0)||rankQ11(a)-rankQ11(b)).slice(0,6),'neg8')
}

function panel10(){
 restore10()
 let p=profile10(),r=p.round,active=r&&r.i<r.ids.length,done=r&&!active&&r.type==='day'&&r.day===date(0),a=quests().slice(0,2).find(x=>x.v>=x.n&&!island.claims.includes(x.id)),total=active||done?r.ids.length:10,n=active||done?r.i:0
 return `<div class="task7"><div class="between7"><span class="badge7">${ranks[p.rank]} · ${tr10(5+p.goal)}</span><b>★ ${state.xp}</b></div>
 <h2>${done?tr10(38):active&&r.type!=='day'?tr10(30):tr10(26)}</h2>
 <div class="meter7"><div>${Array.from({length:total},(_,j)=>'<i class="'+(n>j?'full7':'')+'"></i>').join('')}</div><b>${n}/${total}</b></div>
 <div class="goal7">${tr10(33)} · ${tr10(weak10()+11)}</div>
 <div class="between7 actions7"><button class="go7" onclick="${active?"open10('round')":"run10()"}">${active?tr10(10):done?tr10(39):tr10(47)} →</button>
 ${a?`<button class="box7 can7" aria-label="+${a.c}" onclick="claim(${quests().findIndex(x=>x.id===a.id)})">${art7(2)}<b>+${a.c}</b></button>`:''}</div>${link10()}</div>`
}
function home(){return home30()}










function toast7(ok,c,bonus=''){
 if(typeof document.createElement!=='function')return
 let el=document.createElement('div');el.className='toast7';el.setAttribute('role','status')
 el.innerHTML=pet7(ok?'happy':'sad')+'<span>'+(bonus|| (c?'+'+c+' xu':ok?'答對了！ Đúng rồi!':'再試一次！ Thử lại nhé'))+'</span>'
 document.querySelector('.toast7')?.remove();document.body.append(el);setTimeout(()=>el.remove(),1800)
}
function learn(){return learn30()}






















function library(){
 return bar('Đọc hiểu')+selectLevel()+units.map((u,k)=>k>=2&&u.lv===level?`<button class="unit" onclick="begin(units[${k}].qs)"><span>${u.title}</span><small>${u.qs.filter(q=>state.seen[q.id]).length}/${u.qs.length} đúng</small></button>`:'').join('')+'<p>Đọc kỹ từ phủ định. Sau khi chọn, chạm “Xem dẫn chứng” để tìm câu liên quan trong bài.</p>'
}
function setup(m){kind=m;deck=level==='B2'?4:level==='C1'?5:0;go('setupMenu')}
function setupMenu(){return bar(kind==='cards'?'Thẻ ghi nhớ':'Nối từ')+`<h2 class="intro">Chọn gói từ</h2><div class="filters">${decks.map((d,j)=>`<button class="${deck===j?'on':''}" onclick="deck=${j};render()">${d} · ${pools[j].length}</button>`).join('')}</div><button class="next" onclick="launch()">Bắt đầu</button>`}
function launch(){if(kind==='cards'){list=[...pools[deck]];i=0;flipped=false;go('cards')}else{round=0;newRound()}}
function drill(type){const pool=level==='Ôn tập'?words.slice(0,144):pools[level==='B2'?4:5];begin(mix(pool.map(w=>make(w,type))).sort((a,b)=>rankQ11(a)-rankQ11(b)).slice(0,8))}
function daily(){
 let d=savedDaily()
 if(d){session='daily';list=d.ids.map(lookup);i=d.index;points=d.score;answer=null;msg='';return go('practice')}
 const pool=level==='Ôn tập'?units.slice(0,5).flatMap(u=>u.qs):[...pools[level==='B2'?4:5].map(w=>make(w,'fill')),...units.filter(u=>u.lv===level).flatMap(u=>u.qs)]
 const batch6=mix(pool).sort((a,b)=>rankQ11(a)-rankQ11(b)).slice(0,10)
 state.daily6={day:date(0),band:level,ids:batch6.map(x=>x.id),index:0,score:0};save();begin(batch6,'daily')
}
function lookup(id){if(id[0]==='d')return dialogQ(+id.slice(1));if(id[0]==='g')return patternQ(+id.slice(1));if(id[0]==='s')return survival(+id.slice(1));if(id[0]==='r')return units.flatMap(u=>u.qs).find(q=>q.id===id);return make(words[+id.slice(1)],({a:'audio',v:'meaning',h:'han',f:'fill'})[id[0]])}
function review(){if(!errorCount()){mode='home';msg='Sổ sai đang trống. Các câu trắc nghiệm làm sai sẽ xuất hiện ở đây cho đến khi bạn làm đúng.';render();return}begin(Object.keys(state.wrong).map(lookup))}
function begin(qs,kind5=''){session=kind5;list=qs;i=points=0;answer=null;msg='';go('practice')}
function twVoice(vs){
 return vs.find(v=>/^(zh|cmn)[-_](Hant[-_])?TW$/i.test(v.lang)&&v.localService)||vs.find(v=>/^(zh|cmn)[-_](Hant[-_])?TW$/i.test(v.lang))
}
function addVoiceTools(z,el){
 const box=$('twActions'),label=$('twVoiceLabel')
 const info=()=>{const voice=twVoice(window.speechSynthesis?.getVoices()||[])
 label.textContent=voice?'臺灣華語 · '+voice.name:text30('Chưa tìm thấy giọng Đài Loan. Hãy bật giọng Trung phồn thể (Đài Loan).','Taiwan voice unavailable. Device pronunciation may vary.','Suara Taiwan belum tersedia.','台湾の音声が見つかりません。','尚未找到臺灣華語語音。')}
 info()
 if(!window.speechSynthesis)return
 window.speechSynthesis.onvoiceschanged=info
 const r=tapBank.get(z)
 box.innerHTML='<button type="button">'+text30('Nghe chậm','Slow','Lambat','ゆっくり','慢速')+'</button>'
 box.firstChild.onclick=()=>talk(z,true,$('tapMsg'))
 const sentence=el.closest('.original32,.pass,article,.opt')?.textContent.split(/[。！？]/).find(t=>t.includes(z))||r.ex
 if(sentence){const b=document.createElement('button');b.type='button';b.textContent=text30('Nghe trong câu','Listen in context','Dengar kalimat','例文を聞く','聽例句');b.onclick=()=>talk(sentence.replace(/^[A-D]/,'').split(/[^\u3400-\u9fff，、；：！？。0-9「」（）％\s]/).find(t=>t.includes(z))||z,true,$('tapMsg'));box.append(b)}
}

function talk(txt,slow=false,output=null){
 let e=output||$('error')||$('tapMsg')||{textContent:''}
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){e.textContent=lang9?T9(46):'Máy chưa hỗ trợ đọc tiếng Trung. Bạn có thể mở phần chữ bên dưới.';return}
 const synth=window.speechSynthesis;synth.cancel()
 let s=new SpeechSynthesisUtterance(txt.replaceAll('...','，'));s.lang='zh-TW';s.rate=slow?.62:.87
 const voices=synth.getVoices(),voice=twVoice(voices)
 if(voice)s.voice=voice
 else if(voices.length){
  e.textContent=text30('Hãy bật giọng Trung phồn thể (Đài Loan) trên thiết bị.','Enable a Taiwan Mandarin voice.','Aktifkan suara Mandarin Taiwan.','台湾華語の音声を有効にしてください。','請啟用臺灣華語語音。')
  return
 }
 s.onerror=ev=>{if(!['interrupted','canceled'].includes(ev.error))e.textContent=lang9?T9(46):'Không phát được. Hãy bật giọng đọc tiếng Trung trên thiết bị hoặc xem phần chữ.'}
 let played=false;s.onstart=()=>{played=true;e.textContent=''};s.onend=()=>played=true
 synth.speak(s);setTimeout(()=>{if(!played&&e.isConnected)e.textContent=lang9?T9(46):'Chưa nghe được? Kiểm tra giọng tiếng Trung trên máy và thử lại.'},5500)
}
function listen(){return '<div class="row intro"><button class="on" onclick="talk(sound)">▶ '+T9(16)+'</button><button onclick="talk(sound,true)">'+T9(17)+'</button></div><p id="error" role="status"></p>'}
let sound=''
function coach(q){
 if(answer!==q.key&&state.u20)return feedback20(stats20().events.at(-1)?.[1]||0,false);if(!state.strict||answer===q.key||state.wrong[q.id]<2&&skill(q)!=='Phủ định')return ''
 if(skill(q)==='Phủ định')return '<p><b>Thầy khó tính</b> · Mất điểm vì đọc thiếu một chữ thì tiếc lắm. Đọc lại phần gạch đỏ, rồi chỉ ra ba lựa chọn được bài xác nhận.</p>'
 if(skill(q)==='Suy luận')return '<p><b>Thầy khó tính</b> · Đừng nhét ý của mình vào miệng tác giả. Tìm đúng câu làm căn cứ rồi hãy chọn.</p>'
 let n=state.wrong[q.id]
 return '<p><b>Thầy khó tính</b> · '+(n>=3?'Sai lần '+n+' rồi. Học cái quái gì mà tay bấm nhanh hơn mắt đọc? Đọc to đáp án, tự dịch rồi mới đi tiếp.':n===2?'Lại đúng cái bẫy cũ. Đọc lại lời giải rồi nói xem vì sao đáp án kia sai.':/不正確|不是|錯的|未被|不符合/.test(q.q)?'Đọc lướt mất chữ phủ định là tự biếu điểm đấy. Khoanh đúng yêu cầu đề trước đã.':'Sai thì sửa. Đừng vội bấm tiếp khi chưa giải thích được mình sai ở đâu.')+'</p>'
}
function helper6(q){
 const tip=/不正確|不是|錯的|未被|不符合/.test(q.q)?'Đề đang hỏi ý sai hoặc ý bị loại. Gạch bỏ từng ý được xác nhận.':q.w?'Tìm từ thường đi cùng chỗ trống trong câu ví dụ.':skill(q)==='Suy luận'?'Chọn kết luận có căn cứ trong bài. Cẩn thận với 一定 và 所有.':'Đọc lại câu chứa từ khóa và câu ngay sau nó.'
 return '<details class="pack6"><summary>'+['🐈‍⬛','🐕','🐇'][island.animal]+' '+buddy8()+' gợi ý</summary>'+tip+'</details>'
}
let checks12=[]
const labels12=['Tìm ý đúng','Tìm ý sai','Chưa đề cập']
function target12(q){return q.q.includes('未被')?2:skill(q)==='Phủ định'?1:0}
function start12(){
 let qs=units.filter(u=>u.src==='12'&&u.lv===level).flatMap(u=>u.qs)
 checks12=[]
 begin(mix(labels12.flatMap((_,n)=>mix(qs.filter(q=>target12(q)===n)).sort((a,b)=>rankQ11(a)-rankQ11(b)).slice(0,2))),'focus12')
}
function check12(n){if(checks12[i]!=null)return;checks12[i]=n;render();$('intent12').scrollIntoView({block:'nearest'})}
function hint12(t){
 let key=target12(t)
 if(checks12[i]==null)return '<article id="intent12"><b>Đề yêu cầu tìm gì?</b><p>Đọc câu hỏi trước khi xem đáp án.</p><div class="filters">'+labels12.map((v,n)=>'<button onclick="check12('+n+')">'+v+'</button>').join('')+'</div></article>'
 return '<article id="intent12" role="status"><b>'+(checks12[i]===key?'✓ Đọc đúng yêu cầu':'Bạn chọn “'+labels12[checks12[i]]+'”. Hãy đọc lại đề.')+'</b><p>'+['Tìm ý đúng có căn cứ trong bài.','Tìm ý sai. Loại những ý khớp với bài.','Tìm chi tiết chưa được đề cập. Đối chiếu cả bốn lựa chọn.'][key]+'</p></article>'
}
function report12(){
 let missed=list.filter((q,j)=>checks12[j]!==target12(q))
 return '<article><b>Nhận diện yêu cầu · '+(list.length-missed.length)+'/'+list.length+'</b>'+missed.map(q=>'<p>'+q.q+'<br>'+labels12[target12(q)]+'</p>').join('')+'<p>Điểm bên dưới tính theo đáp án đọc hiểu.</p></article>'
}
function practiceOption(q,value){
 if(!lang9||q.side!==2||!q.w)return value
 const index=words.findIndex(w=>w[2]===value)
 return index<0?value:meaning9(index)
}
function practicePrompt(q){
 if(!lang9||!q.w)return q.q
 if(q.audio)return T9(59)
 const idx=words.indexOf(q.w)
 return idx>=0&&q.q===q.w[2]?meaning9(idx):q.q
}
function practice(){
 const t=list[i],u=units[t.k],ok=answer===t.key,w=t.w
 let passage=u?.body||'';if(session==='voyage'&&!answer)passage=annotate8(passage)
 if(t.blank31)for(let a of u.qs)passage=passage.replace(a.blank31,a===t?(answer?'<b>'+a.key+'</b>':'<mark>'+a.blank31+' ___</mark>'):u.qs.indexOf(a)<u.qs.indexOf(t)?a.key:a.blank31)
 if(t.num)passage=passage.replace(/[①-⑩]/g,c=>{let a=u.qs.find(x=>x.num===c.charCodeAt(0)-9311);return a===t?(answer?t.key:'<mark>'+c+' ____</mark>'):a.num<t.num?a.key:c})
 if(answer&&u)passage=passage.replace(t.proof,'<mark id="proof">'+t.proof+'</mark>')
 sound=t.custom?(answer?t.key:t.spoken):t.pattern!=null?patterns[t.pattern][2]:w?t.audio&&!answer?w[0]:w[3]:passage.replace(/<[^>]+>|[①-⑩¶]/g,'')
 const wrongW=w&&answer&&!ok?words.find(x=>x[t.side]===answer):null
 return (session==='voyage'?storyHeader8():bar((session==='boss'?'⚔ Boss · '+ranks[at]+' · '+points+'/4':session==='adaptive'?'Thích ứng · '+ranks[adaptRank]:t.custom?'Hội thoại':t.unit!=null?'Bài '+(t.unit+1):t.pattern!=null?'Mẫu câu':u?u.title:t.audio?T9(11):t.w&&t.id.startsWith('v')?T9(9):t.w&&t.id.startsWith('h')?T9(10):text30('Điền từ','Fill the gap','Isian','穴埋め','選詞填空'))+' · '+(i+1)+'/'+list.length)+
 '<div class="track"><div style="width:'+100*(i+1)/list.length+'%"></div></div>')+
 (u?'<div class="pass" lang="zh-TW">'+passage.replaceAll('¶','\n\n')+'</div>':'')+
 (session==='voyage'&&!answer?'<div class="gloss8" id="gloss8" aria-live="polite"><small>Chạm từ có gạch chân để tra nghĩa.</small></div>':'')+'<article>'+((['neg8','voyage'].includes(session)||t.vi&&checks12[i]==null&&session==='focus12'||t.vi&&session!=='focus12')&&!answer?practicePrompt(t):practicePrompt(t).replace(/不正確|不是|錯的|未被|不符合|不符|不必|不需要/g,s=>'<span class="danger">'+s+'</span>'))+'</article>'+(t.unit!=null&&!answer?'<button style="margin-top:10px" onclick="talk(list[i].w[0])">▶ Nghe từ</button><p id="error"></p>':'')+
 (t.custom&&!answer?listen():'')+(t.audio&&!answer?listen()+'<details><summary>Xem chữ nếu không nghe được</summary>'+w[0]+'</details>':'')+
 (session==='focus12'&&!answer?hint12(t):'')+(session==='focus12'&&checks12[i]==null?'':(session==='daily'&&!answer?helper6(t):'')+t.opts.map((v,j)=>`<button class="opt ${!answer?'':v===t.key?'yes':v===answer?'no':''}" ${answer?'disabled':''} onclick="respond(${j})"><b>${'ABCD'[j]}</b><span>${practiceOption(t,v)}${answer&&t.vi?'<br><small>'+t.vi[j]+'</small>':''}</span>${answer&&v===t.key?' ✓':answer&&v===answer?' ✕':''}</button>`).join(''))+
 (answer?`<div id="feedback" role="status"><h2 class="intro">${lang9?T9(ok?19:20):ok?'Chính xác!':'Chưa đúng · Đã lưu vào sổ sai'}</h2>${coach(t)}${t.custom?'<article>'+t.key+'<p>'+t.hint+'</p></article>':t.pattern!=null?(ok?'':patternEntry(answer,false))+patternEntry(t.key,true):w?(wrongW?entry(wrongW[0],false):'')+entry(w[0],true):u?`<div class="entry yes">${t.vi&&!ok?'<p>Bạn chọn · '+answer+' — '+t.vi[t.opts.indexOf(answer)]+'</p>':''}<b>${t.key}${t.vi?' — '+t.vi[t.opts.indexOf(t.key)]:''}</b><div class="example">${t.proof}<p>${t.why}</p></div></div><button onclick="$('proof').scrollIntoView({block:'center'})">Xem dẫn chứng</button>`:(ok?'':entry(answer,false))+entry(t.key,true)+'<p>'+t.hint+'</p>'}${t.custom||w||u||t.pattern!=null?listen():''}<button class="next" onclick="nextPractice()">${lang9?T9(i+1===list.length?62:18):session==='voyage'?(!ok?'Thử lại':i===2?'Nghe tin nhắn':'Tiếp tục'):i+1===list.length?'Xem kết quả':'Câu tiếp theo'}</button></div>`:'')
}
function respond(j){
 if(answer)return
 let q=list[i];answer=q.opts[j];if(answer===q.key)points++
 track20(q,answer===q.key);if(q.k>=2){let log=state.read8??={};if(answer!==q.key)log[q.id]=date(-1);else if(log[q.id]<=date(0))delete log[q.id]}
 if(session==='daily'&&state.daily6)Object.assign(state.daily6,{index:i+1,score:points});logSkill(skill(q),answer===q.key);beep(answer===q.key);if(q.w)remember(q.w,answer===q.key);let oldXP=state.xp;record(q.id,answer===q.key);render();toast7(answer===q.key,0,state.xp>oldXP?state.xp%100===0?'Lên cấp '+(1+state.xp/100)+'!':'+10 XP':'');$('feedback').scrollIntoView({block:'nearest'})
}
function nextPractice(){if(session==='voyage'&&answer)return advance8();return progressNext()}
function finish(){return bar('Kết quả')+(list[0]?.id.startsWith('r31_')?button9('Về danh sách bài','tab30(3)'):'')+(session==='focus12'?report12():'')+(session==='adaptive'?'<article>Nhịp luyện · '+bandTrail.join(' · ')+'<p>Mức luyện tiếp theo gợi ý '+ranks[adaptRank]+'. Kết quả không thay thế chứng chỉ.</p></article>':'')+`<div class="center"><h2>${points===list.length?'Trọn vẹn!':'Đã hoàn thành'}</h2><strong>${points}/${list.length}</strong><p>Mỗi câu đúng khác nhau trong ngày nhận 10 XP.</p>${errorCount()?'<button class="next" onclick="review()">Ôn câu sai · '+errorCount()+'</button>':''}<button class="next" onclick="if(session==='focus12'){checks12=[];begin(list,'focus12')}else begin(list)">Làm lại</button></div>`}
function leave(){cur=null;session9=null;view9=0;
 msg=''
 if(['practice','quiz'].includes(mode)&&i+1<=list.length&&!(answer&&i+1===list.length)){
 state.quit++;save()
 if(state.strict&&state.quit>1&&session!=='daily')msg=state.quit>1?'Lại chuồn à? Bấm menu cả chục lần cũng chẳng kéo điểm Đọc từ 505 lên 555 đâu. Chọn một bài ngắn và làm cho xong.':'Mới học đã tính nghỉ à? Thử làm hết một bài ba câu rồi hẵng nghỉ.'
 }
 go('home')
}
function survival(j){let [tag,q,s,hint]=questions[j];return {id:'s'+j,tag,q,hint,key:s.split(' ')[0],opts:mix(s.split(' '))}}
function goal(){return bar('Mục tiêu CAT')+`<h2 class="intro">Từ B2 đến C1</h2><div class="row"><label>Nghe <input type="number" id="ls" min="0" max="700" value="570" oninput="calc()"></label><label>Đọc <input type="number" id="rd" min="0" max="700" value="505" oninput="calc()"></label></div><div id="estimate"></div><p>Thử thay đổi điểm để tính mục tiêu. Điểm luyện tập và XP không quy đổi sang CAT.</p>${links[4]}`}
function calc(){let l=$('ls').valueAsNumber,r=$('rd').valueAsNumber;$('estimate').innerHTML=[l,r].every(x=>Number.isInteger(x)&&x>=0&&x<=700)?'<h2 class="intro">Tổng '+(l+r)+'</h2>'+[['B2',1125,515,530],['C1',1210,580,585]].map(([lv,sum,a,b])=>`<article style="margin-bottom:12px">${lv} · Tổng ≥ ${sum}<p>Nghe ≥ ${a} · Đọc ≥ ${b}</p>${l<a?'Cần tăng Nghe ít nhất '+(a-l)+' điểm. Nếu Nghe đạt '+a+', Đọc cần '+Math.max(b,sum-a)+'.':r>=Math.max(b,sum-l)?'Đủ ba ngưỡng điểm.':'Giữ Nghe '+l+', cần Đọc '+Math.max(b,sum-l)+' (+'+(Math.max(b,sum-l)-r)+').'}</article>`).join(''):'Nhập điểm nguyên từ 0 đến 700.'}
const links=[['TOCFL · Dạng bài nghe','https://tocfl.edu.tw/tocfl/index.php/test/listening/list/5'],['Trang chủ TOCFL','https://tocfl.edu.tw'],['TOCFL · Thi trên máy','https://tocfl.edu.tw/tocfl/index.php/test/cat/list/2'],['Hướng dẫn năm 2021 (PDF)','https://tocfl.edu.tw/assets/files/Test%20in%20Taiwan/2021%20Guidelines.pdf'],['TOCFL · Ngưỡng cấp chứng chỉ','https://tocfl.edu.tw/tocfl/index.php/sign_up/rule/list/1'],['Bộ Môi trường Đài Loan · Ly tái sử dụng','https://sup.moenv.gov.tw/FAQ/acb1896a-a916-40bb-9f62-d6e68ebced4b'],['Đào Viên · Giảm đảo nhiệt đô thị','https://urbandesign.tycg.gov.tw/tysb/web_upload/SBZ001/20231027175500.pdf#page=14'],['TOCFL · Dạng bài đọc','https://tocfl.edu.tw/tocfl/index.php/test/reading/list/5'],['Band B · Đề mẫu và lời giải','https://tocfl.edu.tw/tocfl/assets/files/mock_explanation/rd_mock3_BandB_explanation.pdf'],['Band C · Đề đọc mẫu','https://tocfl.edu.tw/assets/files/mock/rd_mock4_test_BandC_t.pdf'],['Band C · Đề nghe mẫu (PDF)','https://tocfl.edu.tw/assets/files/mock/ls_mock4_test_BandC_t.pdf']].map(([t,url])=>'<a target="_blank" rel="noopener" href="'+url+'">'+t+'</a>')
function sources(){return bar('Nguồn học liệu')+'<h2 class="intro">Bài luyện và đề mẫu</h2><p>B2 thuộc Band B, C1 thuộc Band C. 144 từ và 18 câu ôn tập dựa trên nội dung bạn gửi. 156 mục từ bổ sung và 6 bài đọc do mình biên soạn theo mục tiêu luyện tập, không phải đề thi hay danh mục phân cấp chính thức. Bài về ly mượn và đảo nhiệt dựa trên hai tài liệu địa phương dưới đây. Các tình huống minh họa được hư cấu. Âm thanh dùng giọng đọc của thiết bị.</p>'+links.join('')}
