let returning9=false;try{returning9=!!nawStore().getItem("hua-v2")}catch{}
let state={xp:0,wrong:{},seen:{},streak:0,day:'',today:[],strict:false,quit:0},persist=true
try{Object.assign(state,JSON.parse(nawStore().getItem('hua-v2')))}catch{persist=false}
function save(){try{nawStore().setItem('hua-v2',JSON.stringify(state))}catch{persist=false}}
const date=d=>new Date(Date.now()+28800000-d*86400000).toISOString().slice(0,10)
function clock(){if(state.day!==date(0)){state.today=[];if(state.day!==date(1))state.streak=0}}
function record(id,ok){
 reviewUpdate(id,ok,false)
 if(/^[vhafm]\d+$/.test(id))stamp11(+id.slice(1))

 if(!ok&&/^[ahvf]\d+$/.test(id)){let errs=profile10().errors,j=id.slice(1);errs[j]=(errs[j]||0)+1}
 clock()
 if(!ok)state.wrong[id]=(state.wrong[id]||0)+1
 else{
 if(state.day!==date(0)){state.day=date(0);state.streak++}
 if(!state.today.includes(id)){state.today.push(id);state.xp+=10}
 state.seen[id]=1;delete state.wrong[id]
 }
 save();stats()
}
function stats(){$('xp').textContent='★ '+state.xp+' XP';$('xp').title='Cấp '+(1+Math.floor(state.xp/100))}
let level=['B2','C1','Ôn tập'].includes(state.band6)?state.band6:'B2',msg='',returnTo='home',kind='read',started=false
const icons=[
'M4 5Q8 3 12 6Q16 3 20 5V19Q16 17 12 20Q8 17 4 19Z M12 6V20',
'M4 20L5 15L16 4Q18 2 20 4T20 8L9 19Z M14 6L18 10M13 20H21',
'M4 15V11A8 8 0 0 1 20 11V15M4 12H8V19H5Q4 19 4 17ZM20 12H16V19H19Q20 19 20 17Z',
'M3 7H17V20H3ZM7 4H21V16M7 12H13M7 15H11',
'M4 4H10V10H4ZM14 4H20V10H14ZM4 14H10V20H4ZM14 14H20V20H14Z',
'M12 21C10 19 2 14 2 8A5.5 5.5 0 0 1 12 5A5.5 5.5 0 0 1 22 8C22 14 14 19 12 21Z']
function tile(n,t,d,f){let glyph=n;n=n%6;
 let [bg,fg]=[['#d5f6eb','#007664'],['#ffe7c8','#974a0a'],['#dedfff','#5147b0'],['#d9eeff','#2267a2'],['#f9e0ef','#9d3975'],['#ffdfda','#bd3f32']][n]
 return `<button class="tile" data-glyph="${'讀填聽記配戰義漢速'[glyph]}" onclick="${f}"><i style="--bg:${bg};--fg:${fg}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${(['M3 5H13V15H8L4 18V15H3ZM14 10H21V20H17L14 22V18','M4 5H20M12 2V5M16 5Q14 15 4 18M7 9Q9 14 13 15M14 21L18 11L22 21M16 18H20','M10 2H14M12 2V5M18 7L20 5M20 13A8 8 0 1 1 4 13A8 8 0 1 1 20 13M12 13L16 9'][glyph-6]||icons[n])}"/></svg></i>${t}<span>${d}</span></button>`
}
const selectLevel=()=>`<div class="tabs">${['B2','C1','Ôn tập'].map(l=>`<button class="${level===l?'on':''}" onclick="level='${l}';state.band6=level;save();render()">${l==='Ôn tập'?'Bài của bạn':l+' · '+(l==='B2'?'高階':'流利')}</button>`).join('')}</div>`
const errorCount=()=>Object.keys(state.wrong).length
function savedDaily(){
 const d=state.daily6
 return d?.day===date(0)&&d.band===level&&d.ids?.length===10&&d.index<10?d:null
}
function hour7(){return new Date(Date.now()+28800000).getUTCHours()}
function phase7(){let h=hour7();return h<6||h>=19?'moon':h>=16?'gold':'sun'}
function pet7(mood=''){
 let n=island.animal,c=['#27374c','#ed9b48','#fff5df'][n],face=n?'#512e26':'#fff3c8'
 return `<svg class="pet7 ${mood}" viewBox="0 0 174 179" aria-hidden="true">
 <g stroke="#182e40" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
 <path d="M49 151Q3 158 16 125Q26 109 31 133Q31 141 49 135" fill="${c}"/>
 <path fill="#ffac31" d="M31 172Q29 114 81 108Q132 106 132 172Z"/>
 <path fill="#ffd55b" d="M47 170Q42 116 81 113Q118 109 117 170"/>
 <path fill="#079787" d="M52 112Q43 133 82 135L94 155L107 147L96 131Q121 127 112 111Z"/>
 <g class="head7">
 ${n===2?'<path fill="#fff5df" d="M51 63Q20 1 50 4Q68 5 74 58M87 58Q96 -7 117 6Q136 17 109 60"/>':''}
 <path fill="${c}" d="${n===0?'M28 73Q14 5 52 36L66 46Q82 42 96 46Q142 4 132 73':'M28 73Q35 43 78 43Q122 41 132 73'}C172 153 -10 153 28 73Z"/>
 ${n===1?'<path fill="#ad622d" d="M47 51C-3 47 2 118 26 94ZM115 51C165 46 160 117 135 92Z"/>':''}
 ${n===0?'<path stroke="none" fill="#ff9e8b" d="M35 60L31 38L51 49ZM112 49L125 37L124 60Z"/>':''}
 <path fill="#54c6ae" d="M44 48Q48 13 83 16Q115 16 118 46Q80 36 44 48Z"/>
 <path fill="#fff1bc" d="M43 45Q84 31 121 44L131 55Q85 46 43 52Z"/>
 <circle cx="81" cy="29" r="7" fill="#ffcf50" stroke-width="2"/>
 <g stroke="none" fill="#fe9388"><ellipse cx="44" cy="101" rx="10" ry="5"/><ellipse cx="117" cy="101" rx="10" ry="5"/></g>
 <g class="eyes7" fill="${face}" stroke="${face}">${mood==='happy'?'<path fill="none" d="M49 88Q56 72 64 88M97 88Q105 72 112 88"/>':'<ellipse cx="57" cy="84" rx="4" ry="7"/><ellipse cx="104" cy="84" rx="4" ry="7"/>'}</g>
 <path stroke="${face}" stroke-width="3" fill="none" d="${mood==='sad'?'M74 103Q80 94 88 103':'M70 96Q75 104 81 95Q87 104 92 96'}"/>
 <path d="M78 91H84L81 94Z" stroke="${face}" stroke-width="2" fill="${face}"/>
 </g>
 <g class="paw7"><path fill="${c}" d="M40 151Q3 130 16 112Q34 97 54 138"/><circle fill="#ffae9e" stroke="none" cx="28" cy="125" r="6"/></g>
 <path stroke="#163d41" stroke-width="7" d="M135 139L149 104"/>
 <path fill="#f4bd74" d="M110 129H154L148 171H115Z"/><rect x="106" y="121" width="52" height="10" rx="5" fill="#fff5de"/>
 <path d="M122 162h1m9 1h1m9-2h1m-7-9h1m-12 1h1" stroke-width="7"/>
 <ellipse cx="111" cy="147" rx="14" ry="11" fill="${c}"/>
 </g></svg>`
}
function art7(k){
 return `<svg viewBox="0 0 80 78" aria-hidden="true"><g stroke="#243b49" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${k===0?`<g transform="rotate(-12 40 40)"><rect x="15" y="12" width="49" height="58" rx="7" fill="#fff8e4"/><rect x="15" y="7" width="49" height="56" rx="7" fill="#ff8875"/><path d="M24 8V62"/><rect x="31" y="19" width="25" height="17" rx="3" fill="#fff9ed"/><path d="M37 27H50"/><path fill="#ffde65" d="M46 61L68 35L75 41L53 67L43 70Z"/></g>`:k===1?`<rect transform="rotate(-16 38 38)" x="14" y="10" width="43" height="54" rx="6" fill="#60bfa8"/><g transform="rotate(10 43 38)"><rect x="24" y="14" width="44" height="55" rx="6" fill="#fffdf1"/><path fill="#ffce54" d="M46 24L51 34L62 36L54 44L56 55L46 50L36 55L38 44L30 36L41 34Z"/></g>`:`<path fill="#f5a83e" d="M9 35H71V66H9Z"/><path fill="#f47d45" d="M9 38V30Q9 14 25 14H55Q71 14 71 30V38Z"/><path fill="#ffe180" d="M17 14H26V65H17ZM54 14H63V65H54Z"/><rect fill="#fff2a0" x="32" y="32" width="16" height="16" rx="4"/><path d="M40 38V42"/>`}</g></svg>`
}
function word7(){
 if(profile10().rank>=0){let a=pool9(profile10().rank+2);return words[a[Math.floor((Date.now()+28800000)/86400000)%a.length]]}
 let pool=level==='Ôn tập'?words.slice(0,144):pools[level==='B2'?4:5]
 return pool[Math.floor((Date.now()+28800000)/86400000)%pool.length]
}
function scenery7(){
 let phase=phase7()
 return `<div class="sky7 ${phase}"><div class="city7 ${diary8().skin?"skin8":""}" ${diary8().skin?pic8(diary8().skin-1):""}></div><div class="stars7"></div>
 <span class="place7">${lineIcon('M12 22S4 14 4 9A8 8 0 1 1 20 9Q20 14 12 22M15 9A3 3 0 1 1 9 9A3 3 0 1 1 15 9')} Cao Hùng · 高雄</span>
 <button class="pal7" aria-label="Nghe lời chào tiếng Trung" onclick="talk(hour7()<11?'早安！一起學中文吧！':hour7()>=18?'晚上好！一起學中文吧！':'你好！一起學中文吧！')">${pet7()}</button></div>`
}
