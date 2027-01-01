window.addEventListener('DOMContentLoaded', () => {
  const el = id => document.getElementById(id)
  const dialog = el('deviceTools')
  const guest = !nawProfile.signedIn
  const offlineShell = location.pathname === '/offline.html' || (!nawProfile.hosted && location.protocol === 'https:')
  const t = local20
  const week = 7 * 86400000
  let installPrompt, ready = false, failed = false
  let reminder = false
  try {
    const now = Date.now()
    const last = Number(localStorage.getItem('naw-backup-date'))
    reminder = guest && !offlineShell && (!last || now-last >= week)
  } catch {}
  dialog.innerHTML = `
    <div class="nawTop"><strong id="deviceTitle"></strong><button id="deviceClose" autofocus></button></div>
    <p id="cacheInfo" role="status"></p>
    <p id="cacheLimits"></p>
    <button id="deviceInstall" hidden></button>
    <p id="installTip"></p>
    <hr><p id="backupNote"></p>
    <button id="deviceBackup"></button>
    <button id="deviceImport"></button>
    <p id="backupInfo" role="status"></p>`

  function paint() {
    const installed = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone
    el('deviceOpen').textContent = t('Ngoại tuyến','離線學習','Offline') + (ready ? ' ✓' : '')
    el('deviceTitle').textContent = t('Học ngoại tuyến','離線學習','Offline study')
    el('deviceClose').textContent = t('Đóng ×','關閉 ×','Close ×')
    el('cacheInfo').textContent = ready ? t('✓ Đã tải bài học về máy.','✓ 教材已下載。','✓ Lessons downloaded.')
      : failed ? t('Chưa lưu được bài. Mở lại trang bằng Safari hoặc Chrome khi có mạng.','請連網後用 Safari 或 Chrome 重新開啟。','Reconnect and reopen in Safari or Chrome.')
      : t('Đang chuẩn bị bài học… Hãy giữ trang mở.','教材下載中，請保持頁面開啟。','Downloading lessons… Keep this page open.')
    el('cacheLimits').textContent = t('Khi mở lại lúc mất mạng, bạn học ở chế độ khách. Tra từ có sẵn, đọc bài và luyện đề được. Đăng nhập và dịch trực tuyến cần mạng.','離線重開時使用訪客模式，可查內建詞典、閱讀及練習。登入及線上翻譯需要網路。','Offline launches use guest mode with built-in vocabulary, reading and practice. Sign-in and online translation require internet.')
    el('deviceInstall').hidden = installed || !installPrompt
    el('deviceInstall').textContent = t('Cài Naw','安裝 Naw','Install Naw')
    el('installTip').textContent = installed ? t('Đã mở từ màn hình chính.','已從主畫面開啟。','Running as an app.')
      : t('iPhone: mở bằng Safari → Chia sẻ → Thêm vào MH chính. Android: mở Chrome → ⋮ → Cài đặt ứng dụng hoặc Thêm vào màn hình chính.','iPhone：Safari → 分享 → 加入主畫面。Android：Chrome → ⋮ → 安裝應用程式或加到主畫面。','iPhone: Safari → Share → Add to Home Screen. Android: Chrome → ⋮ → Install app or Add to Home screen.')
    el('backupNote').textContent = guest ? t('Tiến độ khách chỉ lưu ở trình duyệt này. Hãy sao lưu trước khi xóa dữ liệu hoặc đổi máy.','訪客進度僅存在此瀏覽器。清除資料或換機前請備份。','Guest progress stays in this browser. Back up before clearing data or changing devices.')
      : t('Chờ báo Đã đồng bộ trước khi đóng trang. Bạn có thể lưu thêm một bản riêng.','關閉前請確認已同步，也可以另外備份。','Wait for sync before closing. You can also export a copy.')
    el('deviceBackup').textContent = t('Tải bản sao lưu','下載備份','Download backup')
    el('deviceImport').textContent = t('Nhập tiến độ','匯入進度','Import progress')
    const note = el('deviceNotice')
    note.hidden = false
    if (offlineShell) {
      note.textContent = t('Bản ngoại tuyến · Tiến độ khách lưu riêng trên máy.','離線版 · 訪客進度另存於本機。','Offline copy · Guest progress stays on this device.')
      if (navigator.onLine) addButton(note,t('Mở bản trực tuyến','返回線上版','Go online'),()=>location.assign('/'))
    } else if (!navigator.onLine) {
      note.textContent = guest ? t('Đang ngoại tuyến','離線中','Offline') : t('Mất mạng. Giữ trang mở để đồng bộ khi kết nối lại.','已離線，請保持頁面開啟等候同步。','Offline. Keep this page open until sync completes.')
    } else if (reminder && /[1-9]/.test(el("xp")?.textContent || "")) {
      note.textContent = t('Tiến độ khách chỉ lưu trên máy này.','訪客進度只存在本機。','Guest progress is local.')
      addButton(note,t('Sao lưu','備份','Back up'),downloadBackup)
      addButton(note,t('Để sau','稍後','Later'),()=>dismiss(1))
    } else note.hidden = true
  }
  function addButton(parent,label,action) {
    const b = document.createElement('button')
    b.textContent = label
    b.onclick = action
    parent.appendChild(b)
  }
  function dismiss(days) {
    reminder = false
    if (guest) try {localStorage.setItem('naw-backup-date',String(Date.now()-week+days*86400000))} catch {}
    paint()
  }
  window.addEventListener('naw-backup',()=>{
    dismiss(7)
    el('backupInfo').textContent=t('Hãy kiểm tra tệp JSON trong mục tải về.','請確認下載的 JSON 檔。','Check your downloads for the JSON file.')
  })
  el('deviceOpen').onclick = () => {paint(); dialog.showModal()}
  el('deviceClose').onclick = () => dialog.close()
  el('deviceBackup').onclick = downloadBackup
  el('deviceImport').onclick = () => {dialog.close();go('transfer')}
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;paint()})
  el('deviceInstall').onclick = async () => {await installPrompt?.prompt();installPrompt=null;paint()}
  window.addEventListener('appinstalled',()=>{installPrompt=null;paint()})
  for (const event of ['online','offline']) window.addEventListener(event,paint)
  new MutationObserver(paint).observe(el('lang9'),{childList:true,subtree:true})
  paint()
  if ('serviceWorker' in navigator && (nawProfile.hosted || offlineShell)) {
    navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(reg=>{
      function watch(){
        const w=reg.installing
        w?.addEventListener('statechange',()=>{if(w.state==='redundant'&&!ready){failed=true;paint()}})
      }
      watch()
      reg.addEventListener('updatefound',watch)
      return navigator.serviceWorker.ready
    }).then(()=>{ready=true;paint()}).catch(()=>{failed=true;paint()})
  } else {failed=true;paint()}
})
