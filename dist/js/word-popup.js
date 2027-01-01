let tapBank,tapTarget,tapFull
function initWords(){
 if(tapBank&&(tapFull||!data20))return
 tapFull=!!data20
 if(!data20)fetch20()
 dBuild()
 tapBank=new Map(dRows.map(r=>[r.z,r]))
 for(const [z,r] of quickVI)tapBank.set(z,{...tapBank.get(z),...r,b:r.b||tapBank.get(z)?.b||''})
}
function splitTap(s){
 initWords()
 let pieces=[]
 for(let i=0;i<s.length;){
 let z=''
 for(let k=Math.min(10,s.length-i);k>0;k--){
 let sub=s.slice(i,i+k)
 if(quickVI.has(sub)){z=sub;break}
 }
 if(z.length<2)for(let k=Math.min(10,s.length-i);k>z.length;k--){
 let sub=s.slice(i,i+k)
 if(tapBank.has(sub)&&(!z||tapBank.get(sub).v)) {z=sub;break}
 }
 pieces.push(z||s[i]);i+=z.length||1
 }
 return pieces
}
function tapInfo(z,row){
 const r=tapBank.get(z),e=escapeText
 if(!r)return ''
 const base=r.id>=0&&r.id<500?words[r.id]:dMore.find(w=>w[0]===z)
 let tip=dExplain[z]?.[1]||dTips[z]||'',ex=r.ex?[r.ex,r.tr]:base?.slice(3,5)
 if(!ex&&z.length>1)ex=words.find(w=>w[3].includes(z))?.slice(3,5)
 const meaning=r.v||known32(z)||''
 const sample=samples25(z,ex,row)
 const pronunciation=[r.p,r.b].filter(Boolean).join(' · ')
 const definition=meaning?e(meaning):'Chưa có nghĩa Việt trong máy. Hãy xem phần giải thích tiếng Trung.'
 return [
  '<div class="readas">'+e(pronunciation)+'</div>',
  '<div class="meaning"><b>'+definition+'</b></div>',
  tip?'<p>'+e(tip)+'</p>':'',
  z==='值班'?'<p>值班主管 · zhíbān zhǔguǎn · Quản lý trực ca<br>代班 · dàibān · Làm thay ca cho đồng nghiệp<br>換班 · huànbān · Đổi ca</p>':'',
  contrastGuide(z),help24(z,false),sample,nawProfile.tutor?tutorLink("word"):"",zh27(z,r.g),contextView28(z,row)
 ].join('')
}
function showWord(el){
 const z=el.textContent,d=$('wordSheet')
 tapTarget=el;el.classList.add('chosen')
 $('wordTitle').textContent=z;$('wordInfo').innerHTML=tapInfo(z,current28(el));$('tapMsg').textContent=''
 if(!lang9&&(z==='期末考'||z==='期末考試')){
 const a=document.createElement('div');a.className='sample';a.textContent='期末 · qí mò · ㄑㄧˊ ㄇㄛˋ · Cuối học kỳ　考 · kǎo · Thi';$('wordInfo').append(a)
 }
 $('sayWord').textContent='▷ '+T20(21);$('sayWord').onclick=()=>talk(z,false,$('tapMsg'))
 paintSave23($("save23"),z);load27('wordInfo',z)
 addVoiceTools(z,el)
 $('closeWord').textContent=exit29('close');$('closeWord').setAttribute('aria-label',text30('Đóng','Close','Tutup','閉じる','關閉'))
 d.showModal();d.scrollTop=0
}
function enableTap(){
 const app=$('app'),pass=app.querySelector('.pass')
 if(!pass||!pass.isConnected||pass.dataset.tapped||pass.querySelector('.tap8'))return
 pass.dataset.tapped='1'
 let areas=[pass],question=app.querySelector('.pass ~ article')
 if(question)areas.push(question)
 for(const old of app.querySelectorAll('.pass ~ button.opt:disabled')){
 const box=document.createElement('div');box.className=old.className;box.innerHTML=old.innerHTML
 box.style.cssText='border:2px solid var(--border);border-radius:4px 16px;padding:14px;margin:12px 0;font-weight:700'
 old.replaceWith(box);areas.push(box)
 }
 for(const area of areas){
 const walk=document.createTreeWalker(area,NodeFilter.SHOW_TEXT),nodes=[]
 while(walk.nextNode())if(/[一-鿿]/.test(walk.currentNode.data))nodes.push(walk.currentNode)
 for(const node of nodes){
 const frag=document.createDocumentFragment()
 for(const run of node.data.split(/([一-鿿]+)/)){
 if(!/[一-鿿]/.test(run)){frag.append(run);continue}
 for(const z of splitTap(run)){
 if(!tapBank.has(z)){frag.append(z);continue}
 const el=document.createElement('span');el.className='tapWord';el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-haspopup','dialog');el.textContent=z
 el.onclick=()=>showWord(el);el.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();showWord(el)}}
 frag.append(el)
 }
 }
 node.replaceWith(frag)
 }
 }
 const hint=document.createElement('small');hint.className='tapHint';hint.textContent=text30('Chạm vào từ tiếng Trung để xem nghĩa','Tap a Chinese word for its meaning','Ketuk kata Mandarin untuk melihat artinya','中国語の単語をタップして意味を見る','輕觸中文詞語查看釋義');pass.before(hint);const vi=translation28(pass.textContent);if(vi)pass.insertAdjacentHTML('afterend',vi)
}
$('deck23').onclose=()=>{window.speechSynthesis?.cancel();const b=document.querySelector('button[onclick="open23()"] small');if(b)b.textContent=saved23().length+' ›'}
$('closeWord').onclick=()=>$('wordSheet').close()
$('wordSheet').onclick=ev=>{if(ev.target===ev.currentTarget&&ev.clientY<ev.currentTarget.getBoundingClientRect().top)ev.currentTarget.close()}
$('wordSheet').onclose=()=>{tapTarget?.classList.remove('chosen');if(window.speechSynthesis){window.speechSynthesis.onvoiceschanged=null;window.speechSynthesis.cancel()}}
