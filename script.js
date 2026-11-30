const menu=[];function add(cat,rows){rows.forEach(([name,prices,desc])=>menu.push({id:menu.length,cat,name,prices,desc:desc||''}))}
add('Pizza · Favourites', [['Margherita Original',[79,109,199],'Mozzarella, pecorino, basil, house oil'],['Classic Napoletana',[79,109,199],'Napoletana sauce, origanum, house oil (no mozzarella)'],['Regina',[95,129,239],'Ham, mushrooms'],['Hawaiian',[95,129,239],'Ham, pineapple'],['Vegetarian',[99,139,249],'Mushrooms, onion, olives, green pepper'],['Four Seasons',[105,145,265],'Margherita, Mexicana, Regina, Vegetarian'],['Chicken Mayo',[109,155,285],'Chicken, mayonnaise'],['Mexicana',[109,155,285],'Pepperoni, onion, garlic, chilli flakes, green pepper'],['Peperoni',[109,155,285],'Mozzarella, pepperoni'],['Siciliana',[109,155,285],'Anchovies, olives, capers'],['The Greek',[115,159,289],'Bacon, avo, feta'],['Mykonos',[119,165,295],'Bacon, spinach, feta, olives'],['The Duo',[119,169,299],'Choose two favourites (excluding Four Seasons)'],['Calzone',[139],'Mozzarella, cheddar, ham']]);
add('Pizza · Famous Feast',[['Mediterranean Feast',[109,155,289],'Sun-dried tomatoes, mushrooms, green pepper, olives, feta'],['Chicken Prego Feast',[115,165,299],'Spicy chicken, mushrooms, onion, chilli flakes, creamy prego'],['The Bomb',[119,169,309],'Spinach, bacon, feta, peppadew, olives, garlic, avo'],['Hot Chicken Feast',[119,169,309],'Spicy chicken, mushroom, bacon, feta, hot prego'],['Tuscan Feast',[125,175,315],'Sun-dried tomatoes, mushrooms, bacon, ham, feta, olives'],['Rib & Chicken',[125,175,315],'BBQ base, chicken, rib'],['Steak Supreme Feast',[125,179,329],'Steak, pepperoni, bacon, green pepper, onion']]);
add('Pizza · Gourmet',[['Chicken & Pineapple',[109,155,289],'BBQ base, chicken, pineapple'],['Chicken & Mushroom',[109,155,289],'BBQ base, chicken, mushroom, mayo'],['The Rogan',[109,155,289],'Tomato, mozzarella, anchovies, pineapple'],['The Lucali',[115,159,295],'Tomato, mozzarella, spinach, feta, olives, peppadew'],['Diavola',[115,165,305],'Tomato, mozzarella, pepperoni, chilli, honey'],['Original Chicken Californian',[129,179,325],'BBQ, grilled chicken, mozzarella, caramelized onion, pineapple, honey'],['Di Luca',[129,179,335],'Tomato, mozzarella, Parma ham, rocket, pecorino'],['The Creamy Ranch',[135,185,345],'Tomato, mozzarella, steak, creamy ranch, garlic, herbs'],['Di Pesce',[135,185,345],'Tomato, mozzarella, prawn, calamari, anchovies, white sauce'],['Meatzza',[139,189,349],'Tomato or BBQ, mozzarella, steak, ham, bacon, pepperoni, onion, green pepper'],['Claudio’s Signature',[139,189,349],'Tomato, mozzarella, steak, caramelized onion, mayo, rocket'],['Emmanuel’s Special',[145,195,355],'BBQ, mozzarella, steak, bacon, mushrooms, feta, peppadew, garlic'],['Meat Supreme Feast',[149,199,369],'BBQ, mozzarella, steak, ham, bacon, pepperoni, onion, green pepper'],['The Trio',[129,185,349],'Choose 3 toppings'],['The Fiver',[155,215,389],'Choose 5 toppings']]);
add('Pasta',[['Mac n Cheese',[105],'Creamy cheese sauce, mozzarella, cheddar'],['Spaghetti Aglio e Olio',[109],'Olive oil, garlic, chillies, parsley'],['Fettuccine Bolognese',[125],'Beef ragu, tomato, herbs, parmesan'],['Penne Chicken Basil Pesto',[129],'Creamy basil pesto (contains nuts)'],['Schillaci’s Penne Arrabbiata',[135],'Spicy tomato sauce, olive oil'],['Fettuccine Alfredo',[135],'Parmesan cream, crispy bacon'],['Chicken & Mushroom Penne',[135],'Creamy garlic sauce'],['Spinach & Feta Panzerotti',[145],'Creamy tomato sauce'],['Verde Penne',[149],'Mushroom, spinach, sun-dried tomato, basil cream'],['Beef Lasagna al Forno',[149],'Beef ragu, béchamel, mozzarella'],['Spaghetti al Limone',[145],'Capers, garlic, lemon butter, parsley'],['Creamy Beef Penne',[169],'Steak, green pepper, mushroom, cream'],['Seafood Penne',[179],'Prawns, calamari, mussels, Napoletana'],['Spaghetti a la Bella',[189],'Prawns, tomato, rocket, lemon zest, garlic']]);
add('Burgers',[['Classic Burger',[75,109],'Beef, cheese, gherkins, mustard, mayo'],['Fried Chicken',[75,109],'Golden fried, creamy mayo'],['Grilled Chicken',[85,115],'Lemon herb or peri-peri'],['Jalapeño',[95,125],'Cheese, gherkins, prego, jalapeños']]);add('Salads',[['Greek Salad',[105],'Olives, feta, tomato, cucumber, onion'],['Caprese Salad',[105],'Tomato, mozzarella, basil'],['Chicken & Feta',[115],'Chicken strips, feta, vegetables, olives, mayo'],['Steak & Feta',[129],'Steak strips, feta, vegetables, olives, mayo']]);
add('Starters',[['Garlic & Cheese Roll',[55],'Mozzarella, cheddar, garlic butter'],['Focaccia',[59],'Garlic, olive oil, herbs'],['Chicken Strips',[75],'150g, pink sauce'],['Mozzarella Sticks',[79],'Marinara dipping sauce'],['Jalapeño Bacon Rissoles',[79],'Three cheese, creamy prego'],['Crumbed Mushrooms',[79],'Sweet chilli'],['Chicken Winglets',[89],'Six winglets'],['Garlic Butter Snails',[89],'Six snails'],['Cheesy Garlic Snails',[95],'Six snails'],['Blue Cheese Snails',[105],'Six snails']]);
add('Breakfast',[['Sunrise Breakfast',[59],'Eggs, bacon, tomato, toast, chips'],['Presto Breakfast',[89],'Eggs, bacon, beef patty, tomato, toast, chips'],['Griller Breakfast',[89],'Eggs, bacon, cheese griller, tomato, toast, chips'],['Schillaci’s Breakfast',[95],'Eggs, bacon, cheese griller, patty, tomato, toast, chips'],['Carb-less Breakfast',[99],'Eggs, bacon, cheese grillers, patty'],['Bacon & Tomato Omelette',[89],'Mozzarella'],['Mushroom Omelette',[89],'Onion, green pepper, mozzarella'],['Spinach Omelette',[95],'Bacon, mozzarella'],['Avo Omelette',[99],'Tomato, bacon, mozzarella'],['Budget Buster Brunch',[105],'Toast, eggs, beef patty, bacon, cheese griller, relish, beans, chips'],['Famous Brunch',[129],'Toast, eggs, 150g steak, bacon, cheese griller, relish, beans, chips'],['Brunch Feast',[149],'Toast, eggs, 200g steak, patty, bacon, cheese griller, relish, beans, chips']]);
add('Mains',[['Di Pollo',[109,129],'Chicken breasts, lemon, Italian herbs'],['Pollo Mediterranean',[125,155],'Mozzarella, sun-dried tomatoes, olives'],['Pollo di Parm',[125,155],'Mozzarella, marinara, parmesan'],['Pollo el Greco',[129,159],'Bacon, avo, feta, sweet chilli'],['Pollo el Limone',[129,159],'Lemon butter, capers, herbs'],['Ali di Pollo',[129,169,209],'Chicken winglets'],['Scallopine Al Limone',[159],'Lemon butter, capers, herbs'],['Scallopine Dela Casa',[159],'Mushroom, onion, cream, herbs'],['Scallopine Diane',[159],'Classic sauce'],['Scallopine Chef’s Secret',[165],'Blue cheese']]);
add('Bambino’s',[['Mini Mozzarella Sticks',[35],'Sweet chilli'],['Chicken Strips & Chips',[50],'Pink sauce'],['Mini Garlic Roll',[25],'Garlic butter, cheese'],['Cheese Burger & Chips',[50],'Beef or fried chicken'],['Kids Margherita',[55],'20cm'],['Kids Hawaiian',[60],'20cm'],['Kids Regina',[60],'20cm'],['Kids Mac n Cheese',[50],'Creamy baked'],['Kids Alfredo',[60],'Bacon'],['Mini Waffle Golden Syrup',[25]],['Mini Waffle Mint & Caramel',[30]],['Mini Waffle Bar-One',[30]],['Mini Waffle Nutella',[35]],['Ice Cream Cup',[25]],['Classic Milkshake',[25],'Strawberry, banana, bubblegum, chocolate, vanilla, lime'],['Gourmet Milkshake',[30],'Bar One, caramel, peppermint crisp, Nutella']]);
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), money=n=>'R'+n.toFixed(2), read=(k,d)=>JSON.parse(localStorage.getItem(k)||JSON.stringify(d)), save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));let cart=read('cart',[]),user=read('user',null),orders=read('orders',[]),cat='All',query='';const extras={'Onion':27,'Mushroom':27,'Green pepper':27,'Pineapple':27,'Spinach':27,'Jalapeño':27,'Chilli':27,'Garlic':27,'Basil':27,'Sun-dried tomato':27,'Rosa tomato':27,'Peppadew':27,'Capers':27,'Feta':31,'Olives':31,'Blue cheese':31,'Parmesan':31,'Avo':33,'Mozzarella':33,'Pepperoni':37,'Ham':37,'Bacon':37,'Chicken':37,'Steak strips':37,'Parma ham':37,'Rib':37,'Prawn':39,'Calamari':39,'Anchovies':39,'Mussels':39,'Double cheese':31};function total(){return cart.reduce((s,x)=>s+x.price*x.qty,0)}function show(page){$('accountBtn').textContent=user?user.name:'Sign in';if(page==='menu'){$('main').innerHTML=`<section class=hero><div><small>AUTHENTIC ITALIAN • BLOEMFONTEIN</small><h1>A slice of Italy.</h1><p>Freshly made. Family favourites. Delivered to your door.</p><button onclick="document.getElementById('food').scrollIntoView()">Explore our menu</button></div><img src=restaurant.png alt="Restaurant"></section><div class=layout><section id=food><h2>Our menu</h2><input placeholder="Search the menu…" id=search><div class=filters id=filters></div><div class=grid id=items></div></section><aside id=basket></aside></div>`;$('search').value=query;$('search').oninput=e=>{query=e.target.value;items()};$('filters').innerHTML=['All',...new Set(menu.map(x=>x.cat))].map(c=>`<button class="${c===cat?'':'secondary'}" onclick="cat=${JSON.stringify(c).replace(/"/g,'&quot;')};show('menu')">${c}</button>`).join('');items();basket()}else if(page==='about'){$('main').innerHTML=`<div class=page><h1>We’re back!</h1><img src=restaurant.png style="max-width:100%;width:350px;float:right;margin:0 0 20px 20px"><p>Remember Schillaci’s on Zastron Street? Welcome back to a familiar taste of Italy in Bloemfontein.</p><p>Family, passion and taste are at the heart of our pizza and pasta.</p><h2>Visit us</h2><p>Pretty Gardens Lifestyle Centre, Bloemfontein</p><p>051 001 3514</p></div>`}else historyPage()}
function items(){ $('items').innerHTML=menu.filter(x=>(cat==='All'||cat===x.cat)&&(x.name+' '+x.desc).toLowerCase().includes(query.toLowerCase())).map(x=>`<button type="button" class="item menu-item" onclick="custom(${x.id})"><small class="muted">${esc(x.cat)}</small><h3>${esc(x.name)}</h3><p>${esc(x.desc)}</p><span class="row"><strong>${x.prices.length>1?'From ':''}${money(x.prices[0])}</strong><span class="item-plus" aria-hidden="true">+</span></span></button>`).join('') }
function openModal(html){$('modal').innerHTML=html;if(!$('modal').open)$('modal').showModal()}
function closeModal(){$('modal').close()}
function custom(id){if(user?.admin)return alert('Owners cannot place customer orders.');
 const x=menu[id], pizza=x.cat.startsWith('Pizza')||x.name.startsWith('Kids ')&&['Kids Margherita','Kids Hawaiian','Kids Regina'].includes(x.name);
 const sizes=x.cat.startsWith('Pizza')?['Medium · 25cm','Large · 30cm','Family · 43cm']:x.name==='Ali di Pollo'?['12 winglets','18 winglets','24 winglets']:['Single','Double'];
 const standard=x.name.startsWith('Kids ')&&pizza?'20cm':x.name==='Calzone'?'Folded pizza':'Standard';
 let ingredients=x.desc.split(/,| & /).map(v=>v.trim()).filter(v=>v&&!/choose|contains nuts|no mozzarella|20cm/i.test(v));
 if(x.cat==='Pizza · Favourites'&&!['Classic Napoletana','Calzone'].includes(x.name)) ingredients.push('Tomato base','Mozzarella','Origanum');
 if(x.name==='Kids Margherita')ingredients=['Cheese','Tomato'];if(x.name==='Kids Hawaiian')ingredients=['Cheese','Ham','Pineapple'];if(x.name==='Kids Regina')ingredients=['Cheese','Ham','Mushrooms'];
 ingredients=[...new Map(ingredients.map(v=>[v.toLowerCase(),v])).values()];
 const available=pizza?(x.cat==='Bambino’s'?Object.fromEntries(['Ham','Bacon','Chicken','Pepperoni','Mushroom','Peppadew','Onion'].map(n=>[n,15])):extras):{};
 openModal(`<div class="row"><h2>${esc(x.name)}</h2><button type="button" class="secondary" aria-label="Close" onclick="closeModal()">×</button></div><p>${esc(x.desc)}</p><form id="customForm"><fieldset><legend>1. Size / portion ${x.prices.length>1?'(required)':''}</legend>${x.prices.map((p,i)=>`<label class="choice"><input type="radio" name="size" value="${i}" required ${x.prices.length===1?'checked':''}><span>${x.prices.length===1?standard:sizes[i]}</span><strong>${money(p)}</strong></label>`).join('')}</fieldset><fieldset><legend>2. Extras (optional)</legend>${Object.keys(available).length?`<div class="choice-grid">${Object.entries(available).map(([n,p])=>`<label class="choice"><input type="checkbox" name="extra" value="${esc(n)}"><span>${esc(n)}</span><small>+R${p}</small></label>`).join('')}</div>`:'<p class="muted">No priced extras configured for this item.</p>'}</fieldset><fieldset><legend>3. Remove ingredients (optional)</legend><div class="choice-grid">${ingredients.map(n=>`<label class="choice"><input type="checkbox" name="removal" value="${esc(n)}"><span>No ${esc(n)}</span></label>`).join('')}</div><label>Other removals<input id="remove" placeholder="Any other ingredients to leave out"></label></fieldset><fieldset><legend>4. Notes (optional)</legend><textarea id="notes" placeholder="Special instructions, cooking preferences or choices…"></textarea></fieldset><label>5. Quantity<input id="qty" type="number" min="1" max="20" value="1" required></label><div class="config-footer"><button id="addBtn" type="submit">Select a size to continue</button></div></form>`);
 const f=$('customForm'), selected=()=>f.querySelector('[name=size]:checked'), checked=n=>[...f.querySelectorAll(`[name=${n}]:checked`)].map(e=>e.value), price=()=>x.prices[Number(selected().value)]+checked('extra').reduce((s,n)=>s+available[n],0);
 function refresh(){const valid=selected()&&$('qty').validity.valid;$('addBtn').disabled=!valid;$('addBtn').textContent=valid?'Add to basket · '+money(price()*Number($('qty').value)):!selected()?'Select a size to continue':'Enter a valid quantity';}
 f.oninput=refresh;refresh();f.onsubmit=e=>{e.preventDefault();if(!selected()||!f.reportValidity())return;const i=Number(selected().value);cart.push({name:x.name,size:x.prices.length===1?standard:sizes[i],price:price(),qty:Number($('qty').value),extras:checked('extra'),remove:[...checked('removal'),$('remove').value.trim()].filter(Boolean).join(', '),notes:$('notes').value.trim()});saveCart();closeModal();basket()};
}

// Local demonstration accounts only. Never deploy these credentials publicly.
const demoAccounts = [
    {name: 'User 1', username: 'user1', password: 'user1', email: 'user1@example.test', admin: false},
    {name: 'User 2', username: 'user2', password: 'user2', email: 'user2@example.test', admin: false},
    {name: 'Admin 1', username: 'admin1', password: 'admin1', admin: true},
    {name: 'Admin 2', username: 'admin2', password: 'admin2', admin: true}
];
const cartKey = () => 'schillacis-cart:' + (user?.username || 'guest');
function saveCart() { save(cartKey(), cart); }
user = demoAccounts.find(a => a.username === user?.username) || null;
if (user) { const {password, ...profile} = user; user = profile; }
cart = read(cartKey(), []);
function basketMarkup() {
    return `
        <div class="basket-header"><h2>Your basket</h2><span>${cart.reduce((s,x)=>s+x.qty,0)} items</span></div>
        <div class="basket-items">
            ${cart.map((x,i)=>`
                <div class="line">
                    <strong>${x.qty} × ${esc(x.name)}</strong>
                    <div class="muted">${esc(x.size)} · ${esc(x.extras.join(', '))}<br>${esc(x.remove)} ${esc(x.notes)}</div>
                    <div class="row">${money(x.price*x.qty)}<button class="secondary" onclick="removeItem(${i})">Remove</button></div>
                </div>`).join('') || '<p>Your basket is empty.</p>'}
        </div>
        <div class="basket-footer"><h3>Total ${money(total())}</h3><button onclick="checkout()" ${cart.length?'':'disabled'}>Proceed to checkout</button></div>`;
}
function basket() {
    $('count').textContent = cart.reduce((s,x)=>s+x.qty,0);
    $('mobileBasket').hidden = !!user?.admin;
    $('mobileBasket').textContent = `View basket · ${$('count').textContent} items · ${money(total())}`;
    if ($('basket')) $('basket').innerHTML = user?.admin ? '<p>Owner account — ordering disabled.</p>' : basketMarkup();
    if ($('modal').open && $('basketDialog')) $('basketDialog').innerHTML = basketMarkup();
}
function removeItem(i) { cart.splice(i,1); saveCart(); basket(); }
function viewBasket() {
    if(user?.admin) return show('history');
    openModal(`<div class="row"><strong>Shopping basket</strong><button class="secondary" onclick="closeModal()">×</button></div><div id="basketDialog">${basketMarkup()}</div>`);
}
function account() {
    if(user) { closeModal(); show('history'); return; }
    openModal(`
        <h2>Welcome back</h2><p class="muted">Sign in to your customer or owner account.</p>
        <form id="login">
            <label>Username<input id="uname" autocomplete="username" required></label>
            <label>Password<input id="pw" type="password" autocomplete="current-password" required></label>
            <label><input type="checkbox" onchange="$('pw').type=this.checked?'text':'password'"> Show password</label>
            <p id="loginError" role="alert"></p><button>Sign in</button>
        </form>`);
    $('login').onsubmit = e => {
        e.preventDefault();
        const a = demoAccounts.find(a=>a.username===$('uname').value.trim().toLowerCase() && a.password===$('pw').value);
        if(!a) { $('loginError').textContent='Incorrect username or password.'; return; }
        const guestCart = cart; const {password,...profile}=a;
        user=profile; save('user',user); cart=read(cartKey(),[]);
        if(!user.admin) { cart.push(...guestCart); saveCart(); save('schillacis-cart:guest',[]); }
        closeModal(); show('history'); basket();
    };
}
function logout() { saveCart(); user=null; save('user',null); cart=read(cartKey(),[]); closeModal(); show('menu'); basket(); }
function checkout() {
    if(user?.admin || !cart.length) return;
    if(!user) return account();
    openModal(`<h2>Checkout</h2><form id="check">
        <label>Name<input name="name" required value="${esc(user.name)}"></label>
        <label>Contact<input name="phone" type="tel" required></label>
        <label>Fulfilment<select name="method" id="method"><option>Delivery</option><option>Collection</option></select></label>
        <label>Address<input name="address" id="addr" required></label>
        <p>Total ${money(total())} (delivery fee not configured)</p><p class="muted">Test order — no payment is taken.</p><button>Place test order</button></form>`);
    $('method').onchange=()=> $('addr').required=$('method').value==='Delivery';
    $('check').onsubmit=e=>{e.preventDefault(); if(!user || user.admin || !cart.length)return;
        orders=read('orders',[]); orders.unshift({id:Date.now(),owner:user.username,email:user.email,customer:Object.fromEntries(new FormData(e.target)),items:cart,total:total(),paid:false,delivered:false});
        save('orders',orders);cart=[];saveCart();closeModal();show('history');basket();};
}
function historyPage() {
    orders=read('orders',[]);
    const list=user?orders.filter(o=>user.admin || o.owner===user.username):[];
    $('main').innerHTML=`<div class="page"><h1>${user?.admin?'Owner dashboard':'My account'}</h1>
        ${user?`<div class="row"><p>Welcome, ${esc(user.name)}</p><button onclick="logout()">Sign out</button></div>`:'<button onclick="account()">Sign in</button>'}
        ${user&&!user.admin?`<button onclick="show('menu')">Browse menu</button> <button onclick="viewBasket()">View basket</button>`:''}
        <h2>${user?.admin?'All customer orders':'Order history'}</h2>
        ${list.map(o=>`<div class="panel" style="margin-bottom:12px"><div class="row"><strong>Order #${o.id}</strong><span>${money(o.total)}</span></div>
        <p>${esc(o.customer.name)} · ${esc(o.customer.method)} ${user.admin?' · '+esc(o.owner||o.email)+' · '+esc(o.customer.phone)+' · '+esc(o.customer.address):''}</p>
        ${o.items.map(x=>`<div>${x.qty} × ${esc(x.name)} — ${esc(x.size)} ${esc(x.extras.join(', '))} ${esc(x.remove)} ${esc(x.notes)}</div>`).join('')}
        <p>Payment: ${o.paid?'Confirmed':'Pending'} · ${o.delivered?'Completed':'Not completed'}</p>
        ${user.admin?`<button onclick="update(${o.id},'paid')">Toggle payment</button> <button onclick="update(${o.id},'delivered')">Toggle completion</button> <button onclick="emailOrder(${o.id})">Draft email</button>`:`<button onclick="again(${o.id})">Order again</button> ${o.delivered?`<button onclick="rate(${o.id})">${o.rating?'Rating: '+o.rating+'/5':'Rate order'}</button>`:''}`}</div>`).join('')||'<p>No orders yet.</p>'}</div>`;
}
function update(id,k) { if(!user?.admin||!['paid','delivered'].includes(k))return; orders=read('orders',[]);const o=orders.find(x=>x.id===id);if(!o)return;o[k]=!o[k];save('orders',orders);historyPage(); }
function ownOrder(id) { orders=read('orders',[]);return user&&!user.admin?orders.find(o=>o.id===id&&o.owner===user.username):null; }
function again(id) { const o=ownOrder(id);if(!o)return;cart.push(...o.items);saveCart();show('menu'); }
function rate(id) { const o=ownOrder(id);if(!o?.delivered)return;const n=Number(prompt('Rate your order from 1 to 5'));if(Number.isInteger(n)&&n>=1&&n<=5){o.rating=n;save('orders',orders);historyPage();} }
function emailOrder(id) { if(!user?.admin)return;const o=read('orders',[]).find(x=>x.id===id);if(o)location.href='mailto:?subject='+encodeURIComponent('Schillaci’s test order '+id)+'&body='+encodeURIComponent(JSON.stringify(o,null,2)); }
$('modal').addEventListener('click',function(e){const r=this.getBoundingClientRect();if(e.target===this&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))closeModal();});
window.addEventListener('storage',e=>{if(e.key==='orders' && !$('items'))historyPage();});
show(user?'history':'menu');basket();
