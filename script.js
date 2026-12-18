const STORAGE_KEY = "hurban-products";
const grid = document.getElementById("product-grid");
const emptyNote = document.getElementById("empty-note");
const count = document.getElementById("product-count");
const phone = "212713504959";

function getProducts(){ try{return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];}catch{return [];} }
function renderProducts(){
  const products=getProducts();
  count.textContent=String(products.length).padStart(2,"0")+" ITEMS";
  emptyNote.style.display=products.length?"none":"block";
  grid.innerHTML="";
  products.forEach((p,i)=>{
    const card=document.createElement("article"); card.className="product-card";
    const image=p.image ? `<img src="${p.image}" alt="">` : `<div class="product-placeholder">H®</div>`;
    card.innerHTML=`<div class="product-image">${image}</div><div class="product-info"><h3></h3><p></p><div class="sizes">SIZES: ${escapeHTML(p.sizes||"S / M / L / XL")}</div><button class="order-btn">ORDER NOW ↗</button></div>`;
    card.querySelector("h3").textContent=p.name;
    card.querySelector(".product-info p").textContent=Number(p.price).toLocaleString("en-US")+" MAD";
    card.querySelector("button").addEventListener("click",()=>openOrder(p));
    grid.appendChild(card);
  });
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function openOrder(product){
  const backdrop=document.createElement("div");backdrop.className="modal-backdrop show";
  backdrop.innerHTML=`<form class="modal"><button type="button" class="close-modal" aria-label="Close">×</button><h3>PLACE YOUR ORDER</h3><p>Cash on delivery • Morocco</p><input name="name" placeholder="Your full name" required><input name="phone" placeholder="Phone number" required><input name="city" placeholder="City" required><select name="size" required><option value="">Choose size</option><option>S</option><option>M</option><option>L</option><option>XL</option><option>XXL</option></select><button type="submit">SEND ORDER ON WHATSAPP ↗</button></form>`;
  document.body.appendChild(backdrop);
  backdrop.querySelector(".close-modal").onclick=()=>backdrop.remove();
  backdrop.addEventListener("click",e=>{if(e.target===backdrop)backdrop.remove();});
  backdrop.querySelector("form").addEventListener("submit",e=>{
    e.preventDefault();const f=new FormData(e.target);
    const msg=`Hello HURBAN! I want to order:%0AProduct: ${encodeURIComponent(product.name)}%0APrice: ${product.price} MAD%0ASize: ${f.get("size")}%0AName: ${encodeURIComponent(f.get("name"))}%0APhone: ${encodeURIComponent(f.get("phone"))}%0ACity: ${encodeURIComponent(f.get("city"))}`;
    window.open(`https://wa.me/${phone}?text=${msg}`,"_blank");backdrop.remove();
  });
}
renderProducts();