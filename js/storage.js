(function () {
  const NS = 'liveAuction';
  const defaults = {
    users: [],
    session: null,
    auctions: [],
    bids: [],
    messages: [],
    notifications: [],
    bidders: [],
    categories: ['Watches', 'Computers', 'Cameras', 'Fashion', 'Phones', 'Sports', 'Audio', 'Art'],
    theme: 'light',
    adminSetup: false
  };

  function read(key) {
    try { return JSON.parse(localStorage.getItem(`${NS}.${key}`)); }
    catch (_) { return null; }
  }
  function write(key, value) { localStorage.setItem(`${NS}.${key}`, JSON.stringify(value)); }
  function get(key) {
    const value = read(key);
    if (value !== null) return value;
    if (Object.prototype.hasOwnProperty.call(defaults, key)) {
      write(key, defaults[key]);
      return JSON.parse(JSON.stringify(defaults[key]));
    }
    return null;
  }
  function set(key, value) { write(key, value); return value; }
  function uid(prefix) { return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`; }
  function hash(value) { let h = 0; for (let i = 0; i < value.length; i++) h = ((h << 5) - h + value.charCodeAt(i)) | 0; return `demo-${Math.abs(h).toString(36)}`; }
  function seed() {
    if (get('auctions').length) return;
    const now = Date.now();
    const images = [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=80'
    ];
    const names = ['Premium Smart Watch', 'Gaming Laptop', 'DSLR Camera', 'Luxury Handbag', 'Modern Smartphone', 'Sports Bicycle', 'Premium Headphones', 'Original Artwork'];
    const categories = ['Watches','Computers','Cameras','Fashion','Phones','Sports','Audio','Art'];
    const starts = [650,120000,48000,35000,55000,28000,15000,22000];
    const auctions = names.map((name, i) => ({
      id: `AUC-${String(i+1).padStart(4,'0')}`, title: name, description: `A premium ${name.toLowerCase()} offered for our live auction collection. Carefully inspected and presented with full condition details.`,
      image: images[i], images: [images[i]], startingPrice: starts[i], currentPrice: starts[i], increment: i < 2 ? 2500 : 1000,
      status: i < 5 ? 'live' : (i === 5 ? 'upcoming' : 'completed'), category: categories[i], endAt: i < 5 ? now + (i+1)*3600000 : now + (i+2)*86400000,
      startAt: i < 5 ? now - 3600000 : now + (i+1)*86400000, bidders: 3+i, bidCount: 8+i, winner: i === 7 ? 'Demo Winner' : null
    }));
    set('auctions', auctions);
    const bids = auctions.slice(0,5).map((a,i) => ({id:uid('bid'),auctionId:a.id,amount:a.currentPrice,bidder:'Demo Bidder',userId:'demo',time:new Date(now-i*600000).toISOString()}));
    set('bids', bids);
  }
  window.AuctionStore = { read, write, get, set, uid, hash, seed };
})();
