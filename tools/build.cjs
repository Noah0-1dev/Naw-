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
for(const dir of ['server','.openai'])fs.mkdirSync('dist/'+dir,{recursive:true})
const cfg={r2:'BUCKET',d1:null}
if(fs.existsSync('.openai/hosting.json'))Object.assign(cfg,require('../.openai/hosting.json'))
fs.writeFileSync('dist/.openai/hosting.json',JSON.stringify(cfg))
fs.writeFileSync('dist/server/index.js','const assets='+JSON.stringify(files)+';\n'+fs.readFileSync('worker/index.js','utf8'))
