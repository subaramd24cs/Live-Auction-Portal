(function(){
 const S=AuctionStore,A=AuctionApp,grid=document.getElementById('scheduleGrid'),cat=document.getElementById('categoryFilter');
 S.get('categories').forEach(c=>cat.add(new Option(c,c)));
 const params=new URLSearchParams(location.search);cat.value=params.get('category')||'';
 function render(){
  let items=S.get('auctions').filter(a=>(!cat.value||a.category===cat.value)&&(!document.getElementById('statusFilter').value||a.status===document.getElementById('statusFilter').value)&&(!document.getElementById('scheduleSearch').value||a.title.toLowerCase().includes(document.getElementById('scheduleSearch').value.toLower)));
  const sort=document.getElementById('sortFilter').value;if(sort==='price-low')items.sort((a,b)=>a.currentPrice-b.currentPrice);if(sort==='price-high')items.sort((a,b)=>b.currentPrice-a.currentPrice);if(sort==='soon')items.sort((a,b)=>a.startAt-b.startAt);
  grid.innerHTML=items.map(a=>`<article class="card auction-card"><img src="${a.image}" alt="${A.escapeHtml(a.title)}"><div class="auction-card-body"><span class="status ${a.status}">${a.status}</span><h3>${A.escapeHtml(a.title)}</h3><p class="muted">${A.escapeHtml(a.category)} · ${new Date(a.startAt).toLocaleString()}</p><div class="price-row"><small class="muted">${a.status==='completed'?'Final bid':'Current bid'}</small><strong>${A.money(a.currentPrice)}</strong></div><a class="btn ${a.status==='completed'?'btn-secondary':'btn-primary'}" href="auction-room.html?id=${encodeURIComponent(a.id)}">${a.status==='completed'?'View result':'View auction'}</a></div></article>`).join('')||'<div class="empty">No auctions match your filters.</div>';
 }
 [cat,document.getElementById('statusFilter'),document.getElementById('sortFilter')].forEach(el=>el.addEventListener('change',render));document.getElementById('scheduleSearch').addEventListener('input',render);render();
})();
