
const products = [
  {
    id: 1,
    name: "Petit colis",
    category: "Essentiel",
    description: "Un petit colis pour vos commandes du quotidien.",
    price: 25,
    image: "📦"
  },
  {
    id: 2,
    name: "Colis standard",
    category: "Essentiel",
    description: "Le format idéal pour vos achats classiques.",
    price: 50,
    image: "🛍️"
  },
  {
    id: 3,
    name: "Grand colis",
    category: "Volumineux",
    description: "Un colis spacieux pour vos grosses commandes.",
    price: 85,
    image: "📦"
  },
  {
    id: 4,
    name: "Colis premium",
    category: "Premium",
    description: "Une livraison RP prioritaire et soignée.",
    price: 120,
    image: "⭐"
  },
  {
    id: 5,
    name: "Colis fragile",
    category: "Spécial",
    description: "Un colis nécessitant une attention particulière.",
    price: 70,
    image: "🍷"
  },
  {
    id: 6,
    name: "Colis XXL",
    category: "Volumineux",
    description: "Pour les commandes RP les plus imposantes.",
    price: 160,
    image: "🚚"
  }
];

let cart = [];

const productsContainer = document.getElementById("products");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

// Afficher les produits
function displayProducts() {
  productsContainer.innerHTML = products.map(product => `
    <article class="product-card">
      <div class="product-image">${product.image}</div>
      <div class="product-content">
        <p class="eyebrow">${product.category}</p>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price">$${product.price.toFixed(2)}</div>
        <button class="button" onclick="addToCart(${product.id})">
          Ajouter au panier
        </button>
      </div>
    </article>
  `).join("");
}

// Ajouter un produit au panier
function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
}

// Retirer un produit
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// Modifier la quantité
function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(id);
  } else {
    updateCart();
  }
}

// Actualiser le panier
function updateCart() {
  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = `$${total.toFixed(2)}`;

  if (cart.length === 0) {
    cartItems.innerHTML = "Votre panier est vide.";
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-row">
      <strong>${item.image} ${item.name}</strong>
      <p>$${item.price.toFixed(2)} × ${item.quantity}</p>
      <button type="button" onclick="changeQuantity(${item.id}, -1)">−</button>
      <button type="button" onclick="changeQuantity(${item.id}, 1)">+</button>
      <button type="button" onclick="removeFromCart(${item.id})">Retirer</button>
    </div>
    <hr>
  `).join("");
}

// Préparer une commande RP
document.getElementById("order-form").addEventListener("submit", function(event) {
  event.preventDefault();

  if (cart.length === 0) {
    alert("Votre panier est vide !");
    return;
  }

  const username = document.getElementById("roblox").value.trim();
  const address = document.getElementById("address").value.trim();
  const notes = document.getElementById("notes").value.trim();

  if (!username || !address) {
    alert("Veuillez remplir votre pseudo Roblox et votre adresse.");
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const orderNumber = "AG-" + Math.floor(10000 + Math.random() * 90000);

  const orderDetails = cart.map(item =>
    `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
  ).join("\n");

  const message = `
AMAZON GREENVILLE - COMMANDE RP

Numéro : ${orderNumber}
Pseudo Roblox : ${username}
Adresse Greenville : ${address}

COLIS :
${orderDetails}

TOTAL FICTIF : $${total.toFixed(2)}

Informations : ${notes || "Aucune"}

Commande fictive destinée au Roleplay Roblox.
Aucun paiement réel.
  `;

  alert("Commande RP préparée !\n\n" + message);

  // La commande est affichée, mais pas envoyée à un serveur.
  cart = [];
  updateCart();
  this.reset();
});

// Lancement de la boutique
displayProducts();
updateCart();
