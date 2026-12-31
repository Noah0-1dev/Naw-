const gloss27={
值班:'按照排定的時間，在工作場所負責處理事務。',同意:'接受別人的意見或答應某項要求。也可當名詞，如「取得同意」。',代班:'替原本應上班的人工作。',換班:'與別人交換上班的時間。',主管:'負責管理工作、帶領員工的人。',班表:'列出每位員工上班日期和時段的表格。',排班:'安排員工工作的日期與時段。',取得:'經過努力或程序而得到。',確認:'查明事情是否正確或已經完成。',手續:'辦理事情時必須完成的步驟。',群組:'由多位成員組成、可共同傳送訊息的群體。',通知:'把消息或安排告訴相關的人。',補件:'申請後再補上缺少的文件。',補交:'把先前沒交的資料或作業再交上去。',申請:'向相關單位提出要求，希望獲得許可或補助。',助學金:'為了幫助學生繼續就學而提供的補助金。',獎學金:'為鼓勵學生而頒發的金錢獎助，條件依各方案而定。',獎助學金:'獎勵或幫助學生就學的款項。',助學貸款:'為了支付就學費用而借的錢，日後必須償還。',截止:'到了規定的時間就停止受理。',成績單:'記錄學生各科成績的文件。',期限:'規定完成某件事的時間範圍。',受理:'正式接受申請並開始處理。',未獲:'還沒有得到，或經審查後沒有得到。',審查:'依規定檢查資料，判斷是否符合條件。',期末:'一個學期接近結束的時候。',期末考:'學期結束前舉行的考試。',圖書館:'提供圖書、資料供人借閱或查詢的場所。',預約:'事先約好時間或保留名額。',座位:'供人坐的位子。',書包:'用來裝書本和文具的袋子。',同事:'在同一個工作單位一起工作的人。',開放:'允許他人進入、使用或申請。',依據:'作為判斷或決定的根據。',原則:'判斷或辦事時所遵循的基本準則。',若:'表示假設，相當於「如果」。',尚未:'到現在還沒有。',視同:'當作相同的情況處理。',提前:'比原定的時間更早。',疾病:'身體或心理出現不健康的狀況。',突發:'突然發生，事先沒有預料到。',無法:'沒有辦法做到。',申請表:'辦理申請時要填寫的表格。',調整:'改變原來的安排，使它更合適。',平均:'把總數除以份數所得到的數值。也指均勻分配。',交通:'人或物在不同地點之間的往來運輸。',捷運:'在都市中快速運送乘客的大眾運輸系統。',公車:'在固定路線上行駛，供大眾搭乘的汽車。',散場:'活動結束，參加的人陸續離開。',費用:'辦事情或使用服務所要付的錢。',價格:'購買商品或服務所需付出的金額。',搭乘:'使用交通工具前往某處。',考量:'把相關因素放在一起仔細思考。',調度:'根據情況安排人員、車輛或物資。',觀點:'看事情的角度和想法。',強調:'特別指出某件事的重要性。',指出:'把問題或事實明確地說出來。',未必:'不一定如此。',並非:'用來否定某個說法，意思是「並不是」。',以免:'為了避免後面所說的情況發生。',顧客:'到店裡購物或接受服務的人。',中文:'漢語或用漢字寫成的文字。',使用:'拿某種工具或方法來做事。',學生:'在學校或其他場所學習的人。',可能:'表示事情有機會發生，但還不能確定。',下列:'下面列出的內容。',不符合:'和某個條件、標準或事實不一致。',未被提及:'在文章或談話中沒有說到。',為何:'詢問原因，相當於「為什麼」。',關於:'用來引出談論的主題。',習慣:'經常重複而逐漸形成的行為方式。',建議:'提出想法，讓別人參考。',如果:'引出假設的情況。',提出:'把意見、問題或要求說出來或交出去。',原因:'使事情發生的因素。',結果:'事情發展到最後所形成的狀況。',影響:'使別人的想法、行為或事情的發展產生變化。',讀者:'閱讀書報或文章的人。',時間:'事情發生的時刻或持續的長短。',小時:'時間單位，一小時等於六十分鐘。',增加:'使數量變多。',減少:'使數量變少。',解釋:'把意思或原因說清楚。',贊成:'認為某個說法或做法是好的，表示支持。',實際:'真實存在或確實發生的。',付款:'把應付的錢交給對方。',服務:'為別人提供協助或便利。',飲料:'可以喝的液體，例如茶、果汁等。',信用卡:'先向發卡機構借用額度消費，再依約繳款的卡片。',重複:'把已經做過的事再做一次。',作者:'寫出文章或創作作品的人。'}
const cache27=new Map()
function zh27(z,g){
 const def=gloss27[z]||(/[一-鿿]/.test(g||'')&&g!==z?g:'')
 return '<section class="zh27" lang="zh-TW">'+(def?'<b>中文釋義</b><p>'+escapeText(def)+'</p>':'')+'<details data-z="'+escapeText(z)+'" ontoggle="if(this.open)lookup27(this)"><summary>萌典 · 中文釋義與例句 ↗</summary><div aria-live="polite"></div><a target="_blank" rel="noopener noreferrer" href="https://www.moedict.tw/'+encodeURIComponent(z)+'">開啟萌典 · Tra trực tiếp ↗</a></details></section>'
}
function parse27(x){
 const out=[]
 for(const h of x.heteronyms||x.h||[])for(const d of h.definitions||h.d||[]){
 let a=d.def||d.f||'',b=d.example||d.e||[]
 if(typeof a==='string'&&a)out.push([a,Array.isArray(b)?b.filter(t=>typeof t==='string'):[]])
 }
 return out
}
async function lookup27(el){
 const z=el.dataset.z,box=el.querySelector('div')
 if(!box||!z||box.dataset.ready)return
 box.textContent='查詢中…'
 try{
 let rows=cache27.get(z)
 if(!rows){
 const controller=new AbortController(),t=setTimeout(()=>controller.abort(),6500)
 try{const r=await fetch('https://www.moedict.tw/uni/'+encodeURIComponent(z)+'.json',{signal:controller.signal,referrerPolicy:'no-referrer',credentials:'omit'})
 if(!r.ok)throw Error()
 rows=parse27(await r.json())
 if(!rows.length)throw Error()
 cache27.set(z,rows)}finally{clearTimeout(t)}
 }
 box.innerHTML=rows.map(([a,b])=>'<p>'+escapeText(a)+'</p>'+b.map(s=>'<div>'+escapeText(s)+'</div>'+line25(s)).join('')).join('')+'<small>教育部《重編國語辭典修訂本》 · 萌典 · <a href="https://creativecommons.org/licenses/by-nd/3.0/tw/" target="_blank" rel="noopener">CC BY-ND 3.0 TW</a></small>'
 box.dataset.ready='1'
 }catch{box.textContent='暫時查不到此詞，請試下方連結。 · Chưa tải được mục này.'}
}
function load27(id,z){
 const box=$(id)?.querySelector?.('.zh27 details')
 if(box&&box.dataset.z===z&&!gloss27[z]&&!box.parentElement.querySelector('b')&&/^[一-鿿]{1,10}$/.test(z))box.open=true
}
const lvl27=['A1','A2','B1','B2','C1','C2']
let rank27=3
try{const l=nawStore().getItem('naw-level');if(lvl27.includes(l))rank27=lvl27.indexOf(l)}catch{}
function choose27(n){rank27=+n;try{nawStore().setItem('naw-level',lvl27[n])}catch{}render()}
function band27(){return '<select aria-label="Band" onchange="choose27(this.value)">'+lvl27.map((x,j)=>'<option value="'+j+'" '+(rank27===j?'selected':'')+'>Band '+x[0]+' · '+x+'</option>').join('')+'</select>'}
const newsTitle27=()=>text30('Đọc tin Đài Loan','Taiwan news','Berita Taiwan','台湾ニュース','臺灣新聞')
function news27(){
 return '<section class="front27"><div class="line27"><b>'+newsTitle27()+'</b>'+band27()+'</div>'+feed27.slice(0,2).map(newsBtn27).join('')+(feed27.length>2?group30('更多 · '+(feed27.length-2),feed27.slice(2).map((r,i)=>newsBtn27(r,i+2)).join('')):'')+'</section>'
}
function newsBtn27(r,i){return '<button onclick="read27('+i+')" class="newsbtn27"><small>CNA · '+r.date+'</small><strong>'+escapeText(r.title)+'　›</strong>'+(lang9===0?escapeText(r.vi):'')+'</button>'}
function learn30(){
 return '<section class="clean27"><h2>'+label30(2)+'</h2>'+news27()+group30(text30('Luyện theo kỹ năng','Skills','Keterampilan','スキル別','分項練習'),skills27()+study31()+button9('口語',"$(&quot;slo&quot;).click()"))+group30(text30('Lộ trình và ôn tập','Study plan & review','Rencana belajar','学習と復習','進度與複習'),routeLink13()+button9(deckLabel23(),'open23()')+button9(T20(7),'hub20(7)','500')+(lang9?'':button9('Ôn câu sai','review()',errorCount())))+'</section>'
}
function testBand27(){return '<select aria-label="Band" onchange="choose27(this.value)">'+['A','B','C'].map((b,j)=>'<option value="'+(2*j+1)+'" '+(j===(rank27>>1)?'selected':'')+'>Band '+b+' · '+b+'1–'+b+'2</option>').join('')+'</select>'}
function arena21(){
 let resume=false;try{resume=!!JSON.parse(nawStore().mk_save||'null')?.P}catch{}
 const action=resume?'resume29':''
 return '<section class="clean27"><h2>'+label30(3)+'</h2><section class="front27"><div class="line27"><b>聽力 ＋ 閱讀</b>'+testBand27()+'</div><p>'+['日常生活 · A1–A2','情境理解 · B1–B2','論點分析 · C1–C2'][rank27>>1]+'</p><p>'+text30('Đề theo Band · 50 nghe + 50 đọc','Fixed band · 50 listening + 50 reading','50 menyimak + 50 membaca','聴解50問＋読解50問','分級測驗 · 聽力與閱讀各50題')+'</p>'+button9(text30('Thi theo Band','Start band test','Mulai ujian','受験する','開始模擬考'),"launch27()",lvl27[rank27][0])+(resume?button9(text30('Tiếp tục bài đã lưu','Resume','Lanjutkan','再開','繼續上次測驗'),"openExam29();$(&quot;resume29&quot;).click()"):'')+'</section>'+
 group30(text30('Luyện thích ứng và đề ngắn','Adaptive & short tests','Tes adaptif dan singkat','短いテスト','適性與短測驗'),button9('CAT mô phỏng · 35 + 35',"launch27('REAL')")+button9('CAT mô phỏng · 50 + 50',"launch27('CAT')")+button9(T20(5),'hub20(5)','12 min')+(!lang9?short27()+button9('Tìm mức khởi đầu','open10()')+button9('Mục tiêu điểm CAT',"go('goal')"):''))+
 group30(text30('Lịch sử và chữa bài','Scores & review','Hasil dan ulasan','成績と復習','紀錄與訂正'),['mkh','mkw','mkc'].map((id,j)=>button9(lang9===0?['Lịch sử thi','Câu sai','Ôn từ'][j]:['考試紀錄','錯題','複習'][j],"openExam29();$(&quot;"+id+"&quot;).click()")).join(''))+
 '<p class="fine27">'+text30('Đề tự soạn. Mỗi Band gồm hai mức. CAT mô phỏng, không quy đổi điểm chứng chỉ.','Independent mock. Two levels per band. No official scores.','Simulasi mandiri, bukan skor resmi.','独自模試。公式スコアには換算できません。','自編模擬題，每級別涵蓋兩級，成績不可換算證書分數。')+'</p><a target="_blank" rel="noopener" href="https://tocfl.edu.tw/tocfl/index.php/exam/test/page/19">TOCFL · 官方線上模擬平台 ↗</a></section>'
}
function launch27(b=lvl27[rank27][0]){openExam29();$('mk').querySelector('[data-b="'+b+'"]').click()}
let current27
function exit29(kind='back'){
 if(kind==='save')return text30('Lưu & thoát','Save & exit','Simpan & keluar','保存して終了','儲存並退出')
 if(kind==='close')return '× '+text30('Đóng','Close','Tutup','閉じる','關閉')
 return '← '+text30('Quay lại','Back','Kembali','戻る','返回')
}
function read27(i){
 const item=feed27[i], [body,q,opts,zh,vi]=item.lessons[rank27],key=opts.split('|')[0],options=mix(opts.split('|'))
 current27={rank:rank27,item,body,q,key,options,zh,vi}
 const d=$('reader27')
 d.innerHTML='<div class="line27"><b>'+lvl27[rank27]+'　'+text30('Đọc hiểu','Reading','Membaca','読解','閱讀理解')+'</b><button type="button" class="exit29" autofocus onclick="this.closest(&quot;dialog&quot;).close()">'+exit29()+'</button></div><small>新聞改寫 · CNA · '+item.date+'</small><h2>'+escapeText(item.title)+'</h2><article class="body27 pass" lang="zh-TW">'+escapeText(body)+'</article>'+translation28(body)+grammarView(body)+'<b lang="zh-TW">'+escapeText(q)+'</b>'+options.map((x,j)=>'<button lang="zh-TW" class="option27" onclick="check27('+j+')">'+'ABCD'[j]+'　'+escapeText(x)+'</button>').join('')+'<section id="result27" aria-live="polite"></section><p><a target="_blank" rel="noopener" href="'+item.source+'">中央社 · '+item.date+' ↗</a></p>'
 d.showModal();d.scrollTop=0;tap27(d.querySelector('article'))
}
function tap27(el){
 initWords()
 el.innerHTML=splitTap(el.textContent).map(z=>tapBank.has(z)&&/[一-鿿]/.test(z)?'<span class="tap8" tabindex="0" role="button" onkeydown="if(event.key===&quot;Enter&quot;)this.click()" onclick="showWord(this)">'+escapeText(z)+'</span>':escapeText(z)).join('')
}
function check27(j){
 const {options,key,zh,vi}=current27
 if(!current27.graded){
  current27.graded=true
  const history=state.readArticles??={}
  const completed=history[lvl27[current27.rank]]??=[]
  if(!completed.includes(current27.item.source)){
   completed.push(current27.item.source)
   save()
   if($('glassCount'))$('glassCount').textContent=glassCount()
  }
  reviewUpdate(newsKey(current27.item,current27.rank),options[j]===key)
 }
 $('reader27').querySelectorAll('.option27').forEach((b,k)=>{b.disabled=true;b.classList.add(options[k]===key?'right27':k===j?'wrong27':'other27')})
 const r=$('result27');r.innerHTML='<h3>'+(options[j]===key?'✓ 正確':'✗ 正解　'+'ABCD'[options.indexOf(key)])+'</h3><p lang="zh-TW">'+escapeText(zh)+'</p><p>'+escapeText(vi)+'</p><button class="exit29" onclick="$(&quot;reader27&quot;).close()">'+exit29()+'</button>'
 tap27(r.querySelector('[lang]'));r.scrollIntoView({block:'nearest'})
}
function profile30(){
 const b=button9,s=stats20(),n=due().length,own=words.flatMap((w,i)=>S[w[0]]?[i]:[])
 let errors=lang9?b(T9(5),'go9(3)'):errorCount()?b('Câu sai khi luyện tập','review()',errorCount()):'<p>Chưa có câu sai trong bài luyện.</p>'
 return '<div class="hub lean30"><h2>'+label30(4)+'</h2>'+link10()+reviewLink()+
 group30(text30('Sổ sai và ôn tập','Review','Tinjau','復習','錯題與複習'),errors+(n?b(n21(6),'due21()',n):'')+(s.miss.length?b(T20(31),'openLibrary20(31)',s.miss.length):'')+b(label30(3)+' · '+text30('Câu sai','Mistakes','Kesalahan','間違い','錯題'),"openExam29();$('mkw').click()")+b(label30(3)+' · '+text30('Ôn từ','Cards','Kartu','単語','單字'),"openExam29();$('mkc').click()"))+
 group30(text30('Sổ từ','My words','Kata saya','単語帳','我的單字'),b(deckLabel23(),'open23()',saved23().length)+(s.marks.length?b(T20(19),'openLibrary20(19)',s.marks.length):'')+group30(text30('Đã luyện','Practised','Dipelajari','学習済み','學過的詞')+' · '+own.length,own.map(j=>b(words[j][0],'dQuery=words['+j+'][0];dChosen=dQuery;dOpen()',gloss10(j))).join('')))+
 b(T20(2),'hub20(2)',text30('7 ngày','7 days','7 hari','7日','7 天'))+(lang9?'':b('Mục tiêu điểm CAT',"go('goal')"))+
 b(lang9?T9(36):'Ngôn ngữ',"openLanguages()",names9[lang9])+b('Pinyin','show=!show;render()',show?'✓':'–')+
 (lang9?'':(true?'':b('Đồng bộ tài khoản',"go('social')"))+settings30())+'</div>'
}
