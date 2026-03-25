const WHATSAPP_NUMBER = "2348106318287";
const WHATSAPP_MESSAGE = "Hello, I need help with a product/order.";

function getCart(){ return JSON.parse(localStorage.getItem("cart")) || []; }
function saveCart(cart){ localStorage.setItem("cart", JSON.stringify(cart)); }
function getFavourites(){ return JSON.parse(localStorage.getItem("favourites")) || []; }
function saveFavourites(items){ localStorage.setItem("favourites", JSON.stringify(items)); }
function getUsers(){ return JSON.parse(localStorage.getItem("users")) || []; }
function saveUsers(users){ localStorage.setItem("users", JSON.stringify(users)); }
function getCurrentUser(){ return JSON.parse(localStorage.getItem("currentUser")) || null; }
function setCurrentUser(user){ localStorage.setItem("currentUser", JSON.stringify(user)); }
function clearCurrentUser(){ localStorage.removeItem("currentUser"); }

function formatPrice(value){ return "$" + Number(value).toFixed(2); }
function renderStars(rating){
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = "";
  for(let i=0;i<full;i++) stars += "★";
  if(half) stars += "☆";
  while(stars.length < 5) stars += "☆";
  return stars;
}
function getProductById(id){ return products.find((p) => p.id === Number(id)); }

function updateCounts(){
  const cartCount = getCart().reduce((sum, item) => sum + item.quantity, 0);
  const favCount = getFavourites().length;
  ["cartCount","cartCountMobile","cartCountMobileHeader"].forEach((id) => {
    const el = document.getElementById(id);
    if(el) el.textContent = cartCount;
  });
  ["favCount","favCountMobile"].forEach((id) => {
    const el = document.getElementById(id);
    if(el) el.textContent = favCount;
  });
  const navLogin = document.getElementById("navLogin");
  const navLogout = document.getElementById("navLogout");
  if(navLogin && navLogout){
    if(getCurrentUser()){
      navLogin.classList.add("hidden");
      navLogout.classList.remove("hidden");
    } else {
      navLogin.classList.remove("hidden");
      navLogout.classList.add("hidden");
    }
  }
}

function showToast(message, type="default"){
  let container = document.getElementById("toastContainer");
  if(!container){
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "fixed top-20 right-4 z-[9999] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3";
    document.body.appendChild(container);
  }
  const tones = {
    default: "bg-white text-slate-900 border-slate-200",
    success: "bg-emerald-50 text-emerald-800 border-emerald-200",
    error: "bg-rose-50 text-rose-800 border-rose-200"
  };
  const toast = document.createElement("div");
  toast.className = `rounded-2xl border px-4 py-3 shadow-xl transition ${tones[type] || tones.default}`;
  toast.innerHTML = `<div class="flex items-start justify-between gap-3"><p class="text-sm font-medium leading-6">${message}</p><button class="text-xs font-semibold opacity-70 hover:opacity-100">✕</button></div>`;
  toast.querySelector("button").onclick = () => toast.remove();
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("opacity-0","translate-x-2");
    setTimeout(() => toast.remove(), 250);
  }, 2200);
}

function addToCart(id){
  const product = getProductById(id);
  if(!product) return;
  if(product.stock === 0) return showToast(`${product.name} is out of stock.`, "error");
  const cart = getCart();
  const found = cart.find((item) => item.id === id);
  if(found){
    if(found.quantity >= product.stock) return showToast(`Only ${product.stock} item(s) available in stock.`, "error");
    found.quantity += 1;
  } else {
    cart.push({...product, quantity: 1});
  }
  saveCart(cart);
  updateCounts();
  showToast(`${product.name} added to cart.`, "success");
}

function toggleFavourite(id){
  const product = getProductById(id);
  if(!product) return;
  const favs = getFavourites();
  const found = favs.find((item) => item.id === id);
  if(found){
    saveFavourites(favs.filter((item) => item.id !== id));
    showToast(`${product.name} removed from favourites.`);
  } else {
    saveFavourites([...favs, product]);
    showToast(`${product.name} saved to favourites.`, "success");
  }
  updateCounts();
  if(typeof renderProducts === "function") renderProducts(window.currentProducts || products);
  if(typeof renderFavouritesPage === "function") renderFavouritesPage();
  if(typeof renderProductDetails === "function") renderProductDetails();
}

function isFavourite(id){ return getFavourites().some((item) => item.id === id); }

function mountWhatsAppButton(){
  if(document.getElementById("whatsappFab")) return;
  const link = document.createElement("a");
  link.id = "whatsappFab";
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className = "fixed bottom-5 right-5 z-[9998] inline-flex h-14 w-14 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg transition hover:scale-105 hover:bg-teal-700";
  link.innerHTML = '<span class="text-2xl">💬</span>';
  document.body.appendChild(link);
}

function mountBackToTop(){
  if(document.getElementById("backToTopBtn")) return;
  const button = document.createElement("button");
  button.id = "backToTopBtn";
  button.className = "fixed bottom-24 right-5 z-[9998] hidden rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-lg";
  button.textContent = "↑ Top";
  button.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  window.addEventListener("scroll", () => {
    if(window.scrollY > 500) button.classList.remove("hidden");
    else button.classList.add("hidden");
  });
  document.body.appendChild(button);
}

function mountRevealAnimations(){
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if(entry.isIntersecting){
        entry.target.classList.add("opacity-100","translate-y-0");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  document.querySelectorAll(".reveal").forEach((el) => {
    if(!el.classList.contains("opacity-0")){
      el.classList.add("opacity-0","translate-y-8","transition","duration-700");
    }
    observer.observe(el);
  });
}

function renderDrawerAuth(){
  const auth = document.getElementById("authSection");
  if(!auth) return;
  const user = getCurrentUser();
  if(user){
    auth.innerHTML = `<div class="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200"><p class="text-xs uppercase tracking-[0.14em] text-slate-500">Signed in as</p><p class="mt-1 text-sm font-semibold text-slate-800">${user.name}</p></div><div class="border-t border-slate-200 pt-4"><button onclick="logoutUser()" class="w-full rounded-full bg-slate-900 py-2.5 text-sm font-semibold text-white">Logout</button></div>`;
  } else {
    auth.innerHTML = `<div class="border-t border-slate-200 pt-4 space-y-3"><a href="login.html" class="block w-full rounded-full border border-slate-200 py-2.5 text-center text-sm font-semibold">Login</a><a href="signup.html" class="block w-full rounded-full bg-teal-600 py-2.5 text-center text-sm font-semibold text-white">Create Account</a></div>`;
  }
}

function mountDrawer(){
  const menuBtn = document.getElementById("menuBtn");
  const drawer = document.getElementById("drawer");
  const overlay = document.getElementById("overlay");
  const closeMenu = document.getElementById("closeMenu");
  if(!menuBtn || !drawer || !overlay || !closeMenu) return;

  function openMenu(){
    drawer.classList.remove("-translate-x-full");
    overlay.classList.remove("hidden");
    setTimeout(() => overlay.classList.add("opacity-100"), 10);
  }
  function closeMenuFn(){
    drawer.classList.add("-translate-x-full");
    overlay.classList.remove("opacity-100");
    setTimeout(() => overlay.classList.add("hidden"), 220);
  }

  menuBtn.onclick = openMenu;
  closeMenu.onclick = closeMenuFn;
  overlay.onclick = closeMenuFn;
  document.querySelectorAll("#drawer a").forEach((el) => el.addEventListener("click", closeMenuFn));
  renderDrawerAuth();
}

function mountMobileAutoHideNav(){
  const header = document.getElementById("siteHeader");
  if(!header) return;
  let lastY = window.scrollY;
  function handle(){
    if(window.innerWidth >= 768){
      header.classList.remove("-translate-y-full");
      return;
    }
    const currentY = window.scrollY;
    if(currentY <= 30){
      header.classList.remove("-translate-y-full");
      lastY = currentY;
      return;
    }
    if(currentY > lastY + 8) header.classList.add("-translate-y-full");
    else if(currentY < lastY - 8) header.classList.remove("-translate-y-full");
    lastY = currentY;
  }
  window.addEventListener("scroll", handle, { passive: true });
  window.addEventListener("resize", handle);
  handle();
}

function logoutUser(){
  clearCurrentUser();
  showToast("Logged out successfully.", "success");
  setTimeout(() => { window.location.href = "index.html"; }, 500);
}

function mountCommonUi(options = {}){
  updateCounts();
  mountDrawer();
  mountWhatsAppButton();
  mountMobileAutoHideNav();
  if(options.backToTop) mountBackToTop();
  mountRevealAnimations();
}
