/* EDIT HERE: replace demo entries with the café's verified menu. Leave price "" to hide prices. */
const MENU={Starters:[["Crispy Veg Platter","Assorted crispy bites with house dips.","","g2"],["Paneer Tikka","Charred cottage cheese, mint chutney.","","g3"],["Loaded Nachos","Cheese, salsa, jalapeños.","","g4"]],
Mains:[["Wood-Style Pizza","Hand-stretched base, mozzarella.","","g5"],["Creamy Pasta","Penne in a rich sauce.","","g6"],["Sizzler","Served hot on a sizzling plate.","","g1"]],
Desserts:[["Chocolate Brownie","Warm, fudgy, with ice cream.","","g3"],["Classic Tiramisu","Coffee-soaked layers.","","g2"],["Cheesecake","Smooth baked slice.","","g4"]],
Beverages:[["Cold Coffee","Chilled, creamy, strong.","","g5"],["Masala Chai","Spiced tea, the Indian way.","","g6"],["Mocktail of the Day","Fresh, fruity, fizzy.","","g1"]]};
const $=s=>document.querySelector(s),img=n=>`background-image:url(assets/images/${n}.jpg)`;
const cats=Object.keys(MENU),all=cats.flatMap(c=>MENU[c].map(i=>({c,n:i[0],d:i[1],p:i[2],im:i[3]})));
// 3D book
const book=$("#book");let pg=0;const leaves=[];
const mkLeaf=(f,b,z)=>{const l=document.createElement("div");l.className="leaf";l.style.zIndex=z;l.innerHTML=`<div class="face">${f}</div><div class="face b">${b}</div>`;book.append(l);leaves.push(l)};
const itemsHTML=c=>`<h3>${c}</h3>`+MENU[c].map((i,k)=>`<button class="it" data-c="${c}" data-k="${k}">${i[0]}${i[2]?" · ₹"+i[2]:""}<small>${i[1]}</small></button>`).join("");
mkLeaf(`<div class="cover"><p class="eyebrow">The Menu</p><h3>THE GREY HOUSE</h3><p class="muted">Café · Bareilly</p></div>`,`<div class="pic" style="${img("hero")}"></div><h3>Welcome</h3><p class="muted">Turn the page for what we serve.</p>`,9);
cats.forEach((c,i)=>mkLeaf(`<div class="pic" style="${img(c.toLowerCase())}"></div><h3>${c}</h3>`,itemsHTML(c),8-i));
const setPg=n=>{pg=Math.max(0,Math.min(leaves.length,n));leaves.forEach((l,i)=>{l.classList.toggle("f",i<pg);l.style.zIndex=i<pg?i:leaves.length-i});book.classList.toggle("open",pg>0&&pg<leaves.length)};
$("#next").onclick=()=>setPg(pg+1);$("#prev").onclick=()=>setPg(pg-1);book.onclick=e=>{const b=e.target.closest(".it");if(b)return show(MENU[b.dataset.c][b.dataset.k],b.dataset.c);if(pg===0)setPg(1)};setPg(0);
// modal
const modal=$("#modal"),mc=$("#mc");
function show(i,c){const o=Array.isArray(i)?{n:i[0],d:i[1],p:i[2],im:i[3]}:i;mc.innerHTML=`<div class="mi" style="${img(o.im)}"></div><p class="eyebrow">${c||o.c}</p><h3>${o.n}</h3><p>${o.d}</p><p class="muted">${o.p?"₹"+o.p:"Price available at the café"}</p>`;modal.classList.add("on")}
const close=()=>modal.classList.remove("on");$("#mx").onclick=close;modal.onclick=e=>e.target===modal&&close();document.onkeydown=e=>e.key==="Escape"&&close();
// filters + search
let cur="All";const chips=$("#chips");
["All",...cats].forEach(c=>{const b=document.createElement("button");b.textContent=c;b.onclick=()=>{cur=c;draw()};chips.append(b)});
function draw(){[...chips.children].forEach(b=>b.classList.toggle("on",b.textContent===cur));const q=$("#q").value.toLowerCase();
const r=all.filter(i=>(cur==="All"||i.c===cur)&&(i.n+i.d).toLowerCase().includes(q));
$("#grid").innerHTML=r.length?r.map((i,k)=>`<div class="card" data-k="${all.indexOf(i)}"><i style="${img(i.im)}"></i><div><h3>${i.n}</h3><p class="muted">${i.c}</p></div></div>`).join(""):"<p class='muted'>No dishes found.</p>"}
$("#q").oninput=draw;$("#grid").onclick=e=>{const c=e.target.closest(".card");if(c)show(all[c.dataset.k])};draw();
// gallery
const gal=$("#gal");for(let i=1;i<=6;i++){const d=document.createElement("div");d.style=img("g"+i);d.tabIndex=0;d.setAttribute("role","button");d.setAttribute("aria-label","Open photo "+i);d.onclick=()=>{mc.innerHTML=`<div class="mi" style="${img("g"+i)};height:60vh"></div>`;modal.classList.add("on")};gal.append(d)}
// nav, scroll, reveal, tilt
const nav=$("#nav");$("#burger").onclick=()=>$("#links").classList.toggle("on");$("#links").onclick=()=>$("#links").classList.remove("on");
addEventListener("scroll",()=>{nav.classList.toggle("s",scrollY>60);$("#bar").style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+"%";$("#film").style.translate=`0 ${scrollY*.15}px`});
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("in")),{threshold:.15});document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
document.querySelectorAll(".tilt").forEach(t=>{t.onmousemove=e=>{const r=t.getBoundingClientRect();t.style.transform=`perspective(800px) rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*14}deg)`};t.onmouseleave=()=>t.style.transform=""});
// form -> WhatsApp (honest fallback)
$("#form").onsubmit=e=>{e.preventDefault();const n=$("#fn").value.trim(),p=$("#fp").value.trim(),m=$("#fm").value.trim();
if(!n||!/^[+\d\s-]{8,}$/.test(p)||!m){$("#fe").textContent="Please enter your name, a valid phone and a message.";return}
$("#fe").textContent="Opening WhatsApp. Press send there to deliver your message.";open("https://wa.me/919758883331?text="+encodeURIComponent(`Hi Grey House, I'm ${n} (${p}). ${m}`),"_blank")};
