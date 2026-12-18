const KEY="hurban-products";let photoData="";
const $=id=>document.getElementById(id);
function products(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return []}}
function save(items){localStorage.setItem(KEY,JSON.stringify(items));render()}
function render(){
 const items=products();$("total").textContent=items.length;$("list").innerHTML="";
 if(!items.length){$("list").innerHTML='<p style="color:#888;font-size:12px;padding:20px 0">No products yet. Add your first product above.</p>';return}
 items.forEach((p,i)=>{const row=document.createElement("div");row.className="item";row.innerHTML=`${p.image?`<img src="${p.image}" alt="">`:'<div class="thumb">H®</div>'}<div class="details"><b></b><small></small></div><button class="delete">DELETE</button>`;row.querySelector("b").textContent=p.name;row.querySelector("small").textContent=p.price+" MAD · "+(p.sizes||"S / M / L / XL");row.querySelector("button").onclick=()=>{if(confirm("Delete this product?")){const next=products();next.splice(i,1);save(next)}};$("list").appendChild(row)})
}
$("show-form").onclick=()=>$("product-form").classList.toggle("hidden");
$("cancel").onclick=()=>{$("product-form").reset();photoData="";$("preview").classList.add("hidden");$("product-form").classList.add("hidden")};
$("p-image").onchange=e=>{const file=e.target.files[0];if(!file)return;if(file.size>1500000){alert("Please choose an image smaller than 1.5 MB.");e.target.value="";return}const reader=new FileReader();reader.onload=()=>{photoData=reader.result;$("preview").src=photoData;$("preview").classList.remove("hidden")};reader.readAsDataURL(file)};
$("product-form").onsubmit=e=>{e.preventDefault();const item={name:$("p-name").value.trim(),price:Number($("p-price").value),sizes:$("p-sizes").value.trim(),image:photoData};const next=products();next.push(item);try{save(next);$("product-form").reset();photoData="";$("preview").classList.add("hidden");$("product-form").classList.add("hidden")}catch(err){alert("Browser storage is full. Try a smaller photo.")}};
render();