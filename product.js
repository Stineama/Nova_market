const productDetailsEl = document.getElementById("productDetails");
function renderProductDetails(){
  const params = new URLSearchParams(window.location.search);
  const product = getProductById(params.get("id"));
  if(!product){
    productDetailsEl.innerHTML = '<div class="rounded-[1.75rem] bg-white p-10 text-center shadow-soft ring-1 ring-slate-200"><h1 class="text-2xl font-bold">Product not found</h1></div>';
    return;
  }
  const fav = isFavourite(product.id);
  const out = product.stock === 0;
  productDetailsEl.innerHTML = `<div class="reveal"><a href="index.html" class="mb-6 inline-flex text-sm font-medium text-slate-500 hover:text-slate-800">← Back to Shop</a><div class="grid gap-8 overflow-hidden rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-slate-200 lg:grid-cols-[1.1fr_1fr] lg:p-8"><div class="overflow-hidden rounded-[1.5rem] bg-slate-100"><img src="${product.image}" alt="${product.name}" loading="lazy" class="h-full min-h-[340px] w-full object-cover ${out ? 'opacity-60' : ''}"/></div><div><div class="mb-3 flex flex-wrap items-center gap-3"><span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">${product.category}</span><span class="rounded-full px-3 py-1 text-xs font-semibold ${out ? 'bg-rose-500 text-white' : 'bg-emerald-50 text-emerald-700'}">${out ? 'Out of Stock' : `${product.stock} in stock`}</span></div><h1 class="text-3xl font-bold tracking-tight sm:text-4xl">${product.name}</h1><div class="mt-4 flex items-center gap-3"><span class="text-base text-amber-500">${renderStars(product.rating)}</span><span class="text-sm text-slate-500">${product.rating} rating</span></div><p class="mt-5 text-3xl font-bold">${formatPrice(product.price)}</p><p class="mt-5 max-w-xl text-base leading-7 text-slate-600">${product.description}</p><div class="mt-8 flex flex-wrap gap-3"><button onclick="addToCart(${product.id})" class="rounded-full px-6 py-3 text-sm font-semibold text-white ${out ? 'cursor-not-allowed bg-slate-300' : 'bg-slate-900 hover:bg-teal-700'}" ${out ? 'disabled' : ''}>${out ? 'Unavailable' : 'Add to Cart'}</button><button onclick="toggleFavourite(${product.id})" class="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold shadow-sm">${fav ? '❤️ Remove from Favourites' : '🤍 Add to Favourites'}</button></div></div></div></div>`;
  mountRevealAnimations();
}
renderProductDetails();
mountCommonUi();
