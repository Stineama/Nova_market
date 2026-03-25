const cartItemsContainer = document.getElementById("cartItems");
const emptyCart = document.getElementById("emptyCart");
const subtotalEl = document.getElementById("subtotal");
const shippingEl = document.getElementById("shipping");
const totalEl = document.getElementById("total");
const checkoutForm = document.getElementById("checkoutForm");
const SHIPPING_FEE = 10;
function removeFromCart(id){ saveCart(getCart().filter((item) => item.id !== id)); renderCart(); updateCounts(); showToast("Item removed from cart."); }
function changeQuantity(id, action){
  const cart = getCart();
  const item = cart.find((p) => p.id === id);
  if(!item) return;
  const product = getProductById(id);
  if(action === "increase"){ if(item.quantity < product.stock) item.quantity += 1; else return showToast(`Only ${product.stock} item(s) available in stock.`, "error"); }
  if(action === "decrease"){ item.quantity -= 1; if(item.quantity <= 0) return removeFromCart(id); }
  saveCart(cart); renderCart(); updateCounts();
}
function renderCart(){
  const cart = getCart();
  if(cart.length === 0){ cartItemsContainer.innerHTML = ""; emptyCart.classList.remove("hidden"); subtotalEl.textContent = "$0.00"; totalEl.textContent = "$0.00"; return; }
  emptyCart.classList.add("hidden");
  cartItemsContainer.innerHTML = cart.map((item) => `<article class="reveal overflow-hidden rounded-[1.75rem] bg-white shadow-soft ring-1 ring-slate-200"><div class="grid gap-4 p-4 sm:grid-cols-[120px_1fr_auto] sm:items-center"><a href="product.html?id=${item.id}" class="overflow-hidden rounded-2xl bg-slate-100"><img src="${item.image}" alt="${item.name}" loading="lazy" class="h-28 w-full object-cover sm:h-28 sm:w-28"/></a><div><a href="product.html?id=${item.id}" class="text-base font-semibold hover:text-slate-600">${item.name}</a><p class="mt-2 text-sm font-bold">${formatPrice(item.price)}</p><div class="mt-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2"><button onclick="changeQuantity(${item.id}, 'decrease')" class="h-8 w-8 rounded-full bg-white text-sm font-bold shadow-sm ring-1 ring-slate-200">-</button><span class="min-w-[24px] text-center text-sm font-semibold">${item.quantity}</span><button onclick="changeQuantity(${item.id}, 'increase')" class="h-8 w-8 rounded-full bg-white text-sm font-bold shadow-sm ring-1 ring-slate-200">+</button></div></div><div class="flex flex-col items-start gap-3 sm:items-end"><p class="text-sm font-bold">${formatPrice(item.price * item.quantity)}</p><button onclick="removeFromCart(${item.id})" class="text-sm font-medium text-rose-500">Remove</button></div></div></article>`).join("");
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  subtotalEl.textContent = formatPrice(subtotal);
  shippingEl.textContent = formatPrice(SHIPPING_FEE);
  totalEl.textContent = formatPrice(subtotal + SHIPPING_FEE);
  mountRevealAnimations();
}
checkoutForm.addEventListener("submit", (e) => { e.preventDefault(); if(getCart().length === 0) return showToast("Your cart is empty.", "error"); showToast("Checkout submitted successfully.", "success"); });
renderCart();
mountCommonUi();
