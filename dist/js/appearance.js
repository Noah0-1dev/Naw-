// Layout belongs to this browser. Keep the existing account preference for brightness.
const layoutKey='naw-layout'
function applyLayout(value){
 document.body.dataset.layout=["classic","daily"].includes(value)?value:"glass"
 document.body.classList.toggle('taiwanDaily',value==='daily')
 document.body.classList.toggle('liquid',!['daily','classic'].includes(value))
 document.body.dataset.sky=phase7()
}
try{applyLayout(localStorage.getItem(layoutKey))}catch{applyLayout('glass')}

function openAppearance(){
 const dialog=$('appearance')
 const [title,classic,light,dark,close]=text30(
  ['Giao diện','Naw cổ điển','Sáng','Tối','Đóng'],
  ['Appearance','Classic Naw','Light','Dark','Close'],
  ['Tampilan','Naw klasik','Terang','Gelap','Tutup'],
  ['表示設定','クラシック','ライト','ダーク','閉じる'],
  ['外觀設定','經典版','淺色','深色','關閉'])
 dialog.innerHTML='<div class="lookRow"><h2 id="lookTitle">'+title+'</h2><button onclick="this.closest(\'dialog\').close()">'+close+' ×</button></div>'+
 '<div class="lookRow"><button data-layout="glass">Liquid Glass</button><button data-layout="daily">Taiwan Daily</button><button data-layout="classic">'+classic+'</button></div>'+
 '<div class="lookRow"><button data-tone="auto">'+text30('Tự động','Auto','Otomatis','自動','自動')+'</button><button data-tone="light">☀ '+light+'</button><button data-tone="dark">☾ '+dark+'</button></div>'
 function update(){
  const active=document.body.classList.contains('liquid')?'glass':document.body.classList.contains('taiwanDaily')?'daily':'classic'
  const brightness=state.dark==null?'auto':state.dark?'dark':'light'
  for(const el of dialog.querySelectorAll('[data-layout],[data-tone]')){
   const {layout,tone}=el.dataset
   el.setAttribute('aria-pressed',layout?layout===active:tone===brightness)
   el.onclick=()=>{
    if(layout){
     applyLayout(layout)
     try{localStorage.setItem(layoutKey,layout)}catch{}
    }else{
     state.dark=tone==='auto'?null:tone==='dark'
     document.body.classList.toggle('night',state.dark??systemTone.matches)
     save()
     $('theme').innerHTML=lineIcon(document.body.classList.contains('night')?'M12 2v3M12 19v3M2 12h3M19 12h3M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0':'M20 15A9 9 0 0 1 9 3A9 9 0 1 0 20 15Z')
    }
    update()
   }
  }
 }
 update()
 dialog.showModal()
}

const systemTone=window.matchMedia('(prefers-color-scheme: dark)')
systemTone.addEventListener?.('change',()=>{
 if(state.dark==null)document.body.classList.toggle('night',systemTone.matches)
})
function refreshSky(){document.body.dataset.sky=phase7()}
document.addEventListener('visibilitychange',refreshSky)
window.setInterval?.(refreshSky,60000)

let startSwipe
document.addEventListener('touchstart',event=>{
 const touch=event.touches[0]
 startSwipe=mode==='cards'&&event.touches.length===1&&event.target.closest('#app .card')&&touch.clientX>25?touch:null
},{passive:true})
document.addEventListener('touchend',event=>{
 const start=startSwipe
 startSwipe=null
 if(!start||mode!=='cards'||event.touches.length)return
 const end=event.changedTouches[0],dx=end.clientX-start.clientX
 if(Math.abs(dx)>Math.max(55,2*Math.abs(end.clientY-start.clientY))){
  if(event.cancelable)event.preventDefault()
  move(dx<0?1:-1)
 }
},{passive:false})
