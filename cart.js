let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.querySelector("#cartContainer");
const total = document.querySelector("#cartTotal");

function price(n) {
  return Number(n).toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR"
  });
}

function displayCart() {
  let totalPrice = 0;
  container.innerHTML = "";

  cart.forEach(item => {
    const product = products.find(p => Number(p.id) === Number(item.id));

    if (!product) return;

    totalPrice += product.price * item.quantity;

    container.innerHTML += `
      <article class="product-card">
        <img src="${product.thumbnail}" alt="${product.title}" style="width:150px">

        <div class="product-info">
          <h3>${product.title}</h3>
          <p>${price(product.price)}</p>

          <button onclick="changeQuantity(${product.id}, -1)">-</button>
          ${item.quantity}
          <button onclick="changeQuantity(${product.id}, 1)">+</button>

          <button onclick="removeProduct(${product.id})">Supprimer</button>
        </div>
      </article>
    `;
  });

  if (cart.length === 0) {
    container.innerHTML = "<p>Ton panier est vide.</p>";
  }

  total.textContent = "Total : " + price(totalPrice);
}

function changeQuantity(id, amount) {
  const item = cart.find(p => Number(p.id) === Number(id));

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeProduct(id);
    return;
  }

  saveCart();
}

function removeProduct(id) {
  cart = cart.filter(p => Number(p.id) !== Number(id));
  saveCart();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

fetch("data/smartphones/products.json")
  .then(res => res.json())
  .then(data => {
    products = data.products;
    displayCart();
  })
  .catch(error => {
    console.error(error);
    container.innerHTML = "<p>Erreur de chargement des produits.</p>";
  });