const folderName = "smartphones";
const params = new URLSearchParams(document.location.search);
const productId = Number(params.get("id"));
const main = document.querySelector("main");

function imagePath(src) {
  if (src.startsWith("http") || src.startsWith("data/")) return src;
  return `data/${folderName}/${src.replace(/^\.?\//, "")}`;
}

function createStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    const style = i <= Math.round(rating) ? "fa-solid" : "fa-regular";
    stars += `<i class="${style} fa-star" aria-hidden="true"></i>`;
  }
  return stars;
}

function displayProduct(p) {
  const images = p.images && p.images.length > 0 ? p.images : [p.thumbnail];
  const price = p.price.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
  document.title = `La Toile - ${p.title}`;

  main.innerHTML = `
    <nav class="product-breadcrumb">
      <ol>
        <li><a href="index.html">Accueil</a></li>
        <li><a href="index.html">Smartphones</a></li>
        <li>${p.title}</li>
      </ol>
    </nav>

    <div class="product-layout">
      <section class="product-gallery">
        <div class="product-main-image">
          <img id="mainImage" src="${imagePath(images[0])}" alt="${p.title}">
        </div>
        <div class="product-thumbnails">
          ${images.map((src) => `<img src="${imagePath(src)}" alt="${p.title}">`).join("")}
        </div>
      </section>

      <section class="product-summary">
        <p class="product-brand">${p.brand}</p>
        <h1>${p.title}</h1>
        <div class="product-rating">
          <span class="rating-stars">${createStars(p.rating)}</span>
          <span>${p.rating.toLocaleString("fr-FR")} / 5</span>
        </div>
        <p class="product-price">${price}</p>
        <p class="product-availability">${p.stock > 0 ? `En stock : ${p.stock} disponibles` : "Rupture de stock"}</p>
        <p class="product-short-description">${p.description}</p>

        <div class="product-purchase">
          <div class="product-quantity">
            <label for="quantity">Quantité</label>
            <input type="number" id="quantity" value="1" min="1" max="${p.stock}">
          </div>
          <button id="addCart" class="button button-primary product-add-button" type="button">
            <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i> Ajouter au panier
          </button>
        </div>
        <p class="product-reference">Référence produit : ${p.id}</p>
      </section>
    </div>
  `;

  // Clic sur une petite image : elle s'affiche en grand
  document.querySelectorAll(".product-thumbnails img").forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => {
      document.querySelector("#mainImage").src = thumbnail.src;
    });
  });

  // Ajout au panier
  const button = document.querySelector("#addCart");
  button.addEventListener("click", () => {
    const quantity = Number(document.querySelector("#quantity").value);
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const item = cart.find((i) => i.id === p.id);

    if (item) {
      item.quantity += quantity;
    } else {
      cart.push({ id: p.id, quantity: quantity });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    button.textContent = "Ajouté au panier ✓";
  });
}

fetch(`data/${folderName}/products.json`)
  .then((res) => res.json())
  .then((data) => {
    const product = data.products.find((p) => p.id === productId);
    if (product) {
      displayProduct(product);
    } else {
      main.innerHTML = '<p>Produit introuvable. <a href="index.html">Retour à la boutique</a></p>';
    }
  });