const catalog31=[]
let band31='B',done31=new Set()
try{done31=new Set(JSON.parse(localStorage.getItem('hua31-done')||'[]'))}catch{}
function mark31(j,on){
 if(on)done31.add(j);else done31.delete(j)
 try{localStorage.setItem('hua31-done',JSON.stringify([...done31]))}catch{$('warn31').textContent='⚠ '+text30('Chỉ lưu trong phiên này','Session only','Sesi ini saja','一時保存','僅暫存')}
 $('count31').textContent=done31.size+'/20'
}
function rows31(){
 return '<div class="tabs">'+['A','B','C'].map(b=>'<button aria-pressed="'+(band31===b)+'" class="'+(band31===b?'on':'')+'" onclick="band31=this.value;$(\'rows31\').innerHTML=rows31()" value="'+b+'">Band '+b+'</button>').join('')+'</div>'+catalog31.map(([b,n,l,url,ok],j)=>b!==band31?'':'<div class="line31"><a href="'+url+'" target="_blank" rel="noopener noreferrer">'+text30('Đề','Test','Tes','模試','試題')+' '+n+'　<small>'+l+'</small> ↗'+(ok?'':' *')+'</a><label><input type="checkbox" '+(done31.has(j)?'checked':'')+' onchange="mark31('+j+',this.checked)"> '+text30('Đã làm','Done','Selesai','完了','已完成')+'</label></div>').join('')
}
function study31(){
 let h=lang9?'':group30('Naw · Luyện đọc B2 – C1','<p>5 câu mỗi bài. Chọn đáp án để xem nghĩa và dẫn chứng.</p>'+lessons31.map((u,j)=>button9(u.title,"begin(lessons31["+j+"].qs,'short31')",u.qs.filter(q=>state.seen[q.id]).length+'/5')).join(''))
 return h
}
