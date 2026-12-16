
const folderName = "smartphones";
let products = [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const container = document.querySelector("#productsContainer");
const controls = document.querySelector(".controls");

// Prix et notes
const fmtPrice = n => Number(n).toLocaleString("fr-FR", {
  style: "currency",
  currency: "EUR"
});

const fmtRating = n => Number(n).toLocaleString("fr-FR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

// Images
function imagePath(p) {
  const t = p.thumbnail || "";
  if (t.startsWith("http") || t.startsWith("data/")) return t;
  return `data/${folderName}/${t.replace(/^\.?\//, "")}`;
}

// Favoris
function saveFavorites() {
  localStorage.setItem("favorites", JSON.stringify(favorites));

  const count = document.querySelector("#favorites-count");
  if (count) count.textContent = favorites.length;
}

// Carte produit
function createProductCard(product) {
  const isFav = favorites.includes(product.id);

  return `
    <article class="product-card${isFav ? " is-favorite" : ""}" data-id="${product.id}">
      <div class="product-image">
        <a href="product.html?id=${product.id}">
          <img src="${imagePath(product)}" alt="${product.title}">
        </a>

        <div class="favorite-button-wrapper hidden">
          <button class="favorite-button" type="button">
            <i class="fa-regular fa-heart"></i>
            <i class="fa-solid fa-heart hidden"></i>
          </button>
        </div>
      </div>

      <div class="product-info">
        <p class="product-brand">${product.brand ?? ""}</p>
        <h3>
          <a href="product.html?id=${product.id}" style="color:inherit;text-decoration:none">
            ${product.title}
          </a>
        </h3>

        <p class="product-description">${product.description}</p>

        <div class="product-meta flex align-center space-between">
          <span class="product-rating">⭐ ${fmtRating(product.rating)}</span>
          <span class="product-stock">${product.stock} en stock</span>
        </div>

        <p class="product-price">${fmtPrice(product.price)}</p>
      </div>
    </article>
  `;
}

// Afficher les produits
function displayProducts(list) {
  container.innerHTML = list.length
    ? list.map(createProductCard).join("")
    : "<p>Aucun produit trouvé.</p>";
}

// Gestion des favoris
container.addEventListener("click", e => {
  const button = e.target.closest(".favorite-button");
  if (!button) return;

  const card = button.closest(".product-card");
  const id = Number(card.dataset.id);

  favorites = favorites.includes(id)
    ? favorites.filter(f => Number(f) !== id)
    : [...favorites, id];

  saveFavorites();
  displayProducts(filteredProducts);
});

// Filtres
let filteredProducts = [];

function setupControls() {
  if (!controls) return;

  controls.classList.remove("hidden");

  const brands = [...new Set(products.map(p => p.brand).filter(Boolean))].sort();

  controls.innerHTML = `
    <input type="search" id="search" placeholder="Rechercher un produit">

    <select id="brand">
      <option value="">Toutes les marques</option>
      ${brands.map(b => `<option value="${b}">${b}</option>`).join("")}
    </select>

    <div class="price-filter">
      <label>
        Prix maximum :
        <strong id="priceValue">1000 €</strong>
      </label>
      <input type="range" id="maxPrice" min="0" max="2000" value="1000" step="10">
    </div>

    <select id="sort">
      <option value="">Tri par défaut</option>
      <option value="price-asc">Prix croissant</option>
      <option value="price-desc">Prix décroissant</option>
      <option value="rating-asc">Note croissante</option>
      <option value="rating-desc">Note décroissante</option>
      <option value="alpha">A-Z</option>
    </select>
  `;

  controls.querySelectorAll("select, input").forEach(el => {
    el.addEventListener("input", update);
    el.addEventListener("change", update);
  });
}

// Mettre à jour les produits
function update() {
  const search = document.querySelector("#search").value.trim().toLowerCase();
  const brand = document.querySelector("#brand").value;
  const maxPrice = Number(document.querySelector("#maxPrice").value);
  const sort = document.querySelector("#sort").value;

  document.querySelector("#priceValue").textContent = maxPrice + " €";

  let list = products.filter(p =>
    p.title.toLowerCase().includes(search) &&
    (!brand || p.brand === brand) &&
    p.price <= maxPrice
  );

  switch (sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating-asc":
      list.sort((a, b) => a.rating - b.rating);
      break;
    case "rating-desc":
      list.sort((a, b) => b.rating - a.rating);
      break;
    case "alpha":
      list.sort((a, b) => a.title.localeCompare(b.title, "fr"));
      break;
  }

  filteredProducts = list;
  displayProducts(list);
}

// Charger les produits
fetch(`data/${folderName}/products.json`)
  .then(res => res.json())
  .then(data => {
    products = data.products;
    filteredProducts = products;

    setupControls();
    displayProducts(products);
    saveFavorites();
  })
  .catch(error => console.error("Erreur :", error));