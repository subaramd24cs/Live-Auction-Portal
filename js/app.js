(function () {
  const Store = window.AuctionStore;
  Store.seed();
  const session = Store.get('session');
  const protectedPages = ['bidder-dashboard.html','auction-room.html','schedule.html','chat.html','notifications.html','admin.html','reports.html','index.html'];
  const page = location.pathname.split('/').pop() || 'index.html';
  if (!session && protectedPages.includes(page)) location.replace('login.html');
  if (session && (page === 'login.html' || page === 'register.html')) location.replace(session.role === 'admin' ? 'admin.html' : 'index.html');
  if (page === 'admin.html' && (!session || session.role !== 'admin')) {
    location.replace(Store.get('adminSetup') ? 'login.html' : 'admin-setup.html');
  }

  function applyTheme() { document.documentElement.dataset.theme = Store.get('theme') || 'light'; }
  applyTheme();

  function escapeHtml(value) { const d = document.createElement('div'); d.textContent = value == null ? '' : String(value); return d.innerHTML; }
  function money(value) { return new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number(value)||0); }
  function toast(message,type='success') {
    let box = document.querySelector('.toast-container');
    if (!box) { box=document.createElement('div'); box.className='toast-container'; document.body.appendChild(box); }
    const el=document.createElement('div'); el.className=`toast ${type}`;
    el.innerHTML=`<i class="fa-solid ${type==='success'?'fa-circle-check':'fa-circle-exclamation'}"></i><span>${escapeHtml(message)}</span>`;
    box.appendChild(el); setTimeout(()=>el.remove(),3500);
  }
  function addNotification(title, message, type='info') {
    const items=Store.get('notifications')||[];
    items.unshift({id:Store.uid('not'),title,message,type,time:new Date().toISOString(),read:false,userId:Store.get('session')?.id||null});
    Store.set('notifications',items);
  }
  function initShell() {
    if (!document.querySelector('.app-shell')) return;
    const user=session || {name:'Guest',role:'guest'};
    document.querySelectorAll('[data-user-name]').forEach(el=>el.textContent=user.name);
    document.querySelectorAll('[data-user-role]').forEach(el=>el.textContent=user.role);
    const unread=(Store.get('notifications')||[]).filter(n=>!n.read && (!n.userId || n.userId===user.id)).length;
    document.querySelectorAll('[data-unread]').forEach(el=>el.textContent=unread);
    document.querySelectorAll('[data-theme-toggle]').forEach(btn=>btn.addEventListener('click',()=>{
      const theme=Store.get('theme')==='dark'?'light':'dark';Store.set('theme',theme);applyTheme();
    }));
    document.querySelectorAll('[data-menu-toggle]').forEach(btn=>btn.addEventListener('click',()=>document.querySelector('.sidebar')?.classList.toggle('open')));
    document.querySelectorAll('[data-profile-toggle]').forEach(btn=>btn.addEventListener('click',()=>document.querySelector('.profile-menu')?.classList.toggle('open')));
    document.querySelectorAll('[data-logout]').forEach(btn=>btn.addEventListener('click',()=>{Store.set('session',null);location.replace('login.html');}));
  }
  document.addEventListener('DOMContentLoaded',()=>{initShell();document.querySelectorAll('[data-confirm]').forEach(el=>el.addEventListener('click',e=>{if(!confirm(el.dataset.confirm))e.preventPreventDefault?.();}));});
  window.AuctionApp={escapeHtml,money,toast,addNotification};
})();
