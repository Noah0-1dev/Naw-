let sentences32, online32=new Map(), pending32
function key32(s){return s.trim().replaceAll('臺','台').replace(/\s+/gu,'').replace(/[。！？.!?]+$/u,'')}
function everyday32(s){
 const m=s.match(/^(今天|明天|後天|昨天|今晚|明晚)?(我|我們|你|你們|他|她|他們|她們)(今天|明天|後天|昨天|今晚|明晚)?(不想|想|打算|不用|不必|可以|不能|必須|要|會|不會|已經|還沒|正在)?(去|到)?(圖書館|學校|公司|超市|便利商店|醫院|車站|銀行|郵局|餐廳|市場|咖啡廳|健身房)?(看書|念書|讀書|上班|下班|值班|上課|買東西|看醫生|吃飯|吃早餐|吃午餐|吃晚餐|喝咖啡|運動|領錢|寄信|等車|請假|換班|加班|回家|考試|學中文|找工作|交作業|申請助學金|申請獎學金)?(了)?(嗎)?$/)
 if(!m)return ''
 let [,a,p,b,v,go,place,act,done,ask]=m
 if(ask&&v==="要"&&go||a&&b||!act&&!place||go&&!place&&!act||place&&!go||done&&v&&v!=='已經'||done&&ask||v==='已經'&&!done&&ask||ask&&['不想','不能','不會','還沒'].includes(v))return ''
 const t={今天:'hôm nay',明天:'ngày mai',後天:'ngày kia',昨天:'hôm qua',今晚:'tối nay',明晚:'tối mai',我:'mình',我們:'chúng mình',你:'bạn',你們:'các bạn',他:'anh ấy',她:'cô ấy',他們:'họ',她們:'họ',不想:'không muốn',想:'muốn',打算:'định',不用:'không cần',不必:'không cần',可以:'có thể',不能:'không thể',必須:'phải',要:'phải',會:'sẽ',不會:'sẽ không',已經:'đã',還沒:'chưa',正在:'đang',圖書館:'thư viện',學校:'trường',公司:'công ty',超市:'siêu thị',便利商店:'cửa hàng tiện lợi',醫院:'bệnh viện',車站:'nhà ga',銀行:'ngân hàng',郵局:'bưu điện',餐廳:'nhà hàng',市場:'chợ',咖啡廳:'quán cà phê',健身房:'phòng tập',看書:'đọc sách',念書:'học bài',讀書:'học bài',上班:'đi làm',下班:'tan làm',值班:'trực',上課:'đi học',買東西:'mua đồ',看醫生:'đi khám',吃飯:'ăn cơm',吃早餐:'ăn sáng',吃午餐:'ăn trưa',吃晚餐:'ăn tối',喝咖啡:'uống cà phê',運動:'tập thể dục',領錢:'rút tiền',寄信:'gửi thư',等車:'đợi xe',請假:'xin nghỉ',換班:'đổi ca',加班:'tăng ca',回家:'về nhà',考試:'thi',學中文:'học tiếng Trung',找工作:'tìm việc',交作業:'nộp bài',申請助學金:'xin trợ cấp học tập',申請獎學金:'xin học bổng'}
 let text=[t[a||b],t[p],ask&&v!=='可以'?'có':'',v==='要'&&go?'sẽ':t[v],place?'đến':go&&!t[act]?.startsWith('đi ')?'đi':'',t[place],place?t[act]?.replace(/^đi /,''):t[act],done?'rồi':'',ask?'không':''].filter(Boolean).join(' ')
 return text[0].toUpperCase()+text.slice(1)+(ask?'?':'.')
}
const reverseExamples=new Map()
function viSentenceKey(value){
 return value.normalize('NFC').toLowerCase().trim().replace(/\s+/gu,' ').replace(/[.!。！]+$/u,'')
}
function exampleInChinese(s){
 if(!sentences32)known32('')
 return reverseExamples.get(viSentenceKey(s))||''
}
function known32(s){
 if(!sentences32){
  sentences32=new Map()
  function add(a,b){
   if(typeof a!=='string'||typeof b!=='string'||!b.trim()||!/[一-鿿]/.test(a))return
   sentences32.set(key32(a),b)
   const vi=viSentenceKey(b)
   if(!vi.includes(' ')||!/[.!?。！？]$/u.test(a))return
   const prior=reverseExamples.get(vi)
   if(prior===undefined)reverseExamples.set(vi,a)
   else if(key32(prior)!==key32(a))reverseExamples.set(vi,'')
  }
  for(const item of feed27)for(const lesson of item.lessons)add(lesson[0],lesson[5])
  for(const examples of localExamples.values())for(const [a,v] of examples)add(a,v)
  for(const [,,,,a,v] of grammarGuides)add(a,v)
  for(let w of words.concat(dMore))add(w[3],w[4])
  for(let w of dExtra.concat(rows26))add(w[0],w[1])
  for(let w of patterns)add(w[2],w[3])
  for(let w of dialogues){add(w[2],w[3]);add(w[4],w[7])}
  for(let w of quickVI.values())add(w.ex,w.tr)
  for(let [a,p] of stories28)add(a,p.map(t=>t[1]).join(' '))
  for(let [a,b] of [
   ['我想申請助學金','Mình muốn xin trợ cấp học tập.'],['我想申請獎學金','Mình muốn xin học bổng.'],
   ['今天誰值班','Hôm nay ai trực vậy?'],['我今天要值班','Hôm nay mình phải trực.'],['你今天要上班嗎','Hôm nay bạn có phải đi làm không?'],
   ['我今天不用上班','Hôm nay mình không phải đi làm.'],['我想跟你換班','Mình muốn đổi ca với bạn.'],
   ['你可以幫我代班嗎','Bạn làm thay ca của mình được không?'],['明天可以跟我換班嗎','Mai bạn đổi ca với mình được không?'],
   ['我不知道你有傳訊息給我','Mình không biết là bạn có nhắn cho mình.'],
   ['雙方同意協商解決爭端','Hai bên nhất trí giải quyết tranh chấp bằng thương lượng.'],
   ['請問這個多少錢','Cho mình hỏi cái này bao nhiêu tiền ạ?'],['你好','Xin chào!'],['謝謝你','Cảm ơn bạn!']
  ])add(a,b)
 }
 const parts=s.match(/[^。！？!?\n]+[。！？!?]*/gu)||[], vi=parts.filter(x=>x.trim()).map(x=>sentences32.get(key32(x))||(/[？?]$/.test(x)?'':linkedTranslation(key32(x)))||everyday32(key32(x))||translateStatement(x))
 return sentences32.get(key32(s))||(vi.length&&vi.every(Boolean)?vi.join(' '):'')
}
function label32(vi,zh,en){return local20(vi,zh,en)}
let translationDirection='auto'
const han33=s=>/\p{Script=Han}/u.test(s)
function sourceLanguage(s){return translationDirection==='auto'?(han33(s)?'zh':'vi'):translationDirection}
function changeTranslationDirection(v){
 translationDirection=v;clearTimeout(dTimer);dChosen='';dQuery=$('dFind').value;dResults()
}
function chunks33(s,max=470){
 let a=[],line='',n=0,enc=new TextEncoder()
 for(let token of s.split(/(?<=[。！？!?；;，,\n])/u)){
  if(!token)continue
  let bytes=enc.encode(token).length
  if(n+bytes>max&&line){a.push(line);line='';n=0}
  for(const c of token){
   let size=enc.encode(c).length
   if(n+size>max){a.push(line);line='';n=0}
   line+=c;n+=size
  }
 }
 if(line)a.push(line)
 return a
}
function hint33(s){
 const found=[],seen=new Set()
 for(const x of splitTap(s)){
  if(seen.has(x)||!han33(x))continue
  seen.add(x)
  const row=tapBank.get(x)
  if(row?.v)found.push([x,row])
 }
 found.sort((a,b)=>(b[0].length>1)-(a[0].length>1))
 return found.length?'<details class="parts33"><summary>'+label32('Từ trong câu','句中詞語','Vocabulary')+' · '+found.length+'</summary>'+found.slice(0,40).map(([z,w])=>'<div><button onclick="showWord(this)">'+escapeText(z)+'</button> '+escapeText(w.p||'')+' · '+escapeText(w.v)+'</div>').join('')+'</details>':''
}
function renderHan33(el,s){
 el.textContent=s
 tap27(el)
}
function sentence32(q,force=false){
 const s=dQuery.trim()
 if(!s)return false
 initWords()
 let zh=sourceLanguage(s)==='zh',exact=zh&&(tapBank.get(s)||dRows.find(r=>r.keys[5]===q||r.keys[0]===q))
 const reverse=!zh&&s.includes(' ')?exampleInChinese(s):''
 if(!force&&translationDirection==='auto'&&!zh&&!reverse)return false
 if(!force&&exact&&translationDirection==='auto'&&!/[。！？!?]/u.test(s))return false
 const known=zh?(known32(s)||exact?.v):reverse||dRows.find(w=>w.v&&w.v.toLowerCase()===s.toLowerCase())?.z
 dList=[]
 const out=$('dOutput'),l=label32
 out.innerHTML='<article class="sentence32"><div class="shead32"><b>'+(zh?'繁中 → Tiếng Việt':'Tiếng Việt → 繁中')+'</b>'+(zh?'<button type="button" onclick="talk(dQuery.trim(),false,$(\'voice32\'))">▷ '+T20(21)+'</button>':'')+'</div><div class="original32"></div><small id="voice32"></small><div id="meaning32" role="status"></div><div id="actions32"></div><div id="study33"></div></article>'
 const orig=out.querySelector('.original32')
 if(zh){
  orig.lang='zh-TW';renderHan33(orig,s)
  $('study33').innerHTML=study33(s)
 }else orig.textContent=s
 setup33(s,!!zh,known)
 return true
}
function study33(s){
 const related=dailyTerms.find(([term])=>s.includes(term))
 return (related?contrastGuide(related[0]):'')+grammarView(s)+'<small>'+label32('Chạm chữ Trung để xem nghĩa và lưu từ.','點選詞語查義或加入複習。','Tap Chinese words for definitions and review.')+'</small><details class="parts33"><summary>Pinyin · '+label32('tham khảo','參考','reference')+'</summary><span>'+escapeText(py25(s))+'</span></details>'+hint33(s)
}
function link32(s,zh){
 return '<a target="_blank" rel="noopener noreferrer" href="https://translate.google.com/?sl='+(zh?'zh-TW':'vi')+'&amp;tl='+(zh?'vi':'zh-TW')+'&amp;op=translate&amp;text='+encodeURIComponent(s)+'">'+label32('Mở Google Dịch','用 Google 翻譯開啟','Open Google Translate')+' ↗</a>'
}
function setup33(s,zh,known){
 const cached=online32.get((zh?'z':'v')+s)
 if(known||cached){result33(s,zh,known||cached.text,known?'':cached.provider);return}
 const l=label32
 $('actions32').innerHTML='<button class="go32" type="button" onclick="translate32()">'+(zh?l('Dịch sang tiếng Việt','翻成越南文','Translate to Vietnamese'):l('Dịch sang Trung phồn thể','翻成繁體中文','Translate to Traditional Chinese'))+'</button><small>'+l('Khi bấm dịch, nội dung có thể được gửi đến Google và MyMemory. Không nhập thông tin riêng tư.','按下翻譯後，內容可能傳送至 Google 和 MyMemory。請勿輸入個資。','Translation may send text to Google and MyMemory. Avoid personal data.')+'</small>'
}
function result33(s,zh,t,provider){
 const box=$('meaning32')
 box.lang=zh?'vi':'zh-TW'
 if(zh)box.textContent=t
 else{
  renderHan33(box,t)
  $('study33').innerHTML='<button onclick="talk($(\'meaning32\').textContent)">▷ '+T20(21)+'</button>'+study33(t)
 }
 $('actions32').innerHTML=(provider?'<small>'+label32('Dịch máy · Từ nhiều nghĩa nên tra trong câu','機器翻譯 · 多義詞請搭配上下文','Machine translation · Add context for ambiguous words')+' · '+escapeText(provider)+'</small>':'')+link32(s,zh)
}
async function engine33(part,zh,provider,signal){
 const from=zh?'zh-TW':'vi',to=zh?'vi':'zh-TW'
 const url=provider==='Google'?'https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl='+from+'&tl='+to+'&q=':'https://api.mymemory.translated.net/get?langpair='+(zh?'zh%7Cvi':'vi%7Czh-TW')+'&q='
 const c=new AbortController(),cancel=()=>c.abort(),timer=setTimeout(cancel,6500)
 signal.addEventListener('abort',cancel,{once:true})
 try{
  const r=await fetch(url+encodeURIComponent(part),{credentials:'omit',referrerPolicy:'no-referrer',signal:c.signal,cache:'no-store'})
  if(!r.ok)throw Error()
  const j=await r.json()
  const t=(provider==='Google'?j[0].map(x=>x[0]).join(''):+j.responseStatus===200?j.responseData.translatedText:'').trim()
  if(!t||/MYMEMORY WARNING|PLEASE SELECT|INVALID LANGUAGE|QUERY LENGTH LIMIT|INVALID SOURCE|INVALID TARGET/i.test(t)||(zh&&han33(part)&&!/[\p{Script=Latin}]/u.test(t))||(!zh&&/\p{L}/u.test(part)&&!han33(t)))throw Error()
  return t
 }finally{clearTimeout(timer);signal.removeEventListener('abort',cancel)}
}
async function translate32(){
 const s=dQuery.trim(),box=$('meaning32'),btn=$('actions32')?.querySelector('button'),l=label32
 if(!btn||btn.disabled||!s)return
 if(!navigator.onLine){
  box.textContent=l('Dịch trực tuyến cần kết nối mạng. Bạn vẫn tra được từ và câu có sẵn.','連線後才能使用線上翻譯。仍可查詢內建詞句。','Connect to translate online. Saved dictionary entries remain available.')
  return
 }
 const zh=sourceLanguage(s)==='zh',ctrl=pending32=new AbortController(),timer=setTimeout(()=>ctrl.abort(),30000)
 const current=()=>box===$('meaning32')&&s===$('dFind')?.value.trim()
 btn.disabled=true;box.textContent=l('Đang dịch…','翻譯中…','Translating…')
 try{
  let text='',provider=''
  for(const name of ['Google','MyMemory']){
   if(ctrl.signal.aborted||!current())break
   try{
    let a=[]
    for(const part of chunks33(s,name==='Google'?1300:460)){
     if(ctrl.signal.aborted||!current())throw Error()
     a.push(/\p{L}/u.test(part)?await engine33(part,zh,name,ctrl.signal):part)
    }
    text=a.join(zh?' ':'');provider=name;break
   }catch{}
  }
  if(!current())return
  if(!text)throw Error()
  if(online32.size>=30)online32.delete(online32.keys().next().value)
  online32.set((zh?'z':'v')+s,{text,provider});result33(s,zh,text,provider)
 }catch{
  if(current()){
   box.textContent=l('Chưa lấy được bản dịch. Mở câu đã điền sẵn bên dưới hoặc thử lại.','暫時無法取得翻譯。請開啟下方連結或重試。','Translation unavailable. Open the prefilled link or retry.')
   box.insertAdjacentHTML('beforeend','<br>'+link32(s,zh))
  }
 }finally{clearTimeout(timer);btn.disabled=false;if(pending32===ctrl)pending32=null}
}
function submit32(){
 clearTimeout(dTimer);let i=$('dFind');dQuery=i.value;dChosen='';i.blur();dResults()
 if(dQuery.trim()&&dList.length&&dList[0].keys.includes(dn(dQuery.trim())))dPick(0,true)
 if($('ask33')?.checked&&$('actions32')?.querySelector('button'))translate32()
}
