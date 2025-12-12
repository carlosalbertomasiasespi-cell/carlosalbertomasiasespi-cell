// ====== ELEMENTOS ======
const minusBtn = document.getElementById("minus");
const plusBtn = document.getElementById("plus");
const qtyText = document.getElementById("qty");
const priceText = document.getElementById("price");
const addCartBtn = document.querySelector(".add-cart");
const cartBtn = document.getElementById("cart-btn");
const cartCount = document.getElementById("cart-count");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("close-cart");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mainNav = document.getElementById("main-nav");
const searchInput = document.getElementById("search");

let quantity = 1;
const unitPrice = 31;
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ====== FUNCIONES ======
function updatePrice() {
  priceText.textContent = "$" + (quantity * unitPrice);
}

function renderCart() {
  cartItemsEl.innerHTML = '';
  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p>Tu carrito está vacío.</p>';
    cartTotalEl.textContent = '$0';
    cartCount.textContent = '0';
    return;
  }

  let total = 0;
  cart.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'cart-row';
    div.style.display = 'flex';
    div.style.justifyContent = 'space-between';
    div.style.padding = '6px 0';
    div.innerHTML = `${item.title} x ${item.qty} <strong>$${item.qty * item.price}</strong> <button data-idx="${idx}" class="remove-item">Eliminar</button>`;
    cartItemsEl.appendChild(div);
    total += item.qty * item.price;
  });

  cartTotalEl.textContent = '$' + total;
  cartCount.textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// ====== EVENTOS - CANTIDAD ======
minusBtn.addEventListener("click", () => {
  if (quantity > 1) {
    quantity--;
    qtyText.textContent = quantity;
    updatePrice();
  }
});

plusBtn.addEventListener("click", () => {
  quantity++;
  qtyText.textContent = quantity;
  updatePrice();
});

// ====== AGREGAR AL CARRITO ======
addCartBtn.addEventListener("click", () => {
  const item = { id: 'registro-persona-natural', title: 'Registro Persona Natural', qty: quantity, price: unitPrice };
  const exists = cart.find(i => i.id === item.id);
  if (exists) {
    exists.qty += quantity;
  } else cart.push(item);

  saveCart();
  renderCart();
  showToast(`Agregaste ${quantity} servicio(s).`);
});

// ====== MOSTRAR CARRITO ======
cartBtn.addEventListener('click', () => {
  cartModal.setAttribute('aria-hidden', 'false');
  renderCart();
});

closeCart.addEventListener('click', () => {
  cartModal.setAttribute('aria-hidden', 'true');
});

// ====== ELIMINAR ITEM ======
cartItemsEl.addEventListener('click', (e) => {
  if (e.target.classList.contains('remove-item')){
    const idx = parseInt(e.target.dataset.idx,10);
    cart.splice(idx,1);
    saveCart();
    renderCart();
  }
});

// ====== CHECKOUT (SIMULADO) ======
const checkout = document.getElementById('checkout');
checkout.addEventListener('click', () => {
  if (cart.length === 0) { alert('No hay items en el carrito'); return; }
  alert('Simulación de pago: Gracias por su compra.');
  cart = [];
  saveCart();
  renderCart();
  cartModal.setAttribute('aria-hidden','true');
});

// ====== MOBILE MENU ======
mobileMenuBtn.addEventListener('click', () => {
  if (mainNav.style.display === 'flex') mainNav.style.display = 'none';
  else mainNav.style.display = 'flex';
});

// ====== BUSCADOR SIMPLE (FILTRO DE TARJETAS) ======
const cards = document.querySelectorAll('.card');
searchInput.addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase();
  cards.forEach(c => {
    const title = c.dataset.title.toLowerCase();
    c.style.display = title.includes(q) ? 'block' : 'none';
  });
});

// ====== TOASTS ======
function showToast(msg){
  const t = document.createElement('div');
  t.textContent = msg;
  t.style.position = 'fixed';
  t.style.right = '18px';
  t.style.bottom = '18px';
  t.style.background = 'rgba(10,20,60,0.95)';
  t.style.color = '#fff';
  t.style.padding = '10px 14px';
  t.style.borderRadius = '8px';
  t.style.zIndex = 80;
  document.body.appendChild(t);
  setTimeout(()=> t.remove(),2000);
}

// ====== INICIALIZAR ======
updatePrice();
renderCart();

// accesibilidad: cerrar modal con ESC
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') cartModal.setAttribute('aria-hidden','true'); });
