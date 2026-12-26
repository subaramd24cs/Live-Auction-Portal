(function(){
 const S=AuctionStore,A=AuctionApp,session=S.get('session'),list=document.getElementById('notificationList');
 function relevant(){return (S.get('notifications')||[]).filter(n=>!n.userId||n.userId===session?.id)}
 function render(){const items=relevant();list.innerHTML=items.map(n=>`<div style="display:flex;gap:12px;padding:16px;border-bottom:1px solid var(--border);${n.read?'opacity:.65':''}"><i class="fa-solid ${n.type==='winner'?'fa-trophy':'fa-bell'}" style="color:var(--red);margin-top:4px"></i><div><strong>${A.escapeHtml(n.title)}</strong><p class="muted" style="margin:4px 0">${A.escapeHtml(n.message)}</p><small>${new Date(n.time).toLocaleString()}</small></div></div>`).join('')||'<div class="empty">No notifications</div>'}
 document.getElementById('markAll').onclick=()=>{const all=S.get('notifications')||[];all.forEach(n=>{if(!n.userId||n.userId===session?.id)n.read=true});S.set('notifications',all);render();A.toast('Notifications marked as read.')};
 document.getElementById('clearAll').onclick=()=>{if(!confirm('Clear notifications?'))return;S.set('notifications',(S.get('notifications')||[]).filter(n=>n.userId&&n.userId!==session?.id));render();A.toast('Notifications cleared.')};render();
})();
