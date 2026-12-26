(function(){
 const S=AuctionStore,A=AuctionApp,room=document.getElementById('room'),session=S.get('session');
 let auctions=S.get('auctions'),id=new URLSearchParams(location.search).get('id'),auction=auctions.find(a=>a.id===id)||auctions.find(a=>a.status==='live')||auctions[0];
 if(!auction){room.innerHTML='<div class="empty">No auction available.</div>';return}
 function render(){
  const remaining=Math.max(0,auction.endAt-Date.now()),expired=remaining<=0||auction.status==='completed';
  const d=Math.floor(remaining/86400000),h=Math.floor(remaining%86400000/3600000),m=Math.floor(remaining%3600000/60000),s=Math.floor(remaining%60000/1000);
  room.innerHTML=`<div class="room-layout"><section><div class="card card-pad"><img class="gallery-main" src="${auction.image}" alt="${A.escapeHtml(auction.title)}"><div class="thumbs"><img class="active" src="${auction.image}" alt=""><img src="${auction.image}" alt=""><img src="${auction.image}" alt=""></div></div><div class="card card-pad section-gap"><h1>${A.escapeHtml(auction.title)}</h1><p class="muted">${A.escapeHtml(auction.description)}</p><span class="status ${auction.status}">${expired?'Completed':auction.status}</span></div></section>
  <aside class="bid-panel card card-pad"><small class="muted">Starting ${A.money(auction.startingPrice)}</small><div class="countdown"><div><strong>${d}</strong><span>Days</span></div><div><strong>${h}</strong><span>Hours</span></div><div><strong>${m}</strong><span>Minutes</span></div><div><strong>${s}</strong><span>Seconds</span></div></div><div class="muted">Current highest bid</div><div class="current-bid">${A.money(auction.currentPrice)}</div><div class="muted">Minimum next bid: <strong>${A.money(auction.currentPrice+auction.increment)}</strong></div><div class="section-gap quick-bids">${[1,2,3].map(n=>`<button data-quick="${n}">${A.money(auction.currentPrice+auction.increment*n)}</button>`).join('')}</div><div class="field section-gap"><label>Custom bid amount</label><input id="bidAmount" type="number" min="${auction.currentPrice+auction.increment}" value="${auction.currentPrice+auction.increment}"></div><button id="placeBid" class="btn btn-primary" style="width:100%" ${expired?'disabled':''}>${expired?'Auction ended':'Place bid'}</button><div class="muted section-gap">${auction.bidderCount||auction.bidders||0} bidders · ${auction.bidCount||0} bids</div><div id="winnerBox"></div><h3>Bid history</h3><div class="bid-history" id="history"></div></aside></div>`;
  renderHistory();
  if(expired)announceWinner();
  room.querySelectorAll('[data-quick]').forEach(b=>b.addEventListener('click',()=>room.querySelector('#bidAmount').value=Number(b.dataset.quick)*auction.increment+auction.currentPrice));
  room.querySelector('#placeBid')?.addEventListener('click',placeBid);
 }
 function renderHistory(){const h=room.querySelector('#history');if(!h)return;const bids=S.get('bids').filter(b=>b.auctionId===auction.id).sort((a,b)=>b.amount-a.amount);h.innerHTML=bids.slice(0,8).map((b,i)=>`<div class="bid-row"><span>${A.escapeHtml(b.bidder||'Bidder')} ${i===0?'· <span class="highest">Highest</span>':''}</span><strong>${A.money(b.amount)}</strong></div>`).join('')||'<div class="empty">No bids yet</div>'}
 function placeBid(){
  if(auction.status==='completed'||auction.endAt<=Date.now()){A.toast('This auction has ended.','error');return}
  const amount=Number(room.querySelector('#bidAmount').value),minimum=auction.currentPrice+auction.increment;
  if(!amount||amount<minimum){A.toast(`Minimum valid bid is ${A.money(minimum)}.`,'error');return}
  const previousTop=S.get('bids').filter(b=>b.auctionId===auction.id).sort((a,b)=>b.amount-a.amount)[0];
  auction.currentPrice=amount;auction.bidCount=(auction.bidCount||0)+1;auction.bidderCount=(auction.bidderCount||auction.bidders||0)+1;
  const bids=S.get('bids');bids.unshift({id:S.uid('bid'),auctionId:auction.id,amount,bidder:session?.name||'Demo Bidder',userId:session?.id||null,time:new Date().toISOString()});S.set('bids',bids);
  const auctions=S.get('auctions').map(a=>a.id===auction.id?auction:a);S.set('auctions',auctions);
  A.addNotification('Bid placed',`Your bid of ${A.money(amount)} was placed on ${auction.title}.`,'success');
  if(previousTop?.userId && previousTop.userId!==session?.id){
   const notices=S.get('notifications')||[];
   notices.unshift({id:S.uid('not'),title:'Outbid alert',message:`You have been outbid on ${auction.title}.`,type:'outbid',time:new Date().toISOString(),read:false,userId:previousTop.userId});
   S.set('notifications',notices);
  }
  A.toast('Your bid was placed successfully.');
  render();
 }
 function announceWinner(){if(auction.status==='completed'||auction.winner)return;const bids=S.get('bids').filter(b=>b.auctionId===auction.id).sort((a,b)=>b.amount-a.amount);const winner=bids[0]?.bidder||'No bids';auction.status='completed';auction.winner=winner;S.set('auctions',S.get('auctions').map(a=>a.id===auction.id?auction:a));A.addNotification('Auction ended',`${auction.title} ended. Winner: ${winner}.`,'winner');const box=room.querySelector('#winnerBox');if(box)box.innerHTML=`<div class="auth-alert">Winner: ${A.escapeHtml(winner)}</div>`}
 render();
 setInterval(()=>{if(!auction)return;const remaining=auction.endAt-Date.now();if(remaining<=0&&!auction.winner){announceWinner();render()}else if(auction.status!=='completed'){const vals=[...room.querySelectorAll('.countdown strong')];if(vals.length){vals[0].textContent=Math.floor(remaining/86400000);vals[1].textContent=Math.floor(remaining%86400000/3600000);vals[2].textContent=Math.floor(remaining%3600000/60000);vals[3].textContent=Math.floor(remaining%60000/1000)} }},1000);
})();
