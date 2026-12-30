(()=>{const q=v=>'"'+String(v).replace(/"/g,'""')+'"'
function csv(){const t='\ufeff'+[['Hán tự','Pinyin','Nghĩa','Ví dụ','Bản dịch'],...words.slice(0,500)].map(r=>r.slice(0,5).map(q).join(',')).join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download='dao-hoa-ngu-500-tu.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function add(){const s=document.querySelector('input[type=search]');if(s&&s.placeholder.startsWith('熟客'))s.placeholder='漢字, pinyin'
 const old=document.getElementById('csv500')
 const wall=[...document.querySelectorAll('h2,h3,b,strong,p')].find(e=>e.offsetParent&&/^Tường gạch hoa|^Tile wall/.test(e.textContent.trim()))
 if(!wall||old)return
 const b=document.createElement('button');b.id='csv500';b.textContent='Tải 500 từ (CSV cho Excel, Anki)';b.style.cssText='width:100%;min-height:48px;margin:12px 0';b.onclick=csv
 ;(wall.closest('section,article,.card')||wall.parentElement).after(b)}
new MutationObserver(add).observe(document.body,{childList:true,subtree:true});add()})()
