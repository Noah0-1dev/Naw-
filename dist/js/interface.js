(()=>{
const app=document.getElementById('app')
const btn=(label,fn,meta='')=>{const b=document.createElement('button');b.className='unit';b.innerHTML='<span>'+label+'</span><small>'+meta+' ›</small>';b.onclick=fn;return b}
function arrange(){
const hub=app.querySelector('.hub');if(!hub)return
if(hub.dataset.n){const late=[...app.querySelectorAll('details')].find(e=>e.textContent.includes('13 đề ngắn')),first=hub.querySelector(':scope>button.unit');if(hub.querySelector('h2')?.textContent.trim()==='Thi thử'&&late&&first&&first.nextElementSibling!==late)first.after(late);return}
const h=hub.querySelector('h2'),title=h?.textContent.trim()
if(!['Luyện tập','Thi thử','Cá nhân'].includes(title))return
hub.dataset.n=1
const all=[...hub.children],by=t=>all.find(e=>e.textContent.includes(t))
const put=(...n)=>hub.append(...n.filter(Boolean))
if(title==='Luyện tập'){
const read=by('Đọc hiểu và ngữ pháp'),talk=by('Nghe và hội thoại')
if(read){read.querySelector('summary').textContent='Đọc và ngữ pháp'
lessons31.forEach((u,j)=>read.append(btn(u.title,()=>begin(lessons31[j].qs,'short31'),u.qs.filter(q=>state.seen[q.id]).length+'/5')))}
if(talk){talk.querySelector('summary').textContent='Nghe và nói';talk.append(btn('Người Đài hay nói',()=>document.getElementById('slo').click(),'口語'))}
put(h,by('Lộ trình 500 từ'),btn('Ôn câu sai',()=>{document.querySelectorAll('#dock button')[4].click();setTimeout(()=>{const d=[...app.querySelectorAll('details')].find(x=>x.textContent.includes('Sổ sai'));if(d)d.open=true},60)}),all.find(e=>e.classList.contains('tabs')),by('Từ vựng'),read,talk,by('Viết chữ'))}
else if(title==='Thi thử'){
by('Naw · Luyện đọc')?.remove()
put(h,btn('Tìm mức khởi đầu',()=>open10(),'18 câu'),by('13 đề ngắn'),by('Chọn đề thi'),by('Thi thích ứng'),btn('Mục tiêu điểm CAT',()=>go('goal')),by('Lịch sử thi'))}
else{
by('Tìm mức khởi đầu')?.remove();by('Mục tiêu điểm')?.remove()
const set=by('Cài đặt và dữ liệu'),d=set&&(set.matches('details')?set:set.querySelector('details'))
if(d)d.querySelector('summary').after(...[by('Ngôn ngữ'),by('Pinyin')].filter(Boolean))
const n=Object.keys(state.seen).length,got=Math.floor(n/10),w=document.createElement('div');w.className='pack6'
w.innerHTML='<h3>Tường gạch hoa: '+Math.min(got,24)+'/24</h3><div class="tiles">'+Array.from({length:24},(_,i)=>'<i class="'+(i<got?'t'+i%3:'')+'"></i>').join('')+'</div><p>'+(got<24?'Luyện thêm '+(10-n%10)+' câu để nhận viên tiếp theo.':'Bạn đã ghép xong bức tường!')+'</p>'
put(h,w,by('Sổ từ'),by('Huấn luyện viên'),by('Sổ sai'),set)}
}
new MutationObserver(arrange).observe(app,{childList:true,subtree:true});arrange()
})()
