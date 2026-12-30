const fs=require('node:fs'),z=require('node:zlib')
process.chdir(__dirname+'/..')
const files={}
const types={js:'text/javascript',css:'text/css',html:'text/html',png:'image/png',webp:'image/webp',woff2:'font/woff2',webmanifest:'application/manifest+json'}
for(const file of fs.readdirSync('dist',{recursive:true})){
 if(/^(server|\.openai)\//.test(file)||!fs.statSync('dist/'+file).isFile())continue
 const type=types[file.split('.').pop()]
 if(!type)throw Error(file)
 files['/'+file]=[type,z.gzipSync(fs.readFileSync('dist/'+file)).toString('base64')]
}
// Only the anonymous shell and packaged resources may enter the offline cache.
files['/offline.html']=files['/index.html']
const publicPaths=Object.keys(files).filter(path=>!['/index.html','/sw.js'].includes(path))
const version=require('node:crypto').createHash('sha256').update(JSON.stringify(files)).digest('hex').slice(0,20)
const sw=fs.readFileSync('dist/sw.js','utf8')
 .replace("'__BUILD__'",JSON.stringify(version))
 .replace('/*PUBLIC_FILES*/[]',JSON.stringify(publicPaths))
files['/sw.js']=['text/javascript',z.gzipSync(sw).toString('base64')]
for(const dir of ['server','.openai'])fs.mkdirSync('dist/'+dir,{recursive:true})
const cfg={r2:'BUCKET',d1:null}
if(fs.existsSync('.openai/hosting.json'))Object.assign(cfg,require('../.openai/hosting.json'))
fs.writeFileSync('dist/.openai/hosting.json',JSON.stringify(cfg))
fs.writeFileSync('dist/server/index.js','const assets='+JSON.stringify(files)+';\n'+fs.readFileSync('worker/index.js','utf8'))
