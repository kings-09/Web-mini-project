(function(){
  const PRODUCTS = [
    {id:'p1',name:'Wireless Mouse',price:14.99, image:'https://i5.walmartimages.com/seo/Wireless-Gaming-Mouse-Laptop-TSV-Rechargeable-USB-2-4G-PC-5-Adjustable-DPI-7-Colors-LED-Lights-6-Silent-Buttons-Ergonomic-Optical-Computer-Desktop-Ma_8c2707d9-286f-440f-8a7f-8639ccb6e247_1.6e24c983626322e82e3fb15f4ed7e13a.jpeg', description:'Ergonomic wireless mouse, 2.4GHz dongle.'},
    {id:'p2',name:'Laptop Bag',price:29.99, image:'https://ecolyfe.au/wp-content/uploads/2024/03/Laptopbag1_1100x.png', description:'Water-resistant laptop bag, fits 15-inch laptops.'},
    {id:'p3',name:'USB Flash Drive 64GB',price:9.99, image:'https://lh4.googleusercontent.com/Z8pecoW-OlUn-H_3x8czehqauVUOnGyb5fk6qPoqRycksL8zLQFOXErQVlk2u4FpyO3lzkCCOaFuQX5P5p6qoDNPJz9MKdVX92OsNwNRBv928wMIJua-7RIOqjSNyutOhkt8hkdSNQeIIwB9o_nJURs', description:'Compact USB 3.0 flash drive.'},
    {id:'p4',name:'Bluetooth Speaker',price:24.99, image:'https://wonderfulengineering.com/wp-content/uploads/2022/11/10-Best-Portable-Bluetooth-Speaker9-1024x1024.jpg', description:'Portable speaker with up to 6 hours playtime.'},
    {id:'p5',name:'Laptop Cooling Pad',price:19.99, image:'https://m.media-amazon.com/images/I/91+1oCZAfeL._AC_SL1500_.jpg', description:'Dual fan cooling pad for laptops.'}
  ];

  // expose products globally for pages to use
  window.__TZ_PRODUCTS = PRODUCTS;

  // Simple cart logic
  const cart = {items:[], add(productId){
    const p = PRODUCTS.find(x=>x.id===productId);
    if(!p) return;
    const existing = this.items.find(i=>i.id===p.id);
    if(existing) existing.qty++;
    else this.items.push({id:p.id,name:p.name,price:p.price,qty:1});
    this.save();
    this.updateUI();
  }, remove(productId){
    const idx = this.items.findIndex(i=>i.id===productId);
    if(idx>-1) this.items.splice(idx,1);
    this.save(); this.updateUI();
  }, total(){
    return this.items.reduce((s,i)=>s + i.price * i.qty,0);
  }, count(){
    return this.items.reduce((s,i)=>s + i.qty,0);
  }, save(){
    try{localStorage.setItem('tz_cart', JSON.stringify(this.items));}catch(e){}
  }, load(){
    try{const v=JSON.parse(localStorage.getItem('tz_cart')||'[]'); this.items = v;}catch(e){this.items=[]}
  }, clear(){this.items=[];this.save();this.updateUI()}, updateUI(){
    // update cart counts
    const count = this.count();
    const els = document.querySelectorAll('#cartCount, #cartCountTop');
    els.forEach(el=>el.textContent = count);

    // render cart list if present
    const list = document.getElementById('cartList') || document.getElementById('cartList2');
    const totalEl = document.getElementById('cartTotal') || document.getElementById('cartTotal2');
    if(list){
      list.innerHTML = '';
      this.items.forEach(i=>{
        const li = document.createElement('li');
        li.innerHTML = `${i.name} <span class=\"small\">x${i.qty}</span> <strong>$${(i.price*i.qty).toFixed(2)}</strong>`;
        list.appendChild(li);
      });
    }
    if(totalEl) totalEl.textContent = `$${this.total().toFixed(2)}`;
  }};

  // init
  document.addEventListener('DOMContentLoaded', ()=>{
    // set years
    const yrs = document.querySelectorAll('#year,#year2,#year3,#year4');
    yrs.forEach(e=>e && (e.textContent = new Date().getFullYear()));

    // load cart
    cart.load(); cart.updateUI();

    // add event handlers for add buttons
    document.body.addEventListener('click', function(e){
      if(e.target.matches('.add-btn')){
        const id = e.target.getAttribute('data-id');
        cart.add(id);
        window.alert('Added to cart: ' + id);
      }
      if(e.target.id === 'cartBtn' || e.target.id === 'cartBtnTop'){
        const modal = document.getElementById('cartModal') || document.getElementById('cartModal2');
        if(modal) modal.classList.remove('hidden');
      }
      if(e.target.id === 'closeCart' || e.target.id === 'closeCart2'){
        const mod = document.getElementById('cartModal') || document.getElementById('cartModal2');
        if(mod) mod.classList.add('hidden');
      }
      if(e.target.id === 'checkoutBtn' || e.target.id === 'checkoutBtn2'){
        if(cart.items.length===0){alert('Your cart is empty.'); return}
        alert('Checkout demo: total $' + cart.total().toFixed(2) + '.\nThis is a demo.');
        cart.clear();
        const mod = document.getElementById('cartModal') || document.getElementById('cartModal2');
        if(mod) mod.classList.add('hidden');
      }
    });

    // contact form
    const contact = document.getElementById('contactForm');
    if(contact){
      contact.addEventListener('submit', function(e){
        e.preventDefault();
        const form = new FormData(contact);
        const name = form.get('name');
        alert('Thanks, ' + name + '! Your message was received.');
        contact.reset();
      });
    }
  });

})();
