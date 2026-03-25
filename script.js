const productGrid = document.getElementById("productGrid");
const resultCount = document.getElementById("resultCount");
const searchInput = document.getElementById("searchInput");
const mobileSearchInput = document.getElementById("mobileSearchInput");
window.currentProducts = products;

function createProductCard(product){
  const fav = isFavourite(product.id);
  const out = product.stock === 0;
  const badgeClass = out ? "bg-rose-500 text-white" : "bg-teal-50 text-teal-700";
  return `<article class="reveal group overflow-hidden rounded-[1.75rem] bg-white shadow-soft ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
    <div class="relative aspect-square overflow-hidden bg-slate-100">
      <a href="product.html?id=${product.id}" class="block h-full"><img src="${product.image}" alt="${product.name}" loading="lazy" class="h-full w-full object-cover transition duration-300 group-hover:scale-105 ${out ? 'opacity-60' : ''}"/></a>
      <span class="absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${badgeClass}">${out ? 'Out of Stock' : product.badge}</span>
      <button onclick="toggleFavourite(${product.id})" class="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg shadow">${fav ? '❤️' : '🤍'}</button>
    </div>
    <div class="p-4">
      <a href="product.html?id=${product.id}" class="line-clamp-2 text-sm font-semibold hover:text-slate-600 sm:text-base">${product.name}</a>
      <div class="mt-2 flex items-center gap-2"><span class="text-sm text-amber-500">${renderStars(product.rating)}</span><span class="text-xs text-slate-500">${product.rating}</span></div>
      <div class="mt-2 flex items-center justify-between text-xs text-slate-500"><span>${product.category}</span><span>${out ? 'Unavailable' : `${product.stock} left`}</span></div>
      <div class="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <span class="text-sm font-bold sm:text-base">${formatPrice(product.price)}</span>
        <button onclick="addToCart(${product.id})" class="w-full rounded-full px-4 py-2 text-xs font-semibold text-white sm:w-auto sm:text-sm ${out ? 'cursor-not-allowed bg-slate-300' : 'bg-slate-900 hover:bg-teal-700'}" ${out ? 'disabled' : ''}>${out ? 'Unavailable' : 'Add'}</button>
      </div>
    </div>
  </article>`;
}

function renderProducts(list){
  window.currentProducts = list;
  if(list.length === 0){
    productGrid.innerHTML = `<div class="col-span-full rounded-[1.75rem] bg-white p-12 text-center shadow-soft ring-1 ring-slate-200 reveal"><h3 class="text-lg font-semibold">No products found</h3><p class="mt-2 text-sm text-slate-500">Try another search or category.</p></div>`;
    resultCount.textContent = "0 products";
    mountRevealAnimations();
    return;
  }
  productGrid.innerHTML = list.map(createProductCard).join("");
  resultCount.textContent = `${list.length} product${list.length !== 1 ? 's' : ''}`;
  mountRevealAnimations();
}

function filterProducts(term){
  const filtered = products.filter((p) => p.name.toLowerCase().includes(term.toLowerCase()) || p.category.toLowerCase().includes(term.toLowerCase()));
  renderProducts(filtered);
}

function filterByCategory(cat){
  document.querySelectorAll(".category-btn,.drawer-category").forEach((btn) => {
    btn.classList.remove("bg-teal-600","text-white");
    if(btn.dataset.category === cat) btn.classList.add("bg-teal-600","text-white");
  });
  if(cat === "all") renderProducts(products);
  else renderProducts(products.filter((p) => p.category.toLowerCase() === cat.toLowerCase()));
  const section = document.getElementById("products");
  if(section) section.scrollIntoView({ behavior: "smooth", block: "start" });
}

if(searchInput){
  searchInput.addEventListener("input", (e) => {
    if(mobileSearchInput) mobileSearchInput.value = e.target.value;
    filterProducts(e.target.value);
  });
}
if(mobileSearchInput){
  mobileSearchInput.addEventListener("input", (e) => {
    if(searchInput) searchInput.value = e.target.value;
    filterProducts(e.target.value);
  });
}
document.addEventListener("click", (e) => {
  const t = e.target.closest(".category-btn,.drawer-category");
  if(!t) return;
  filterByCategory(t.dataset.category);
});

let heroIndex = 0;
const heroSlider = document.getElementById("heroSlider");
function runHeroSlider(){
  if(!heroSlider) return;
  const slides = heroSlider.children.length;
  setInterval(() => {
    heroIndex = (heroIndex + 1) % slides;
    heroSlider.style.transform = `translateX(-${heroIndex * 100}%)`;
  }, 5200);
}

renderProducts(products);
runHeroSlider();
mountCommonUi({ backToTop: true });
