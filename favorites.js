
const folderName = "smartphones";

let products = [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const container = document.querySelector("#productsContainer");

// Format du prix
const fmtPrice = n => Number(n).toLocaleString("fr-FR", {
  style: "currency",
  currency: "EUR"
});

// Chemin des images
function imagePath(p) {
  const t = p.thumbnail || "";
  if (t.startsWith("http") || t.startsWith("data/")) return t;
  return `data/${folderName}/${t.replace(/^\.?\//, "")}`;
}

// Création d'une carte produit
function createProductCard(product) {
  return `
    <article class="product-card is-favorite" data-id="${product.id}">
      <div class="product-image">
        <a href="product.html?id=${product.id}">
          <img src="${imagePath(product)}" alt="${product.title}">
        </a>

        <div class="favorite-button-wrapper">
          <button class="favorite-button" type="button" aria-label="Retirer ${product.title} des favoris">
            <i class="fa-regular fa-heart hidden"></i>
            <i class="fa-solid fa-heart"></i>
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
          <span class="product-rating">
            <i class="fa-solid fa-star"></i>
            ${Number(product.rating).toFixed(2)}
          </span>

          <span class="product-stock">${product.stock} en stock</span>
        </div>

        <p class="product-price">${fmtPrice(product.price)}</p>
      </div>
    </article>
  `;
}

// Afficher les favoris
function displayFavorites() {
  const favoriteProducts = products.filter(product =>
    favorites.includes(Number(product.id))
  );

  container.innerHTML = favoriteProducts.length
    ? favoriteProducts.map(createProductCard).join("")
    : "<p>Tu n'as pas encore ajouté de produits aux favoris.</p>";
}

// Retirer un produit des favoris
container.addEventListener("click", e => {
  const button = e.target.closest(".favorite-button");
  if (!button) return;

  const card = button.closest(".product-card");
  const id = Number(card.dataset.id);

  favorites = favorites.filter(f => Number(f) !== id);

  localStorage.setItem("favorites", JSON.stringify(favorites));

  displayFavorites();
});

// Charger les produits JSON
fetch(`data/${folderName}/products.json`)
  .then(res => res.json())
  .then(data => {
    products = data.products;
    displayFavorites();
  })
  .catch(error => {
    console.error("Erreur de chargement :", error);
    container.innerHTML = "<p>Impossible de charger les produits.</p>";
  });
