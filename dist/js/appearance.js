// Layout belongs to this browser. Keep the existing account preference for brightness.
const layoutKey='naw-layout'
function applyLayout(value){
 document.body.classList.toggle('taiwanDaily',value!=='classic')
}
try{applyLayout(localStorage.getItem(layoutKey))}catch{applyLayout('daily')}

function openAppearance(){
 const dialog=$('appearance')
 const [title,classic,light,dark,close]=text30(
  ['Giao diện','Naw cổ điển','Sáng','Tối','Đóng'],
  ['Appearance','Classic Naw','Light','Dark','Close'],
  ['Tampilan','Naw klasik','Terang','Gelap','Tutup'],
  ['表示設定','クラシック','ライト','ダーク','閉じる'],
  ['外觀設定','經典版','淺色','深色','關閉'])
 dialog.innerHTML='<div class="lookRow"><h2 id="lookTitle">'+title+'</h2><button onclick="this.closest(\'dialog\').close()">'+close+' ×</button></div>'+
 '<div class="lookRow"><button data-layout="daily">Taiwan Daily</button><button data-layout="classic">'+classic+'</button></div>'+
 '<div class="lookRow"><button data-tone="light">☀ '+light+'</button><button data-tone="dark">☾ '+dark+'</button></div>'
 function update(){
  const daily=document.body.classList.contains('taiwanDaily'),night=document.body.classList.contains('night')
  for(const el of dialog.querySelectorAll('[data-layout],[data-tone]')){
   const {layout,tone}=el.dataset
   el.setAttribute('aria-pressed',layout?daily===(layout==='daily'):night===(tone==='dark'))
   el.onclick=()=>{
    if(layout){
     applyLayout(layout)
     try{localStorage.setItem(layoutKey,layout)}catch{}
    }else{
     state.dark=tone==='dark'
     document.body.classList.toggle('night',state.dark)
     save()
     $('theme').innerHTML=lineIcon(state.dark?'M12 2v3M12 19v3M2 12h3M19 12h3M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0':'M20 15A9 9 0 0 1 9 3A9 9 0 1 0 20 15Z')
    }
    update()
   }
  }
 }
 update()
 dialog.showModal()
}
