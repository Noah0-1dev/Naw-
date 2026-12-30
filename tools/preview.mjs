// Development only. No identity headers are forwarded.
import { createServer } from 'node:http'
import app from '../dist/server/index.js'
const port=Number(process.argv[process.argv.indexOf('--port')+1])||3000
createServer(async (req,res)=>{
 const result=await app.fetch(new Request(new URL(req.url,'http://localhost:'+port),{method:req.method}),{})
 res.writeHead(result.status,Object.fromEntries(result.headers))
 res.end(Buffer.from(await result.arrayBuffer()))
}).listen(port,'127.0.0.1')
