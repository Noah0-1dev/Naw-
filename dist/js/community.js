let me5=null,room5='',match5=null,cloudBusy=false
async function api5(op,params={}){throw Error("Chế độ offline · Online features require the website.");
 let r=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,...params})})
 if(!r.headers.get('content-type')?.includes('json'))throw Error('Tính năng này chỉ hoạt động trên website đã xuất bản.')
 let b=await r.json();if(!r.ok)throw Error(b.error||'Không kết nối được');if(b.guest&&op!=='who')throw Error('Hãy đăng nhập lại.');return b
}
function social(){
 return bar('Đồng bộ')+'<div id="club"><p>Đang kết nối…</p></div><p role="status" id="netmsg"></p>'
}
async function perform(fn){
 if(cloudBusy)return
 cloudBusy=true
 try{await fn()}catch(e){if($('netmsg'))$('netmsg').textContent=e.message}
 finally{cloudBusy=false}
}
async function loadClub(){
 let b=$('club')
 if(location.protocol==='file:'){b.innerHTML='<a href="https://tu-vung-dai-loan-noah-144.adventurouspigeon33.chatgpt.site">Mở website để dùng tính năng trực tuyến</a>';return}
 try{
 let m=me5=await api5('who')
 if(!b.isConnected)return
 if(m.guest){b.innerHTML='<h2 class="intro">Đồng bộ tiến độ</h2><p>Đăng nhập để lưu tiến độ trên tài khoản. Bạn vẫn có thể chơi cá nhân khi chưa đăng nhập.</p><a class="login" target="_top" href="/signin-with-chatgpt?return_to=%2F%23club">Đăng nhập bằng ChatGPT</a>';return}
 b.innerHTML=`<h2 class="intro">Tài khoản của bạn</h2><p>Đồng bộ thủ công · Bản lưu số ${m.rev}. Thiết bị dùng chung vẫn giữ dữ liệu trình duyệt khi đăng xuất.</p><div class="choices"><button onclick="cloudAction(false)">Tải và gộp</button><button class="on" onclick="cloudAction(true)">Lưu lên tài khoản</button></div><p id="cloudMsg"></p>
 <a target="_top" href="/signout-with-chatgpt?return_to=%2F">Đăng xuất</a>`







 }catch{b.innerHTML='<p>Chưa kết nối được máy chủ. Bạn vẫn có thể học trên máy này.</p><button onclick="go(\'social\')">Thử lại</button>'}
}
function setNick(){perform(async()=>{await api5('profile',{body:$('nick5').value.trim()});go('social')})}
function peer(op,to){perform(async()=>{await api5(op,{to});go('social')})}
function cloudAction(push){
 perform(async()=>{
 const b=$('cloudMsg')
 if(push){
 if(me5.rev&&!confirm('Thay bản lưu trên tài khoản bằng tiến độ hiện tại? Nếu đang dùng máy mới, hãy hủy và chọn Tải và gộp trước.'))return
 let r=await api5('save',{rev:me5.rev,body:{format:'hua-4',study:state,game:S}})
 me5.rev=r.rev;b.textContent='Đã lưu bản '+r.rev
 }else{
 let r=await api5('pull');if(!r.data){b.textContent='Chưa có bản lưu trên tài khoản.';return}
 let [a,z]=mergeCode(r.data);state=a;island=state.island;S=z;me5.rev=r.rev;cur=null;clock();save();storeProgress();stats();b.textContent='Đã gộp bản '+r.rev+' vào máy. Hãy lưu lại để cập nhật tài khoản.'
 }
 })
}
function openRoom(c){room5=c;go('roomView')}
function roomView(){return bar('Phòng bạn học')+`<button class="unit" onclick="go('social')">Về cộng đồng</button><p>Hai bạn làm riêng cùng 8 câu. Có thể chơi khác giờ. Mỗi lượt 90 giây.</p><button class="next" onclick="invite5()">Mời đấu từ vựng</button><div id="duels"></div><h3>Tin nhắn · ${escapeText(room5)}</h3><div id="msgs" role="log"></div><input id="txt5" maxlength="250" placeholder="Nhắn cho bạn học"><button onclick="send5()">Gửi</button><p id="netmsg"></p>`}
async function updateRoom(){
 let b=$('msgs')
 if(!b)return
 try{
 let {chat,games}=await api5('room',{to:room5})
 if(!b.isConnected)return
 let html=chat.map(x=>'<p><b>'+(x.sender===room5?'Bạn học':'Tôi')+'</b> · '+escapeText(x.body)+(x.sender===room5?'<button onclick="flag20('+x.id+',this)">Báo cáo</button>':'')+'</p>').join('')||'Chưa có tin nhắn.'
 if(b.innerHTML!==html){b.innerHTML=html;b.scrollTop=b.scrollHeight}
 $('duels').innerHTML=games.map(g=>{let [mine,theirs]=g.sender===room5?[g.b,g.a]:[g.a,g.b];return `<button class="unit" ${mine==null?'':'disabled'} onclick="fight5(${g.id})">Trận #${g.id} · ${mine??'–'} / ${theirs??'–'} <small>${mine==null?'Vào trận':theirs==null?'Chờ bạn':mine===theirs?'Hòa':mine>theirs?'Thắng':'Thua'}</small></button>`}).join('')
 }catch(e){if(b.isConnected)$('netmsg').textContent=e.message}
}
function invite5(){perform(async()=>{await api5('invite',{to:room5});await updateRoom()})}
function send5(){perform(async()=>{let el=$('txt5');await api5('send',{to:room5,body:el.value});el.value='';await updateRoom()})}
function fight5(id){perform(async()=>{let r=await api5('start',{id,to:room5});if(!r.pack){go('roomView');return}match5={id,pack:r.pack,answers:[],end:Date.now()+r.left*1000};go('duelView');duelClock()})}
function duelClock(){const m=match5,t=setInterval(()=>{if(match5!==m||mode!=='duelView')return clearInterval(t);const left=Math.max(0,Math.ceil((m.end-Date.now())/1000)),el=$('dclock');if(el)el.textContent='Còn '+left+' giây';if(!left){clearInterval(t);while(m.answers.length<8)m.answers.push(-1);submit5()}},250)}
function duelView(){
 let m=match5,q=m.pack[m.answers.length]
 return bar('Trận #'+m.id+' · '+Math.min(8,m.answers.length+1)+'/8')+'<p id="dclock" role="timer">Còn '+Math.max(0,Math.ceil((m.end-Date.now())/1000))+' giây</p>'+(q?'<h2 class="study">'+escapeText(q.zh)+'</h2>'+q.opts.map((a,j)=>`<button class="opt" onclick="duelPick(${j})">${escapeText(a)}</button>`).join(''):'<button class="next" onclick="submit5()">Nộp bài</button><p id="netmsg"></p>')
}
function duelPick(j){match5.answers.push(j);render()}
function submit5(){perform(async()=>{await api5('submit',{to:room5,id:match5.id,answers:match5.answers});go('roomView')})}

if(!state.legacyDone){
 try{if(S._lv||S._xp||S._st)[state,S]=mergeCode(JSON.stringify(S))}catch{}
 island=state.island;state.legacyDone=true;save()
}
document.body.classList.toggle('night',state.dark??window.matchMedia('(prefers-color-scheme:dark)').matches)
