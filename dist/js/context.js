for(const [z,p,g,v,ex,tr,bp] of newsWords27){
 const old=quickVI.get(z)
 gloss27[z]=g
 quickVI.set(z,{z,p,v,b:bp,ex,tr})
}
const context28=[
 ['取得代班同事的同意',{取得:'xin được sự đồng ý',同意:'sự đồng ý của người sẽ làm thay bạn',代班:'làm thay ca cho bạn',同事:'đồng nghiệp sẽ làm thay bạn',值班:'đang trực ca',主管:'quản lý đang trực',確認:'xác nhận việc đổi ca',才:'chỉ khi đó mới',手續:'thủ tục đổi ca'}],
 ['群組留言',{僅:'chỉ',視同:'vẫn tính là',尚未:'chưa',通知:'báo cho quản lý',留言:'để lại tin nhắn'}],
 ['週末的班',{班:'ca làm cuối tuần',提前:'báo trước',提出:'gửi yêu cầu',申請:'yêu cầu đổi ca'}],
 ['系統收到申請表',{為準:'tính theo thời điểm hệ thống nhận đơn',截止:'hết hạn nộp đơn',申請:'nộp đơn xin trợ cấp',申請表:'đơn xin trợ cấp'}],
 ['補件期間',{受理:'nhận hồ sơ để xét duyệt',補件:'nộp bổ sung giấy tờ còn thiếu',申請:'hồ sơ xin trợ cấp'}],
 ['未獲補助',{未獲:'không được duyệt',也:'vẫn',補助:'khoản trợ cấp',送件:'gửi hồ sơ'}],
 ['占滿',{占滿:'chiếm hết chỗ',一早就:'mới sáng sớm mà đã',不到:'chưa đến',座位:'chỗ ngồi'}],
 ['成績單者',{者:'những người còn thiếu bảng điểm',補交:'nộp bổ sung bảng điểm',得:'được phép'}],
 ['主管還沒回覆',{得:'vẫn phải',回覆:'trả lời yêu cầu đổi ca',出勤:'đi làm theo lịch'}],
 ['才下班',{才:'mãi đến lúc đó mới',下班:'tan ca'}],
 ['預約時間',{報到:'đến xác nhận để nhận chỗ',開放:'nhường chỗ cho người đang chờ',現場:'ngay tại thư viện'}]
]
const norm28=s=>s.replace(/[\s¶]/g,'')
const lines28=rows26.slice(-139)
const stories28=new Map()
for(const u of units){
 let n=0,full=norm28(u.body).replace(/[①-⑩]/g,()=>u.qs[n++]?.key||'')
 const parts=lines28.filter(([a])=>full.includes(a))
 if(parts.map(t=>t[0]).join('')===full)stories28.set(full,parts)
}
feed27.forEach(item=>item.lessons.forEach(x=>{if(x[5])stories28.set(norm28(x[0]),[[x[0],x[5]]])}))
function translation28(body){
 let key=norm28(body)
 if(/[①-⑩]/.test(key)&&typeof list!=='undefined'&&mode==='practice'&&answer&&list?.[i]){
 const u=units[list[i].k]
 if(u&&list[i]===u.qs.at(-1)){let j=0;key=norm28(u.body).replace(/[①-⑩]/g,()=>u.qs[j++]?.key||'')}
 }
 const parts=stories28.get(key)
 if(!parts)return ''
 return '<details class="vi28"><summary>'+text30('Xem bản dịch cả đoạn','Vietnamese translation','Terjemahan Vietnam','ベトナム語訳','越南文翻譯')+'</summary>'+parts.map(([a,v])=>'<p lang="vi">'+escapeText(v)+'</p>').join('')+'</details>'
}
function part28(body,pos){
 let parts=stories28.get(body)
 if(!parts)return lines28.find(([a])=>{let i=body.indexOf(a);return i>=0&&pos>=i&&pos<i+a.length})
 for(const row of parts){if(pos<row[0].length)return row;pos-=row[0].length}
}
function current28(el){
 const translated=el.closest?.('.original32')
 if(translated)return [translated.textContent,known32(translated.textContent)||online32.get('z'+translated.textContent)?.text]
 const box=el.closest?.('.pass')
 if(!box||!document.createRange)return
 const range=document.createRange()
 range.selectNodeContents(box);range.setEndBefore(el)
 const row=part28(norm28(box.textContent),norm28(range.toString()).length)
 if(!row||!row[0].includes(el.textContent))return
 return row
}
function contextView28(z,row){
 if(!row)return ''
 const [source,translation]=row
 const phrase=context28.find(([key,d])=>source.includes(key)&&d[z])?.[1][z]
 const note=phrase?'<p>'+escapeText(z)+' · '+escapeText(phrase)+'</p>':''
 const paragraph=source.length>170||feed27.some(article=>article.lessons.some(lesson=>lesson[0]===source))
 const label=paragraph?local20('Bản dịch cả đoạn','全文翻譯','Bản dịch cả đoạn'):local20('Bản dịch câu','句子翻譯','Bản dịch câu')
 const reveal=lang9===4?'顯示':'Xem '
 const hide=lang9===4?'隱藏':'Ẩn '
 return note+(translation?`<details class="vi28 wordTranslation"><summary><span>${reveal}</span><span>${hide}</span>${label.toLowerCase()}</summary><p lang="vi">${escapeText(translation)}</p></details>`:'')
}
