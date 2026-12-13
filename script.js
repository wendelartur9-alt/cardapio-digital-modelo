// PERSONALIZAÇÃO: altere os dados do restaurante e os produtos neste arquivo.
const RESTAURANT = {
  name: "Casa Dourada",
  // Troque pelo WhatsApp comercial autorizado: somente números, com código do país e DDD.
  whatsapp: "5500000000000"
};

const PRODUCTS = [
  {id:1,name:"Filé ao molho da casa",category:"Pratos principais",price:48.90,description:"Filé grelhado, molho especial e acompanhamento do dia.",tag:"Mais pedido",image:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=82"},
  {id:2,name:"Risoto de cogumelos",category:"Pratos principais",price:39.90,description:"Arroz cremoso, cogumelos salteados e parmesão.",tag:"Da casa",image:"https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=82"},
  {id:3,name:"Massa artesanal",category:"Pratos principais",price:35.90,description:"Massa ao molho de tomate rústico e ervas frescas.",tag:"",image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=82"},
  {id:4,name:"Bruschetta especial",category:"Entradas",price:22.00,description:"Pão tostado, tomate fresco, manjericão e azeite.",tag:"Para compartilhar",image:"https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=900&q=82"},
  {id:5,name:"Batatas rústicas",category:"Entradas",price:18.00,description:"Batatas douradas com ervas e molho da casa.",tag:"",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=82"},
  {id:6,name:"Cheesecake de frutas",category:"Sobremesas",price:19.90,description:"Cheesecake cremoso com calda de frutas vermelhas.",tag:"Favorito",image:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=82"},
  {id:7,name:"Brownie com sorvete",category:"Sobremesas",price:21.00,description:"Brownie de chocolate servido com sorvete de creme.",tag:"",image:"https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=900&q=82"},
  {id:8,name:"Limonada da casa",category:"Bebidas",price:9.90,description:"Limão fresco, toque de hortelã e gelo.",tag:"",image:"https://images.unsplash.com/photo-1513558161293-c869e1c6b0b5?auto=format&fit=crop&w=900&q=82"},
  {id:9,name:"Suco natural",category:"Bebidas",price:10.90,description:"Suco preparado na hora. Consulte os sabores.",tag:"",image:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=82"}
];

const cart = new Map();
const money = value => value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const menuGrid = document.querySelector("#menu-grid");
const categoryList = document.querySelector("#category-list");
const cartDrawer = document.querySelector("#cart-drawer");
const backdrop = document.querySelector("#drawer-backdrop");
let activeCategory = "Todos";
let toastTimer;

document.querySelector("#restaurant-name").textContent = RESTAURANT.name.toLocaleUpperCase("pt-BR");
document.querySelector(".footer-brand strong").textContent = RESTAURANT.name.toLocaleUpperCase("pt-BR");
document.title = RESTAURANT.name + " | Cardápio Digital";
document.querySelector("#year").textContent = new Date().getFullYear();

function renderCategories(){
  const categories = ["Todos",...new Set(PRODUCTS.map(product=>product.category))];
  categoryList.innerHTML = categories.map(category =>
    `<button class="category-btn ${category===activeCategory?"active":""}" type="button" data-category="${category}">${category}</button>`
  ).join("");
}
function revealMenuCards(){
  const cards = menuGrid.querySelectorAll(".menu-card");
  if(!("IntersectionObserver" in window)){
    cards.forEach(card=>card.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  },{threshold:0.12});
  cards.forEach((card,index)=>{
    card.style.transitionDelay = `${Math.min(index%3,2)*65}ms`;
    observer.observe(card);
  });
}
function renderProducts(){
  const visible = activeCategory==="Todos" ? PRODUCTS : PRODUCTS.filter(p=>p.category===activeCategory);
  menuGrid.innerHTML = visible.map(product => `
    <article class="menu-card"><div class="food-photo"><img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.style.display='none'">${product.tag ? `<span class="food-tag">${product.tag}</span>` : ""}</div>
      <div class="food-info"><p class="food-category">${product.category}</p><h3>${product.name}</h3><p class="food-description">${product.description}</p>
        <div class="food-bottom"><span class="food-price">${money(product.price)}</span><button class="add-button" type="button" data-add="${product.id}" aria-label="Adicionar ${product.name}">+</button></div>
      </div></article>`
  ).join("");
  revealMenuCards();
}
function renderCart(){
  const entries = [...cart.entries()];
  const count = entries.reduce((sum,[,qty])=>sum+qty,0);
  const total = entries.reduce((sum,[id,qty])=>sum+PRODUCTS.find(p=>p.id===id).price*qty,0);
  document.querySelector("#cart-count").textContent = count;
  document.querySelector("#cart-total").textContent = money(total);
  document.querySelector("#cart-items").innerHTML = entries.length ? entries.map(([id,qty])=>{
    const p=PRODUCTS.find(item=>item.id===id);
    return `<div class="cart-row"><div><h4>${p.name}</h4><small>${money(p.price)} cada</small><div class="quantity-controls"><button type="button" data-minus="${id}" aria-label="Diminuir quantidade">−</button><span>${qty}</span><button type="button" data-plus="${id}" aria-label="Aumentar quantidade">+</button><button type="button" class="remove-item" data-remove="${id}">Remover</button></div></div><strong>${money(p.price*qty)}</strong></div>`;
  }).join("") : '<div class="empty-cart">Sua sacola está vazia.<br><span>Escolha algo delicioso no cardápio.</span></div>';
  document.querySelector("#checkout-button").disabled = !entries.length;
}
function showToast(message){
  const toast=document.querySelector("#toast");
  toast.textContent=message;toast.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);
}
function openCart(){
  cartDrawer.classList.add("open");backdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
}
function closeCart(){
  cartDrawer.classList.remove("open");backdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden","true");document.body.style.overflow="";
}
categoryList.addEventListener("click",event=>{
  const button=event.target.closest("[data-category]");if(!button)return;
  activeCategory=button.dataset.category;renderCategories();renderProducts();
});
menuGrid.addEventListener("click",event=>{
  const button=event.target.closest("[data-add]");if(!button)return;
  const id=Number(button.dataset.add);cart.set(id,(cart.get(id)||0)+1);
  renderCart();showToast("Adicionado à sua sacola!");
});
document.querySelector("#cart-items").addEventListener("click",event=>{
  const target=event.target;
  const id=Number(target.dataset.plus||target.dataset.minus||target.dataset.remove);
  if(!id)return;
  if(target.dataset.plus)cart.set(id,(cart.get(id)||0)+1);
  if(target.dataset.minus){const qty=(cart.get(id)||0)-1;qty>0?cart.set(id,qty):cart.delete(id);}
  if(target.dataset.remove)cart.delete(id);
  renderCart();
});
document.querySelector("#open-cart").addEventListener("click",openCart);
document.querySelector("#close-cart").addEventListener("click",closeCart);
backdrop.addEventListener("click",closeCart);
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeCart();});
document.querySelector("#checkout-button").addEventListener("click",()=>{
  if(!cart.size)return;
  if(!/^55\d{10,11}$/.test(RESTAURANT.whatsapp)||RESTAURANT.whatsapp==="5500000000000"){
    showToast("Configure o WhatsApp comercial no arquivo script.js.");
    return;
  }
  const lines=[`Olá! Gostaria de fazer um pedido no ${RESTAURANT.name}:`,""];
  let total=0;
  for(const [id,qty] of cart){
    const p=PRODUCTS.find(item=>item.id===id);total+=p.price*qty;
    lines.push(`${qty}x ${p.name} — ${money(p.price*qty)}`);
  }
  lines.push("",`Subtotal: ${money(total)}`,"","Por favor, confirme disponibilidade, entrega e formas de pagamento.");
  const url=`https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url,"_blank","noopener,noreferrer");
});
renderCategories();renderProducts();renderCart();