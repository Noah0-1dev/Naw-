const keys=new Set(['hua-v2','tv','mk_save','mk_hist','mk_vocab','mk_wrong','naw-level','hua31-done','hua-dict','isle-language'])
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Vary':'Cookie','Referrer-Policy':'same-origin'}
const reply=(status,data={})=>Response.json(data,{status,headers})
function encoded(data){
 const bytes=new TextEncoder().encode(JSON.stringify(data))
 let s=''
 for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192))
 return btoa(s)
}
export default {async fetch(req,env){
 const url=new URL(req.url),path=url.pathname==='/'?'/index.html':url.pathname
 const id=req.headers.get('oai-authenticated-user-id')||''
 const key='progress/'+encodeURIComponent(id)+'.json'
 try{
 if(path==='/api/progress'){
  if(!id)return reply(401)
  if(req.method==='GET')return reply(200,{id})
  if(req.method!=='PUT')return reply(405)
  if(req.headers.get('origin')!==url.origin||req.headers.get('content-type')!=='application/json')return reply(403)
  if(Number(req.headers.get('content-length'))>1048576)return reply(413)
  const raw=await req.arrayBuffer()
  if(raw.byteLength>1048576)return reply(413)
  let data
  try{data=JSON.parse(new TextDecoder().decode(raw))}catch{return reply(400)}
  if(data?.id!==id)return reply(403)
  const {values,etag}=data
  if(typeof etag!=='string'||!values||typeof values!=='object'||Array.isArray(values)||Object.entries(values).some(([k,v])=>!keys.has(k)||typeof v!=='string'))return reply(400)
  const result=await env.BUCKET.put(key,JSON.stringify(values),{onlyIf:etag?{etagMatches:etag}:{etagDoesNotMatch:'*'}})
  return result?reply(200,{etag:result.etag}):reply(409)
 }
 if(!['GET','HEAD'].includes(req.method))return reply(405)
 if(!Object.hasOwn(assets,path))return reply(404)
 const [type,body]=assets[path]
 const stream=new Blob([Uint8Array.from(atob(body),x=>x.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))
 if(path==='/offline.html')return new Response(req.method==='HEAD'?null:stream,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'}})
 if(type!=='text/html')return new Response(req.method==='HEAD'?null:stream,{headers:{'Content-Type':type,'Cache-Control':'public,max-age=0,must-revalidate','X-Content-Type-Options':'nosniff'}})
 const obj=id?await env.BUCKET.get(key):null
 const data={id,email:req.headers.get('oai-authenticated-user-email')||'',etag:obj?.etag||'',values:obj?await obj.json():{}}
 const html=(await new Response(stream).text()).replace('content="NAW_BOOT"','content="'+encoded(data)+'"')
 return new Response(req.method==='HEAD'?null:html,{headers:{...headers,'Content-Type':'text/html; charset=utf-8'}})
 }catch{
 if(path==='/index.html')return new Response('<meta charset="utf-8"><h2>Chưa tải được hồ sơ</h2><a href="/">Thử lại</a> · <a target="_top" href="/signout-with-chatgpt?return_to=%2F">Đăng xuất</a>',{status:503,headers:{...headers,'Content-Type':'text/html; charset=utf-8'}})
 return reply(503)
 }
}}
