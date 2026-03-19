const WHATSAPP_NUMBER = "5511999999999";

const products = [
{ 
id: 1,
name: "Smash Clássico",
description: "Pão, carne (100g), queijo prato e molho da casa.",
price: 24.90,
image: "https://images.unsplash.com/photo-1550547660-d9450f859349"
},

{ 
id: 2,
name: "Burger Cheddar Bacon",
description: "Carne (160g), cheddar cremoso, bacon crocante e cebola caramelizada.",
price: 32.90,
image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
},

{ 
id: 3,
name: "Veggie Burger",
description: "Hambúrguer de grão-de-bico, alface, tomate, queijo e maionese vegana.",
price: 29.90,
image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086"
},

{ 
id: 4,
name: "Batata Frita",
description: "Porção individual crocante com sal e alecrim.",
price: 14.50,
image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877"
},

{ 
id: 5,
name: "Refrigerante Lata",
description: "Cola ou Guaraná (350ml).",
price: 6.00,
image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13"
}
];

let cart = {};

function loadStorage(){
const saved = localStorage.getItem('burger_cart');
if(saved){
cart = JSON.parse(saved);
updateUI();
}
}

function saveStorage(){
localStorage.setItem('burger_cart',JSON.stringify(cart));
}

const productListEl = document.getElementById('product-list');
const totalAmountEl = document.getElementById('total-amount');
const btnWhatsAppEl = document.getElementById('btn-whatsapp');
const btnClearEl = document.getElementById('btn-clear');

const formatter = new Intl.NumberFormat('pt-BR',{
style:'currency',
currency:'BRL'
});

function initProducts(){

productListEl.innerHTML = products.map(product => `

<article class="product-card" id="card-${product.id}">

<img src="${product.image}" alt="${product.name}" class="product-image">

<div class="product-info">

<h3 class="product-name">${product.name}</h3>

<p class="product-description">${product.description}</p>

<span class="product-price">${formatter.format(product.price)}</span>

</div>

<div class="product-controls">

<span class="product-price-subtotal" id="subtotal-${product.id}">
Sub: R$ 0,00
</span>

<div class="qty-wrapper">

<button onclick="changeQty(${product.id},-1)" class="btn-qty">-</button>

<span class="qty-value" id="qty-${product.id}">0</span>

<button onclick="changeQty(${product.id},1)" class="btn-qty">+</button>

</div>

</div>

</article>

`).join('');

loadStorage();

}

window.changeQty = function(id,delta){

const currentQty = cart[id] || 0;
const newQty = Math.max(0,currentQty + delta);

if(newQty === 0){
delete cart[id];
}else{
cart[id] = newQty;
}

saveStorage();
updateUI();

};

function updateUI(){

let totalGeneral = 0;
let totalItems = 0;

products.forEach(product=>{

const qty = cart[product.id] || 0;
const subtotal = qty * product.price;

totalGeneral += subtotal;
totalItems += qty;

const qtyEl = document.getElementById(`qty-${product.id}`);
const subtotalEl = document.getElementById(`subtotal-${product.id}`);

if(qtyEl) qtyEl.innerText = qty;
if(subtotalEl) subtotalEl.innerText = `Sub: ${formatter.format(subtotal)}`;

});

totalAmountEl.innerText = formatter.format(totalGeneral);

if(totalItems > 0){

btnWhatsAppEl.classList.remove('disabled');
btnWhatsAppEl.innerText = `Pedir pelo WhatsApp (${totalItems})`;

generateWhatsAppLink(totalGeneral);

}else{

btnWhatsAppEl.classList.add('disabled');
btnWhatsAppEl.innerText = "Selecione ao menos 1 item";
btnWhatsAppEl.href = "#";

}

}

function generateWhatsAppLink(total){

let message = "*🍔 MEU PEDIDO - BAIRRO'S BURGER*\n\n";

products.forEach(p=>{

if(cart[p.id]){

message += `• *${cart[p.id]}x* ${p.name} (_${formatter.format(p.price * cart[p.id])}_)\n`;

}

});

message += `\n💰 *TOTAL: ${formatter.format(total)}*`;
message += `\n\n🕒 Tempo estimado: 30-45 min`;
message += `\n📍 Endereço de entrega: (Informe aqui)`;

const encodedMessage = encodeURIComponent(message);

btnWhatsAppEl.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

}

btnClearEl.addEventListener('click',()=>{

if(confirm("Deseja realmente limpar seu pedido?")){

cart = {};
saveStorage();
updateUI();

}

});

initProducts();