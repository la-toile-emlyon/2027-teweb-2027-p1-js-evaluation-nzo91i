const folderName = "smartphones";
const container = document.querySelector("#productsContainer");
const controls = document.querySelector(".controls");
let products = [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let marque = "";
function createProductCard(p) {
  const image = p.thumbnail.startsWith("data/") ? p.thumbnail : `data/${folderName}/${p.thumbnail}`;
  return `
    <article class="product-card ${favorites.includes(p.id) ? "is-favorite" : ""}" data-id="${p.id}">
      <div class="product-image">
        <img src="${image}" alt="${p.title}">
        <div class="favorite-button-wrapper hidden">
          <button class="favorite-button" type="button" aria-label="Ajouter ${p.title} aux favoris">
            <i class="fa-regular fa-heart"></i>
            <i class="fa-solid fa-heart hidden"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-brand">${p.brand}</p>
        <h3>${p.title}</h3>
        <p class="product-description">${p.description}</p>
        <div class="product-meta flex align-center space-between">
          <span class="product-rating"><i class="fa-solid fa-star"></i> ${p.rating.toLocaleString("fr-FR")}</span>
          <span class="product-stock">${p.stock} en stock</span>
        </div>
        <p class="product-price">${p.price.toLocaleString("fr-FR")} €</p>
      </div>
    </article>`;
}
function afficher(liste) {
  container.innerHTML = liste.map(createProductCard).join("");
}
function filtrer() {
  const recherche = controls.querySelector("input[type=text], input[type=search]");
  const prix = controls.querySelector("input[type=range]");
  const tri = controls.querySelector("select").selectedOptions[0].text.toLowerCase();

  const liste = products.filter(p =>
    p.title.toLowerCase().includes(recherche.value.toLowerCase()) &&
    p.price <= Number(prix.value) &&
    p.brand.toLowerCase().includes(marque));

  if (tri.includes("prix")) liste.sort((a, b) => a.price - b.price);
  if (tri.includes("note")) liste.sort((a, b) => a.rating - b.rating);
  if (tri.includes("a-z") || tri.includes("alpha")) liste.sort((a, b) => a.title.localeCompare(b.title));
  if (tri.includes("décroissant")) liste.reverse();

  afficher(liste);
}

container.addEventListener("click", e => {
  const carte = e.target.closest(".product-card");
  if (!carte) return;
  const id = Number(carte.dataset.id);

  if (e.target.closest(".favorite-button")) {
    carte.classList.toggle("is-favorite");
    favorites = favorites.includes(id) ? favorites.filter(f => f !== id) : [...favorites, id];
    localStorage.setItem("favorites", JSON.stringify(favorites));
  } else {
    location.href = `product.html?id=${id}`;
  }
});

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  products = data.products;
  afficher(products);

  controls.classList.remove("hidden");
  controls.addEventListener("input", filtrer);
  controls.addEventListener("click", e => { if (e.target.closest("button")) filtrer(); });
  controls.addEventListener("submit", e => e.preventDefault());
  controls.querySelectorAll("input[type=radio]").forEach(radio => {
    radio.addEventListener("click", () => {
      const nom = (radio.labels[0] || radio.parentElement).textContent.trim().toLowerCase();
      marque = marque === nom ? "" : nom;
      radio.checked = marque !== "";
      filtrer();
    });
  });
});