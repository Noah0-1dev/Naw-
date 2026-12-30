(()=>{
const D=spokenVietnamese
const title=()=>text30('Người Đài hay nói','Everyday Taiwanese Mandarin','Mandarin sehari-hari di Taiwan','台湾でよく使う表現','臺灣常用口語')
const category=k=>lang9?spokenGroups[Object.keys(D).indexOf(k)][lang9-1]:k
function phrase(z){
 const {p,meanings,notes}=spokenIndex.get(z)
 const note=notes[lang9]
 return `<button class="slr" data-s="${z}"><b lang="zh-TW">${z}</b><i>${p}</i><span>${meanings[lang9]}</span>${note?'<small>'+note+'</small>':''}</button>`
}
const d=document.getElementById('sl');let tab='Hằng ngày',ok=false
const say=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='zh-TW';const voice=twVoice(speechSynthesis.getVoices());if(voice)u.voice=voice;u.rate=.85;speechSynthesis.speak(u)}catch{}}
function draw(){
const lock=sensitiveSpoken.has(tab)&&!ok
const warning=text30('Một số câu rất thô. Chỉ nên học để hiểu khi nghe.','Some phrases are offensive. Learn to recognize them only.','Beberapa ungkapan kasar. Pelajari hanya untuk memahami.','失礼な表現もあります。聞いて理解するだけにしましょう。','部分用語很粗俗，建議聽懂就好。')
const confirmAge=text30('Tôi từ 16 tuổi, cho xem','I am 16 or older','Saya berusia minimal 16 tahun','16歳以上です','我已滿16歲，顯示內容')
const picker=names9.map((name,i)=>`<option value="${i}" ${i===lang9?'selected':''}>${name}</option>`).join('')
d.innerHTML=`<div class="slh"><h2>${title()}</h2><button data-x class="exit29">${exit29("close")}</button></div>
<select id="spokenLanguage" aria-label="${lang9?T9(57):'Đổi ngôn ngữ'}">${picker}</select>
<div class="slt">${Object.keys(D).map(k=>`<button data-t="${k}" aria-pressed="${k===tab}">${category(k)}</button>`).join('')}</div>
${lock?`<p>${warning}</p><button data-ok>${confirmAge}</button>`:D[tab].split('\n').map(row=>phrase(row.split('|')[0])).join('')}`
d.querySelector('select').onchange=event=>change9(Number(event.target.value))
}
d.onclick=e=>{const b=e.target.closest('button');if(!b)return
if('x' in b.dataset)return d.close()
if(b.dataset.s)return say(b.dataset.s)
if(b.dataset.t)tab=b.dataset.t;else if('ok' in b.dataset){ok=true;document.getElementById('slhit')?.remove();hit()}else return
draw()}
const o=document.createElement('button');o.id='slo';o.onclick=()=>{draw();d.showModal()}
function refreshSpoken(){
 o.textContent=text30('口語','Speak','Lisan','会話','口語')
 o.setAttribute('aria-label',title())
 o.title=title()
 if(d.open){const y=d.scrollTop;draw();d.scrollTop=y}
 document.getElementById('slhit')?.remove()
 hit()
}
document.querySelector('main>header').append(o)
const norm=t=>t.replaceAll('噻','塞').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]/gu,'').toLowerCase()
function hit(){const i=document.getElementById('dFind'),out=document.getElementById('dOutput');if(!i||!out)return
const q=norm(i.value),old=document.getElementById('slhit')
const miss=()=>{out.hidden=!!document.getElementById('slhit')&&out.textContent.includes('Chưa thấy')}
if(old&&old.dataset.q===q&&old.nextSibling===out)return miss()
old?.remove();out.hidden=false;if(!q)return
const han=/\p{Script=Han}/u.test(q),rows=[]
for(const [k,v] of Object.entries(D))for(const r of v.split('\n')){const[z,p,vi,n]=r.split('|');if(han?norm(z).includes(q):norm(p)===q)rows.push({k,z,p,vi,n})}
if(!rows.length)return
const box=document.createElement('div');box.id='slhit';box.dataset.q=q
box.innerHTML='<h3>'+title()+'</h3>'+rows.filter((r,i)=>ok||!sensitiveSpoken.has(r.k)||i===rows.findIndex(x=>sensitiveSpoken.has(x.k))).map(r=>sensitiveSpoken.has(r.k)&&!ok?'<p>'+text30('Mở 口語 để xác nhận tuổi.','Open Speak to confirm your age.','Buka Lisan untuk konfirmasi usia.','会話で年齢を確認してください。','請開啟口語確認年齡。')+'</p>':phrase(r.z)).join('')
box.onclick=e=>{const b=e.target.closest('[data-s]');if(b)say(b.dataset.s)}
out.before(box);miss()}
refreshSpoken()
window.addEventListener('naw-language',refreshSpoken)
new MutationObserver(hit).observe(document.getElementById('app'),{childList:true,subtree:true})
document.addEventListener('input',()=>setTimeout(hit,150))
})()
