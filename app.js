const listings = [
 {id:1,name:"The Green Courtyard",city:"Ujjain, Madhya Pradesh",type:"Apartment",price:2200,rating:"4.9",reviews:28,img:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",fallback:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",desc:"Calm, sunlit apartment close to the city."},
 {id:2,name:"Palm View Villa",city:"Goa, India",type:"Villa",price:6800,rating:"4.8",reviews:41,img:"https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85",desc:"A relaxed villa with a beautiful outdoor space."},
 {id:3,name:"Hillside Hideaway",city:"Manali, Himachal Pradesh",type:"Nature",price:3900,rating:"4.9",reviews:19,img:"https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1000&q=85",desc:"A peaceful escape surrounded by nature."}
];
let activeFilter="All", query="";
const grid=document.getElementById("listingGrid"), count=document.getElementById("resultCount");
function render(){
 const shown=listings.filter(x=>(activeFilter==="All"||x.type===activeFilter)&&(`${x.name} ${x.city}`.toLowerCase().includes(query)));
 count.textContent=`${shown.length} ${shown.length===1?"place":"places"}`;
 grid.innerHTML=shown.map(x=>`<article class="card"><div class="photo"><img src="${x.img}" onerror="this.src='${x.fallback||"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85"}'" alt="${x.name}"><span class="tag">${x.type}</span></div><div class="card-body"><div class="card-top"><div><h3>${x.name}</h3><p class="muted">${x.city}</p></div><span class="rating">★ ${x.rating} <span class="muted">(${x.reviews})</span></span></div><p class="muted">${x.desc||"A comfortable place to make yourself at home."}</p><div class="price"><strong>₹${Number(x.price).toLocaleString("en-IN")}</strong> / night</div><button class="book" onclick="book(${x.id})">View &amp; book</button></div></article>`).join("")||"<p class='muted'>No stays found. Try another location or category.</p>";
}
window.book=(id)=>{
 const x=listings.find(v=>v.id===id);
 document.getElementById("bookingContent").innerHTML=`<p class="eyebrow">BOOK YOUR STAY</p><h2>${x.name}</h2><p class="muted">${x.city}</p><p>${x.desc||"A comfortable place to stay."}</p><p class="price"><strong>₹${Number(x.price).toLocaleString("en-IN")}</strong> / night</p><label class="host-form">Guest name<input id="guestName" placeholder="Your name"></label><br><button class="primary" id="requestBooking">Request booking</button><p class="muted" style="font-size:11px">Demo only: no real reservation or payment will be made.</p>`;
 document.getElementById("bookingDialog").showModal();
 document.getElementById("requestBooking").onclick=()=>{const n=document.getElementById("guestName").value.trim();if(!n){toast("Please enter your name.");return;}document.getElementById("bookingDialog").close();toast("Demo booking request received. No payment taken.");};
};
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(v=>v.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;render();}));
document.getElementById("searchForm").addEventListener("submit",e=>{e.preventDefault();query=document.getElementById("location").value.trim().toLowerCase();render();document.getElementById("stays").scrollIntoView({behavior:"smooth"});});
document.getElementById("hostBtn").onclick=()=>document.getElementById("hostDialog").showModal();
document.getElementById("hostForm").addEventListener("submit",e=>{e.preventDefault();listings.unshift({id:Date.now(),name:document.getElementById("hostName").value,city:document.getElementById("hostCity").value,type:document.getElementById("hostType").value,price:Number(document.getElementById("hostPrice").value),rating:"New",reviews:0,img:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",desc:"New host listing."});document.getElementById("hostDialog").close();e.target.reset();activeFilter="All";query="";document.querySelectorAll(".filter").forEach(v=>v.classList.toggle("active",v.dataset.filter==="All"));render();toast("Your demo listing has been added.");document.getElementById("stays").scrollIntoView({behavior:"smooth"});});
document.getElementById("loginBtn").onclick=()=>toast("Login and account setup will be connected in the next version.");
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}
render();
