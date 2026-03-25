const favouritesGrid = document.getElementById("favouritesGrid");
const emptyFavourites = document.getElementById("emptyFavourites");
function renderFavouritesPage(){
  const favourites = getFavourites();
  if(favourites.length === 0){ favouritesGrid.innerHTML = ""; emptyFavourites.classList.remove("hidden"); return; }
  emptyFavourites.classList.add("hidden");
  favouritesGrid.innerHTML = favourites.map((product) => {
    const out = product.stock === 0;
    return `<article class="reveal group overflow-hidden rounded-[1.75rem] bg-white shadow-soft ring-1 ring-slate-200"><div class="relative aspect-square overflow-hidden bg-slate-100"><a href="product.html?id=${product.id}" class="block h-full"><img src="${product.image}" alt="${product.name}" loading="lazy" class="h-full w-full object-cover ${out ? 'opacity-60' : ''}"/></a><button onclick="toggleFavourite(${product.id})" class="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg shadow">❤️</button></div><div class="p-4"><a href="product.html?id=${product.id}" class="line-clamp-2 text-sm font-semibold hover:text-slate-600 sm:text-base">${product.name}</a><div class="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"><span class="text-sm font-bold sm:text-base">${formatPrice(product.price)}</span><button onclick="addToCart(${product.id})" class="w-full rounded-full px-4 py-2 text-xs font-semibold text-white sm:w-auto sm:text-sm ${out ? 'cursor-not-allowed bg-slate-300' : 'bg-slate-900 hover:bg-teal-700'}" ${out ? 'disabled' : ''}>${out ? 'Unavailable' : 'Move to Cart'}</button></div></div></article>`;
  }).join("");
  mountRevealAnimations();
}
renderFavouritesPage();
mountCommonUi();
