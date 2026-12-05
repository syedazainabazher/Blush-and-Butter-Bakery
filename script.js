const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const KEY="bb_cart",rs=n=>"₹"+n.toLocaleString("en-IN");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let cart=[];try{cart=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
const total=()=>cart.reduce((s,i)=>s+i.price*i.qty,0);
const count=()=>$$(".cc").forEach(e=>e.textContent=cart.reduce((s,i)=>s+i.qty,0));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cart))}catch(e){}count()};
function toast(m){let t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";t.setAttribute("role","status");document.body.appendChild(t)}
t.textContent=m;t.classList.add("show");clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove("show"),1800)}

const tog=$("#tog"),links=$("#links");
if(tog)tog.onclick=()=>{const o=links.classList.toggle("open");tog.setAttribute("aria-expanded",o)};
if(links){const li=document.createElement("li");li.innerHTML='<a class="cartbtn" href="cart.html">Cart <span class="cc">0</span></a>';
if(location.pathname.endsWith("cart.html"))li.firstChild.setAttribute("aria-current","page");links.appendChild(li)}
count();

$$(".card").forEach(c=>{const p=$(".price",c);if(!p||p.tagName!="SPAN")return;
const b=document.createElement("button");b.className="add";b.type="button";b.textContent="Add to cart";
b.dataset.id=$("img",c).getAttribute("src").split("/").pop().replace(".jpg","");b.dataset.name=$("h3",c).textContent;b.dataset.price=p.textContent.replace(/\D/g,"");c.appendChild(b)});
document.addEventListener("click",e=>{const b=e.target.closest(".add");if(!b)return;
const d=b.dataset,it=cart.find(i=>i.id==d.id);it?it.qty++:cart.push({id:d.id,name:d.name,price:+d.price,qty:1});
save();$$(".cc").forEach(x=>{x.classList.remove("bump");void x.offsetWidth;x.classList.add("bump")});
toast(d.name+" added to your cart ♡");b.textContent="Added ✓";setTimeout(()=>b.textContent="Add to cart",1200)});

const cw=$("#cartwrap");
function empty(){cw.innerHTML='<div class="note" style="text-align:center"><p>Your cart is empty ♡</p><a class="btn" href="menu.html">Browse the menu</a></div>'}
function items(){if(!cart.length)return empty();
$("#items").innerHTML=cart.map(i=>`<div class="crow"><img src="images/${i.id}.jpg" alt=""><div><h3>${esc(i.name)}</h3><span>${rs(i.price)}</span></div><div class="qty"><button type="button" data-a="dec" data-id="${i.id}" aria-label="One less">−</button><b>${i.qty}</b><button type="button" data-a="inc" data-id="${i.id}" aria-label="One more">+</button></div><strong>${rs(i.price*i.qty)}</strong><button type="button" class="x" data-a="del" data-id="${i.id}" aria-label="Remove ${esc(i.name)}">✕</button></div>`).join("")+`<p class="tot">Total <b>${rs(total())}</b></p>`;
$("#pay").textContent="Place order · "+rs(total())}
if(cw){if(!cart.length)empty();else{
cw.innerHTML=`<div class="two" style="align-items:start"><div><h2 class="l">Your items</h2><div id="items"></div><p class="note">We deliver across India. Delivery time depends on how far you are from us, and we confirm it after you order.</p></div>
<div><h2 class="l">Checkout</h2><form id="co"><div class="row"><label>Name<input name="name" required></label><label>Phone<input name="phone" type="tel" pattern="[0-9+ ]{10,14}" required></label></div>
<label>Address<textarea name="addr" rows="2" required></textarea></label><div class="row"><label>City<input name="city" required></label><label>Pincode<input name="pin" pattern="[0-9]{6}" inputmode="numeric" required></label></div>
<label>Date needed<input name="date" id="cdate" type="date" required></label>
<label>Payment method</label><div class="pay"><label><input type="radio" name="pay" value="UPI" checked> UPI</label><label><input type="radio" name="pay" value="Card"> Card</label><label><input type="radio" name="pay" value="Cash on delivery"> Cash on delivery</label></div>
<button class="btn" id="pay" type="submit">Place order</button><p><small>Demo checkout: no real payment is taken.</small></p></form></div></div>`;
$("#cdate").min=new Date(Date.now()+864e5).toISOString().slice(0,10);items();
cw.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;const i=cart.find(x=>x.id==b.dataset.id);if(!i)return;
const a=b.dataset.a;if(a=="inc")i.qty++;else if(a=="dec")i.qty--;else i.qty=0;cart=cart.filter(x=>x.qty>0);save();items()});
$("#co").onsubmit=e=>{e.preventDefault();const d=new FormData(e.target),n="BB"+String(Date.now()).slice(-6),t=total();
const lines=cart.map(i=>`<li>${i.qty} × ${esc(i.name)}: ${rs(i.price*i.qty)}</li>`).join("");cart=[];save();
cw.innerHTML=`<div class="note done"><h2 class="l">Order placed ♡</h2><p>Thank you, <b>${esc(d.get("name"))}</b>! Your order number is <b>${n}</b>.</p><ul>${lines}</ul><p>Total: <b>${rs(t)}</b><br>Payment: ${esc(d.get("pay"))}<br>We'll call ${esc(d.get("phone"))} to confirm delivery to ${esc(d.get("city"))} on ${esc(d.get("date"))}.</p><p><small>Demo checkout: no real payment was taken.</small></p><a class="btn" href="menu.html">Order more</a></div>`;scrollTo({top:0,behavior:"smooth"})}}}

const of=$("#orderForm");
if(of){$("#date").min=new Date(Date.now()+2*864e5).toISOString().slice(0,10);
of.onsubmit=e=>{e.preventDefault();const d=new FormData(of),m=$("#done");m.hidden=false;
m.textContent=`Thanks, ${d.get("name")}! We received your request for a ${d.get("flavour")} cake on ${d.get("date")}. We'll message you on ${d.get("phone")} to confirm the price and delivery time.`;
of.reset();m.scrollIntoView({behavior:"smooth"})}}

if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
document.documentElement.classList.add("js");
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const t=en.target;t.style.setProperty("--rd",Math.min([...t.parentNode.children].indexOf(t),5)*.12+"s");t.classList.add("in");io.unobserve(t)}}),{threshold:.15});
$$(".card,.trust div,blockquote,.cat,section h2,.note,.filters a,.two>div>p,.wrap>.btn,footer p").forEach(e=>{e.classList.add("reveal");io.observe(e)})}