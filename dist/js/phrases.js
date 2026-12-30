(()=>{
const D={
'Hằng ngày':`不好意思|bù hǎoyìsi|Xin lỗi, làm phiền chút
借過一下|jièguò yíxià|Cho mình đi nhờ
內用還是外帶？|nèiyòng háishì wàidài|Ăn tại đây hay mang đi?
需要袋子嗎？|xūyào dàizi ma|Có cần túi không?
有載具嗎？|yǒu zàijù ma|Có mã lưu hóa đơn điện tử không?
這樣就好|zhèyàng jiù hǎo|Vậy là được rồi
多少錢？|duōshǎo qián|Bao nhiêu tiền?
辛苦了|xīnkǔ le|Bạn vất vả rồi`,
'Ăn uống':`我要點餐|wǒ yào diǎncān|Cho mình gọi món
我要這個|wǒ yào zhège|Mình lấy cái này
半糖少冰|bàn táng shǎo bīng|Nửa đường, ít đá
無糖去冰|wútáng qù bīng|Không đường, không đá
不要香菜|búyào xiāngcài|Đừng cho rau mùi
會辣嗎？|huì là ma|Có cay không?
可以加飯嗎？|kěyǐ jiā fàn ma|Thêm cơm được không?
好好吃！|hǎo hǎochī|Ngon quá!
吃飽了|chībǎo le|Mình no rồi
我要打包|wǒ yào dǎbāo|Mình muốn gói mang về`,
'Mua sắm':`可以試穿嗎？|kěyǐ shìchuān ma|Mặc thử được không?
有沒有大一點的？|yǒu méiyǒu dà yìdiǎn de|Có cỡ lớn hơn không?
可以算便宜一點嗎？|kěyǐ suàn piányí yìdiǎn ma|Bớt chút được không?
我先看看|wǒ xiān kànkan|Mình xem trước đã
可以刷卡嗎？|kěyǐ shuākǎ ma|Quẹt thẻ được không?
找你五十|zhǎo nǐ wǔshí|Thối lại bạn 50`,
'Đi lại':`請問捷運站怎麼走？|qǐngwèn jiéyùn zhàn zěnme zǒu|Cho hỏi đến ga MRT đi sao?
這班車有到嗎？|zhè bān chē yǒu dào ma|Chuyến này có đến không?
我要下車|wǒ yào xiàchē|Mình xuống xe
在這裡停就好|zài zhèlǐ tíng jiù hǎo|Dừng ở đây là được
我迷路了|wǒ mílù le|Mình bị lạc rồi`,
'Lớp học':`老師，請再說一次|lǎoshī, qǐng zài shuō yícì|Thầy cô nói lại giúp em
可以講慢一點嗎？|kěyǐ jiǎng màn yìdiǎn ma|Nói chậm hơn được không?
這個字怎麼唸？|zhège zì zěnme niàn|Chữ này đọc sao?
我聽不懂|wǒ tīng bùdǒng|Em nghe không hiểu
我可以請假嗎？|wǒ kěyǐ qǐngjià ma|Em xin nghỉ được không?`,
'Cửa miệng':`真的假的？|zhēnde jiǎde|Thật hay đùa vậy?
超扯！|chāo chě|Vô lý hết sức!
傻眼|shǎyǎn|Cạn lời
很瞎|hěn xiā|Nhảm quá
是喔|shì ō|Vậy hả
沒差|méi chā|Sao cũng được, chẳng khác gì
哇塞！|wāsài|Uầy!
母湯喔|mǔtāng ō|Không được đâu nha (gốc tiếng Đài)
不會吧！|búhuì ba|Không thể nào!
好喔|hǎo ō|Ừ được nha
對啊|duì a|Đúng rồi
還好啦|hái hǎo la|Cũng bình thường thôi
隨便|suíbiàn|Sao cũng được
加油！|jiāyóu|Cố lên!
太誇張了|tài kuāzhāng le|Quá đáng thật
笑死|xiào sǐ|Cười chết mất
好扯|hǎo chě|Khó tin ghê
拜託！|bàituō|Làm ơn đi!
算了|suàn le|Thôi bỏ đi
等一下啦|děng yíxià la|Chờ chút đã mà
我哪知道|wǒ nǎ zhīdào|Sao mình biết được`,
'Chửi nhẹ':`靠！|kào|Trời ơi, chết tiệt|Thô. Chỉ nên nghe hiểu.
屁啦|pì la|Xạo ke|Chỉ đùa với bạn thân.
白目|báimù|Vô duyên, không biết điều|Nói thẳng vào mặt dễ gây cãi nhau.
機車|jīchē|Khó ưa, hay bắt bẻ|Nghĩa gốc là xe máy.
雞婆|jīpó|Lanh chanh, lo chuyện bao đồng|Có thể đùa hoặc chê.
北七|běiqī|Đồ ngốc|Xúc phạm nếu không thân.
神經病|shénjīngbìng|Đồ khùng|Xúc phạm.
靠北|kàoběi|Lải nhải cái gì|Rất thô. Đừng dùng.
欠揍|qiàn zòu|Đáng ăn đòn|Đùa giữa bạn thân, dễ bị hiểu là đe dọa.
很煩欸|hěn fán ei|Phiền quá đi|Nhẹ, nhưng gắt giọng là thất lễ.
閉嘴|bìzuǐ|Im miệng|Rất gắt.
討厭鬼|tǎoyàn guǐ|Đồ đáng ghét|Nhẹ, hay dùng để trêu.`}
const d=document.getElementById('sl');let tab='Hằng ngày',ok=false
const say=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='zh-TW';const voice=twVoice(speechSynthesis.getVoices());if(voice)u.voice=voice;u.rate=.85;speechSynthesis.speak(u)}catch{}}
function draw(){
const lock=tab==='Chửi nhẹ'&&!ok
d.innerHTML='<div class="slh"><h2>Người Đài hay nói</h2><button data-x class="exit29">'+exit29("close")+'</button></div><div class="slt">'+Object.keys(D).map(k=>`<button data-t="${k}" aria-pressed="${k===tab}">${k}</button>`).join('')+'</div>'+(lock?'<p>Phần này có từ thô tục, để nghe hiểu chứ không khuyến khích nói. Không dùng với thầy cô, người lớn hay người lạ.</p><button data-ok>Tôi từ 16 tuổi, cho xem</button>':D[tab].split('\n').map(r=>{const[z,p,v,n]=r.split('|');return `<button class="slr" data-s="${z}"><b lang="zh-TW">${z}</b><i>${p}</i><span>${v}</span>${n?'<small>'+n+'</small>':''}</button>`}).join(''))}
d.onclick=e=>{const b=e.target.closest('button');if(!b)return
if('x' in b.dataset)return d.close()
if(b.dataset.s)return say(b.dataset.s)
if(b.dataset.t)tab=b.dataset.t;else ok=true
draw()}
const o=document.createElement('button');o.id='slo';o.textContent='口語';o.setAttribute('aria-label','Người Đài hay nói');o.onclick=()=>{draw();d.showModal()}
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
box.innerHTML='<h3>Trong mục 口語</h3>'+rows.map(r=>r.k==='Chửi nhẹ'&&!ok?'<p>Từ này thuộc phần Chửi nhẹ. Bấm nút 口語 để xác nhận tuổi và xem.</p>':`<button class="slr" data-s="${r.z}"><b lang="zh-TW">${r.z}</b><i>${r.p}</i><span>${r.vi}</span>${r.n?'<small>'+r.n+'</small>':''}</button>`).join('')
box.onclick=e=>{const b=e.target.closest('[data-s]');if(b)say(b.dataset.s)}
out.before(box);miss()}
new MutationObserver(hit).observe(document.getElementById('app'),{childList:true,subtree:true})
document.addEventListener('input',()=>setTimeout(hit,150))
})()
