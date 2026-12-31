// Bounded per-dictionary cache. Never store searches in the account.
let searchSource
const recentMatches=new Map()
function rankedRows(q){
 if(searchSource!==dRows){recentMatches.clear();searchSource=dRows}
 if(recentMatches.has(q))return recentMatches.get(q).slice()
 const buckets=[[],[],[],[],[],[]]
 for(const row of dRows)buckets[dRank(row,q)]?.push(row)
 const results=buckets.flat()
 if(recentMatches.size>=8)recentMatches.delete(recentMatches.keys().next().value)
 recentMatches.set(q,results)
 return results.slice()
}
function dResults(){
 if(!$('dOutput'))return
 let q=dn(dQuery.trim().replaceAll('臺','台')),e=escapeText,l=local20
 pending32?.abort();if(sentence32(q))return
 dList=q?rankedRows(q):dRows;if(q&&dChosen){let n=dList.findIndex(x=>x.z===dChosen);if(n>0)dList.unshift(...dList.splice(n,1))}
 const entry=dList[0]
 const plain=dQuery.trim()
 const needs=plain&&(!entry||(!han33(plain)&&!entry.keys.includes(q)&&(!entry.keys.some(k=>k.startsWith(q))||plain.split(/\s+/).length>3)))
 if(needs&&sentence32(q,true))return
 let recent=dRecent.filter(z=>dRows.some(r=>r.z===z))
 let header=q?'':(recent.length?`<h3>${l('Gần đây','最近查詢','Recent')}</h3><div class="chips">${recent.map(dChip).join('')}<button onclick="dRecent=[];try{nawStore().removeItem('hua-dict')}catch{}dResults()">× ${l('Xóa','清除','Clear')}</button></div>`:'')+`<h3>${l('Hay nhầm khi đọc','閱讀易混詞','Common mix-ups')}</h3><div class="chips">${['並非','未必','不得','無須','當初','當時','螢幕','畫面'].map(dChip).join('')}</div>`
 let r=q?dList[0]:null,html=header
 if(r){
 let {z,p,b,v,g,en,id}=r
 let examples=[...(id>=0&&id<500?[words[id].slice(3,5)]:[]),...dMore.filter(w=>w[0]===z).map(w=>w.slice(3,5))]
 const localExample=quickVI.get(z);if(localExample?.ex)examples.unshift([localExample.ex,localExample.tr])
 let tip=dExplain[z]?.[1]||dTips[z]||dMore.find(w=>w[0]===z)?.[6]
 const parts=z.split('...').filter(Boolean),seenEx=new Set(examples.map(x=>x[0]))
 function matches(a){let start=0;return parts.every(k=>{let n=a.indexOf(k,start);start=n+k.length;return n>=0})}
 function appendExample(a,t){if(a&&t&&examples.length<7&&!seenEx.has(a)&&matches(a)){examples.push([a,t]);seenEx.add(a)}}
 for(let [a,t] of dExtra)appendExample(a,t)
 for(let w of words)appendExample(w[3],w[4])
 for(let w of patterns)appendExample(w[2],w[3])
 for(let w of dialogues){appendExample(w[2],w[3]);appendExample(w[4],w[7])}
 if(examples.length<3)for(let w of data20?.grammar||[]){if(examples.length>=3)break;appendExample(w[2],w[4])}
 examples=list25(z,examples);
 const light=a=>parts.reduce((t,k)=>t.split(e(k)).join('<mark>'+e(k)+'</mark>'),e(a))
 const detail=dExplain[z]
 let intro= q&&dn(z)!==q?'<p class="found">'+l('Kết quả gần nhất','最接近的結果','Closest match')+' · '+e(z)+'</p>':''
 html+=intro
 let title=v||known32(z)||'Chưa có nghĩa tiếng Việt trong máy'
 html+=`<article class="entry"><div class="row"><strong lang="zh-TW">${e(z)}</strong><button onclick="talk(dList[0].z)">▷ ${T20(21)}</button></div><p class="pron">${e(p)}　${e(b)}</p><h3>${e(title)}</h3>${v&&title!==v?'VI · '+e(v):''}${contrastGuide(z)}${zh27(z,g)}${saveLink21(z)}${help24(z,false)}${detail?'<h4>'+e(detail[0])+'</h4>':''}${tip?'<p class="tip">'+e(tip)+'</p>':''}
 <h4>${l('Ví dụ trong ngữ cảnh','例句','Examples')} ${examples.length||''}</h4>${examples.map(([a,t],n)=>`<div class="ex"><button onclick="talk(this.nextElementSibling.textContent)" aria-label="${T20(21)}">▷</button><div lang="zh-TW">${light(a)}</div>${line25(a)}<small>${e(t)}</small></div>`).join('')||l('Chưa có câu mẫu cho mục này.','尚無例句。','No example available yet.')}
 ${id>=500?'<p>CC-CEDICT / HSK · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></p>':''}</article>`
 if(q&&!r?.v&&han33(plain))html='<section class="sentence32"><div id="meaning32" role="status"></div><div id="actions32"></div></section>'+html
 if(q&&!han33(plain))html='<button onclick="sentence32(null,true)">'+l('Dịch sang Trung phồn thể','翻成繁體中文','Translate to Traditional Chinese')+'</button>'+html
 if(q&&r?.v&&/[一-鿿]/.test(dQuery)&&dQuery.trim().length>1)html+='<button onclick="sentence32(null,true)">'+local20('Dịch cả câu','翻譯整句','Translate as sentence')+'</button>'
 if(q&&dList.length>1)html+=`<h3>${l('Kết quả khác','其他結果','Other matches')} · ${dList.length-1}</h3>`+dList.slice(1,dCap+1).map((a,i)=>`<button class="drow" onclick="dPick(${i+1})"><b>${e(a.z)}</b> ${e(a.p)}<small>${e((a.v||'').slice(0,85))}</small></button>`).join('')+(dList.length>dCap+1?'<button onclick="dCap+=15;dResults()">＋ 15</button>':'')
 }else if(q&&(!request20||data20))html+=l('Chưa thấy từ này. Hãy thử chữ Hán hoặc Pinyin. Phần tra bằng tiếng Việt hiện chỉ có ở nhóm từ song ngữ.','找不到，請試試繁體字或拼音。','Try traditional characters or Pinyin.')
 $('dOutput').innerHTML=html+(!data20?(request20?'<progress></progress>':btn20(9,'render()')):'')
 if($('actions32'))setup33(plain,true,known32(plain))
}
