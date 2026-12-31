let pool25
function list25(z,first=[]){
 if(aid24[z])return aid24[z][7]
 if(z==='值班')return rows26.slice(0,3)
 if(z==='同意')return work25.slice(0,3).map(([a,p,t])=>[a,t])
 if(!pool25)pool25=[...readingExamples,...newsWords27.map(w=>w.slice(4,6)),...work25.map(([a,p,t])=>[a,t]),...words.map(w=>w.slice(3,5)),...dMore.map(w=>w.slice(3,5)),...dExtra,...patterns.map(w=>w.slice(2,4)),...Object.values(aid24).flatMap(a=>a[7]),...rows26]
 const res=[],seen=new Set()
 function add(row){if(row?.[0]&&row[1]&&!seen.has(row[0])){res.push(row);seen.add(row[0])}}
 for(const row of localExamples.get(z)||[])add(row)
 for(const row of first)add(row)
 if(res.length<3)for(const row of pool25){if(row[0]?.includes(z))add(row);if(res.length>=3)break}
 if(!res.length&&typeof units!=='undefined'){
 for(const u of units)for(const a of u.body.split(/[。！？¶]/))if(a.includes(z)&&!/[①-⑩]/.test(a)){add([a+'。','Trích từ bài đọc']);return res}
 }
 return res
}
function samples25(z,ex,row){
 const all=list25(z,[ex]).slice(0,3)
 if(!all.length&&row?.[0]){
  const context=row[0].match(/[^。！？]+[。！？]?/gu)?.find(sentence=>sentence.includes(z))
  if(context)all.push([context,context===row[0]?row[1]:'Câu trong bài đọc'])
 }
 return all.map(([a,t])=>'<div class="sample ex25"><button type="button" aria-label="'+T20(21)+'" onclick="talk(this.nextElementSibling.textContent,false,$(&quot;tapMsg&quot;))">▷</button><div lang="zh-TW">'+escapeText(a)+'</div>'+line25(a)+'<span lang="vi">'+escapeText(t)+'</span></div>').join('')
}
