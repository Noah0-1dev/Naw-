// One set of actions for all layouts. Switching skins only changes CSS.
function hubTitle(index,zh){
 return '<div class="hubTitle"><h2>'+label30(index)+'</h2><span lang="zh-TW">'+zh+'</span></div>'
}
function practiceGroup(index,label,content){
 const paths=[
 'M4 4H20V20H4ZM8 9H16M8 14H13',
 'M3 5Q8 3 12 6Q16 3 21 5V20Q16 18 12 21Q8 18 3 20ZM12 6V21',
 'M3 15V11A9 9 0 0 1 21 11V15M3 12H7V19H5Q3 19 3 17ZM21 12H17V19H19Q21 19 21 17Z',
 'M8 5A4 4 0 0 1 16 5V12A4 4 0 0 1 8 12ZM4 11A8 8 0 0 0 20 11M12 19V23M8 23H16',
 'M5 3V21M5 4Q10 1 14 4T21 4V14Q17 17 13 14T5 14'
 ]
 return `<details class="skill"><summary><span aria-hidden="true">0${index+1}</span>${lineIcon(paths[index])}<b>${label}</b></summary><div>${content}</div></details>`
}
function practiceHub(){
 const b=button9,own=level==='Ôn tập'
 const vocabulary=lang9?[9,10,11,12].map(t=>b(T9(t),'quiz9('+t+')')).join(''):
 b('Chọn nghĩa',"quick('meaning')",'中 → VI')+b('Chọn chữ Hán',"quick('han')",'VI → 中')+b('Thẻ ghi nhớ',"setup('cards')")+b('Nối từ',"setup('match')",'6 cặp')+b('Tình huống dễ nhầm','start()','10 câu')
 const reading=lang9?b(T9(54),'go9(1)'):b('Đọc hiểu',"go('library')",level)+b('Điền từ',own?'begin(units[0].qs.concat(units[1].qs))':"drill('fill')",level)+b('Bẫy phủ định','neg8()','6 câu')+(own?'':b('Đọc kỹ đề','start12()',level))+b('Mẫu câu',"go('grammar')",'24')
 const sections=[
  [text30('Từ vựng','Vocabulary','Kosakata','単語','詞彙'),vocabulary+menu11()+b(text30('Thử thách 100 cấp','100 levels','100 level','100段階','百關挑戰'),'hub20(6)',stats20().best+'/100')],
  [text30('Đọc & ngữ pháp','Reading & grammar','Baca & tata bahasa','読解と文法','閱讀與文法'),reading+b(T20(16),'openLibrary20(16)','623')+b(T20(37),'newPuzzle20()')+study31()],
  [text30('Luyện nghe','Listening','Menyimak','聴解','聽力'),b(T20(21),'drills20(true)')+b(T20(22),'drills20(false)')],
  [text30('Hội thoại','Speaking','Percakapan','会話','會話'),b(text30('Hội thoại thực tế','Real-life dialogues','Percakapan sehari-hari','日常会話','生活會話'),'hub20(4)','12 × 25')+b('口語',"$(&quot;slo&quot;).click()")+(lang9?'':b('Luyện nói',"go('studio')"))],
  [text30('Lộ trình & ôn tập','Study plan & review','Rencana belajar','学習と復習','進度與複習'),routeLink13()+b(deckLabel23(),'open23()')+b(T20(7),'hub20(7)','500')+(lang9?'':b('Ôn câu sai','review()',errorCount()))]
 ]
 const next=recommendation21(),round=profile10().round
 const resume=next?b(next[2]+' · '+next[0],next[3],next[1]):
 round&&round.i<round.ids.length?b(n21(5),"open10('round')",(round.i+1)+'/'+round.ids.length):
 !lang9&&savedDaily()?b('Tiếp tục bài hôm nay','daily()',(savedDaily().index+1)+'/10'):''
 return `<section class="nawHub practiceHub">${hubTitle(2,'練習室')}${resume}
 <div class="lessonBand">${lang9?select9():selectLevel()}</div>
 <div class="skillList">${sections.map(([label,body],index)=>practiceGroup(index,label,body)).join('')}</div>
 ${news27()}</section>`
}
function weekSummary(){
 const history=stats20().events.filter(e=>e[0]>=date(6)&&e[0]<=date(0))
 const days=Array.from({length:7},(_,i)=>date(6-i))
 const counts=days.map(day=>history.filter(e=>e[0]===day).length)
 const peak=Math.max(1,...counts)
 const accuracy=history.length?Math.round(100*history.filter(e=>e[2]).length/history.length)+'%':'—'
 const weekly=text30('Lượt luyện trong 7 ngày','Practice · 7 days','Latihan · 7 hari','直近7日間の練習','近七天練習次數')
 const right=text30('Đúng','Correct','Benar','正答率','答對率')
 return `<button class="weekStats" onclick="hub20(2)"><span>${weekly}　›</span><b>${right} ${accuracy}</b>
 <span class="weekBars">${days.map((day,i)=>`<span><strong>${counts[i]||'–'}</strong><i style="height:${counts[i]*42/peak}px"></i><small>${day.slice(8)}/${Number(day.slice(5,7))}</small></span>`).join('')}</span></button>`
}
function learnerSummary(){
 const xp=state.xp,streak=state.streak,rank=profile10().rank
 const labels=[text30('Ngày liên tiếp','Day streak','Hari beruntun','連続日数','連續天數'),text30('Từ đã lưu','Saved words','Kata tersimpan','保存した単語','已存單字')]
 return `<section class="nawHub profileHub">${hubTitle(4,'學習紀錄')}
 <div class="learner">${pet7('happy')}<div class="xpLevel"><b>Lv. ${1+Math.floor(xp/100)}</b><span>${xp} XP</span><progress max="100" value="${xp%100}"></progress></div>
 <div class="facts"><span><b>${streak}</b>${labels[0]}</span><span><b>${saved23().length}</b>${labels[1]}</span><span><b>${rank<0?'—':ranks[rank]}</b>TOCFL</span></div></div>
 ${weekSummary()}<div class="profileLinks">`
}
