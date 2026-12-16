const folderName = "smartphones";
const params = new URLSearchParams(document.location.search);
const productId = Number(params.get("id"));

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  const p = data.products.find(p => p.id === productId);
  const main = document.querySelector("main") || document.body;

  if (!p) {
    main.innerHTML = '<p>Produit introuvable. <a href="index.html">Retour</a></p>';
    return;
  }

  const img = src => (src.startsWith("http") || src.startsWith("data/")) ? src : `data/${folderName}/${src.replace(/^\.?\//, "")}`;
  const images = p.images && p.images.length ? p.images : [p.thumbnail];
  document.title = p.title;

  main.innerHTML = `
    <a href="index.html">← Retour à la boutique</a>
    <h1>${p.title}</h1>
    <p>${p.brand ?? ""}</p>
    <div>${images.map(i => `<img src="${img(i)}" alt="${p.title}" style="max-width:200px;margin:4px">`).join("")}</div>
    <p>${p.description}</p>
    <p>⭐ ${Number(p.rating).toLocaleString("fr-FR")} — ${p.stock} en stock</p>
    <p><strong>${Number(p.price).toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}</strong></p>
  `;
});
(() => {
  const PAGE_PRODUIT = "produit.html"; // mettez le vrai nom de votre page produit

  fetch("data/smartphones/products.json")
    .then(res => res.json())
    .then(data => {
      document.addEventListener("click", e => {
        if (e.target.closest("a, button, input, select, label")) return;

        let el = e.target;
        while (el && el !== document.body) {
          const textes = [...el.querySelectorAll("*")].map(x => x.textContent.trim());
          const trouves = data.products.filter(p => textes.includes(p.title));

          if (trouves.length === 1) {
            window.location.href = `${PAGE_PRODUIT}?id=${trouves[0].id}`;
            return;
          }
          if (trouves.length > 1) return;
          el = el.parentElement;
        }
      });
    });
})();