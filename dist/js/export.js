(()=>{const q=v=>'"'+String(v).replace(/"/g,'""')+'"'
function csv(){const t='\ufeff'+[['Hán tự','Pinyin','Nghĩa','Ví dụ','Bản dịch'],...words.slice(0,500)].map(r=>r.slice(0,5).map(q).join(',')).join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download='dao-hoa-ngu-500-tu.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
window.nawCsv500=csv})()
