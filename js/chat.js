(function(){
 const S=AuctionStore,A=AuctionApp,session=S.get('session'),box=document.getElementById('messages');
 function render(){const msgs=S.get('messages')||[];box.innerHTML=msgs.map(m=>`<div class="message ${m.userId===session?.id?'mine':''}"><div class="message-meta">${A.escapeHtml(m.name)} · ${new Date(m.time).toLocaleTimeString()}</div>${A.escapeHtml(m.text)}</div>`).join('')||'<div class="empty">No messages yet.</div>';box.scrollTop=box.scrollHeight}
 document.getElementById('chatForm').addEventListener('submit',e=>{e.preventDefault();const input=document.getElementById('chatInput'),text=input.value.trim();if(!text){A.toast('Message cannot be empty.','error');return}const msgs=S.get('messages')||[];msgs.push({id:S.uid('msg'),text,name:session?.name||'Guest',userId:session?.id||null,time:new Date().toISOString()});S.set('messages',msgs);input.value='';render()});
 document.getElementById('roomUsers').innerHTML=['Auction Host','You','Demo Bidder'].map(n=>`<li><strong>${n}</strong><span class="status live">Online</span></li>`).join('');
 render();
})();
