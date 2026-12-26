(function(){
  const S=AuctionStore,A=AuctionApp, auctions=S.get('auctions'), bids=S.get('bids'), users=S.get('users');
  const live=auctions.filter(a=>a.status==='live'),upcoming=auctions.filter(a=>a.status==='upcoming');
  const stats=[
    ['Total Auctions',auctions.length,'fa-gavel'],['Active Auctions',live.length,'fa-tower-broadcast'],['Total Bids',bids.length,'fa-hand'],['Registered Bidders',users.filter(u=>u.role==='bidder').length,'fa-users']
  ];
  document.getElementById('stats').innerHTML=stats.map(([n,v,i])=>`<div class="card stat-card"><div><h3>${n}</h3><strong>${v}</strong></div><div class="stat-icon"><i class="fa-solid ${i}"></i></div></div>`).join('');
  document.getElementById('upcomingList').innerHTML=(upcoming.length?upcoming:auctions.filter(a=>a.status==='live').slice(0,3)).slice(0,4).map(a=>`<li><div><strong>${A.escapeHtml(a.title)}</strong><br><small class="muted">${new Date(a.startAt).toLocaleString()}</small></div><span class="status ${a.status}">${a.status}</span></li>`).join('');
  document.getElementById('featured').innerHTML=live.slice(0,3).map(a=>`<article class="card auction-card"><img src="${a.image}" alt="${A.escapeHtml(a.title)}"><div class="auction-card-body"><span class="status live"><i class="live-dot"></i>Live</span><h3>${A.escapeHtml(a.title)}</h3><div class="price-row"><small class="muted">Current bid</small><strong>${A.money(a.currentPrice)}</strong></div><a class="btn btn-primary" href="auction-room.html?id=${encodeURIComponent(a.id)}">View auction</a></div></article>`).join('');
  const cats={};auctions.forEach(a=>cats[a.category]=(cats[a.category]||0)+1);
  document.getElementById('categories').innerHTML=Object.entries(cats).map(([c,n])=>`<a class="category-pill" href="schedule.html?category=${encodeURIComponent(c)}"><strong>${A.escapeHtml(c)}</strong><span>${n}</span></a>`).join('');
  document.getElementById('liveList').innerHTML=live.map(a=>`<li><div><strong>${A.escapeHtml(a.title)}</strong><br><small class="muted">${A.money(a.currentPrice)}</small></div><a class="btn btn-secondary btn-sm" href="auction-room.html?id=${encodeURIComponent(a.id)}">Join</a></li>`).join('')||'<li class="empty">No live auctions</li>';
  if(window.Chart) new Chart(document.getElementById('activityChart'),{type:'line',data:{labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],datasets:[{label:'Bids',data:[12,18,14,26,22,31,28],borderColor:'#dc2626',backgroundColor:'rgba(220,38,38,.12)',fill:true,tension:.35}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}}}});
})();
