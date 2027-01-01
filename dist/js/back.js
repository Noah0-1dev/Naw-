// Keep a single browser history entry while the learner is inside a section.
;(()=>{
 if(!window.history?.pushState || !window.MutationObserver)return
 const app=document.getElementById('app')
 const stack=[]
 const root=()=>mode==='home'&&!session9&&!view9
 const dialog=()=>stack.filter(d=>d.open&&d.isConnected).at(-1)
 const marked=()=>history.state?.nawGuard===true
 let unwinding=false
 function update(){
  if(unwinding)return
  try{
   if(!root()||dialog()){
    if(!marked())history.pushState({...history.state,nawGuard:true},'')
   }else if(marked()){
    unwinding=true
    history.back()
   }
  }catch{unwinding=false}
 }
 const observer=new MutationObserver(records=>{
  for(const {target,attributeName} of records){
   if(attributeName!=='open'||target.tagName!=='DIALOG')continue
   const i=stack.indexOf(target)
   if(i>=0)stack.splice(i,1)
   if(target.open)stack.push(target)
  }
  update()
 })
 observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']})
 window.addEventListener('popstate',()=>{
  if(unwinding){unwinding=false;update();return}
  if(marked()){update();return}
  const d=dialog()
  if(d){
   if(d.dispatchEvent(new Event('cancel',{cancelable:true}))&&d.open)d.close()
  }else if(!root()){
   const back=[...app.querySelectorAll('button')].find(b=>b.getClientRects().length&&
    (/^(dBack|leave|quit10)\(/.test(b.getAttribute('onclick')||'')||/^[‹←]/.test(b.textContent.trim())))
   if(mode==='testRun'||mode==='race')navigate('home')
   else if(back)back.click()
   else navigate('home')
  }
  update()
 })
 update()
})()
