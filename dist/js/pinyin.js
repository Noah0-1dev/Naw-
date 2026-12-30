const seg25=typeof Intl.Segmenter==='function'?new Intl.Segmenter('zh-TW',{granularity:'word'}):null
function py25(a){
 if(fixed25.has(a))return fixed25.get(a)
 let str=a.replace(/[一-鿿]+/g,s=>Array.from(seg25?seg25.segment(s):splitTap(s),t=>{
 let z=t.segment||t,p=overrides25[z]||tapBank?.get(z)?.p
 if(p&&/^[a-züā-ǜà-ü' ]+$/iu.test(p))return p.replaceAll(' ','')
 return [...z].map(c=>overrides25[c]||han25[c]||c).join(' ')
 }).join(' ')).replace(/yī xià/g,'yíxià').replace(/[，。？！、：；]/g,c=>({'，':', ','。':'. ','？':'? ','！':'! ','、':', ','：':': ','；':'; '})[c]).trim()
 return str.replace(/(^|[.!?] )([a-zā-ǜà-ü])/gu,(_,b,c)=>b+c.toUpperCase())
}
function line25(a){
 if(!show)return ''
 initWords()
 return '<span class="py25" lang="zh-Latn">'+escapeText(py25(a))+'</span>'
}
