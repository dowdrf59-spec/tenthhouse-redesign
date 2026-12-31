(() => {
  const products=[
    {id:'necklace',name:'Zodiac Constellation Necklace',category:'Jewelry',price:34,photo:0,personalized:true,desc:'A delicate constellation pendant inspired by the stars of your sign.'},
    {id:'journal',name:'Celestial Reflection Journal',category:'Journals',price:24,photo:1,personalized:true,desc:'A midnight-blue journal for thoughts, intentions and daily reflections.'},
    {id:'candle',name:'Moon Phase Candle',category:'Home',price:29,photo:2,personalized:false,desc:'A warm, celestial-inspired candle for quiet moments and evening rituals.'},
    {id:'mug',name:'Zodiac Ceramic Mug',category:'Home',price:19,photo:3,personalized:true,desc:'A constellation-inspired ceramic mug for your morning horoscope ritual.'},
    {id:'tarot',name:'Celestial Tarot Deck',category:'Tarot',price:38,photo:4,personalized:false,desc:'An original celestial illustration concept for a beautifully styled tarot deck.'},
    {id:'wall-art',name:'Moon Phase Wall Art',category:'Home',price:45,photo:5,personalized:false,desc:'Minimalist celestial artwork to bring a little of the night sky indoors.'}
  ];
  const $=id=>document.getElementById(id);
  const sign=$('shop-sign'),grid=$('product-grid'),dialog=$('cart-dialog');
  const params=new URLSearchParams(location.search);
  const requestedSign=params.get('sign');
  if(Array.from(sign.options).some(o=>o.value===requestedSign))sign.value=requestedSign;
  let category='All',bag=[];
  try{bag=JSON.parse(localStorage.getItem('wh-demo-bag-v1')||'[]').filter(x=>products.some(p=>p.id===x.id)&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=99&&Array.from(sign.options).some(o=>o.value===x.sign))}catch{bag=[]}
  const money=x=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(x);
  const cap=s=>s?s[0].toUpperCase()+s.slice(1):'';
  const signText=s=>s?cap(s):'General celestial';
  function showProducts(){
    grid.innerHTML=products.filter(p=>category==='All'||p.category===category).map(p=>`<article class="product-card" id="product-${p.id}"><span role="img" aria-label="${p.name} concept image" class="product-photo image-${p.photo}"></span><div class="product-card-content"><span class="category">${p.category==='Home'?'Home & living':p.category}</span><h3>${p.name}</h3><span class="price">${money(p.price)}</span><p class="description">${p.desc}</p>${p.personalized?`<p class="variant">Design: ${signText(sign.value)}</p>`:''}<button type="button" class="shop-button" data-add="${p.id}">Add to bag</button></div></article>`).join('');
  }
  function persist(){try{localStorage.setItem('wh-demo-bag-v1',JSON.stringify(bag))}catch{}}
  function notify(text){const t=$('shop-toast');t.textContent=text;t.hidden=false;clearTimeout(notify.timer);notify.timer=setTimeout(()=>t.hidden=true,2300)}
  function renderBag(){
    $('cart-count').textContent=bag.reduce((n,x)=>n+x.qty,0);
    $('cart-items').innerHTML=bag.length?bag.map((x,i)=>{const p=products.find(p=>p.id===x.id);return `<div class="cart-item"><span aria-hidden="true" class="product-photo image-${p.photo}"></span><div><strong>${p.name}</strong>${p.personalized?`<p>${signText(x.sign)}</p>`:''}<p>${money(p.price*x.qty)}</p><div class="cart-qty"><button data-qty="${i}" data-step="-1" type="button" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button data-qty="${i}" data-step="1" type="button" aria-label="Increase quantity">+</button><button type="button" class="remove" data-remove="${i}">Remove</button></div></div></div>`}).join(''):'<p>Your bag is empty. Explore the collection to add something you love.</p>';
    $('cart-total').textContent=money(bag.reduce((n,x)=>n+products.find(p=>p.id===x.id).price*x.qty,0));
    $('demo-checkout').disabled=bag.length===0;
    $('checkout-message').hidden=true;persist();
  }
  sign.addEventListener('change',showProducts);
  document.querySelector('.catalog-filters').addEventListener('click',e=>{
    const b=e.target.closest('button[data-category]');if(!b)return;category=b.dataset.category;
    document.querySelectorAll('[data-category]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));showProducts()
  });
  grid.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const p=products.find(p=>p.id===b.dataset.add);if(!p)return;
    const variant=p.personalized?sign.value:'';const item=bag.find(x=>x.id===p.id&&x.sign===variant);if(item){item.qty=Math.min(item.qty+1,99)}else{bag.push({id:p.id,sign:variant,qty:1})}renderBag();notify(p.name+' added to your demo bag.');
  });
  $('cart-open').addEventListener('click',()=>{renderBag();dialog.showModal()});
  const close=()=>dialog.close();$('cart-close').addEventListener('click',close);$('continue-shopping').addEventListener('click',close);
  $('cart-items').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.remove!==undefined)bag.splice(Number(b.dataset.remove),1);else if(b.dataset.qty!==undefined){const i=Number(b.dataset.qty);bag[i].qty=Math.min(99,bag[i].qty+Number(b.dataset.step));if(bag[i].qty<=0)bag.splice(i,1)}renderBag()});
  $('demo-checkout').addEventListener('click',()=>{$('checkout-message').hidden=false;$('checkout-message').scrollIntoView({block:'nearest'})});
  showProducts();renderBag();
  if(params.get('product')&&products.some(p=>p.id===params.get('product'))){const el=$('product-'+params.get('product'));el.classList.add('is-highlighted');el.scrollIntoView({block:'center'})}
})();
