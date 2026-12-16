const folderName = "smartphones";
let products = [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const container = document.querySelector("#productsContainer");
const controls = document.querySelector(".controls");

// Trouve le bon chemin d'une image
function imagePath(src) {
  if (src.startsWith("http") || src.startsWith("data/")) return src;
  return `data/${folderName}/${src.replace(/^\.?\//, "")}`;
}

// 199.99 devient "199,99 €"
function formatPrice(price) {
  return price.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
}

// Fabrique le HTML d'une carte
function createProductCard(product) {
  const favoriteClass = favorites.includes(product.id) ? "is-favorite" : "";
  const link = `product.html?id=${product.id}`;

  return `
    <article class="product-card ${favoriteClass}" data-id="${product.id}">
      <div class="product-image">
        <a href="${link}">
          <img src="${imagePath(product.thumbnail)}" alt="${product.title}">
        </a>
        <div class="favorite-button-wrapper hidden">
          <button class="favorite-button" type="button" aria-label="Ajouter ${product.title} aux favoris">
            <i class="fa-regular fa-heart" aria-hidden="true"></i>
            <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
          </button>
        </div>
      </div>
      <a href="${link}">
        <div class="product-info">
          <p class="product-brand">${product.brand}</p>
          <h3>${product.title}</h3>
          <p class="product-description">${product.description}</p>
          <div class="product-meta flex align-center space-between">
            <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${product.rating.toLocaleString("fr-FR")}</span>
            <span class="product-stock">${product.stock} en stock</span>
          </div>
          <p class="product-price">${formatPrice(product.price)}</p>
        </div>
      </a>
    </article>
  `;
}

// Affiche une liste de produits
function displayProducts(list) {
  if (list.length === 0) {
    container.innerHTML = "<p>Aucun produit trouvé.</p>";
  } else {
    container.innerHTML = list.map(createProductCard).join("");
  }
}

// Clic sur un cœur
container.addEventListener("click", (event) => {
  const button = event.target.closest(".favorite-button");
  if (!button) return;

  const card = button.closest(".product-card");
  const id = Number(card.dataset.id);
  card.classList.toggle("is-favorite");

  if (favorites.includes(id)) {
    favorites = favorites.filter((favoriteId) => favoriteId !== id);
  } else {
    favorites.push(id);
  }
  localStorage.setItem("favorites", JSON.stringify(favorites));
  console.log("Mes favoris :", favorites);
});

// Crée la barre de tri et de filtres
function createControls() {
  const brands = [...new Set(products.map((p) => p.brand))];
  const highestPrice = Math.ceil(Math.max(...products.map((p) => p.price)));

  controls.innerHTML = `
    <div class="control-group">
      <label for="sort">Trier les produits</label>
      <select id="sort">
        <option value="">Choisir un ordre</option>
        <option value="price-up">Prix croissant</option>
        <option value="price-down">Prix décroissant</option>
        <option value="rating-up">Note croissante</option>
        <option value="rating-down">Note décroissante</option>
        <option value="name">Nom (A-Z)</option>
      </select>
    </div>

    <div class="control-group">
      <label>Filtrer par marque</label>
      <div class="brand-options flex flex-wrap">
        <label><input type="radio" name="brand" value="" checked> Toutes</label>
        ${brands.map((b) => `<label><input type="radio" name="brand" value="${b}"> ${b}</label>`).join("")}
      </div>
    </div>

    <div class="control-group">
      <label for="maxPrice">Prix maximum <span class="control-hint" id="priceText">(${highestPrice} €)</span></label>
      <input type="range" id="maxPrice" min="0" max="${highestPrice}" value="${highestPrice}">
    </div>

    <div class="control-group">
      <label for="search">Rechercher un produit</label>
      <div class="search-fields flex">
        <input type="search" id="search" placeholder="Ex. iPhone">
        <button class="button button-primary" type="button">Rechercher</button>
      </div>
    </div>
  `;

  controls.classList.remove("hidden");
  controls.addEventListener("input", updateProducts);
  controls.querySelector("button").addEventListener("click", updateProducts);
}

// Applique les filtres puis le tri
function updateProducts() {
  const search = document.querySelector("#search").value.toLowerCase().trim();
  const brand = document.querySelector('input[name="brand"]:checked').value;
  const maxPrice = Number(document.querySelector("#maxPrice").value);
  const sort = document.querySelector("#sort").value;
  document.querySelector("#priceText").textContent = `(${maxPrice} €)`;

  const list = products.filter((p) =>
    p.title.toLowerCase().includes(search) &&
    (brand === "" || p.brand === brand) &&
    p.price <= maxPrice
  );

  if (sort === "price-up") list.sort((a, b) => a.price - b.price);
  if (sort === "price-down") list.sort((a, b) => b.price - a.price);
  if (sort === "rating-up") list.sort((a, b) => a.rating - b.rating);
  if (sort === "rating-down") list.sort((a, b) => b.rating - a.rating);
  if (sort === "name") list.sort((a, b) => a.title.localeCompare(b.title));

  displayProducts(list);
}

// Chargement des données
fetch(`data/${folderName}/products.json`)
  .then((res) => res.json())
  .then((data) => {
    products = data.products;
    createControls();
    displayProducts(products);
    console.log("Mes favoris :", favorites);
  });