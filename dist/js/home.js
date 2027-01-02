const text30=(...a)=>a[lang9]
function label30(j){return text30(['Trang chủ','Từ điển','Luyện tập','Thi thử','Cá nhân'],['Home','Dictionary','Practice','Exams','Profile'],['Beranda','Kamus','Latihan','Ujian','Profil'],['ホーム','辞書','練習','模試','マイページ'],['首頁','字典','練習','模擬考','個人'])[j]}
function dock21(idx){
 return navItems.map(([k,t,d],j)=>'<button '+(idx===j?'class="active" aria-current="page"':'')+' onclick="tab30('+j+')">'+lineIcon(j===1?navItems[2][2]:j===2?'M4 16L16 4L20 8L8 20H4ZM13 7L17 11M13 20H21':d)+label30(j)+'</button>').join('')
}
function tab30(j){
 if(j===1){if(mode==='v20'&&page20===15)return;return dOpen()}
 if(mode==="home"&&session9)session9=null
 if(lang9)return go9([0,1,2,6,4][j])
 navigate(navItems[j][0])
}
function shortcuts33(){
const rows=[
['M8 3H4v16h12v-4M8 3h12v12H8zM11 7h6M11 11h4','Thẻ ghi nhớ','Flashcards',"setup('cards')","quiz9(9)"],
['M3 19V6Q7 3 12 6Q17 3 21 6V19Q17 16 12 19Q7 16 3 19M12 6V19','Đọc hiểu','Reading',"go('library')","go9(1)"],
['M3 15v-3a9 9 0 0118 0v3M3 13h4v7H5q-2 0-2-2zM21 13h-4v7h2q2 0 2-2z','Luyện nghe','Listening','drills20(true)','drills20(true)'],
['M5 4h14v17H5zM9 2h6v4H9zM9 13l2 2 5-5','Thi thử TOCFL','TOCFL','tab30(3)','tab30(3)']]
return '<div class="fast33">'+rows.map(([path,vi,en,f,g],j)=>`<button onclick="${lang9?g:f}"><span>${lineIcon(path)}</span>${lang9?[T9(9),T9(54),T20(21),label30(3)][j]:vi}<i>›</i></button>`).join('')+'</div>'
}
function home30(){
 clock();restore10()
 let p=profile10(),n=Math.min(10,state.today.length),a=recommendation21(),r=p.round,fn=lang9?'quiz9(9)':'daily()',title=text30('Bài học hôm nay','Today’s lesson','Pelajaran hari ini','今日のレッスン','今日課程'),meta=p.rank>=0?ranks[p.rank]:lang9?'華語':level,again=false,actionLabel=''
 if(p.rank>=0)fn='run10()'
 if(!lang9&&savedDaily()){fn='daily()';meta=level+' · '+(savedDaily().index+1)+'/10';again=true}
 if(r&&r.i<r.ids.length){fn="open10('round')";meta=ranks[p.rank]+' · '+(r.i+1)+'/'+r.ids.length;again=true}
 if(a){[title,meta,,fn]=a;actionLabel=a[2];again=true}
 try{let sv=JSON.parse(nawStore().mk_save);if(sv?.P){actionLabel='';title=label30(3);meta=(sv.s?'閱讀':'聽力')+' · '+(Number(sv.i)+1)+' / '+(sv.real?35:50);fn="openExam29();$('resume29').click()";again=true}}catch{}
 let action=again?text30('Tiếp tục','Continue','Lanjutkan','続ける','繼續'):text30('Bắt đầu học','Start lesson','Mulai','始める','開始學習')
 if(actionLabel)action=actionLabel
 const t=text30,done=n===10
 const goal=t('Mục tiêu hôm nay','Daily goal','Target hari ini','今日の目標','今日目標')
 const streak=t('ngày liên tiếp','day streak','hari berturut-turut','日連続','天連續')
 const left=t('câu nữa cần trả lời đúng để đạt mục tiêu','new correct answers to go','jawaban benar lagi','問正解で達成','題答對即可達標')
 const status=done?t('Đã đạt mục tiêu','Goal reached','Target tercapai','目標達成','已達標'):(lang9?'':'Còn ')+(10-n)+' '+left
 const length=fn==='run10()'||fn==='daily()'||fn==='quiz9(9)'?10:0
 const seconds=stats20().events.filter(e=>e[0]>=date(6)&&e[3]>0&&e[3]<=120).map(e=>e[3]).sort((x,y)=>x-y)
 const minutes=Math.max(1,Math.round((seconds.length>=5?seconds[seconds.length>>1]:30)*length/60))
 const estimate=length&&!again?' · '+length+' '+t('câu','items','soal','問','題')+' · ≈ '+minutes+' '+t('phút','min','menit','分','分鐘'):''
 const card=`<section class="nawPlan"><div class="nawCoast"><small>${escapeText(meta+estimate)}</small><h2>${escapeText(title)}</h2><button onclick="${fn}">${action}　→</button></div>
 <div class="nawGoal"><div><strong>${goal} · ${n}/10</strong><span>${state.streak} ${streak}</span></div><progress aria-label="${goal}" value="${n}" max="10"></progress><small>${status}</small></div>${focusNaw()}</section>`
 return '<div class="home30 nawToday">'+card+'<div class="bay7">'+card21(words.indexOf(word7()))+'</div></div>'+shortcuts33()+glassReading()+'<p id="error" role="status"></p>'
}
function focusNaw(){
 const t=text30,rows=summary20(),total=rows.reduce((n,r)=>n+r.n,0),hits=rows.reduce((n,r)=>n+r.h,0)
 const weak=rows.filter(r=>r.n>=3&&r.h/r.n<.8).sort((a,b)=>a.ratio-b.ratio||b.n-a.n)[0]
 const dueCount=priorityReview(reviewList(),reviewLog(),date(0)).length
 const weekly=t('7 ngày qua','Last 7 days','7 hari terakhir','直近7日間','近七天')
 const acc=t('đúng','correct','benar','正解','答對')
 const label=weak?t('Nên ôn','Focus','Ulangi','復習','建議複習')+' · '+key20(weak.k):weekly
 const note=weak?weekly+' · '+weak.h+'/'+weak.n+' '+acc:total?hits+'/'+total+' '+acc:t('Làm một bài để nhận gợi ý ôn tập.','Finish a lesson for suggestions.','Selesaikan latihan untuk mendapat saran.','練習すると復習の提案が届きます。','完成練習後即可查看建議。')
 const action=weak?'<button onclick="focusDrillNaw('+weak.k+')">'+t('Luyện ngay','Practice','Latihan','練習する','去練習')+' →</button>':''
 return `<div class="nawFocus"><div><strong>${escapeText(label)}</strong><small>${escapeText(note)}</small></div>${action}</div>`+(dueCount?reviewLink(true):'')
}
function focusDrillNaw(k){
 if(k===1||k===3)return drills20(k===1)
 if(k===0)return lang9?quiz9(9):quick('meaning')
 if(k===2)return lang9?openLibrary20(16):drill('fill')
 const skillName=k===4?'Phủ định':'Suy luận'
 const pool=units.flatMap(u=>u.qs).filter(q=>skill(q)===skillName)
 if(!pool.length)return drills20(false)
 const rank=ranks[profile10().rank]||lvl27[rank27]
 begin(mix(pool).sort((a,b)=>Number(units[b.k]?.lv===rank)-Number(units[a.k]?.lv===rank)||rankQ11(a)-rankQ11(b)).slice(0,6),'neg8')
}
function group30(name,content){return '<details class="pack6"><summary>'+name+'</summary>'+content+'</details>'}
function glassProgress(count){
 const label=text30('Hôm nay','Today','Hari ini','今日','今天')
 return `<div class="glassRing" style="--progress:${count*10}%"><span>${count}/10</span><small>${label}</small></div>`
}
function glassCount(){
 const completed=state.readArticles?.[lvl27[rank27]]||[]
 return feed27.filter(item=>completed.includes(item.source)).length
}
function glassReading(){
 if(!feed27.length)return ''
 const label=text30('Tin Đài Loan','Taiwan news','Berita Taiwan','台湾ニュース','臺灣新聞')
 const done=text30('bài đã làm','completed','selesai','読了','已作答')
 return `<section class="glassNews"><div class="line27"><b>${label}</b>${band27()}</div>
 ${newsBtn27(feed27[0],0)}
 <small>TOCFL · ${lvl27[rank27]}　<span id="glassCount">${glassCount()}</span>/${feed27.length} ${done}</small></section>`
}
