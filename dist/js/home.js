const text30=(...a)=>a[lang9]
function label30(j){return text30(['Trang chủ','Từ điển','Luyện tập','Thi thử','Cá nhân'],['Home','Dictionary','Practice','Exams','Profile'],['Beranda','Kamus','Latihan','Ujian','Profil'],['ホーム','辞書','練習','模試','マイページ'],['首頁','字典','練習','模擬考','個人'])[j]}
function dock21(idx){
 return navItems.map(([k,t,d],j)=>'<button '+(idx===j?'class="active" aria-current="page"':'')+' onclick="tab30('+j+')">'+lineIcon(j===1?navItems[2][2]:j===2?'M4 16L16 4L20 8L8 20H4ZM13 7L17 11M13 20H21':d)+label30(j)+'</button>').join('')
}
function tab30(j){
 if(mode==="home"&&session9)session9=null
 if(j===1){if(mode==='v20'&&page20===15)return;return dOpen()}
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
 let p=profile10(),n=Math.min(10,state.today.length),a=recommendation21(),r=p.round,fn=lang9?'quiz9(9)':'daily()',title=text30('Bài học hôm nay','Today’s lesson','Pelajaran hari ini','今日のレッスン','今日課程'),meta=p.rank>=0?ranks[p.rank]:lang9?'華語':level,again=false
 if(p.rank>=0)fn='run10()'
 if(!lang9&&savedDaily()){fn='daily()';meta=level+' · '+(savedDaily().index+1)+'/10';again=true}
 if(r&&r.i<r.ids.length){fn="open10('round')";meta=ranks[p.rank]+' · '+(r.i+1)+'/'+r.ids.length;again=true}
 if(a){[title,meta,,fn]=a;again=true}
 try{let sv=JSON.parse(nawStore().mk_save);if(sv?.P){title=label30(3);meta=(sv.s?'閱讀':'聽力')+' · '+(Number(sv.i)+1)+' / '+(sv.real?35:50);fn="openExam29();$('resume29').click()";again=true}}catch{}
 let action=again?text30('Tiếp tục','Continue','Lanjutkan','続ける','繼續'):text30('Bắt đầu học','Start lesson','Mulai','始める','開始學習')
 const heading=text30('Chào bạn!','Welcome back!','Halo!','こんにちは！','你好！')
 const progress=glassProgress(n)
 return '<div class="glassWelcome">'+heading+'</div><div class="home30"><section><div class="sea30"><small>華語島　 /　'+meta+'</small><h2>'+title+'</h2><button onclick="'+fn+'">'+action+'　→</button>'+pet7('happy')+progress+'</div><article class="goal30"><div class="row"><b>'+text30('Mục tiêu hôm nay','Daily goal','Target hari ini','今日の目標','今日目標')+'</b><span>'+state.streak+' '+text30('ngày liên tiếp','day streak','hari berturut-turut','日連続','天連續學習')+'</span></div>'+meter10(n,10)+n+' / 10 '+text30('câu đúng khác nhau','unique correct answers','jawaban benar berbeda','問正解','題答對')+'</article></section><div class="bay7">'+card21(words.indexOf(word7()))+'</div></div>'+reviewLink(true)+shortcuts33()+glassReading()+'<p id="error" role="status"></p>'
}
function group30(name,content){return '<details class="pack6"><summary>'+name+'</summary>'+content+'</details>'}
function skills27(){
 const b=button9,own=level==='Ôn tập'
 let vocab=lang9?[9,10,11,12].map(t=>b(T9(t),'quiz9('+t+')')).join(''):b('Chọn nghĩa',"quick('meaning')",'中 → VI')+b('Chọn chữ Hán',"quick('han')",'VI → 中')+b('Thẻ ghi nhớ',"setup('cards')")+b('Nối từ',"setup('match')",'6 cặp')+b('Tình huống dễ nhầm','start()','10 câu')
 let read=lang9?b(T9(54),'go9(1)'):b('Đọc hiểu',"go('library')",level)+b('Điền từ',own?'begin(units[0].qs.concat(units[1].qs))':"drill('fill')",level)+b('Bẫy phủ định','neg8()','6 câu')+(own?'':b('Đọc kỹ đề','start12()',level))
 return '<div>'+(lang9?select9():selectLevel())+
 group30(text30('Từ vựng','Vocabulary','Kosakata','単語','詞彙'),vocab+menu11()+b(text30('Thử thách 100 cấp','100 levels','100 level','100段階','百關挑戰'),'hub20(6)',stats20().best+'/100'))+
 group30(text30('Đọc hiểu và ngữ pháp','Reading and grammar','Membaca dan tata bahasa','読解と文法','閱讀與文法'),read+(!lang9?b('Mẫu câu',"go('grammar')",'24'):'')+b(T20(16),'openLibrary20(16)','623')+b(T20(37),'newPuzzle20()'))+
 group30(text30('Nghe và hội thoại','Listening and conversation','Menyimak dan percakapan','リスニングと会話','聽力與會話'),b(text30('Hội thoại thực tế','Real-life dialogues','Percakapan sehari-hari','日常会話','生活會話'),'hub20(4)','12 × 25')+b(T20(21),'drills20(true)')+b(T20(22),'drills20(false)')+(lang9?'':b('Luyện nói',"go('studio')")))+'</div>'
}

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
