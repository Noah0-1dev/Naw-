// Dates are calendar days in Taiwan. Store only stable public question identifiers.
function persistReviewLog(){save()}
let reviewSavingBatch=false
const reviewDays = [1,3,7,14,30]
function reviewLog(){
 return state.revisit ??= {}
}
function reviewUpdate(id,correct,persistNow=true){
 if(typeof id!=='string'||! /^(?:[avhfsgd]\d+|r[\w-]+|news:|speech:|exam:)/.test(id))return
 const log=reviewLog(),old=log[id]
 if(correct&&(!old||old.due>date(0)))return
 const stage=correct?old.stage+1:0
 if(stage>=reviewDays.length)delete log[id]
 else log[id]={stage,due:date(-reviewDays[stage])}
 if(persistNow&&!reviewSavingBatch)save()
}
function reviewList(){
 const log=reviewLog()
 for(const id of Object.keys(state.wrong||{})){
  if(!log[id]&&/^(?:[avhfsgd]\d+|r[\w-]+)$/.test(id))log[id]={stage:0,due:date(0)}
 }
 return Object.keys(log).filter(id=>log[id]?.due).sort((a,b)=>log[a].due.localeCompare(log[b].due))
}
const reviewTitle=()=>text30('Ôn câu sai','Review mistakes','Ulangi yang salah','間違いを復習','錯題複習')
function reviewLink(home=false){
 const ids=reviewList(),due=ids.filter(id=>reviewLog()[id].due<=date(0))
 if(home&&!due.length)return ''
 const label=due.length?reviewTitle()+' · '+due.length:reviewTitle()
 return '<button class="due-link" onclick="openReview()">'+label+' ›</button>'
}
function newsKey(item,rank){return 'news:'+rank+':'+item.source}
function reviewCard(id){
 if(id.startsWith('news:')){
  const [,rank,...url]=id.split(':')
  const lesson=feed27.find(x=>x.source===url.join(':'))?.lessons[rank]
  if(!lesson)return
  const [body,q,opts,zh,vi]=lesson,choices=opts.split('|')
  return {body,q,opts:mix(choices),key:choices[0],note:zh+'\n'+vi}
 }
 if(id.startsWith('speech:')){
  const z=id.slice(7),row=spokenIndex.get(z)
  if(!row)return
  if(sensitiveSpoken.has(row.group)&&!window.spokenAllowed?.())return {locked:true}
  const {choices}=new SpokenPractice(row.group,[z]).current
  const meaning=k=>spokenIndex.get(k).meanings[lang9]
  return {q:z,audio:z,key:meaning(z),opts:choices.map(meaning),note:[row.p,row.notes[lang9]].filter(Boolean).join(' · ')}
 }
 if(id.startsWith('exam:'))return window.examReviewCard?.(id)
 if(!/^(?:[avhfsgd]\d+|r[\w-]+)$/.test(id))return
 let t
 try{t=lookup(id)}catch{return}
 if(!t?.key||!t.opts?.includes(t.key))return
 const u=units[t.k],w=t.w
 let body=u?.body?.replaceAll('¶','\n')||''
 if(t.blank31)for(const b of u.qs)body=body.replace(b.blank31,t===b?'＿＿':b.key)
 if(t.num)body=body.replace(/[①-⑩]/g,c=>{const b=u.qs.find(q=>q.num===c.charCodeAt(0)-9311);return b===t?'＿＿':b?.key||c})
 return {body,q:t.audio?w[0]:t.q.replace(/<details[\s\S]*?<\/details>/g,'').replace(/<[^>]+>/g,' '),
  audio:t.audio?w[0]:'',opts:mix(t.opts),key:t.key,note:w?[w[0]+' · '+w[1],w[3],w[4]].join('\n'):t.why||t.hint||''}
}
function priorityReview(ids,log,today){
 const misses=id=>Number(state.wrong?.[id])||0
 return ids.filter(id=>log[id].due<=today).sort((a,b)=>
  misses(b)-misses(a)||log[a].stage-log[b].stage||log[a].due.localeCompare(log[b].due))
}
function openReview(){
 const d=$('reviewQueue'),log=reviewLog(),ids=reviewList(),today=date(0)
 const queue=priorityReview(ids,log,today)
 const missed=[]
 let retry=false
 let correct=0,total=0,locked=0,missing=0
 const e=escapeText
 const again=text30('Luyện lại ngay','Retry now','Ulangi sekarang','もう一度','立即重練')
 const top='<div class="row"><strong>'+reviewTitle()+'</strong><button class="exit29" onclick="this.closest(\'dialog\').close()">'+exit29('close')+'</button></div>'
 d.onclose=()=>{window.speechSynthesis?.cancel();render()}
 function counts(){
  return '<div class="reviewCounts" aria-live="polite"><span>✓ '+text30('Đúng','Correct','Benar','正解','答對')+' · '+correct+
   '</span><span>✗ '+text30('Cần ôn','To review','Perlu diulang','要復習','待複習')+' · '+(total-correct)+'</span></div>'
 }
 function draw(){
  let card
  while(queue.length){
   card=reviewCard(queue[0])
   if(card&&!card.locked)break
   if(card?.locked)locked++;else missing++
   queue.shift()
  }
  if(!queue.length){
   const future=reviewList().filter(id=>log[id].due>today)
   d.innerHTML=top+counts()+
    (missed.length?'<button class="next" data-retry>'+again+' · '+missed.length+'</button>':'')+'<p>'+text30('Đã ôn','Reviewed','Selesai','復習済み','已複習')+' · '+total+'</p>'+
    (missing?'<p>'+text30('Không tìm thấy câu gốc','Unavailable items','Tidak tersedia','元の問題なし','找不到原題')+' · '+missing+'</p>':'')+
    (locked?'<p>'+text30('Mở 口語 và xác nhận tuổi để ôn nhóm nhạy cảm.','Confirm your age in Speak first.','Konfirmasi usia di Lisan.','会話で年齢を確認してください。','請先在口語確認年齡。')+'</p>':'')+
    '<p>'+text30('Lịch ôn sau mỗi lần nhớ đúng','Review intervals','Jarak pengulangan','復習間隔','複習間隔')+' · 1 → 3 → 7 → 14 → 30 '+text30('ngày','days','hari','日','天')+'</p>'+
    [...new Set(future.map(id=>log[id].due))].slice(0,5).map(day=>'<p>'+e(day)+' · '+future.filter(id=>log[id].due===day).length+'</p>').join('')
   if(missed.length)d.querySelector('[data-retry]').onclick=()=>{
    retry=true
    queue.push(...missed.splice(0))
    total=correct=locked=missing=0
    draw()
   }
   d.scrollTop=0
   return
  }
  const id=queue[0]
  const hint=retry?text30('Luyện thêm · Giữ nguyên lịch ôn','Extra practice · Schedule unchanged','Latihan tambahan · Jadwal tetap','再練習 · 予定変更なし','加強練習 · 不更動複習日期'):
   (state.wrong?.[id]>1?text30('Đã sai','Previous misses','Pernah salah','誤答回数','曾答錯')+' × '+Number(state.wrong[id]):'')
  d.innerHTML=top+counts()+(hint?'<small>'+e(hint)+'</small>':'')+'<progress value="'+total+'" max="'+(total+queue.length)+'"></progress>'+
   (card.body?'<article lang="zh-TW">'+e(card.body)+'</article>':'')+
   (card.audio?'<button data-hear>▷ '+T20(21)+'</button><p role="status"></p><details><summary>文字</summary>'+e(card.q)+'</details>':'<h3>'+e(card.q)+'</h3>')+
   card.opts.map((o,n)=>'<button class="review-option">'+String.fromCharCode(65+n)+' · '+e(o)+'</button>').join('')+
   '<div class="review-result" role="status"></div>'
  d.scrollTop=0
  if(card.audio)d.querySelector('[data-hear]').onclick=()=>talk(card.audio,false,d.querySelector('[role=status]'))
  const buttons=d.querySelectorAll('.review-option')
  buttons.forEach((b,i)=>b.onclick=()=>{
   if(b.disabled)return
   const ok=card.opts[i]===card.key
   buttons.forEach((el,j)=>{el.disabled=true;if(card.opts[j]===card.key)el.prepend('✓ ');else if(j===i)el.prepend('✗ ')})
   if(ok)correct++
   else missed.push(id)
   if(!retry){
    if(ok)delete state.wrong[id]
    reviewUpdate(id,ok)
   }
   total++
   d.querySelector('progress').value=total
   d.querySelector('.reviewCounts').outerHTML=counts()
   buttons.forEach((el,j)=>{
    if(card.opts[j]===card.key)el.dataset.grade='right'
    else if(j===i)el.dataset.grade='miss'
   })
   const result=d.querySelector('.review-result')
   result.innerHTML='<b>'+(ok?'✓ ':'✗ ')+e(card.key)+'</b><p>'+e(card.note||'')+'</p><p>'+
    (log[id]?text30('Ôn lại','Next review','Ulangi','次の復習','下次複習')+' · '+e(log[id].due):'✓ '+text30('Hoàn thành','Completed','Selesai','完了','完成'))+
    '</p><button class="next">'+(queue.length===1?text30('Kết quả','Results','Hasil','結果','結果'):text30('Tiếp','Next','Lanjut','次へ','下一題'))+' →</button>'
   const next=result.querySelector('button')
   next.onclick=()=>{queue.shift();draw()}
   if(!ok&&result.insertAdjacentHTML)result.insertAdjacentHTML('beforeend',explainNaw(card.q,card.opts[i],card.key,card.note||card.body))
   next.focus({preventScroll:true})
   result.scrollIntoView({block:'start'})
  })
 }
 draw()
 d.showModal()
}
