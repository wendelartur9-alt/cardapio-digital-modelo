// CARDÁPIO DEMONSTRATIVO: personalize o nome, categorias, pratos, preços e fotos.
const RESTAURANT = {
  name: "Casa Dourada",
  // Troque pelos canais oficiais do restaurante antes de apresentar ao cliente.
  whatsapp: "https://wa.me/",
  instagram: "https://www.instagram.com/"
};

const MENU_SECTIONS = [
  {
    title: "HAMBÚRGUERES", icon: "🍔", color: "#e9b64e",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Hambúrguer artesanal",
    items: [
      {name:"Clássico da Casa",description:"Pão macio, carne artesanal, queijo e molho especial.",price:24.90},
      {name:"Cheddar & Bacon",description:"Carne artesanal, cheddar cremoso e bacon crocante.",price:29.90},
      {name:"Duplo Dourado",description:"Dois hambúrgueres, queijo duplo e molho da casa.",price:34.90}
    ]
  },
  {
    title: "PIZZAS", icon: "🍕", color: "#e56b68",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Pizza artesanal",
    items: [
      {name:"Margherita",description:"Muçarela, tomate fresco e manjericão.",price:39.90},
      {name:"Calabresa",description:"Calabresa fatiada, cebola e orégano.",price:42.90},
      {name:"Frango com Catupiry",description:"Frango temperado e creme de queijo.",price:46.90}
    ]
  },
  {
    title: "PORÇÕES", icon: "🍟", color: "#e8b94f",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Porção de batatas fritas",
    items: [
      {name:"Batata frita",description:"Porção crocante, sequinha e dourada.",price:18.00},
      {name:"Batata com cheddar",description:"Batatas cobertas com cheddar cremoso.",price:24.00},
      {name:"Isca de frango",description:"Tiras empanadas com molho especial.",price:27.00}
    ]
  },
  {
    title: "SANDUÍCHES", icon: "🥪", color: "#8fc34b",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Sanduíche artesanal",
    items: [
      {name:"Misto especial",description:"Queijo, presunto e pão tostado na chapa.",price:14.00},
      {name:"Sanduíche natural",description:"Frango, folhas frescas e creme leve.",price:18.00},
      {name:"Club sandwich",description:"Frango, queijo, tomate e molho da casa.",price:23.00}
    ]
  },
  {
    title: "BEBIDAS", icon: "🥤", color: "#55b8d9",
    image: "https://images.unsplash.com/photo-1513558161293-c869e1c6b0b5?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Bebida refrescante",
    items: [
      {name:"Refrigerante lata",description:"Consulte os sabores disponíveis.",price:6.00},
      {name:"Suco natural",description:"Preparado na hora. Consulte os sabores.",price:9.00},
      {name:"Limonada da casa",description:"Limão fresco, hortelã e gelo.",price:10.00}
    ]
  },
  {
    title: "SOBREMESAS", icon: "🍰", color: "#bd80d6",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Bolo de chocolate",
    items: [
      {name:"Brownie com sorvete",description:"Brownie de chocolate com sorvete de creme.",price:19.90},
      {name:"Fatia de bolo",description:"Bolo do dia, feito com carinho.",price:12.00},
      {name:"Pudim da casa",description:"Pudim cremoso com calda de caramelo.",price:10.00}
    ]
  }
];

const money = value => value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
document.querySelector("#restaurant-name").textContent = RESTAURANT.name.toLocaleUpperCase("pt-BR");
document.querySelector("#footer-name").textContent = RESTAURANT.name.toLocaleUpperCase("pt-BR");
document.querySelector("#footer-name-copy").textContent = RESTAURANT.name;
document.querySelector("#year").textContent = new Date().getFullYear();
document.title = RESTAURANT.name + " | Nosso Cardápio";
document.querySelector("#whatsapp-link").href = RESTAURANT.whatsapp;
document.querySelector("#instagram-link").href = RESTAURANT.instagram;

const menuRoot = document.querySelector("#menu-sections");
menuRoot.innerHTML = MENU_SECTIONS.map(section => `
  <article class="menu-section" style="--accent:${section.color}">
    <div class="section-copy">
      <h3 class="section-title"><span aria-hidden="true">${section.icon}</span>${section.title}</h3>
      <ul class="food-list">
        ${section.items.map(item => `
          <li class="food-item">
            <div class="food-line">
              <span class="food-name">${item.name}</span>
              <span class="food-dots" aria-hidden="true"></span>
              <span class="food-price">${money(item.price)}</span>
            </div>
            <p class="food-description">${item.description}</p>
          </li>
        `).join("")}
      </ul>
    </div>
    <div class="section-image"><img src="${section.image}" alt="${section.imageAlt}" loading="lazy"></div>
  </article>
`).join("");
