# Atelier : crée une boutique de smartphones

Nous allons mettre en place une boutique en ligne de smartphones, à partir d'une liste de produits contenue dans le fichier [products.json](./data/smartphones/products.json).

![Preview card simple](./preview/overview-top.png)

## Objectif

Vous allez devoir **prendre en main la structure de données**, et **créer dynamiquement les produits dans la page HTML**, en respectant une structure HTML fournie.
Ces produits seront ensuite enrichis d'un élément permettant de les **ajouter aux favoris**, avec un comportement interactif.
Enfin, vous pourrez _ajouter des fonctionnalités avancées de tri, filtrage et recherche._

## Code fourni

### HTML

La structure de la page est déjà présente dans [index.html](./index.html).

Un modèle de carte produit est déjà présent dans le HTML, sous forme de commentaire. Il vous servira de référence pour créer les cartes dynamiquement.


<details>
<summary>Modèle de carte produit</summary>

```html
<article class="product-card">
  <div class="product-image">
    <img src="data/smartphones/media/iphone-5s/thumbnail.webp" alt="iPhone 5s, vue de face">
    <div class="favorite-button-wrapper hidden">
      <button class="favorite-button" type="button" aria-label="Ajouter iPhone 5s aux favoris">
        <i class="fa-regular fa-heart" aria-hidden="true"></i>
        <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div class="product-info">
    <p class="product-brand">Apple</p>
    <h3>iPhone 5s</h3>
    <p class="product-description">L’iPhone 5s est un smartphone classique, réputé pour son format compact et ses fonctionnalités avancées à sa sortie. Bien qu’il s’agisse d’un modèle ancien, il offre toujours une expérience utilisateur fiable.</p>
    <div class="product-meta flex align-center space-between">
      <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> 2,83</span>
      <span class="product-stock">25 en stock</span>
    </div>
    <p class="product-price">199,99 €</p>
  </div>
</article>
```

</details>

### CSS
La feuille de style [style.css](./style.css) contient le style de la page et des cartes produits correspondant à la structure HTML fournie. Vous n'avez pas besoin de le modifier.

### JavaScript
Le code pour charger les données depuis le fichier JSON est déjà fourni dans [script.js](./script.js).
Vous travaillerez dans ce fichier sur un tableau `products`.

```js
const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;
  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
});
```
Le tableau `products` n'est disponible qu'après la réponse de `fetch`. Écris le code qui l'utilise dans le dernier `.then`, ou appelle depuis cet endroit une fonction qui l'utilise.

## Préparation

1. Acceptez l'assignment pour ajouter le projet à votre github.
2. Prenez connaissance de la structure de [index.html](./index.html) et lancez **Live Server**.
3. Observez la structure de données de [products.json](./data/smartphones/products.json)
4. Ouvrez la console du navigateur (`F12` ou `Ctrl + Shift + J`).
5. Explorez les données de `products` dans la console.
6. Commencez à coder dans `script.js`.

## Réalisation étape par étape

### 1. Créer et insérer une carte produit 
En Javascript, créer une carte produit basique avec les infos essentielles (image, nom, description).
  
![Preview card simple](./preview/card-simple.png)

Créez une fonction `createProductCard(product)` qui prend un objet `product` et retourne une chaîne HTML construite avec un gabarit littéral JavaScript (template literal, délimité par des accents graves). Utilisez l'interpolation `${...}` pour insérer les valeurs du produit correspondant à la structure ci-dessus :

```html
<article class="product-card">
  <div class="product-image">
    <img src="data/smartphones/media/iphone-5s/thumbnail.webp" alt="iPhone 5s, vue de face">
  </div>
  <div class="product-info">
    <h3>iPhone 5s</h3>
    <p class="product-description">L’iPhone 5s est un smartphone classique, réputé pour son format compact et ses fonctionnalités avancées à sa sortie. Bien qu’il s’agisse d’un modèle ancien, il offre toujours une expérience utilisateur fiable.</p>
  </div>
</article>
```

Utilisez `querySelector` pour sélectionner la section, et la propriété `innerHTML` pour insérer le contenu HTML.. 

```html
<section id="productsContainer" class="products flex flex-wrap" aria-label="Liste des smartphones">
  <!-- Les cartes produits seront ajoutées ici par JavaScript -->
</section>
```

### 2. Itérer pour ajouter tous les produits

Vous avez ajouté une carte pour un produit. Maintenant, il faut itérer sur tous les produits du tableau `products` et créer une carte pour chacun d'eux.

Utilisez une boucle `forEach` pour parcourir le tableau `products`, et pour chaque produit, appelez la fonction `createProductCard(product)` et insérez la carte dans la section `#productsContainer`.

Parcourez le tableau `products` pour créer une chaîne HTML par produit, puis affichez toutes les cartes dans `#productsContainer` avec `innerHTML`.

> Alternative : 
> Utilisez `map` pour parcourir le tableau `products` et créer une chaîne HTML pour chaque produit. Assemblez les chaînes avec `join("")`, puis affectez le résultat à `innerHTML` de la section `#productsContainer`.


![Preview card simple](./preview/card-iteration.png)


### 3.a Bouton ajouter aux favoris

Nous allons ajouter le bouton favoris sur l'image de chaque produit. Le bouton favoris est caché par défaut, mais il sera affiché lorsque l'utilisateur survolera la carte produit (ce comportement est géré par le CSS).
Voici le code HTML :

```html
<div class="favorite-button-wrapper hidden">
  <button class="favorite-button" type="button" aria-label="Ajouter iPhone 5s aux favoris">
    <i class="fa-regular fa-heart" aria-hidden="true"></i>
    <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
  </button>
</div>
```
![carte-produit avec bouton favoris](./preview/card-with-favorite-button.png)

Complétez, dans votre fonction `createProductCard(product)`, la carte produit avec un bouton permettant d'ajouter le produit aux favoris.

Ajoutez le balisage du bouton dans le gabarit littéral retourné par `createProductCard(product)`, à l'intérieur de la div `.product-image`. Personnalisez son libellé avec le titre du produit. Vous pouvez vous référer au modèle de carte produit fourni plus haut.


### 3.b Interaction pour le bouton favoris

A présent, nous souhaitons qu'un clic sur le bouton favoris change l'état du produit (favori ou non favori) et modifie l'affichage du bouton (coeur plein si favori ou coeur vide).

Pour cela, utilisez `addEventListener` pour **ajouter un écouteur d'événement `click` sur le bouton favoris** (qui porte la classe `favorite-button`).
Lorsque l'utilisateur clique sur le bouton, faites en sorte d'**ajouter ou de retirer la classe `is-favorite` sur la carte produit** (`article` portant la classe `product-card`).


C'est cette classe qui permettra de changer l'affichage du bouton favoris grâce au CSS.

```css
.product-card.is-favorite .favorite-button-wrapper {
  display: block;
  .fa-regular { display: none; }
  .fa-solid { display: block; }
}
```

L'ajout aux favoris permet d'afficher le coeur plein.
![carte-produit avec bouton favoris actif](./preview/is-favorite-icon.png)

Le retrait des favoris permet d'afficher le coeur vide.
![carte-produit avec bouton favoris actif](./preview/is-not-favorite-icon.png)


- Pour accéder à la carte produit depuis le bouton, vous pouvez vous référer à l'élément en cours de création, ou utiliser `closest(".product-card")` (voir la méthode [Element.closest()](https://developer.mozilla.org/fr/docs/Web/API/Element/closest)).
- Pour ajouter ou retirer la classe `is-favorite`, pensez à utiliser la méthode `toggle` de [Element.classList](https://developer.mozilla.org/fr/docs/Web/API/Element/classList).


### 4. Compléter les informations du produit

Nous avons mis en place une carte produit simplifiée, mais il nous manque encore certaines informations importantes : la marque, la note, le stock et le prix.
Complétez la carte produit avec ces informations, en respectant la structure HTML fournie dans le modèle de carte produit fourni dans [index.html](./index.html).

![Preview card complète](./preview/card-complete.png)

---

## Fonctionnalités avancées

A présent vous pouvez choisir quelles fonctionnalités avancées vous souhaitez implémenter pour enrichir votre boutique en ligne.

### Trier les produits

Dans [index.html](./index.html), une "barre de contrôle" est présente au-dessus de la liste des produits.
Vous pouvez la rendre visible en retirant la classe `hidden` de la section `controls`.
```html
<section class="controls hidden" aria-label="Filtres et recherche des produits">
```

![Preview barre de contrôle](./preview/products-controls.png)

Ici, vous pouvez effectuer un tri et / ou un filtrage des produits affichés dans la page.

- Tri par prix (croissant / décroissant)
- Tri par note (croissant / décroissant)
- Tri par ordre alphabétique (A-Z)
- Filtrage par marque (Apple, Samsung, Xiaomi, etc.)
- Filtrage par prix maximum (ex: moins de 200€)
- Recherche par nom de produit (ex: "iPhone")

Indices : 
- Pour détecter les changements dans les éléments de la barre de contrôle, vous pouvez utiliser l'événement `change` sur les éléments `<select>` et `<input>`.
- Pour trier un tableau d'objets, vous pouvez utiliser la méthode `sort()` de l'objet Array.
- Pour filtrer un tableau d'objets, vous pouvez utiliser la méthode `filter()` de l'objet Array.
- Pour rechercher une chaîne de caractères dans un tableau d'objets, vous pouvez utiliser la méthode `filter()` combinée à `includes()` ou `match()` sur les propriétés des objets.

### Créer une page individuelle pour chaque produit

A partir de la liste de produits, nous souhaitons pouvoir **accéder à une page individuelle pour chaque produit**, en cliquant sur l'image ou les infos du produit.

![Page produit](./preview/product-page.png)

Cette page utilisera les données du produit pour afficher les informations détaillées.

Pour cela, vous disposez d'un fichier [product.html](./product.html). Pour l'instant il affiche le premier produit.
Vous allez modifier le contenu avec les données de chaque produit, en fonction d'un paramètre d'URL que vous allez passer à la page.

Dans les liens vers les produits, vous allez devoir passer l'identifiant du produit dans l'URL, par exemple : `product.html?id=121` (la partie après le `?` est appelée _query string_).

Vous pourrez ensuite récupérer cet identifiant dans `product.html` pour afficher les informations du produit correspondant.

Créez un nouveau fichier .js `product.js` et ajoutez-le dans `product.html` avec un `<script src="product.js" defer></script>`.

Dans ce script, vous pourrez
- [ ] récupérer l'identifiant du produit dans l'URL
- [ ] utiliser cet identifiant pour trouver le produit correspondant dans le tableau `products` (après avoir chargé les données depuis le fichier JSON).
- [ ] remplacer les informations du produit dans la page HTML.

Pour récupérer l'identifiant du produit dans `product.js`, vous pouvez utiliser le code suivant :

```js
const params = new URLSearchParams(document.location.search)
const productId = params.get("id")
```

### Stocker les favoris dans un tableau

Lors de l'ajout d'un produit aux favoris, vous pouvez intégrer l'identifiant du produit dans un tableau js, dans une variable `favorites` en Javascript.
```js
let favorites = [];
```
Lorsque l'utilisateur clique sur le bouton favoris, vous pouvez ajouter ou retirer l'identifiant du produit dans ce tableau.
```js
const productId = product.id;
if (favorites.includes(productId)) {
  // retirer le produit des favoris
  favorites = favorites.filter(id => id !== productId);
} else {
  // ajouter le produit aux favoris
  favorites.push(productId);
}
```

Vous pouvez ensuite utiliser ce tableau pour afficher le nombre les produits favoris dans la page.
Vous pourrez par exemple ajouter un élément `<span id="favorites-count">0</span>` dans le header de la page, et mettre à jour son contenu avec le nombre de produits favoris.
Vous pouvez aussi afficher une liste des favoris.

### Stocker les favoris dans le navigateur (`localStorage`)

Pour que les favoris soient conservés même après un rechargement de la page, vous pouvez utiliser le `localStorage` du navigateur.

<details>
<summary>outils pour utiliser <code>localStorage</code></summary>

```js
/**
 * Rôle : Ajoute un élément dans le localStorage a la clé favorites
 * Paramètres : item (Object) - L'objet représentant l'élément à ajouter
 * Retour : Aucun 
 */
function addItem(item){
    const items = getItems();
    items.push(item);
    localStorage.setItem("favorites", JSON.stringify(items));
}

/**
 * Rôle : Récupère la liste des éléments stockés dans le localStorage a la clé favorites
 * Paramètres : Aucun
 * Retour :  Un tableau contenant les éléments stockés, ou un tableau vide
 */
function getItems(){
    return JSON.parse(localStorage.getItem("favorites")) || [];
}

/**
 * Rôle : Supprime du panier l'élément correspondant à l'identifiant fourni
 * Paramètres : id (Number) - L'identifiant de l'élément à supprimer
 * Retour : Aucun
 */
function removeItem(id) {
    const items = getItems();
    const newItems = items.filter(item => item.id !== id);
    localStorage.setItem("favorites", JSON.stringify(newItems));
}

/**
 * Rôle : Recherche un item connaissant son identifiant 
 * Paramètres : id (Number) - L'identifiant de l'élément recherché
 * Retour :  l' élément correspondant (vide si aucun résultat)
 */
function findItem(id){
    const items = getItems()
    return items.filter(i => { return i.id === id })
}

/**
 * Rôle : Retourne le nombre d'éléments présents dans le localStorage a la clé favorites
 * Paramètres : Aucun
 * Retour : Number - Le nombre total d'éléments dans le localStorage
 */
function numberOfItems(){
    return getItems().length
}
```

</details>

### Visualiser les favoris dans une page à part

Vous pouvez ensuite créer une page `favorites.html`, sur laquelle vous afficherez les produits ajoutés aux favoris.
Vous devrez les récupérer dans `localStorage`.

### Mettre en place un panier d'achat

De la même manière que pour les favoris, vous pouvez ajouter un bouton "Ajouter au panier" sur chaque carte produit.

Vous pouvez ensuite créer une page `cart.html` qui affichera les produits ajoutés au panier, avec la possibilité de modifier les quantités et de supprimer des produits.

Utilisez le `localStorage` du navigateur pour stocker les éléments du panier.