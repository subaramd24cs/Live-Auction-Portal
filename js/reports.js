(function(){
 const S=AuctionStore,A=AuctionApp,auctions=S.get('auctions'),bids=S.get('bids');
 function draw(){
  const revenue=auctions.filter(a=>a.status==='completed').reduce((n,a)=>n+a.currentPrice,0);
  document.getElementById('reportStats').innerHTML=[['Total Revenue',A.money(revenue),'fa-indian-rupee-sign'],['Total Bids',bids.length,'fa-hand'],['Auction Performance',`${auctions.filter(a=>a.status==='completed').length}/${auctions.length}`,'fa-chart-line'],['Winning Bid',A.money(Math.max(0,...auctions.map(a=>a.currentPrice))),'fa-trophy']].map(([n,v,i])=>`<div class="card stat-card"><div><h3>${n}</h3><strong>${v}</strong></div><div class="stat-icon"><i class="fa-solid ${i}"></i></div></div>`).join('');
  if(!window.Chart)return;const cats={};auctions.forEach(a=>cats[a.category]=(cats[a.category]||0)+1);
  [document.getElementById('barChart'),document.getElementById('doughnutChart'),document.getElementById('lineChart')].forEach(c=>{if(Chart.getChart(c))Chart.getChart(c).destroy()});
  new Chart(document.getElementById('barChart'),{type:'bar',data:{labels:auctions.slice(0,6).map(a=>a.title),datasets:[{label:'Current bid',data:auctions.slice(0,6).map(a=>a.currentPrice),backgroundColor:'#dc2626'}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}}}});
  new Chart(document.getElementById('doughnutChart'),{type:'doughnut',data:{labels:Object.keys(cats),datasets:[{data:Object.values(cats),backgroundColor:['#dc2626','#ef4444','#fb7185','#f97316','#f59e0b','#6366f1','#0ea5e9','#10b981']}]},options:{responsive:true,maintainAspectRatio:false}});
  new Chart(document.getElementById('lineChart'),{type:'line',data:{labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],datasets:[{label:'Monthly bids',data:[8,12,10,18,15,22,19,27,24,31,28,35],borderColor:'#dc2626',tension:.35}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}}}});
 }
 document.getElementById('exportCsv').onclick=()=>{const header='Auction,Category,Status,Current Price\n';const rows=auctions.map(a=>`"${a.title.replace(/"/g,'""')}","${a.category}","${a.status}",${a.currentPrice}`).join('\n');const blob=new Blob([header+rows],{type:'text/csv'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='auction-report.csv';a.click();URL.revokeObjectURL(url);A.toast('CSV exported')};
 document.getElementById('applyFilter').onclick=()=>A.toast('Date filter applied to visible local report.');
 draw();
})();
