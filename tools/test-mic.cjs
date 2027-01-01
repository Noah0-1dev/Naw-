const assert=require('node:assert/strict')
const vm=require('node:vm')
const fs=require('node:fs')
const els={}
function el(key){
 return els[key]??={value:'',children:[],classList:{toggle(){}},focus(){},scrollIntoView(){},setAttribute(){},querySelector:el,append(){},replaceChildren(){},click(){return this.onclick()}}
}
let engine,calls=0
class Speech{
 start(){engine=this;this.onstart()}
 abort(){this.onend()}
 stop(){this.onend()}
 say(transcript,isFinal){this.onresult({results:[{0:{transcript},isFinal}]})}
}
const context={window:{webkitSpeechRecognition:Speech},document:{createElement:el},text30:v=>v,
 navigator:{onLine:true},TextEncoder,AbortController,setTimeout,clearTimeout,
 fetch:async()=>{calls++;return {status:200,ok:true,json:async()=>({answer:'你好！'})}}}
const attach=vm.runInNewContext(fs.readFileSync(__dirname+'/../dist/js/conversation.js','utf8')+'\nattachConversation',context)
const dialog=el('dialog')
dialog.open=true
const app=attach(dialog,true)
app.setVisible(true)
const mic=el('.mic'),input=el('textarea'),note=el('.chatNotice')
el('.micLanguage').value='vi-VN'
mic.click()
assert.equal(engine.lang,'vi-VN')
assert.match(note.textContent,/Đang nghe tiếng Việt/)
engine.say('Xin',false)
assert.equal(input.value,'')
engine.say('Xin chào',true)
assert.equal(engine.continuous,true)
assert.equal(input.value,'')
engine.onresult({results:[{0:{transcript:'Xin chào'},isFinal:true},{0:{transcript:'bạn'},isFinal:true}]})
mic.click()
assert.equal(input.value,'Xin chào bạn')
mic.click()
engine.stop=()=>{}
engine.say('hôm',false)
mic.click()
assert.equal(input.value,'Xin chào bạn hôm')
engine.say('hôm nay',true)
engine.onend()
assert.equal(input.value,'Xin chào bạn hôm nay')
assert.equal(input.readOnly,false)
assert.equal(el('.sendChat').disabled,false)
assert.equal(calls,0)
mic.click();engine.onend()
assert.match(note.textContent,/Chưa nhận/)
mic.click();engine.onerror({error:'not-allowed'})
assert.match(note.textContent,/cấp quyền/)
input.value=''
el('.sendOnEnd').checked=el('.agreeChat').checked=true
el('.micLanguage').value='zh-TW'
mic.click();engine.say('你好',false);mic.click()
assert.equal(input.value,'你好')
assert.equal(calls,0)
input.value=''
mic.click();app.setVisible(false);engine.say('你好',true)
assert.equal(calls,0)
app.setVisible(true)
el('.sendOnEnd').checked=el('.agreeChat').checked=true
mic.click();engine.say('你好',true);engine.onend()
assert.equal(calls,1)
console.log('OK simulated mic, partial results, silence, denial, stop, cancel and send once')
