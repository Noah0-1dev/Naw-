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
 return `<section class="nawHub practiceHub">${hubTitle(2,'練習室')}${resume}<div class="studyShortcuts">${button9(chatTitle(),"openTutor('chat')",'繁中')}${tutorLink()}</div>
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

function examRecords(){
 const labels=text30(['Lịch sử thi','Câu sai','Ôn từ'],['History','Mistakes','Words'],['Riwayat','Kesalahan','Kosakata'],['履歴','間違い','単語'],['考試紀錄','錯題','複習'])
 return '<div class="examRecords">'+['mkh','mkw','mkc'].map((id,j)=>
  `<button onclick="openExam29();$('${id}').click()">${labels[j]}</button>`
 ).join('')+'</div>'
}
// Selecting a mock exam must not move the news reader to another level.
let selectedExamBand
function selectExamBand(index){
 selectedExamBand=index
 render()
}
function arena21(){
 let saved=false
 try{saved=!!JSON.parse(nawStore().mk_save||'null')?.P}catch{}
 const band=selectedExamBand??(rank27>>1)
 const bands=['A','B','C'].map((name,j)=>
  `<button aria-pressed="${j===band}" onclick="selectExamBand(${j})"><b>Band ${name}</b><small>${name}1 – ${name}2</small></button>`
 ).join('')
 const start=text30('Thi theo Band','Start band test','Mulai ujian','受験する','開始模擬考')
 const resume=text30('Tiếp tục bài đã lưu','Resume','Lanjutkan','再開','繼續上次測驗')
 const fixed=text30('50 câu nghe · 50 câu đọc','50 listening · 50 reading','50 menyimak · 50 membaca','聴解50問・読解50問','聽力50題・閱讀50題')
 const adaptive=text30('Thi thích ứng','Adaptive test','Tes adaptif','適応型テスト','適性測驗')
 const more=text30('Đề ngắn & mục tiêu','Short tests & goals','Tes singkat','短いテスト','短測驗')
 const brief=text30('Đề tự soạn để luyện tập. Điểm thi thử không quy đổi sang điểm chứng chỉ.','Practice only. Scores are unofficial.','Simulasi mandiri, bukan skor resmi.','独自模試。公式スコアには換算できません。','自編模擬題，成績不可換算證書分數。')
 const practice=button9(T20(5),'hub20(5)','12 min')+(lang9?'':short27()+button9('Tìm mức khởi đầu','open10()')+button9('Mục tiêu điểm CAT',"go('goal')"))
 return `<div class="examHub">${hubTitle(3,'模擬考')}
 <div class="examPlan">
 ${saved?button9(resume,"openExam29();$('resume29').click()") : ''}
 <div class="bandChoices">${bands}</div>
 <p lang="zh-TW">${['日常生活','情境理解','論點分析'][band]}</p>
 <p>${fixed}</p>
 <button class="primaryExam" onclick="launch27('${"ABC"[band]}')">${start} ${'ABC'[band]}　→</button></div>
 <div class="examTools">
 ${group30(adaptive+' · CAT',button9('CAT · 35 + 35',"launch27('REAL')")+button9('CAT · 50 + 50',"launch27('CAT')"))}
 ${group30(more,practice)}
 ${examRecords()}
 </div><footer>${brief} <a target="_blank" rel="noopener" href="https://tocfl.edu.tw/tocfl/index.php/exam/test/page/19">TOCFL · 官方線上模擬平台 ↗</a></footer></div>`
}

function profile30(){
 const b=button9,s=stats20(),n=due().length,own=words.flatMap((w,i)=>S[w[0]]?[i]:[])
 const errors=lang9?b(T9(5),'go9(3)'):errorCount()?b('Câu sai khi luyện tập','review()',errorCount()):'<p>Chưa có câu sai trong bài luyện.</p>'
 const mistakes=errors+(n?b(n21(6),'due21()',n):'')+(s.miss.length?b(T20(31),'openLibrary20(31)',s.miss.length):'')+examRecords()
 const vocabulary=(s.marks.length?b(T20(19),'openLibrary20(19)',s.marks.length):'')+
 b(text30('Tải 500 từ','Export 500 words','Ekspor 500 kata','500語を書き出す','匯出 500 個單字'),'nawCsv500()','CSV')+
 group30(text30('Đã luyện','Practised','Dipelajari','学習済み','學過的詞')+' · '+own.length,own.map(j=>b(words[j][0],'dQuery=words['+j+'][0];dChosen=dQuery;dOpen()',gloss10(j))).join(''))
 const prefs=b(text30('Giao diện','Appearance','Tampilan','表示設定','外觀設定'),'openAppearance()')+
 b(lang9?T9(36):'Ngôn ngữ',"openLanguages()",names9[lang9])+
 `<button class="unit" aria-pressed="${show}" onclick="show=!show;window.labels();this.setAttribute('aria-pressed',show);this.lastElementChild.textContent=show?'✓':'–'">Pinyin <small>${show?'✓':'–'}</small></button>`
 return learnerSummary()+link10()+
 '<div class="studyShortcuts">'+reviewLink()+b(deckLabel23(),'open23()',saved23().length)+'</div>'+
 group30(text30('Sổ sai và ôn tập','Review','Tinjau','復習','錯題與複習'),mistakes)+
 group30(text30('Sổ từ','My words','Kata saya','単語帳','我的單字'),vocabulary)+
 (lang9?'':b('Mục tiêu điểm CAT',"go('goal')"))+
 '<div class="preferences">'+prefs+'</div>'+
 aiAccessLink()+sharePanel()+(lang9?'':settings30())+'</div></section>'
}

// Keep old links working until the new project is live. Never share preview hosts.
const nawChineseSite=location.origin==='https://nawchinese.pages.dev'
const nawPublicURL=nawChineseSite?'https://nawchinese.pages.dev':'https://naw-v87.pages.dev'
const nawShareQR=nawChineseSite?'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAlAAAAJQAQAAAABpmWfoAAACoklEQVR4nO3d22rEIBCAYS15/1e2F66ZkwYKbpjKL7QkWfmIN4NOJqa2sqv9bJOgoKCgoKCgoKCgoKCgoKCgoKA+7RoH1VxupZR6/6+fK+u+m+8KCgoKKrZLDiUi1ftcotX436Z9N98VFBQUVGyXPpE4pY/bHZOqili67/a7goKCgortWv3g6xz6bOup5RwgFBTUMdQyXtmclZyt67VyDhAKCuoYysQrH4skW1WLXQ3O4lbOAUJBQR1DqXjlV3s2Sum/+cow5wChoKCOoerT+zgSlWJNQ2w5BwgFBXUMVXWOSioYmjsbPXrz1Q3b7woKCgoqNlUvKnMoH7Gk6VqGcUS9KBQU1CtU9c8AR9zqrZnro59c1fEs5wChoKCOocz7OPrZn64R1T2q6mPz7jkHCAUFdQzl5lfSYm5drxhn68WcA4SCgjqGcvWiul4hzqfkXRyd4frCXUFBQUHF5vLtdk+GUorJWsUKrS/dFRQUFFRsrp7Bz5zGW836fF7NkHWAUFBQx1BmfiXH+orUuRc1B4sZrpwDhIKCOoaqdr3XTNbK5tMl117uX8m3Q0FBvUbd8yu9/pNcla21inv1kW+HgoJ6jXL7M/icVI9JfRXYz2w9A/VXUFBQr1HT/dvrPZvyFaQ6cpG/goKCepVy60F9HHdn8Psl2/qGnAOEgoI6hlp+Hyeu+nxWy++RnHOAUFBQx1AP38fpRzoyrZ4Mbr8rKCgoqNgevo/T3A6jMrsqdz8ds3IOEAoK6hjq4fs4krOK30ydvZ2Tc4BQUFDHUMt41ZuPSWMGNp4d1kK9KBQU1EvU8vs4/v2c8SaO3rmB/BUUFNSL1PL7OLOdZPQ1v39D1gFCQUEdQz1+H+dvLecAoaCgoKCgoKCgoKCgoKCgoKD+NfULunG9vwHsTfcAAAAASUVORK5CYII=':'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAlAAAAJQAQAAAABpmWfoAAACrUlEQVR4nO3d227DIAyAYTz1/V+ZXRDqE1SalEYe+pFW0TT7FG6s4Dggvd3Vfm6ToKCgoKCgoKCgoKCgoKCgoKCgrvaaHXGH+3WsX59yHZX3Zzy36gChoKCOoV7a1cy7tBGlbC5eY1Y+9/argoKCgsrtZb/4iCTufkqaf5Joz739qqCgoKBye+1+0GilR1r7VP1Qc4BQUFDHUNt4NZrmqkYmK95l2VZzgFBQUMdQLl710J9/Np8lKYP1hauCgoKCys3EK//UT94ZrBG1fA7Ln3v7VUFBQUHlJrv5nWbaYxXD7j9qDhAKCuoYyt1fxZg045TOAyXFMI1eNQcIBQV1DCU6w1vFIGk9/DqPtxafH9YcIBQU1DGU+AikvVWuqqc+9VdQUFCPUe/5YIxbtp5d45g9szX7vLDqAKGgoI6hUv3VrF8Y/dHzzwn9vJD5IBQU1EPUsl7Uxqw4O7T1WOJ+qTlAKCioYyi3PsOqfkGfCnaX4/J5+ZuvCgoKCio3tz6DXPM9nQeOz27OsD0fsWoOEAoK6hhKYu3CunJh9lqLd1zkr6CgoB6iZFW1YI9o9PJ1WfbM268KCgoKKrcUrzTXHnvze1wHi3w7FBTUI1R4PtivdRhkGbdszMrrY9UcIBQU1DHUh/uruIr7uhGvoKCgHqJSffvsi8tZxXnhKn7VHCAUFNQx1HZ/HL92+zjm54WxAqvmAKGgoI6hPu6P4/fyWs8Tv3JVUFBQULlt98cZ3+2bz+LutvK6fTUHCAUFdQz1cb+JOSfMbzevqhtqDhAKCuoYahuvdBfC9o5a2p/7T9gdc2oOEAoK6hhquz+On/V1l8+an34Fv5oDhIKCOoZavI/Tmn9j0NaI2u+8jwMFBfUotd0f5++t5gChoKCgoKCgoKCgoKCgoKCgoP419Qvfysat/7TERgAAAABJRU5ErkJggg=='
function sharePanel(){
 const title=text30('Chia sẻ Naw','Share Naw','Bagikan Naw','Nawを共有','分享 Naw')
 const copy=text30('Sao chép liên kết','Copy link','Salin tautan','リンクをコピー','複製連結')
 const qr=text30('Quét để mở Naw','Scan to open Naw','Pindai untuk membuka Naw','スキャンして開く','掃描開啟 Naw')
 return group30(title,`<div class="shareNaw">
  <img src="${nawShareQR}" width="196" height="196" alt="QR · Naw">
  <strong>${qr}</strong>
  ${typeof navigator!=='undefined'&&navigator.share?button9(title,'shareNaw(this,true)'):''}
  ${button9(copy,'shareNaw(this,false)')}
  <span role="status"></span>
  ${sourceLinks()}
 </div>`)
}
async function shareNaw(button,native){
 const panel=button.closest('.shareNaw'),status=panel.querySelector('[role=status]')
 status.textContent=''
 try{
  if(native)return await navigator.share({title:'Đảo Hoa Ngữ · Naw',url:nawPublicURL})
  await navigator.clipboard.writeText(nawPublicURL)
  status.textContent=text30('Đã sao chép','Copied','Disalin','コピーしました','已複製')
 }catch(error){
  if(native&&error.name==='AbortError')return
  const link=document.createElement('a')
  link.href=nawPublicURL
  link.textContent='Đảo Hoa Ngữ · Naw'
  status.textContent=text30('Nhấn giữ liên kết để sao chép.','Hold the link to copy it.','Tekan lama tautan untuk menyalin.','リンクを長押ししてコピーしてください。','請長按連結複製。')
  status.append(' ',link)
 }
}

function publicStudyText(){
 const item=feed27[0]
 const levels=['A1','A2','B1','B2','C1','C2']
 const sections=item.lessons.map(([body,question,choices,zh,vi,translation],index)=>{
  const answers=choices.split('|')
  return [levels[index],body,translation,question,...answers.map((a,i)=>String.fromCharCode(65+i)+'. '+a),
   'Đáp án đúng — '+answers[0],zh,vi].join('\n')
 })
 return ['Đảo Hoa Ngữ Naw · 華語島',nawPublicURL,'https://github.com/Noah0-1dev/Naw-',
  'Mẫu học liệu công khai · Bài đọc biên soạn theo tin CNA, không phải đề thi chính thức.',
  item.title,item.vi,item.date,item.source,...sections].join('\n\n')
}
function sourceLinks(){
 const txt=text30('Tải 6 bài mẫu cho AI · TXT','Download 6 samples for AI · TXT','Unduh 6 contoh untuk AI · TXT','AI用の例題6問 · TXT','下載六篇 AI 用範例 · TXT')
 const code=text30('Mã nguồn','Source code','Kode sumber','ソースコード','原始碼')
 const desc=text30('Nếu AI không mở được web, hãy gửi tệp TXT. Tệp chỉ có học liệu công khai và liên kết.','Send the TXT if the site cannot be opened. Only public lessons and links are included.','Kirim TXT jika situs tidak terbuka. Hanya materi publik dan tautan.','サイトが開けない場合は公開教材とリンクのみのTXTを送ってください。','若 AI 無法開啟網站，請傳送 TXT 檔。檔案僅含公開教材和連結。')
 return `<div class="nawFiles"><p>${desc}</p>
 <button class="unit" onclick="downloadStudyText(this)">${txt} ↓</button>
 <div class="studySource" hidden><textarea readonly aria-label="${txt}"></textarea></div>
 <a href="https://github.com/Noah0-1dev/Naw-" target="_blank" rel="noopener noreferrer">${code} · GitHub ↗</a>
 <a href="https://github.com/Noah0-1dev/Naw-/archive/refs/heads/main.zip" rel="noopener noreferrer">${code} · ZIP ↓</a>
 </div>`
}
function downloadStudyText(button){
 const text=publicStudyText()
 const fallback=button.nextElementSibling
 const field=fallback.querySelector('textarea')
 field.value=text
 fallback.hidden=false
 field.onclick=()=>field.select()
 try{
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob(['\uFEFF',text],{type:'text/plain;charset=utf-8'}))
  link.download='Naw-A1-C2.txt'
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(()=>URL.revokeObjectURL(link.href),60000)
 }catch{field.focus();field.select()}
}
