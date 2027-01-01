const fs=require('node:fs'),z=require('node:zlib')
process.chdir(__dirname+'/..')
const files={}, revisions={}
const hash=bytes=>require('node:crypto').createHash('sha256').update(bytes).digest('hex').slice(0,24)
const types={js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',webp:'image/webp',woff2:'font/woff2',webmanifest:'application/manifest+json'}
for(const file of fs.readdirSync('dist',{recursive:true})){
 if(/^(server|\.openai)\//.test(file)||!fs.statSync('dist/'+file).isFile())continue
 const type=types[file.split('.').pop()]
 if(!type)throw Error(file)
 const bytes=fs.readFileSync('dist/'+file)
 files['/'+file]=[type,z.gzipSync(bytes).toString('base64')]
 if(!['index.html','sw.js'].includes(file))revisions['/'+file]=hash(bytes)
}
// Only the anonymous shell and packaged resources may enter the offline cache.
// A newer page can request new scripts even while the previous worker controls it.
// Keep source files separate. Bundle adjacent unlabelled styles in document order.
// Links controlled by the interface (skin34 and fix1) stay independent.
const source=fs.readFileSync('dist/index.html','utf8')
const groups=[]
let group
// Keep a revisioned URL in the Worker shell. Portable HTML still embeds the dictionary.
const page=source.replace('<script defer src="data/lexicon.js"></script>',
 '<meta name="naw-lexicon" content="data/lexicon.js?v='+revisions['/data/lexicon.js']+'">').replace(/<link rel="stylesheet"([^>]*) href="(css\/[^"]+)">/g,(tag,attrs,file)=>{
 if(attrs.trim()){group=null;return tag}
 const first=!group
 if(first){group={url:'/css/group-'+groups.length+'.css',parts:[]};groups.push(group)}
 group.parts.push(fs.readFileSync('dist/'+file,'utf8'))
 delete files['/'+file]
 delete revisions['/'+file]
 return first?'<link rel="stylesheet" href="'+group.url.slice(1)+'">':''
})
for(const {url,parts} of groups){
 const css=parts.join('\n')
 files[url]=['text/css',z.gzipSync(css).toString('base64')]
 revisions[url]=hash(css)
}
const html=page.replace(/(src|href)="(?:\.\/)?([^"]+)"/g,(tag,key,file)=>
 revisions['/'+file] ? key+'="'+file+'?v='+revisions['/'+file]+'"' : tag)
files['/offline.html']=files['/index.html']=['text/html',z.gzipSync(html).toString('base64')]
revisions['/offline.html']=hash(html)
const sw=fs.readFileSync('dist/sw.js','utf8')
 .replace('/*REVISIONS*/{}',JSON.stringify(revisions))
files['/sw.js']=['text/javascript',z.gzipSync(sw).toString('base64')]
for(const dir of ['server','.openai'])fs.mkdirSync('dist/'+dir,{recursive:true})
const cfg={r2:'BUCKET',d1:null}
if(fs.existsSync('.openai/hosting.json'))Object.assign(cfg,require('../.openai/hosting.json'))
fs.writeFileSync('dist/.openai/hosting.json',JSON.stringify(cfg))
fs.writeFileSync('dist/server/index.js','const assets='+JSON.stringify(files)+';\n'+fs.readFileSync('worker/index.js','utf8'))
