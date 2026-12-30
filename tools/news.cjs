// Run with --format to give each article and level a predictable layout.
const fs=require('node:fs'), vm=require('node:vm'), path=require('node:path')
const levels=['A1','A2','B1','B2','C1','C2']
const fields=['đoạn đọc','câu hỏi','lựa chọn','giải thích Trung','giải thích Việt','bản dịch cả đoạn']
const wordFields=['từ','Pinyin','nghĩa Trung','nghĩa Việt','ví dụ','dịch ví dụ','Zhuyin']
function validateNews(news,words) {
 const errors=[],seen=new Set()
 const problem=(where,msg)=>errors.push(where+' — '+msg)
 function row(values,names,where){
  if(!Array.isArray(values))return problem(where,'thiếu dữ liệu')
  if(values.length!==names.length)problem(where,'cần '+names.length+' trường, nhận '+values.length)
  names.forEach((name,i)=>{
   if(typeof values[i]!=='string'||!values[i].trim())problem(where,'thiếu '+name+' (ô '+(i+1)+')')
  })
 }
 news.forEach((article,i)=>{
  const at='Tin '+(i+1)+' · '+(article?.title||'?')
  if(!article)return problem(at,'thiếu bài')
  const {title,vi,date,source,lessons}=article
  row([title,vi,date,source],['tiêu đề Trung','tiêu đề Việt','ngày','nguồn'],at)
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||isNaN(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)problem(at,'ngày không hợp lệ')
  if(!/^https:\/\/(www\.)?cna\.com\.tw\//.test(source))problem(at,'cần liên kết CNA')
  const key=String(source).split(/[?#]/)[0]
  if(seen.has(key))problem(at,'trùng nguồn '+key)
  seen.add(key)
  if(!Array.isArray(lessons)||lessons.length!==6)problem(at,'cần đủ 6 bài từ A1 đến C2')
  levels.forEach((level,n)=>{
   const where=at+' · '+level,lesson=lessons?.[n]
   row(lesson,fields,where)
   const choices=String(lesson?.[2]||'').split('|').map(x=>x.trim())
   if(choices.length<3||choices.some(x=>!x)||new Set(choices).size!==choices.length)
    problem(where,'cần ít nhất 3 lựa chọn khác nhau, đáp án đúng đặt đầu')
  })
 })
 words.forEach((word,i)=>row(word,wordFields,'Từ '+(i+1)+' · '+(word?.[0]||'?')))
 if(errors.length)throw Error(errors.join('\n'))
}
module.exports=validateNews
if(require.main===module){
 const file=path.resolve(__dirname,'../dist/data/news.js')
 const articles=vm.runInNewContext(fs.readFileSync(file,'utf8')+'\nfeed27')
 validateNews(articles,[])
 if(process.argv.includes('--format')){
  const blocks=articles.map(({lessons,...info})=>{
   const lines=Object.entries(info).map(([k,v])=>'    '+JSON.stringify(k)+': '+JSON.stringify(v)+',')
   lines.push('    "lessons": [')
   lines.push(lessons.map((lesson,i)=>'      // '+levels[i]+'\n      [\n'+lesson.map(v=>'        '+JSON.stringify(v)).join(',\n')+'\n      ]').join(',\n'))
   return '  {\n'+lines.join('\n')+'\n    ]\n  }'
  })
  const result='// Mỗi cấp gồm đoạn đọc, câu hỏi, đáp án đúng trước | đáp án khác, giải thích Trung, giải thích Việt, dịch đoạn.\nconst feed27=[\n// NEWS27\n'+blocks.join(',\n\n')+'\n]\n'
  require('node:assert').strictEqual(JSON.stringify(vm.runInNewContext(result+'feed27')),JSON.stringify(articles))
  fs.writeFileSync(file,result)
 }
}
