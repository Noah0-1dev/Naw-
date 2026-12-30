// Build a portable HTML copy. The files in dist remain the source of truth.
const fs=require('node:fs'), path=require('node:path')
const root=path.resolve(__dirname,'../dist')
const read=p=>fs.readFileSync(path.join(root,p),'utf8')
const uri=(file,type)=>'data:'+type+';base64,'+fs.readFileSync(path.join(root,file)).toString('base64')
const out=path.resolve(process.argv[2]||path.join(__dirname,'../Naw.html'))
if(out===root||out.startsWith(root+path.sep))throw Error('Choose an output outside dist/')
let page=read('index.html')
 .replace(/<link rel="manifest"[^>]*>/g,'')
 .replace(/\.\/(icon-\d+\.png)/g,(_,file)=>uri(file,'image/png'))
 .replace(/<link rel="stylesheet"([^>]*?) href="([^"]+)">/g,(_,attrs,f)=>{
   const css=read(f).replace(/url\(\.\.\/((?:fonts|images)\/[^)]+)\)/g,(_,file)=>'url('+uri(file,file.endsWith('.woff2')?'font/woff2':'image/webp')+')')
   return '<style'+attrs+'>'+css+'</style>'
 })
const js=[]
page=page.replace(/<script defer([^>]*?) src="([^"]+)"><\/script>/g,(_,attrs,f)=>{
 js.push('<script'+attrs+'>'+read(f)+'</script>')
 return ''
})
if(!js.length||!page.includes('</body>'))throw Error('Missing entry point')
fs.writeFileSync(out,page.replace('</body>',()=>js.join('\n')+'\n</body>'))
console.log(out)
