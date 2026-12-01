const seedProducts=[
 {id:1,name:"Mystery Notebook",price:4,stock:20,category:"Notebooks",icon:"📓"},
 {id:2,name:"Premium Pen Set",price:6,stock:15,category:"Pens & pencils",icon:"🖊️"},
 {id:3,name:"Secret Pencil Case",price:8,stock:10,category:"Accessories",icon:"✏️"},
 {id:4,name:"Pastel Highlighters",price:5,stock:18,category:"Art supplies",icon:"🖍️"},
 {id:5,name:"Study Starter Bundle",price:12,stock:8,category:"Bundles",icon:"🎒"},
 {id:6,name:"Pocket Ruler",price:2,stock:25,category:"Other",icon:"📏"}
];
const KEY="upe-demo-v1";
let state=loadState(),basket={};
function loadState(){try{return JSON.parse(localStorage.getItem(KEY))||fresh()}catch{return fresh()}}
function fresh(){return {products:seedProducts.map(p=>({...p})),balance:500,orders:0,storeName:"The Underground Pencil Exchange"}}
function save(){localStorage.setItem(KEY,JSON.stringify(state));render()}
function money(n){return "$"+Number(n).toFixed(2)}
function iconFor(cat){return ({Notebooks:"📓","Pens & pencils":"🖊️",Accessories:"✏️","Art supplies":"🖍️",Bundles:"🎒"})[cat]||"📦"}
function toast(msg){const el=document.querySelector("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1900)}
function render(){
 document.title=state.storeName;
 document.querySelector(".brand").innerHTML='<span class="brand-mark">✦</span> '+state.storeName.toUpperCase();
 document.querySelector(".hero h1").innerHTML=state.storeName.replace(" Exchange","")+" <span>Market</span>";
 const q=document.querySelector("#search").value.toLowerCase();
 const shown=state.products.filter(p=>(p.name+" "+p.category).toLowerCase().includes(q));
 document.querySelector("#catalog").innerHTML=shown.map(p=>`<article class="product-card"><div class="product-icon">${p.icon||iconFor(p.category)}</div><div class="eyebrow">${escapeHtml(p.category||"Other")}</div><h3>${escapeHtml(p.name)}</h3><p class="muted">${p.stock>0?p.stock+" available":"Currently out of stock"}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="primary-btn" data-add="${p.id}" ${p.stock<1?"disabled":""}>Add to basket</button></div></article>`).join("")||'<p class="muted">No products match your search.</p>';
 document.querySelector("#inventory").innerHTML=state.products.map(p=>`<div class="inventory-row"><div><strong>${escapeHtml(p.name)}</strong><div class="muted">${money(p.price)} · ${p.stock} in stock</div></div><span class="muted">${escapeHtml(p.category||"Other")}</span><div class="inventory-actions"><button class="small-btn" data-stock="${p.id}" data-delta="5">Stock +5</button><button class="small-btn" data-price="${p.id}" data-delta="1">Price +$1</button><button class="small-btn" data-price="${p.id}" data-delta="-1">Price −$1</button><button class="small-btn" data-delete="${p.id}">Remove</button></div></div>`).join("")||'<p class="muted">No products yet. Add your first product above.</p>';
 document.querySelector("#stat-products").textContent=state.products.length;
 document.querySelector("#stat-orders").textContent=state.orders;
 document.querySelector("#stat-balance").textContent=money(state.balance);
 document.querySelector("#store-name").value=state.storeName;
 document.querySelector("#cart-count").textContent="Basket: "+Object.values(basket).reduce((a,b)=>a+b,0);
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showView(view){document.querySelector("#shop-view").classList.toggle("hidden",view!=="shop");document.querySelector("#admin-view").classList.toggle("hidden",view!=="admin");document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.view===view));window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll(".nav-btn").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelector("#search").addEventListener("input",render);
document.querySelector("#catalog").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=state.products.find(x=>x.id===Number(b.dataset.add));const inCart=basket[p.id]||0;if(p&&inCart<p.stock){basket[p.id]=inCart+1;render();toast("Added to your basket") }});
document.querySelector("#product-form").addEventListener("submit",e=>{e.preventDefault();const name=document.querySelector("#product-name").value.trim(),price=Number(document.querySelector("#product-price").value),stock=Number(document.querySelector("#product-stock").value),category=document.querySelector("#product-category").value;if(!name||!Number.isFinite(price)||price<0||!Number.isInteger(stock)||stock<0)return;state.products.push({id:Date.now(),name,price,stock,category,icon:iconFor(category)});e.target.reset();document.querySelector("#product-price").value=5;document.querySelector("#product-stock").value=10;save();toast("Product added")});
document.querySelector("#inventory").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const id=Number(b.dataset.stock||b.dataset.price||b.dataset.delete),p=state.products.find(x=>x.id===id);if(!p)return;if(b.dataset.stock)p.stock+=Number(b.dataset.delta);if(b.dataset.price)p.price=Math.max(0,p.price+Number(b.dataset.delta));if(b.dataset.delete){state.products=state.products.filter(x=>x.id!==id);delete basket[id]}save();toast("Inventory updated")});
document.querySelector("#save-store").addEventListener("click",()=>{const name=document.querySelector("#store-name").value.trim();if(name){state.storeName=name;save();toast("Shop name saved")}});
document.querySelector("#add-funds").addEventListener("click",()=>{state.balance+=50;save()});
document.querySelector("#remove-funds").addEventListener("click",()=>{state.balance=Math.max(0,state.balance-50);save()});
document.querySelector("#reset-demo").addEventListener("click",()=>{if(confirm("Reset all demo products, orders and balance?")){state=fresh();basket={};save();toast("Demo reset")}});
const modal=document.querySelector("#basket-modal");
function openBasket(){renderBasket();modal.classList.remove("hidden")}
function renderBasket(){const rows=Object.entries(basket).map(([id,qty])=>({p:state.products.find(p=>p.id===Number(id)),qty})).filter(x=>x.p);document.querySelector("#basket-items").innerHTML=rows.map(({p,qty})=>`<div class="basket-line"><span>${escapeHtml(p.name)} × ${qty}</span><span>${money(p.price*qty)} <button data-remove="${p.id}" aria-label="Remove ${escapeHtml(p.name)}">×</button></span></div>`).join("")||'<p class="muted">Your basket is empty.</p>';document.querySelector("#basket-total").textContent=money(rows.reduce((sum,x)=>sum+x.p.price*x.qty,0));document.querySelector("#place-order").disabled=!rows.length}
document.querySelector("#basket-button").addEventListener("click",openBasket);
document.querySelector("#close-basket").addEventListener("click",()=>modal.classList.add("hidden"));
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.add("hidden");const b=e.target.closest("[data-remove]");if(b){delete basket[b.dataset.remove];render();renderBasket()}});
document.querySelector("#place-order").addEventListener("click",()=>{const rows=Object.entries(basket).map(([id,qty])=>({p:state.products.find(p=>p.id===Number(id)),qty})).filter(x=>x.p);if(!rows.length)return;if(rows.some(x=>x.qty>x.p.stock)){toast("Not enough stock for that basket");return}rows.forEach(({p,qty})=>p.stock-=qty);state.orders++;state.balance+=rows.reduce((sum,x)=>sum+x.p.price*x.qty,0);basket={};save();renderBasket();modal.classList.add("hidden");toast("Demo order placed — no payment taken")});
render();
