(()=>{
const mixA=a=>{for(let k=a.length-1;k>0;k--){const r=Math.random()*(k+1)|0;[a[k],a[r]]=[a[r],a[k]]}return a},mk=(L,R)=>[L,R].map(s=>s.split('\n').map(l=>{const [t,a,...w]=l.split('|');return{t,a,o:mixA([a,...w])}}));
const pk=(...g)=>g.map(x=>x.split('\n').map(l=>{const [t,a,b,c,d,e]=l.split('|');return{t,a,o:mixA([a,b,c,d]),e}}));
const {SETS,PIC}=nawMockBank(mk,pk)
const scenes=nawScenes(mixA)
for(const set of Object.values(scenes.bands)){
 PIC[0].push(...set.listen)
 PIC[1].push(...set.match,...set.read,...set.signs)
}
function bandPictures(b,k){
 const set=scenes.bands[b]
 const rows=mixA([0,3,6,9,12,15]).map(i=>mixA([i,i+1,i+2]))
 if(!k)return mixA([...rows.map(r=>set.listen[r[0]]),...rows.slice(0,4).map(r=>set.listen[r[1]])])
 return mixA([...rows.slice(0,3).map(r=>set.match[r[0]]),...rows.slice(2).map(r=>set.read[r[1]]),...mixA([...set.signs]).slice(0,3)])
}
let P=SETS.A
const vis=x=>{if(!x||x[0]!=='@')return x||'';const b=x.slice(1),[k,h,m]=b.split(':'),svg=(v,c)=>`<svg viewBox="0 0 100 100" role="img" aria-label="tranh" style="width:96px;height:96px;background:#fff;border-radius:10px;vertical-align:middle;${v}">${c}</svg>`;
if(k==='scene')return scenes.render(h);if(k==='c'){const hand=(a,l)=>`<line x1="50" y1="50" x2="${50+l*Math.sin(a)}" y2="${50-l*Math.cos(a)}" stroke="#192446" stroke-width="4" stroke-linecap="round"/>`;return svg('','<circle cx="50" cy="50" r="46" fill="none" stroke="#192446" stroke-width="3"/>'+[12,3,6,9].map((n,j)=>`<text x="${[50,86,50,14][j]}" y="${[18,54,90,54][j]}" text-anchor="middle" font-size="11" fill="#192446">${n}</text>`).join('')+hand((+h%12+ +m/60)*Math.PI/6,22)+hand(+m*Math.PI/30,34))}
const pos={on:[50,42],under:[50,88],left:[13,88],right:[87,88]}[k];
if(pos)return svg('','<path d="M26 48H74M32 48V92M68 48V92" stroke="#8a5a2b" stroke-width="5" fill="none"/>'+`<text x="${pos[0]}" y="${pos[1]}" text-anchor="middle" font-size="24">${h}</text>`);
return `<span style="display:inline-block;white-space:nowrap;font-size:${[...b.replace(/\u200d./gu,'').replace(/\ufe0f/g,'')].length>1?30:52}px;line-height:1.5;vertical-align:middle">${b}</span>`},txt=t=>t.split('~').map(vis).join('<br>'),isPic=q=>q.t[0]==='@'||q.o[0][0]==='@';
const d=document.getElementById('mk');let s,i,ans,end,played,tm,score;
d.style.setProperty('--scene-sheet','url('+scenes.sheet+')')
const illustrated=q=>q.o[0].startsWith('@scene:')
const sceneGrid='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px'
const sceneStyle='min-width:0;padding:4px;text-align:center;font-size:16px;'
d.style.setProperty('--next-sheet','url('+scenes.nextSheet+')')
window.openScenes=(index=rank27>>1)=>{
 const code='ABC'[index]||'A',set=scenes.bands[code]
 const tabs=['A','B','C'].map((l,j)=>`<button data-level="${l}" aria-pressed="${l===code}" style="min-height:44px;${l===code?'background:#0b6b58;color:white':''}">${l}1 – ${l}2</button>`).join('')
 const labels=[
  text30('Nghe và chọn tranh','Listen and choose','Dengar dan pilih','聞いて選ぶ','聽句選圖'),
  text30('Đọc và chọn tranh','Read and choose','Baca dan pilih','読んで選ぶ','讀句選圖'),
  text30('Nhìn tranh chọn câu','Choose a sentence','Pilih kalimat','文を選ぶ','看圖選句'),
  text30('Đọc bảng và sơ đồ','Signs and charts','Papan dan tabel','表と案内','圖表與公告')
 ]
 const sets=[set.listen,set.match,set.read,set.signs]
 d.innerHTML='<div class="top29"><b>Band '+code+' · 看圖練習</b><button id="mkx">'+exit29('close')+'</button></div><div style="'+sceneGrid+'">'+tabs+'</div><div style="'+sceneGrid+'">'+[[0,4,7],[9,13,17],[10,12,15]][index].map(j=>scenes.render(String(j))).join('')+'</div>'+labels.map((l,j)=>'<button class="big29" data-scene="'+j+'">'+l+' · '+sets[j].length+'</button>').join('')
 d.querySelectorAll('[data-level]').forEach((b,j)=>b.onclick=()=>openScenes(j))
 if(!d.open)d.showModal()
 d.scrollTop=0
 $k('#mkx').onclick=close
 d.querySelectorAll('[data-scene]').forEach((b,j)=>b.onclick=()=>drill(code+' · '+labels[j],sets[j],j?1:0))
}
function practiceOptions(q){
 const pictures=illustrated(q)
 const style=pictures?sceneStyle:'display:block;width:100%;margin:6px 0;text-align:left'
 return '<div style="'+(pictures?sceneGrid:'')+'">'+mixA([...q.o]).map((o,j)=>`<button class="opt" style="${style}" data-v="${o}">${'ABCD'[j]}${illustrated(q)?'':'　'}${vis(o)}</button>`).join('')+'</div>'
}
const say=(t,done)=>{
 const fallback=()=>{if(!d.open)return;let el=$k('#speech29');if(!el){el=document.createElement('p');el.id='speech29';d.prepend(el)}el.textContent='Không phát được âm thanh · '+t.replace('~','  ');done?.()}
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return fallback()
 let last;const v=twVoice(speechSynthesis.getVoices());for(const x of t.replace('~','。問：').split(/(?=男：|女：|問：)/)){const u=new SpeechSynthesisUtterance(x.replace(/^[男女問]：/,''));u.lang='zh-TW';if(v)u.voice=v;u.rate=.85;u.pitch=x[0]==='男'?.7:1.1;last=u;if(!done)u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))fallback()};speechSynthesis.speak(u)}if(done&&last){last.onend=done;last.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))fallback()}}};
const $k=x=>d.querySelector(x),stop=()=>window.speechSynthesis?.cancel();let flag=new Set;
let cat=false,lv=1,hist=[],used=new Set,path=[[],[]];const LV='ABC';
const SK='mk_save',saved=()=>{try{return JSON.parse(nawStore()[SK]||'null')}catch{return null}},drop=()=>{try{delete nawStore()[SK]}catch{}},save=()=>{try{nawStore()[SK]=JSON.stringify({band,P,s,i,ans,played,path,hist,lv,th,real,cat,used:[...used],flag:[...flag],left:end?Math.max(1000,end-Date.now()):0});savedOK=true;lastSave=Date.now()}catch{savedOK=false}};
function resume(){const v=saved();if(!v)return;running=true;band=v.band||"";clearCd();({P,s,i,ans,played,path,hist,lv,th,real,cat}=v);used=new Set(v.used);flag=new Set(v.flag);clearInterval(tm);tm=setInterval(tick,1000);if(s&&!v.left){s=0;next()}else{end=Date.now()+v.left;if(!s)played[i]=0;draw()}}
function pick(){if(P[s].length<5){const l=bandPictures(LV[lv],s).filter(q=>!used.has(q.t)),q=l[Math.random()*l.length|0];used.add(q.t);P[s].push(q);path[s].push('P');return}const x27=additions27[LV[lv]],pool=[...SETS[LV[lv]][s],...(s?[...x27.g.flat(),...x27.daily]:x27.hear)].filter(q=>!used.has(q.t)),q=pool[Math.random()*pool.length|0];used.add(q.t);P[s].push(q);path[s].push(LV[lv])}
function start(){th=1;lv=1;hist=[];pick()}
let real=false,th=1,cd=0,cdT=0,qid=0;
const clearCd=()=>{clearInterval(cdT);cdT=0;cd=0;qid++};
function countdown(id){if(id!==qid||cd)return;cd=Date.now()+10000;cdT=setInterval(()=>{if(id!==qid||!d.open)return clearInterval(cdT);const r=Math.max(0,Math.ceil((cd-Date.now())/1000)),e=$k('#mkcd');if(e)e.textContent='Còn '+r+' giây để trả lời';if(!r){clearCd();stop();if(i<34){step();i++;draw()}else next()}},200)}
function step(){if(P[s].length<=5){pick();return}if(real){const ok=ans[s][i]===P[s][i].a,k=Math.max(.25,.8/Math.sqrt(P[s].length));th=Math.min(2,Math.max(0,th+(ok?k:-k)));lv=Math.round(th);pick();return}hist.push(ans[s][i]===P[s][i].a);const done8=hist.length;if(done8===8||done8>8&&(done8-8)%4===0){const w=hist.slice(done8===8?0:-4),r=w.filter(Boolean).length/w.length;if(r>=.75&&lv<2)lv++;else if(r<=.5&&lv>0)lv--}pick()}
function draw(){if(end&&Date.now()>=end)return next();save();const q=P[s][i],[c,ask]=q.t.split('~'),n=real?35:cat?50:P[s].length;d.innerHTML=`<progress class="prog33" max="${n}" value="${i+1}"></progress><p class="head33"><b>${s?'閱讀 Đọc':'聽力 Nghe'} ${i+1}/${n}</b><b id="mkt"></b><button type="button" id="mkx">${exit29('save')}</button></p>`+(s?`<p lang="zh-TW" style="font-size:19px;${c[0]==='@'?'text-align:center':''}">${vis(c)}${ask?'<br><b>'+ask+'</b>':''}</p>`:'<p>🔊 Âm thanh tự phát <b>một lần</b>. Không quay lại câu trước.</p>'+(real?'<p id="mkcd" role="timer"><b>'+(cd?'Còn '+Math.max(0,Math.ceil((cd-Date.now())/1000))+' giây để trả lời':'Đang phát âm thanh…')+'</b></p>':''))+`<div style="${illustrated(q)?sceneGrid:q.o[0][0]==='@'?'display:grid;grid-template-columns:1fr 1fr;gap:0 8px':''}">`+q.o.map((o,j)=>`<button class="opt ${ans[s][i]===o?'sel':''}" style="${illustrated(q)?sceneStyle:'display:block;width:100%;margin:6px 0;text-align:left;'}${ans[s][i]===o?'background:#0b6b58;color:#fff':''}" data-j="${j}">${'ABCD'[j]}${illustrated(q)?'':'　'}${vis(o)}</button>`).join('')+`</div><p>${!cat&&s&&i?'<button id="mkv">← Trước</button> ':''}${!cat&&s?`<button id="mkf">${flag.has(i)?'★ Bỏ đánh dấu':'☆ Đánh dấu'}</button> `:''}<button id="mkn" ${real&&!s&&!ans[s][i]?'hidden':''}>${i<n-1?'Câu tiếp →':s?'Nộp bài':'Hết phần nghe →'}</button> <button id="discard29">Bỏ bài</button></p>`+(!cat&&s?'<div style="display:flex;flex-wrap:wrap;gap:4px">'+P[1].map((x,j)=>`<button data-q="${j}" style="width:42px;padding:6px 0;${j===i?'outline:3px solid #0b6b58;':''}${ans[1][j]?'background:#cdeee3':''}">${j+1}${flag.has(j)?'★':''}</button>`).join('')+'</div>':'');tick();
d.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(end&&Date.now()>=end)return next();ans[s][i]=q.o[b.dataset.j];save();d.querySelectorAll('.opt').forEach(x=>{let chosen=x===b;x.classList.toggle('sel',chosen);x.setAttribute('aria-pressed',String(chosen));x.style.background=chosen?'#0b6b58':'';x.style.color=chosen?'white':''});$k('#mkn').hidden=false});
d.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{i=+b.dataset.q;draw()});
if(!s&&!played[i]){played[i]=1;if(real)clearCd();stop();if(real){const id=qid;say(q.t,()=>countdown(id));setTimeout(()=>countdown(id),q.t.length*450+4000);const e=$k('#mkcd');if(e)e.innerHTML='<b>Đang phát âm thanh…</b>'}else say(q.t)}
$k('#mkn').onclick=()=>{if(end&&Date.now()>=end)return next();stop();if(i<n-1){if(cat&&i===P[s].length-1)step();i++;d.scrollTop=0;draw()}else if(!s)next();else{const m=n-ans[1].filter(Boolean).length;if(confirm((m?'Còn '+m+' câu chưa trả lời. ':'')+'Nộp bài?'))done()}};
if(!cat&&s&&i)$k('#mkv').onclick=()=>{i--;draw()};if(!cat&&s)$k('#mkf').onclick=()=>{flag.has(i)?flag.delete(i):flag.add(i);draw()};$k('#mkx').onclick=pause29;$k('#discard29').onclick=()=>{if(confirm('Thoát? Bài làm sẽ mất.')){drop();close()}}}
function tick(){if(!end)return;const r=Math.max(0,Math.ceil((end-Date.now())/1000)),e=$k('#mkt');if(e)e.textContent=Math.floor(r/60)+':'+String(r%60).padStart(2,'0');if(!r)next();else if(Date.now()-lastSave>4900)save()}
function next(){clearCd();stop();if(!s){s=1;i=0;end=0;save();d.innerHTML=`<h2>Phần đọc 閱讀</h2><p>${real?35:50} câu · 60 phút. ${cat?'Không quay lại câu trước.':'Được quay lại, đánh dấu và đổi đáp án.'}</p><button id="mkn">Bắt đầu phần đọc</button> <button id="pause29">${exit29('save')}</button>`;$k("#pause29").onclick=pause29;$k('#mkn').onclick=()=>{if(cat)start();end=Date.now()+3600e3;draw()}}else done()}
const vget=()=>{try{return JSON.parse(nawStore().mk_vocab||'[]')}catch{return[]}},vput=v=>{try{nawStore().mk_vocab=JSON.stringify(v)}catch{}};
function addWords(list){const v=vget();for(const e of list){const m=/^([\u3400-\u9fff][^:]*):\s*(.+)$/.exec(e||'');if(!m)continue;const x=v.find(x=>x.z===m[1]);if(x){x.box=0;x.due=0}else v.push({z:m[1],v:m[2],box:0,due:0})}vput(v)}
function history(){let g=records29();d.innerHTML='<div class="top29"><h2>Lịch sử điểm</h2><button id="mkx">'+exit29("close")+'</button></div>'+(g.length?g.map(x=>`<p>${new Date(x.d).toLocaleDateString('vi-VN')} · ${x.m}<br>Nghe <b>${x.s[0]}</b> · Đọc <b>${x.s[1]}</b></p>`).join(''):'<p>Chưa có bài thi nào.</p>');$k('#mkx').onclick=close}
function cards(){const v=vget(),due=v.filter(x=>x.due<=Date.now()),w=due[0];if(!w){d.innerHTML=`<h2>Ôn từ mới</h2><p>${v.length?'Hôm nay đã ôn xong '+v.length+' mục.':'Chưa có từ. Làm đề thi thử, từ ở câu sai sẽ tự vào đây.'}</p><button id="mkx">Đóng</button>`}else{d.innerHTML=`<p><b>Ôn từ mới</b> · còn ${due.length}</p><h1 lang="zh-TW">${w.z}</h1><button id="mkp">▷ Nghe</button> <button id="mks">Xem nghĩa</button><div id="mkr"></div><p><button id="mkx">Đóng</button></p>`;$k('#mkp').onclick=()=>{stop();say(w.z)};$k('#mks').onclick=()=>{$k('#mkr').innerHTML=`<p>${w.v}</p><button id="mky">Nhớ rồi</button> <button id="mkz">Chưa nhớ</button>`;const mark=ok=>{w.box=ok?Math.min(4,w.box+1):0;w.due=Date.now()+[6e5,1,3,7,14][w.box]*(w.box?864e5:1);vput(v);cards()};$k('#mky').onclick=()=>mark(true);$k('#mkz').onclick=()=>mark(false)}}$k('#mkx').onclick=close}
function close(){running=false;end=0;clearCd();clearInterval(tm);window.speechSynthesis?.cancel();d.close()}
const get=()=>{try{return JSON.parse(nawStore().mk_wrong||'[]')}catch{return[]}},put=v=>{try{nawStore().mk_wrong=JSON.stringify(v)}catch{}};
function review(){const v=get(),q=v[0];if(!q){d.innerHTML='<p>Không còn câu cần ôn.</p><button id="mkx">Đóng</button>'}else{d.innerHTML=`<p><b>Ôn câu sai</b> · còn ${v.length}</p>`+(q.s?`<p lang="zh-TW">${txt(q.t)}</p>`:'<button id="mkp">▷ Nghe</button>')+practiceOptions(q)+'<div id="mkr"></div><button id="mkx">Đóng</button>';if(!q.s)d.querySelector('#mkp').onclick=()=>{window.speechSynthesis?.cancel();say(q.t)};d.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const ok=b.dataset.v===q.a;d.querySelectorAll('.opt').forEach(x=>x.disabled=true);q.n=ok?(q.n||0)+1:0;v.shift();if(q.n<2)v.push(q);put(v);d.querySelector('#mkr').innerHTML=`<p>${ok?'✓ Đúng':'✕ Đáp án: '+vis(q.a)}<br><span lang="zh-TW">${txt(q.t)}</span><br><i>${q.e||''}</i></p><button id="mkg">Tiếp →</button>`;d.querySelector('#mkg').onclick=review})}d.querySelector('#mkx').onclick=close}
const typeOf=(q,k)=>isPic(q)?(k?'Đọc':'Nghe')+': nhìn tranh':k?(q.t.includes('＿')?'Đọc: điền từ':'Đọc: hiểu đoạn văn'):(/[男女]：/.test(q.t)?'Nghe: hội thoại':'Nghe: câu và thông báo');
function drill(name,custom,part){const k=part??(name.startsWith('Đọc')?1:0),lvl=band||path[k].filter(x=>x!=='P').at(-1)||'B',pool=custom||(name.endsWith('tranh')?bandPictures(LV.includes(lvl)?lvl:"B",k):SETS[lvl][k].filter(q=>typeOf(q,k)===name)),list=mixA([...pool]).slice(0,custom?pool.length:10);let n=0,right=0;
const show=()=>{stop();d.scrollTop=0;const q=list[n];if(!q){d.innerHTML=`<h2>Xong</h2><p>${name}: <b>${right}/${list.length}</b></p><button id="mka">Luyện thêm</button> <button id="mkx">Đóng</button>`;$k('#mka').onclick=()=>drill(name,custom,part);$k('#mkx').onclick=close;return}
d.innerHTML=`<p><b>${name}</b> · ${n+1}/${list.length}</p>`+(k?`<p lang="zh-TW">${txt(q.t)}</p>`:'<button id="mkp">▷ Nghe</button>')+practiceOptions(q)+'<div id="mkr"></div><button id="mkx">Đóng</button>';
if(!k){$k('#mkp').onclick=()=>{stop();say(q.t.replace('~','。問：'))};$k('#mkp').onclick()}$k('#mkx').onclick=close;let picked=false;
d.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(picked)return;picked=true;
 d.querySelectorAll('.opt').forEach(x=>{
  x.disabled=true
  if(x.dataset.v===q.a||x===b){
   x.style.outline='3px solid '+(x.dataset.v===q.a?'#098461':'#c33636')
   x.style.opacity='1'
   x.prepend(x.dataset.v===q.a?'✓ ':'✕ ')
  }
 })
 const ok=b.dataset.v===q.a;if(ok)right++;else{const w=get();if(!w.some(x=>x.t===q.t)){w.push({t:q.t,a:q.a,o:q.o,e:q.e,s:k});put(w)}}
$k('#mkr').innerHTML=`<p>${ok?'✓ Đúng':'✕ Đáp án: '+vis(q.a)}<br><span lang="zh-TW">${txt(q.t)}</span><br><i>${q.e||''}</i></p><button id="mkg">Tiếp →</button>`;$k('#mkg').onclick=()=>{n++;show()};if(custom)$k('#mkr').scrollIntoView({block:'nearest'})})};show()}
// Keep the mock exam's own notebook intact. Revisit text-only items by stable key.
function examKey(q,k){
 let hash=2166136261
 for(const ch of q.t+'|'+q.a)hash=Math.imul(hash^ch.codePointAt(0),16777619)
 return 'exam:'+k+':'+(hash>>>0)
}
window.examReviewCard=id=>{
 const k=Number(id.split(':')[1])
 const wrong=get().find(q=>q.s===k&&examKey(q,k)===id)
 const extra=Object.values(additions27).flatMap(s=>k?[...s.g.flat(),...s.daily]:s.hear)
 const q=wrong||[...Object.values(SETS).flatMap(set=>set[k]||[]),...extra].find(q=>examKey(q,k)===id)
 if(!q||isPic(q))return
 const parts=q.t.split('~')
 return {body:k&&parts.length>1?parts[0]:'',q:k?parts.at(-1):parts.join(' '),audio:k?'':parts.join(' '),key:q.a,opts:mixA([...q.o]),note:q.e||''}
}
function done(){running=false;end=0;d.scrollTop=0;const total=real?35:50;drop();clearCd();clearInterval(tm);const w=get()
 reviewSavingBatch=true
 try{P.forEach((p,k)=>p.forEach((q,j)=>{
  if(ans[k][j]!=null&&!isPic(q))reviewUpdate(examKey(q,k),ans[k][j]===q.a)
 }))}finally{reviewSavingBatch=false;persistReviewLog()}
 P.forEach((p,k)=>p.forEach((q,j)=>{if(ans[k][j]!==q.a&&!w.some(x=>x.t===q.t))w.push({t:q.t,a:q.a,o:q.o,e:q.e,s:k})}));put(w);try{const g=JSON.parse(nawStore().mk_hist||'[]');g.unshift({d:Date.now(),m:real?'CAT 35 + 35':cat?'CAT 50 + 50':band?'Band '+band:'Đề cố định',s:P.map((p,k)=>p.filter((q,j)=>ans[k][j]===q.a).length+'/'+total)});nawStore().mk_hist=JSON.stringify(g.slice(0,30))}catch{}addWords(P.flatMap((p,k)=>p.filter((q,j)=>ans[k][j]!==q.a).map(q=>q.e)));score=P.map((p,k)=>p.filter((q,j)=>ans[k][j]===q.a).length);const st={};P.forEach((p,k)=>p.forEach((q,j)=>{const n=typeOf(q,k);const x=st[n]||=[0,0];x[1]++;if(ans[k][j]===q.a)x[0]++}));
const rows=Object.entries(st).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]),an='<h3>Phân tích theo dạng</h3>'+rows.map(([n,[c,t]])=>`<p>${n}: <b>${c}/${t}</b> (${Math.round(c/t*100)}%)</p>`).join('')+(rows[0][1][0]<rows[0][1][1]?`<p>Nên luyện trước: <b>${rows[0][0]}</b>.</p><button id="mkd">Luyện 10 câu dạng này</button>`:'');
d.innerHTML=`<div class="top29"><h2>Kết quả</h2><button class="exit29" onclick="this.closest('dialog').querySelector('#mkx').click()">${exit29('close')}</button></div><p>Nghe: <b>${score[0]}/${total}</b> · Đọc: <b>${score[1]}/${total}</b></p>${cat?'<p>Mức cuối · Nghe: <b>Band '+(path[0].at(-1)||'—')+'</b> · Đọc: <b>Band '+(path[1].at(-1)||'—')+'</b></p>'+['A','B','C'].map(b=>{const all=P.flatMap((p,k)=>p.map((q,j)=>({ok:ans[k][j]===q.a,l:path[k][j]}))).filter(x=>x.l===b);return all.length?'<p>Câu Band '+b+': '+all.filter(x=>x.ok).length+'/'+all.length+'</p>':''}).join(''):''}<p>Câu chưa làm được tính 0 điểm. Chỉ phân tích câu đã mở trong CAT. Điểm thô không quy đổi sang thang TOCFL.</p><p><button id="mkc">Ôn từ mới từ câu sai</button></p>`+an+P.map((p,k)=>p.map((q,j)=>ans[k][j]===q.a?'':`<p lang="zh-TW">${k?'Đọc':'Nghe'} ${j+1}. ${txt(q.t)}<br>Bạn: ${vis(ans[k][j])||'—'} · Đúng: <b>${vis(q.a)}</b>${q.e?'<br><i>'+q.e+'</i>':''}</p>`).join('')).join('')+'<button id="mkx">Đóng</button>';d.querySelector('#mkx').onclick=close;$k('#mkc').onclick=cards;const w0=rows[0];if(w0[1][0]<w0[1][1]&&$k('#mkd'))$k('#mkd').onclick=()=>drill(w0[0])}
d.oncancel=e=>{e.preventDefault();pause29()};d.onclose=()=>{if(d.open)return;clearInterval(tm);stop();if(mode==='home'||mode==='testMenu')render()};
const additions27={}
for(const [b,ids] of Object.entries({A:[11,12,13,14,15,16],B:[5,6,7,17,18,23,24,25,28,29,30],C:[8,9,10,19,20,21,22,26,27,31,32]})){
 let g=ids.map(id=>units[id].qs.map(q=>({t:units[id].body.replaceAll('¶','　')+'~'+q.q,a:q.key,o:mixA([...q.opts]),e:q.why})))
 let daily=feed27.slice(0,14).flatMap(r=>r.lessons.slice(LV.indexOf(b)*2,LV.indexOf(b)*2+2).map(([c,q,o,h,v])=>({t:c+'~'+q,a:o.split('|')[0],o:mixA(o.split('|')),e:h+'　'+v})))
 additions27[b]={g,daily}
}
const listen27={
A:['女：你今天幾點下班？男：本來五點，今天要多做一個小時。~男的今天幾點下班？|六點|四點|五點|七點|五點再過一小時。 · Năm giờ cộng thêm một tiếng.','男：你坐公車回去嗎？女：今天下雨，爸爸來開車接我。~女的怎麼回家？|坐爸爸的車|坐公車|騎腳踏車|走路|爸爸開車接她。 · Bố đến đón bằng ô tô.'],
B:['女：你不是說申請昨天就截止了嗎？男：新申請是沒錯。不過我上星期就登記了，今天只是來補交成績單。~男的今天來做什麼？|補上缺少的資料|重新申請獎學金|辦理成績複查|詢問登記日期|已經登記，只差成績單。 · Đã đăng ký, chỉ thiếu bảng điểm.','男：聽說你們改成一律先預約了？女：原先是這麼打算，可是常有人臨時來，所以還是留了三成的位子。~這個地方目前怎麼安排座位？|部分座位可現場使用|全部改成預約制|只開放三成供預約|一律依到場順序入座|三成留給臨時來的人。 · 30% dành cho người đến trực tiếp.'],
C:['女：這季的申訴件數少了將近一半，能說改革奏效了吧？男：要是申訴窗口沒從十處縮減到兩處，我或許會同意。~男的話暗示什麼？|申訴管道減少可能掩蓋實際問題|改革已使民眾的意見趨於一致|應以各窗口平均受理量作為唯一依據|申訴減少足以證明服務改善|反事實語氣指出另一個可能原因。 · Giảm điểm tiếp nhận có thể làm giảm số đơn.','男：有人批評這次展覽太迎合市場。女：要說把深奧的議題講得讓人聽懂，就算迎合，那我倒巴不得這樣的展覽多幾場。~女的對這項批評持什麼態度？|質疑批評者將淺顯易懂等同於迎合|惋惜策展人為票房犧牲內容|承認議題過於艱深而難以推廣|主張以售票成績衡量策展品質|巴不得表達強烈期盼。 · Cô ấy muốn có thêm triển lãm dễ hiểu.']}
listen27.B.push('男：我買了兩盒濾掛咖啡，怎麼比上次多了二十元？女：你看到的五元是飲料的漲幅，盒裝的每盒多十元。~男的原來可能誤會了什麼？|以為盒裝咖啡也只漲五元|以為兩盒只要二十元|以為飲料已經降價|以為盒裝咖啡買一送一|每盒多十元。 · Mỗi hộp tăng mười tệ.','女：我還以為錯過末班車了。男：平常是沒錯，不過今天有活動，捷運延長營運到凌晨一點。~男的意思是什麼？|今天還有車可以搭|必須改搭公車|活動已經取消了|平常末班車是一點|延長營運。 · Hôm nay tàu chạy muộn hơn thường lệ.')
listen27.C.push('男：你們的調查不是顯示，九成的人都支持延長開館嗎？女：是啊，只是我們發問卷的時候，都已經晚上九點了。那些希望圖書館早點開門的人，恐怕早就回家了。~女的為何提到發問卷的時間？|提醒樣本可能偏向某一類使用者|說明晚上發問卷最能提高回收率|強調延長服務已獲全體市民認同|質疑館方是否準時關門|晚間才調查。 · Khung giờ phát phiếu có thể gây sai lệch mẫu.','女：你說散場時花了半個小時才走出廣場，可是車站那邊說，這次比去年順多了。男：這倒不矛盾。要是大家同時擠到月臺上，恐怕連上車都有困難。~男的如何看待這兩項觀察？|分批離場可能有助於後續轉乘|車站與廣場公布的時間必有一方錯誤|只要廣場還有人就算疏運失敗|月臺應該停止所有人流管制|分流使轉乘更順。 · Phân luồng có thể giúp hành khách chuyển tuyến thuận lợi.')
for(const b of LV){
 additions27[b].hear=listen27[b].map(x=>{const [t,a,m,n,k,e]=x.split('|');return {t,a,o:mixA([a,m,n,k]),e}})
}
function paper27(b,k){
 const {g,daily,hear}=additions27[b],old=mixA([...SETS[b][k]])
 if(!k)return [...new Map([...bandPictures(b,k),...hear,...old].map(q=>[q.t,q])).values()].slice(0,50)
 const fill=old.filter(q=>q.t.includes('＿')||q.t.includes('___'))
 const groups=mixA([...g]).sort((a,b)=>Number(b[0].t.includes('①'))-Number(a[0].t.includes('①'))),text=groups.flat()
 const news=daily.slice(0,6)
 let data=b==='A'?[...bandPictures(b,k),...old.slice(0,15),...news,...text]:[...bandPictures(b,k),...fill.slice(0,10),...news,...text]
 return [...new Map([...data,...old].map(q=>[q.t,q])).values()].slice(0,50)
}

const begin=b=>{band=b;d.scrollTop=0;real=b==='REAL';cat=real||b==='CAT';clearCd();used=new Set;path=[[],[]];P=cat?[[],[]]:[paper27(b,0),paper27(b,1)];s=i=0;ans=[[],[]];played=[];flag=new Set;end=0;d.innerHTML=`<h2>${real?'CAT mô phỏng · 35 + 35':cat?'CAT · Luyện thích ứng':'Band '+b+' · Thi trên máy'}</h2><p>聽力 Nghe: ${real?'35 câu, khoảng 50 phút':'50 câu, 60 phút'}. Mỗi câu nghe một lần, không quay lại.</p>${real?'<p>Nghe xong có 10 giây rồi tự chuyển câu; chọn đáp án rồi có thể bấm Câu tiếp ngay. Độ khó được xét sau từng câu.</p>':cat?'<p>Sau 5 câu tranh, 8 câu ở Band B để đánh giá, sau đó cứ 4 câu điều chỉnh lên hoặc xuống. Không quay lại câu trước.</p>':''}<p>閱讀 Đọc: ${real?35:50} câu, 60 phút.</p><p>Mỗi phần mở đầu bằng ${cat?5:10} câu tranh. Nghe chọn tranh, đọc chọn tranh, chọn câu mô tả và đọc bảng.</p><p>Đề luyện tự soạn, không phải đề chính thức.</p><button id="mkp">▷ Thử âm thanh</button> <button id="mkn">Bắt đầu thi</button> <button id="mkx">Thoát</button>`;$k('#mkp').onclick=()=>{stop();say('現在測試聲音。')};$k('#mkn').onclick=()=>{if(saved()&&!confirm('Bắt đầu bài mới sẽ thay thế bài đang lưu. Tiếp tục?'))return;running=true;stop();if(cat)start();end=Date.now()+(real?3000e3:3600e3);clearInterval(tm);tm=setInterval(tick,1000);draw()};$k('#mkx').onclick=close};
let running=false,band='',lastSave=0,savedOK=true
function pause29(){
 if(!running)return close()
 save()
 if(!savedOK)return alert('Không thể lưu bài. Kiểm tra quyền lưu trữ hoặc tiếp tục thi.')
 close()
}
window.openExam29=()=>{
 const sv=saved(),ready=vget().filter(x=>x.due<=Date.now()).length
 const voice=window.speechSynthesis?.getVoices().some(v=>/^zh/i.test(v.lang))
 d.innerHTML=`<div class="top29"><b>TOCFL　 /　 華語島</b><button id="mkx">${exit29('close')}</button></div>
 <h2>${lang9===4?'模擬考與複習':'Thi thử & ôn từ'}</h2>
 ${sv?`<button class="big29" id="resume29">Tiếp tục · ${sv.s?'Đọc':'Nghe'} · Câu ${Number(sv.i)+1}/${sv.real?35:50} →</button>`:''}
 <div class="actions29"><button id="mkw">Sổ sai · ${get().length}</button><button id="mkc">Ôn từ · ${ready}</button><button id="mkh">Lịch sử</button></div>
 <h3>CAT · Mô phỏng</h3>
 <button data-b="REAL" class="big29"><b>CAT mô phỏng · 35 + 35</b><small>10 giây trả lời sau mỗi câu nghe · Điều chỉnh từng câu</small></button>
 <button data-b="CAT" class="big29"><b>CAT mô phỏng · 50 + 50</b><small>Phân mức theo từng nhóm câu</small></button>
 <h3>Đề cố định · 50 nghe + 50 đọc</h3>
 <div class="actions29">${['A','B','C'].map((x,i)=>`<button data-b="${x}">Band ${x}<small>${['A1 – A2','B1 – B2','C1 – C2'][i]}</small></button>`).join('')}</div>
 <p>Đề tự soạn. Điểm luyện tập không quy đổi sang điểm chứng chỉ TOCFL. Bài làm tự lưu trên trình duyệt này.</p>
 ${voice?'':'<p>Chưa phát hiện giọng tiếng Trung. Hãy thử âm thanh trước khi thi.</p>'}`
 d.showModal();d.scrollTop=0
 if(sv)$k('#resume29').onclick=resume
 $k('#mkx').onclick=close
 for(const [key,fn] of [['mkc',cards],['mkw',review],['mkh',history]])$k('#'+key).onclick=()=>{fn();d.scrollTop=0}
 d.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>begin(b.dataset.b))
}
window.addEventListener('pagehide',()=>{if(running)save()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)save()})
Object.entries({"B": [["影印: photocopy.", "晚上太吵: tối quá ồn.", "常常加班: hay tăng ca.", "就差結論: chỉ còn thiếu kết luận.", "控制糖分: hạn chế đường.", "人數不足: không đủ người.", "有發票: phải có hóa đơn.", "改天吧: để hôm khác.", "電梯保養: bảo trì thang máy.", "運氣好而已: chỉ là may.", "會找人來看: chưa sửa, mới hẹn người đến xem.", "假日最好先打電話: cuối tuần nên gọi trước.", "油錢和停車費: tiền xăng và gửi xe.", "談開就好: nói rõ là xong.", "逾期加收: trễ hạn bị tính thêm.", "畫面很美: hình ảnh đẹp.", "星期五可以: thứ Sáu được.", "前三十分鐘: trước giờ chạy 30 phút.", "只睡三個鐘頭: chỉ ngủ 3 tiếng.", "電池不耐用: pin nhanh hết.", "網路上還剩: trên mạng còn vé.", "還書到櫃台: trả sách ở quầy.", "跟室友聊天: trò chuyện với bạn cùng phòng.", "暫停停靠: tạm không dừng.", "白忙一場: làm công cốc.", "陪家人去醫院: đưa người nhà đi viện.", "買兩件打九折: mua 2 giảm 10%.", "網上留言: nhắn trên mạng.", "等結果: còn chờ kết quả.", "連假車多: nghỉ lễ đông xe.", "以免遺失: kẻo mất.", "戒宵夜, 早睡: bỏ ăn khuya, ngủ sớm.", "報告多: nhiều bài báo cáo.", "改到體育館: chuyển vào nhà thể chất.", "細節還得研究: chi tiết chưa xem kỹ.", "誰照顧牠: ai chăm nó, tức còn lo ngại.", "熟食半價: đồ chín giảm nửa giá.", "零件下週才到: tuần sau linh kiện mới về.", "一頭霧水: mù mờ, không hiểu.", "穿包鞋: đi giày kín, không đi dép.", "做事仔細: làm việc cẩn thận.", "叫的車快到了: xe đã gọi sắp đến.", "自備購物袋: tự mang túi.", "臨時抱佛腳: nước đến chân mới nhảy.", "線路有問題: đường dây có lỗi.", "開演前一天: trước ngày diễn một hôm.", "加薪, 先做下去: được tăng lương nên làm tiếp.", "12 − 2 = 10.", "先查證: xác minh trước.", "市區客滿: trung tâm hết phòng."], ["填寫: điền.", "以免: để khỏi.", "即使…還是: dù… vẫn.", "感興趣: hứng thú.", "多虧: nhờ có.", "就: thì sẽ (nhanh).", "否則: nếu không.", "隨著: theo.", "珍惜: trân trọng.", "因此: vì vậy.", "滿意: hài lòng.", "不足: không đủ.", "暫停開放: tạm đóng.", "經驗者優先: ưu tiên, không bắt buộc.", "限內用, 不併用: ăn tại chỗ, không gộp ưu đãi.", "省錢 và 健康: hai lý do.", "另行公告: sẽ báo sau.", "一個月前通知: báo trước một tháng.", "影響睡眠: ảnh hưởng giấc ngủ.", "考量經濟: cân nhắc tiền bạc.", "限用一次: chỉ một lần.", "逃生安全: an toàn thoát hiểm.", "週日停收: Chủ nhật không thu.", "提早報名: đăng ký sớm.", "大眾運輸: giao thông công cộng.", "寧可…也不: thà… chứ không.", "取決於: tùy thuộc vào.", "加上: cộng với.", "一…就…: vừa… liền….", "與其…不如…: thay vì… chi bằng….", "無論: bất kể.", "清楚: rõ ràng.", "呼籲: kêu gọi.", "週四前: trước thứ Năm.", "前一晚登記: đăng ký tối hôm trước.", "敢說話: dám nói, tức bạo dạn hơn.", "限女性, 不抽菸, 分擔打掃.", "送完為止: hết thì thôi.", "休息不足容易受傷: thiếu nghỉ dễ chấn thương.", "網路好評: đánh giá tốt trên mạng.", "有人預約就不能續借: có người đặt thì không gia hạn.", "不計加班費: không tính tiền tăng ca.", "隨身帶傘: mang dù theo.", "書況良好: sách còn tốt, không nhận tạp chí.", "均衡 → 專心: ăn cân đối giúp tập trung.", "前三十分鐘免費: 30 phút đầu miễn phí.", "朋友來訪: có bạn đến.", "超過三次: quá 3 lần mới mất, 2 lần vẫn được.", "三天內拍照聯絡: chụp ảnh, liên hệ trong 3 ngày.", "換班: đổi ca."]], "C": [["紙上談兵: lý thuyết suông.", "見怪不怪: quen rồi.", "望屋興嘆: nhìn nhà mà than.", "不放在同一籃子: chia rủi ro.", "與其說…不如說: đúng hơn là; 操之過急: quá vội.", "親力親為: việc gì cũng tự làm.", "雪上加霜: khổ thêm khổ.", "百聞不如一見: tận mắt xem.", "奢侈 ở đây: hiếm có.", "浪費口水: phí lời.", "有待商榷: còn phải bàn.", "塞翁失馬: trong rủi có may.", "叫好不叫座: khen nhiều, dùng ít.", "說來容易做來難: nói dễ làm khó.", "走進日常生活: gắn với đời sống.", "遲遲不肯簽: chần chừ chưa ký.", "不堪負荷: quá tải.", "身不由己: bất đắc dĩ.", "皮毛: hời hợt.", "責任還是要負: vẫn phải chịu trách nhiệm.", "寥寥無幾: rất ít.", "句句有根據: câu nào cũng có căn cứ.", "不只…也: ảnh hưởng nhiều mặt.", "八字沒一撇: chưa đâu vào đâu.", "判斷真偽: phân biệt thật giả.", "恕我保留: xin bảo lưu.", "後繼無人: không người nối nghiệp.", "冰凍三尺: tích tụ lâu ngày.", "源頭管理: quản từ nguồn.", "盡人事聽天命: cố hết sức rồi tùy trời.", "一方說法: chỉ một phía.", "瑕不掩瑜: ưu lớn hơn khuyết.", "原地踏步: giậm chân tại chỗ.", "紙包不住火: không giấu được mãi.", "道聽塗說: tin đồn.", "慢工出細活: chậm mà tinh.", "僧多粥少: người đông suất ít.", "不是圖這個: không mong đền đáp.", "遠水救不了近火: cần giải pháp trước mắt.", "欲罷不能: không dứt ra được.", "暗潮洶湧: sóng ngầm.", "空穴來風: ở đây hiểu là tin vô căn cứ.", "重新組合: tái tổ hợp kiến thức cũ.", "吃虧學乖: vấp rồi khôn ra.", "計入維護費用: tính cả phí bảo trì.", "避重就輕: né lỗi chính.", "長期陪伴: đồng hành lâu dài.", "話裡有話: lời có ẩn ý.", "本末倒置: đảo lộn chính phụ.", "走一步算一步: tới đâu hay tới đó."], ["一蹴可幾: một bước là đạt.", "僵局: bế tắc.", "反而: trái lại.", "儘管: mặc dù.", "視…而定: tùy theo.", "奠定基礎: đặt nền móng.", "以免: để khỏi.", "直截了當: thẳng thắn.", "檢驗: kiểm nghiệm.", "不如: chi bằng.", "背道而馳: đi ngược lại.", "導致: dẫn đến.", "沒有空白，思考無從發生: cần khoảng trống để nghĩ.", "同時縮班: còn yếu tố khác.", "不必消費的空間: không gian công cộng miễn phí.", "利潤未必增加: bán nhiều chưa chắc lãi.", "失去自己的聲音: ông giữ cá tính.", "忽略生長空間: cần quy hoạch dài hạn.", "造福全民 là từ dẫn dắt.", "流失: mai một dần.", "未必能勝任: khó chuyển nghề.", "經費短缺: miễn phí phải tính ngân sách.", "眼光改變: thay đổi cách nhìn.", "越少越刪: vòng luẩn quẩn.", "不檢視準備: thiếu tự xét.", "鑽研甚深: nghiên cứu sâu.", "保留權利: bảo lưu quyền.", "息息相關: liên hệ mật thiết.", "避而不談: né không nói.", "減輕負擔: giảm gánh nặng.", "不容忽視: không thể xem nhẹ.", "寧可: thà.", "大相逕庭: khác xa.", "方能: mới có thể.", "不宜貿然: không nên vội.", "固然…品質才是: tuy… nhưng.", "蕭條: tiêu điều.", "有人值夜班: tiện lợi nhờ công người khác.", "慢得沒有理由: chậm vô nghĩa.", "只測記憶: cách thi định hình cách học.", "租金上漲: phồn vinh đẩy dân đi.", "先交代立場: nói rõ lập trường.", "自願報名: mẫu tự chọn, dễ lệch.", "無人留意更正: khó đính chính.", "允許一再發問: kiên nhẫn chỉ lại.", "幾次就閒置: phải dùng lâu dài.", "固定寫作的紀律: bền bỉ.", "說不出有何不同: thiếu bản sắc.", "無法取代誠信: vẫn cần chữ tín.", "直接開口詢問: hỏi thẳng."]]}).forEach(([b,v])=>v.forEach((x,k)=>x.forEach((e,j)=>SETS[b][k][j].e=e)));Object.entries({"A": {"0.2": ["我不要冰茶，我要一杯熱茶。~他要什麼？", ["熱咖啡", "熱茶", "冰茶", "果汁"]], "0.3": ["椅子上只有書包，我的書在桌子上。~書在哪裡？", ["椅子上", "書包裡", "桌子上", "床上"]], "0.5": ["我沒有弟弟，有一個姐姐和兩個妹妹。~他有幾個妹妹？", ["三個", "一個", "兩個", "四個"]], "0.6": ["公車太擠了，我每天騎腳踏車上學。~他怎麼上學？", ["坐捷運", "走路", "騎腳踏車", "坐公車"]], "0.7": ["這件衣服不是五十塊，是五百塊。~衣服多少錢？", ["五千塊", "一百五十塊", "五百塊", "五十塊"]], "0.8": ["早上還出太陽，現在外面下雨了。~天氣怎麼樣？", ["出太陽", "很熱", "下雪", "下雨"]], "0.11": ["弟弟沒在看書，他在房間睡覺。~弟弟在做什麼？", ["唱歌", "看書", "睡覺", "吃飯"]], "0.12": ["郵局不在學校旁邊，在學校對面。~郵局在哪裡？", ["學校裡面", "學校後面", "學校旁邊", "學校對面"]], "0.13": ["我七月很忙，九月才要去日本。~他什麼時候去日本？", ["七月", "九月", "十月", "一月"]], "0.14": ["兩張不夠，請給我三張票。~他要幾張票？", ["兩張", "一張", "四張", "三張"]], "0.17": ["圖書館九點還沒開，十點才開門。~圖書館幾點開？", ["十點", "七點", "九點", "四點"]], "0.18": ["我帶了手機，可是忘了帶錢包。~他沒帶什麼？", ["鑰匙", "錢包", "手機", "雨傘"]], "0.19": ["這個週末我不想爬山，想去游泳。~他週末想做什麼？", ["打球", "看電影", "游泳", "爬山"]], "0.20": ["開窗戶沒有用，房間太熱了，開冷氣吧。~說話的人想做什麼？", ["開窗戶", "出去走走", "開冷氣", "關燈"]], "0.21": ["他學中文不是兩個月，是兩年了。~他學了多久？", ["兩年", "兩個月", "十二年", "兩天"]], "0.23": ["果汁還有，牛奶喝完了，你去買吧。~要買什麼？", ["麵包", "果汁", "牛奶", "牛肉"]], "0.24": ["我的生日不是八月五號，是五月八號。~他生日是哪天？", ["五月十八號", "五月八號", "八月五號", "九月八號"]], "0.26": ["男：電梯旁邊是洗手間嗎？女：不是，洗手間在二樓。~男的在找什麼？", ["教室", "洗手間", "出口", "電梯"]], "0.28": ["男：這雙鞋太小嗎？女：大小剛好，也很好看，可是太貴了。~女的覺得鞋子怎麼樣？", ["太小", "很便宜", "太貴", "不好看"]], "0.31": ["女：你會做很多菜嗎？男：哪裡，只會煮麵。~男的會做什麼？", ["烤麵包", "煮麵", "什麼都不會", "做很多菜"]], "0.36": ["男：到路口要左轉嗎？女：不是，到路口右轉。~到路口要怎麼走？", ["直走", "回頭", "左轉", "右轉"]], "0.37": ["女：這把白色的傘是你的嗎？男：不是，我的是黑色的。~男的傘是什麼顏色？", ["白色", "紅色", "黑色", "藍色"]], "0.39": ["女：你哥哥是醫生嗎？男：不是，他在醫院當護士。~哥哥做什麼工作？", ["護士", "司機", "老師", "醫生"]], "0.44": ["小明，桌子上沒有飯，媽媽晚回家，飯在冰箱裡。~飯在哪裡？", ["學校裡", "廚房外面", "桌子上", "冰箱裡"]], "1.18": ["我喜歡一邊聽音樂，＿＿做功課，所以每天都很開心。", ["可是", "一邊", "還是", "所以"]], "1.25": ["公告：星期日照常營業，星期一公休。~哪天不開門？", ["星期一", "星期六", "每天都開", "星期日"]], "1.27": ["電梯故障，手扶梯也停了，請走樓梯。~現在應該怎麼上樓？", ["走樓梯", "坐手扶梯", "坐電梯", "不能上去"]], "1.34": ["媽：冰箱的蛋糕不是給客人的，是給爸爸的，別吃。~蛋糕是誰的？", ["孩子的", "媽媽的", "爸爸的", "客人的"]], "1.40": ["阿明喜歡打籃球，功課也不多，可是最近腳受傷了，只能看別人打。~阿明最近為什麼不打球？", ["沒有球", "功課太多", "腳受傷了", "不喜歡了"]]}, "C": {"0.9": ["女：你怎麼不反駁他？男：跟他爭，只是浪費口水。~男的為什麼沒反駁？", ["身體不舒服", "覺得自己口才不如人", "沒聽見內容", "認為說了也沒用"]], "0.10": ["本研究樣本僅限北部大學生，結論能否推及全體，仍有待商榷。~說話者指出什麼？", ["結果的適用範圍有限", "結論已獲證實", "研究資料的取得方式違規", "樣本人數太多"]], "0.14": ["保存古蹟不該只是把建築圈起來，更要讓它走進日常生活。~說話者主張什麼？", ["讓古蹟與生活結合", "拆除舊屋改建停車場", "拆除後重建", "只保存外牆"]], "0.16": ["近年離島觀光熱絡，然而水電供應已不堪負荷。~說話者擔心什麼？", ["遊客嫌當地物價太高了", "資源不足以應付遊客", "居民不願工作", "交通費太便宜"]], "0.17": ["女：你怎麼把簡報全改了？男：客戶臨時變卦，我也是身不由己。~男的為什麼改簡報？", ["檔案不見了", "被對方的改變所迫", "對自己原稿很不滿意", "主管請假"]], "0.19": ["男：他道歉了，你就原諒他吧。女：道歉歸道歉，該負的責任還是要負。~女的態度如何？", ["完全不計較", "認為時間久了就算了", "拒絕聽道歉", "仍要求承擔後果"]], "0.22": ["高齡化不只是照護問題，也牽動勞動市場與財政。~重點是什麼？", ["只需要靠醫院解決", "財政狀況良好", "只和醫院有關", "影響遍及多個層面"]], "0.23": ["男：你覺得他會答應嗎？女：八字還沒一撇呢。~女的意思是什麼？", ["雙方已經談好條件", "一定會拒絕", "事情還毫無眉目", "合約寫好了"]], "0.24": ["網路資訊唾手可得，判斷真偽的能力反而更顯重要。~說話者認為什麼更重要？", ["背下大量網路知識", "辨別資訊的能力", "網路速度", "背誦知識"]], "0.29": ["女：這次面試有把握嗎？男：盡人事，聽天命吧。~男的態度如何？", ["認為結果早已內定", "拒絕參加", "不打算準備", "盡力後接受結果"]], "0.36": ["補助名額僅百名，申請者卻逾千人，可謂僧多粥少。~情況如何？", ["名額多到沒人想領", "名額有剩", "需求遠多於名額", "食物不足"]], "0.39": ["男：這部小說你看完了？女：欲罷不能，熬夜看完的。~女的覺得小說如何？", ["非常吸引人", "看到一半就放棄了", "很難讀完", "讓人想睡"]], "0.40": ["與會代表表面客氣，私下卻暗潮洶湧。~實際情況如何？", ["有潛在衝突", "雙方早已公開爭吵", "天氣惡劣", "無人出席"]], "0.42": ["創新並非憑空而來，多半是舊知識的重新組合。~說話者的觀點是什麼？", ["創新以既有知識為基礎", "創新必須完全拋棄舊知識", "組合不算創新", "創新純靠運氣"]], "0.43": ["男：你怎麼改走另一條路？女：吃一次虧，學一次乖。~女的為什麼改路？", ["喜歡冒險", "朋友推薦她走新路", "男的要求", "以前有過不好的經驗"]], "0.45": ["女：他的道歉你覺得有誠意嗎？男：避重就輕，聽不出反省。~男的不滿什麼？", ["態度太認真", "道歉的場合選得不好", "沒有面對主要過錯", "賠償太多"]], "0.47": ["男：聽他的意思，是不想參加了？女：話裡有話，你再問清楚。~女的認為如何？", ["對方一定參加", "對方已經清楚拒絕", "不必再問", "對方可能另有含意"]], "1.12": ["許多人把忙碌當成充實，停下來便感到不安。然而沒有空白，思考往往無從發生。~作者認為「空白」有何作用？", ["讓人感到更焦慮", "使人不安", "代表懶惰", "讓人得以思考"]], "1.13": ["某校禁止學生帶手機後，課堂專注度提高，但該校同時也縮小了班級人數。~這段話暗示什麼？", ["手機有助上課", "手機其實能幫助學習", "不能只歸功於禁令", "禁令完全無效"]], "1.15": ["外送平台帶來便利，店家卻得負擔抽成；生意看似變好，利潤未必增加。~重點是什麼？", ["抽成越高利潤越多", "顧客不喜歡便利", "平台不收費用", "營業額不等於獲利"]], "1.18": ["問卷以「您是否支持這項造福全民的政策」發問，所得的高支持率難以令人信服。~為什麼？", ["支持率太低", "受訪者年齡太集中", "問法帶有引導性", "受訪者太多"]], "1.19": ["母語的流失往往悄無聲息：起初只是孩子用別的語言回答，後來連長輩也不再開口。~這段話描述什麼？", ["長輩拒絕教育", "語言逐漸消失的過程", "政府下令禁用的過程", "語言突然被禁止"]], "1.22": ["旅行的意義或許不在抵達多少景點，而在回家後看待日常的眼光是否改變。~作者重視什麼？", ["拜訪景點數量的累積", "旅行帶來的觀點轉變", "景點的數量", "回家的速度"]], "1.37": ["有些便利一旦習慣，我們便忘了它背後有人值夜班、有人冒雨送件。~作者提醒什麼？", ["便利仰賴他人的勞動", "夜間工作應該全面取消", "習慣無法改變", "應取消夜班"]], "1.38": ["評論者指出，電影的缺點不在節奏慢，而在慢得沒有理由。~評論者批評什麼？", ["節奏快得讓人跟不上", "片長太短", "緩慢缺乏敘事意義", "演員太少"]], "1.40": ["老街翻新後人潮湧現，原本的住戶卻因租金上漲陸續搬離。~這段話呈現什麼矛盾？", ["房屋老舊使遊客不願來", "繁榮使原住戶難以留下", "住戶拒絕翻新", "租金下降卻搬家"]], "1.42": ["減少工時的公司產出不減，但參與者多為自願報名的企業，推論時宜謹慎。~為什麼要謹慎？", ["調查期間實在太長了", "產出大幅下降", "樣本可能有偏差", "企業被迫參加"]], "1.43": ["健康資訊愈聳動，轉傳愈快；等到更正出現，往往已無人留意。~作者指出什麼問題？", ["更正訊息傳得比較快", "沒有人轉傳", "健康資訊太少", "錯誤訊息難以挽回"]], "1.44": ["長輩學用手機，需要的不是一次講完所有功能，而是允許一再發問的耐心。~作者建議什麼？", ["一次講完所有功能", "耐心反覆教導", "一次教完", "只給說明書"]]}}).forEach(([b,v])=>Object.entries(v).forEach(([key,[t,o]])=>{const [k,i]=key.split('.'),q=SETS[b][k][i];q.t=t;q.o=mixA(o)}));Object.entries({"A":[[["我早上七點起床，八點去上班。~他幾點起床？","七點","八點","九點","六點","起床: thức dậy"],["這支手機太舊了，我想買新的。~他想做什麼？","買手機","修手機","賣電腦","借手機","舊: cũ"],["外面很冷，你多穿一件衣服吧。~天氣怎麼樣？","很冷","很熱","很舒服","下大雨","多穿: mặc thêm"],["我不喝咖啡，請給我一杯水。~他要喝什麼？","水","咖啡","茶","牛奶","請給我: cho tôi xin"],["圖書館在二樓，餐廳在一樓。~餐廳在哪裡？","一樓","二樓","三樓","地下室","餐廳: nhà ăn"],["明天不用上課，我們去看電影吧。~他們明天想做什麼？","看電影","上課","打球","買東西","不用: không cần"],["男：你怎麼來的？女：我坐捷運來的。~女的怎麼來的？","坐捷運","騎車","走路","坐公車","捷運: tàu điện đô thị"],["女：這個多少錢？男：一個三十塊，兩個五十塊。~買兩個要多少錢？","五十塊","三十塊","六十塊","八十塊","多少錢: bao nhiêu tiền"],["我弟弟今年十歲，妹妹比他小兩歲。~妹妹幾歲？","八歲","十歲","十二歲","兩歲","比: so với"],["他感冒了，今天在家休息。~他今天為什麼在家？","生病了","放假了","下雨了","太累了不想起床","感冒: bị cảm"]],[["我每天＿＿公車去學校。","坐","騎","開","走","坐公車: đi xe buýt"],["這本書是我＿＿。","的","嗎","呢","了","我的: của tôi"],["你喜歡喝茶＿＿喝咖啡？","還是","或者","可是","所以","還是: hay là (trong câu hỏi)"],["他正在看電視＿＿。","呢","嗎","吧","了嗎","正在…呢: đang"],["我昨天買了三＿＿衣服。","件","張","隻","杯","件: lượng từ cho áo"],["天氣很好，＿＿我們去公園吧。","所以","可是","雖然","還是","所以: cho nên"],["她會說中文，＿＿會說英文。","也","都","才","跟","也: cũng"],["請你說慢＿＿。","一點","一些天","一次","一下","慢一點: chậm một chút"],["我還沒吃飯，肚子很＿＿。","餓","渴","累","飽","餓: đói"],["從我家＿＿車站很近。","到","在","給","跟","從…到: từ… đến"]]],"B":[[["男：這個週末要不要去爬山？女：氣象說會下雨，改天吧。~女的為什麼不去？","天氣不好","沒有時間","身體不舒服","不喜歡爬山","改天: để hôm khác"],["女：你的報告交了嗎？男：還差最後一頁，晚上就能寄給老師。~男的報告怎麼樣了？","快寫完了","已經交了","還沒開始寫","老師退回來了","還差: còn thiếu"],["各位旅客，往台中的列車誤點約二十分鐘。~發生了什麼事？","火車晚到","火車取消","月台更換","車票賣完","誤點: trễ giờ"],["男：房租這麼貴，你還要租？女：雖然貴，可是離公司很近。~女的為什麼要租？","上班方便","房租便宜","房間很大","朋友推薦","房租: tiền thuê nhà"],["本店週年慶，消費滿一千元送一百元禮券。~怎樣可以得到禮券？","買到一定金額","填寫問卷","生日當天來店","加入會員","滿: đủ (mức)"],["女：你怎麼又遲到了？男：鬧鐘沒電，我完全沒聽到。~男的遲到的原因是什麼？","鬧鐘沒響","路上塞車","昨晚加班","記錯時間","鬧鐘: đồng hồ báo thức"],["醫生建議我少吃油炸食物，多運動。~醫生要他怎麼做？","改變生活習慣","馬上住院","每天吃藥","多休息少活動","油炸: chiên rán"],["男：這家店要排這麼久？女：聽說很好吃，值得等。~女的態度是什麼？","願意排隊","想換一家","覺得太貴","不太相信","值得: đáng"],["公告：游泳池整修，本月暫停開放，下月一日起恢復。~下個月游泳池怎麼樣？","重新開放","繼續整修","改收費用","永久關閉","恢復: khôi phục"],["女：你決定參加比賽了嗎？男：我再考慮一下。~男的意思是什麼？","還沒決定","一定參加","不想參加","已經報名","考慮: cân nhắc"]],[["由於颱風來襲，今天的活動＿＿取消。","臨時","暫時性","偶爾","往往","臨時: đột xuất"],["只要多練習，你的中文＿＿會進步。","就","才","卻","反而","只要…就: chỉ cần… thì"],["他不但會唱歌，＿＿會寫歌。","而且","可是","因此","否則","不但…而且: không những… mà còn"],["請在期限內繳費，＿＿影響您的權益。","以免","為了","由於","至於","以免: để tránh"],["這次考試的成績讓他很＿＿。","滿意","願意","注意","同意","滿意: hài lòng"],["手機已經成為生活中不可＿＿的工具。","缺少","減少","多少","稀少","不可缺少: không thể thiếu"],["政府鼓勵民眾搭乘大眾運輸，＿＿減少空氣污染。","藉此","何況","反之","儘管","藉此: nhờ đó"],["我對台灣的傳統文化很＿＿興趣。","感","想","覺得","受","感興趣: hứng thú"],["價格雖然便宜，品質＿＿不怎麼樣。","卻","所以","否則","以便","雖然…卻: tuy… nhưng"],["經過大家討論，問題終於得到＿＿。","解決","解釋","了解","分解","解決: giải quyết"]]],"C":[[["男：他說下次一定請客。女：他的話，聽聽就好。~女的意思是什麼？","不要太當真","一定要記得","他很大方","應該道謝","聽聽就好: nghe cho biết thôi"],["女：這個方案你覺得呢？男：立意雖好，執行面恐怕困難重重。~男的看法如何？","想法好但難落實","完全反對目標","認為應立即實施","覺得成本很低","困難重重: đầy khó khăn"],["與其事後補救，不如事前防範。~說話者主張什麼？","預防比補救重要","出事再處理即可","補救比較省錢","風險無法避免","防範: phòng ngừa"],["男：新人才來一週就出錯，是不是不適任？女：才一週，言之過早了。~女的意思是什麼？","現在下結論太早","應該立刻換人","新人表現很好","錯誤不重要","言之過早: nói còn quá sớm"],["這項政策叫好聲不少，實際受惠的人卻有限。~重點是什麼？","效果不如聲勢","大多數人受益","沒有人支持","經費已經用完","受惠: được hưởng lợi"],["女：你當初怎麼沒阻止他？男：他主意已定，我說再多也是枉然。~男的意思是什麼？","勸了也沒有用","自己忘了提醒","支持他的決定","不知道這件事","枉然: vô ích"],["數據可以說明趨勢，卻未必能解釋原因。~說話者提醒什麼？","相關現象仍需探究緣由","數據完全不可信","趨勢不必研究","原因一看便知","趨勢: xu hướng"],["男：聽說你們的合作破局了？女：雙方條件始終談不攏。~合作為什麼失敗？","意見無法一致","時間來不及","對方沒有出現","公司已經倒閉","破局: đổ vỡ đàm phán"],["傳統市場的魅力，不只在價格，更在人與人之間的熟悉感。~作者看重什麼？","人情味","低廉價格","停車方便","商品種類","熟悉感: cảm giác thân quen"],["女：這次失敗你很難過吧？男：就當是繳學費了。~男的態度如何？","把它當作學習經驗","要求退還費用","打算就此放棄","責怪其他人","繳學費: trả giá để học"]],[["他做事一向＿＿，從不馬虎。","一絲不苟","得過且過","半途而廢","敷衍了事","一絲不苟: cẩn thận từng li"],["面對突如其來的問題，她依然＿＿。","從容不迫","手忙腳亂","不知所措","驚慌失措","從容不迫: ung dung bình tĩnh"],["環保工作並非＿＿可成，需要長期投入。","一朝一夕","三心二意","七嘴八舌","五花八門","一朝一夕: một sớm một chiều"],["這兩種觀點看似對立，實則＿＿。","相輔相成","背道而馳","水火不容","格格不入","相輔相成: bổ trợ lẫn nhau"],["在證據不足的情況下，不宜＿＿下定論。","貿然","依然","固然","果然","貿然: hấp tấp"],["科技發展帶來便利，＿＿也衍生不少問題。","同時","否則","以免","難怪","衍生: phát sinh"],["公司業績下滑，管理階層不得不＿＿檢討。","深入","深刻","深奧","深遠","深入檢討: xem xét kỹ"],["他的說法前後＿＿，讓人難以相信。","矛盾","均衡","對抗","抵抗","矛盾: mâu thuẫn"],["偏鄉醫療資源不足的現象，值得社會＿＿。","正視","忽視","藐視","歧視","正視: nhìn thẳng vào"],["任何改革若缺乏配套措施，恐將＿＿。","窒礙難行","一帆風順","水到渠成","迎刃而解","窒礙難行: khó thực hiện"]]]}).forEach(([b,v])=>v.forEach((x,k)=>x.forEach(([t,a,x1,x2,x3,e])=>SETS[b][k].push({t,a,o:mixA([a,x1,x2,x3]),e}))));const questions29=new Map([...Object.values(SETS),PIC].flat(2).map(q=>[q.t,q]))
for(const {g,hear,daily} of Object.values(additions27))for(const q of [...g.flat(),...hear,...daily])questions29.set(q.t,q)
const terms29=new Map()
for(const q of questions29.values()){
 let m=/^([\u3400-\u9fff][^:]*):\s*(.+)$/.exec(q.e||'')
 if(m)terms29.set(m[1],m[2])
}
function records29(){
 try{return JSON.parse(nawStore().mk_hist||'[]').filter(r=>Number.isSafeInteger(r.d)&&r.d>0&&typeof r.m==='string'&&/^[a-zA-Z0-9À-ỹ +·]{1,40}$/u.test(r.m)&&Array.isArray(r.s)&&r.s.length===2&&r.s.every(x=>/^\d{1,2}\/\d{1,2}$/.test(x))).slice(0,30)}catch{return []}
}
const packExam=()=>{const v=saved();try{return v?{...v,P:v.P.map(a=>a.map(q=>q.t))}:null}catch{return null}}
function unpackExam(p){try{
 if(!p||(saved()&&!confirm('Bản sao lưu có bài thi đang làm dở. Thay bài đang lưu trên máy này?')))return
 const P=[0,1].map(k=>p.P[k].map(t=>{const q=questions29.get(t);if(!q)throw 0;return q})),s=p.s?1:0,i=p.i
 if(!Number.isInteger(i)||i<0||i>=Math.max(1,P[s].length))return
 const list=(a,f)=>Array.isArray(a)?a.filter(f):[]
 nawStore()[SK]=JSON.stringify({band:['A','B','C'].includes(p.band)?p.band:'',P,s,i,ans:P.map((a,k)=>a.map((q,j)=>q.o.includes(p.ans?.[k]?.[j])?p.ans[k][j]:null)),played:list(p.played,()=>true).map(Boolean),path:[0,1].map(k=>list(p.path?.[k],x=>['A','B','C','P'].includes(x))),hist:list(p.hist,()=>true).map(Boolean),lv:[0,1,2].includes(p.lv)?p.lv:1,th:Math.min(2,Math.max(0,+p.th||0)),real:!!p.real,cat:!!p.cat,used:P.flat().map(q=>q.t),flag:list(p.flag,Number.isInteger),left:Math.min(36e5,Math.max(0,+p.left||0))})
}catch{}}
window.export29=()=>({p:packExam(),h:records29(),w:get().map(q=>[q.t,q.s,q.n||0]),v:vget().map(x=>[x.z,x.box,x.due])})
window.import29=x=>{
 if(!x||![x.h,x.w,x.v].every(Array.isArray))return
 try{
 const w=get(),v=vget(),g=records29()
 for(const item of x.w){
 if(!Array.isArray(item))continue
 const [t,s,n]=item,q=questions29.get(t)
 if(q&&(s===0||s===1)&&!w.some(r=>r.t===t))w.push({...q,s,n:n===1?1:0})
 }
 for(const item of x.v){
 if(!Array.isArray(item))continue
 const [z,box,due]=item
 if(terms29.has(z)&&!v.some(r=>r.z===z)&&[0,1,2,3,4].includes(box)&&Number.isSafeInteger(due))v.push({z,box,due,v:terms29.get(z)})
 }
 for(const r of x.h)if(r&&Number.isSafeInteger(r.d)&&r.d>0&&typeof r.m==='string'&&/^[a-zA-Z0-9À-ỹ +·]{1,40}$/u.test(r.m)&&Array.isArray(r.s)&&r.s.length===2&&r.s.every(x=>typeof x==='string'&&/^\d{1,2}\/\d{1,2}$/.test(x))&&!g.some(a=>a.d===r.d))g.push({d:r.d,m:r.m,s:r.s})
 put(w);vput(v);nawStore().mk_hist=JSON.stringify(g.sort((a,b)=>b.d-a.d).slice(0,30));unpackExam(x.p)
 }catch{}
}

})()
