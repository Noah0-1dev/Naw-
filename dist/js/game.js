const $=id=>document.getElementById(id), decks=['Tất cả','Thực tế','Bảng 1','Bảng 2'], pools=[words,words.slice(0,32),words.slice(32,132),words.slice(132,144)]
let mode='home',deck=0,rev=false,show=true,list,i,points,lives,answer,round,left,right,done,pick,flipped
function mix(a){a=[...a];for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[k],a[j]]=[a[j],a[k]]}return a}
function pinyin(){show=!show;labels();menu()}
function labels(){
 document.body.classList.toggle('off',!show)
 $('py').className=show?'on':''
 $('py').textContent='Pinyin '+(show?'bật':'tắt')
 $('dir').hidden=['quiz','result','practice','library','finish','goal','sources'].includes(mode)
 $('dir').textContent=rev?'Việt sang Trung':'Trung sang Việt'
}
function render(){
 labels();stats();if(mode==='v20')return shell20();if(courseMode13())return display13();if(mode==='path10')return display10();if(mode==='home'&&(lang9||session9)){menu();return render9()}
 $('app').innerHTML=({home,journal8,build8,stamp8,learn,quiz,result,match,cards,setupMenu,library,practice,finish,goal,sources,spaced,testMenu,lexicon,raceIntro,race,podium,testRun,report,roadmap,previewUnit,unitEnd,grammar,extras,transfer,mapView,studyZone,garden,awards,market,rewardView,studio,insights,lab,social,roomView,duelView})[mode]();if(mode==='practice'&&typeof enableTap==='function')enableTap();menu();if(mode==="goal")calc();if(mode==='lexicon')searchWords();if(mode==='transfer')refreshCode();if(mode==='social')loadClub();if(mode==='roomView'){updateRoom();clearInterval(timer);timer=setInterval(updateRoom,5000)}
}
function go(m){if(m!=='home')session9=null;watch20=Date.now();if(mode==='v20')clearInterval(timer);if(m!=='v20')language20=-1;if(recognizer){recognizer.abort();recognizer=null}if(m!==mode)clearInterval(timer);window.speechSynthesis?.cancel();mode=m;render();window.scrollTo(0,0)}
const bar=t=>`<div class="row"><button onclick="leave()">${lang9?T9(23):"Menu"}</button>${t}</div>`
function start(){list=mix(questions.map((_,j)=>survival(j)));i=points=0;lives=3;answer=null;go('quiz')}
function entry(key,ok){
 const [zh,py,vi,ex]=dict[key]
 return `<div class="entry ${ok?'yes':'no'}"><small>${ok?'✓ Đáp án đúng':'✕ Bạn đã chọn'}</small><div><strong lang="zh-TW">${zh}</strong><em>${py}</em></div>${vi}<div class="example"><small>Ví dụ</small><div lang="zh-TW">${ex}</div><p>${translations[key]}</p></div></div>`
}
function quiz(){
 const {tag,q,key,opts,hint}=list[i],ok=answer===key
 return bar(`<span>Câu ${i+1}/10</span><span>★ ${points}　${'❤️'.repeat(lives)+'♡'.repeat(3-lives)}</span>`)+
 `<div class="track"><div style="width:${10*(i+1)}%"></div></div><article><small>${tag}</small>${q}</article>`+
 opts.map((k,j)=>`<button class="opt ${!answer?'':k===key?'yes':answer===k?'no':''}" ${answer?'disabled':''} onclick="choose(${j})"><b>${'ABC'[j]}</b>${k}<em>${dict[k][1]}</em></button>`).join('')+
 (answer?`<div id="feedback" role="status" style="margin-top:16px"><h2>${ok?'Chính xác! +10 điểm':'Chưa đúng · Mất 1 mạng'}</h2>${coach(list[i])}${ok?'':entry(answer,false)}${entry(key,true)}<p>${hint}</p><button class="next" onclick="advance()">${!lives||i===9?'Xem kết quả':'Câu tiếp theo'}</button></div>`:'')
}
function choose(j){
 if(answer)return
 answer=list[i].opts[j];beep(answer===list[i].key);record(list[i].id,answer===list[i].key)
 if(answer===list[i].key)points+=10;else lives--
 render();$('feedback').scrollIntoView({block:'nearest'})
}
function advance(){if(!answer)return;answer=null;i++;if(i===10){state.quit=0;save()}go(!lives||i===10?'result':'quiz')}
function result(){return bar('Kết quả')+`<div class="center"><h2>${lives?'Bạn đã vượt qua thử thách!':'Hết mạng rồi, thử lại nhé!'}</h2><strong>${points}/100</strong><p>Đúng ${points/10} trong ${i} câu đã làm</p></div><button class="next" onclick="start()">Chơi lại</button>`}
function newRound(){round++;left=mix(pools[deck].filter(w=>round===1||!left.includes(w))).slice(0,6);right=mix(left);pick=[null,null];done=[];go('match')}
function match(){return bar(text30('Vòng ','Round ','Ronde ','ラウンド ','回合 ')+round+' · '+done.length+'/6')+`<p>${text30('Chọn một từ và nghĩa tương ứng ở cột bên kia.','Match each word to its meaning.','Pasangkan kata dan artinya.','単語と意味を組み合わせてください。','請配對詞語與意思。')}</p><div class="grid">`+left.map((_,j)=>(rev?[1,0]:[0,1]).map(s=>{
 const w=(s?right:left)[j],hit=done.includes(w)
 return `<button ${hit?'disabled':''} class="${hit?'yes':pick[s]===w?'sel':''}" onclick="pair(${s},${j})">${hit?'✓ ':''}${s?wordMeaning(w):w[0]+'<em>'+w[1]+'</em>'}</button>`
}).join('')).join('')+'</div><p id="note" role="status"></p>'+(done.length===6?'<button class="next" onclick="newRound()">Hoàn thành! Chơi vòng mới</button>':'')}
function pair(s,j){
 pick[s]=(s?right:left)[j]
 let msg=''
 if(pick.every(Boolean)){
 const [a,b]=pick
 beep(a===b);if(a===b){done.push(a);record("m"+words.indexOf(a),true)}else msg='Chưa khớp. '+a[0]+' nghĩa là '+a[2].toLowerCase()+'.'
 pick=[null,null]
 }
 render();$('note').textContent=msg
}
function move(n){flipped=false;i=(i+n+list.length)%list.length;render()}
function cards(){
 sound=list[i][0];const [zh,py,,ex]=list[i],vi=wordMeaning(list[i]),cn='<span lang="zh-TW">'+zh+'</span><em>'+py+'</em>'
 return bar(decks[deck]+' · '+(i+1)+' / '+list.length)+`<button class="card ${flipped?'back reveal':''}" onclick="flipped=!flipped;render()">${flipped?(rev?cn:vi+'<em>'+py+'</em>')+'<div lang="zh-TW">'+ex+'</div><p>'+(translations[zh]||'')+'</p>':(rev?vi:cn)+'<p>'+T9(27)+'</p>'}</button><div class="row"><button onclick="move(-1)">${text30("Trước","Previous","Sebelumnya","前へ","上一張")}</button><button onclick="list=mix(list);i=0;move(0)">${text30("Xáo trộn","Shuffle","Acak","シャッフル","隨機排序")}</button><button class="on" onclick="move(1)">${T9(18)}</button></div>`+listen()
}
