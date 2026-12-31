
const packages = [
  { id: "small", name: "Petit colis", price: 25, description: "Format compact" },
  { id: "medium", name: "Colis moyen", price: 50, description: "Format classique" },
  { id: "large", name: "Grand colis", price: 85, description: "Grand format" }
];

const products = [
  { id: 1, name: "iPhone", category: "High-Tech", price: 300, image: "📱", description: "Smartphone dernière génération." },
  { id: 2, name: "Ordinateur", category: "High-Tech", price: 650, image: "💻", description: "Ordinateur portable performant." },
  { id: 3, name: "Écouteurs", category: "High-Tech", price: 75, image: "🎧", description: "Écouteurs sans fil." },
  { id: 4, name: "Baskets", category: "Mode", price: 90, image: "👟", description: "Paire de baskets tendance." },
  { id: 5, name: "Sweat-shirt", category: "Mode", price: 55, image: "👕", description: "Sweat confortable." },
  { id: 6, name: "Montre", category: "Accessoires", price: 120, image: "⌚", description: "Montre élégante." },
  { id: 7, name: "Sac à dos", category: "Accessoires", price: 45, image: "🎒", description: "Sac pratique pour tous les jours." },
  { id: 8, name: "Console", category: "Gaming", price: 400, image: "🎮", description: "Console de jeux vidéo." },
  { id: 9, name: "Clavier gaming", category: "Gaming", price: 80, image: "⌨️", description: "Clavier pour jouer." },
  { id: 10, name: "Lampe", category: "Maison", price: 35, image: "💡", description: "Lampe décorative." },
  { id: 11, name: "Canapé", category: "Maison", price: 250, image: "🛋️", description: "Canapé pour votre intérieur." },
  { id: 12, name: "Parfum", category: "Beauté", price: 65, image: "🧴", description: "Parfum élégant." }
];

let selectedPackage = null;
let cart = [];

const productsContainer = document.getElementById("products");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

// Ajouter la sélection de colis au-dessus de la boutique
productsContainer.insertAdjacentHTML("beforebegin", `
  <h3>1. Choisissez la taille de votre colis</h3>
  <div class="products" id="package-options"></div>
  <h3 style="margin-top:35px">2. Choisissez vos articles</h3>
  <p class="muted">Ajoutez tous les produits que vous souhaitez dans votre colis.</p>
`);

function displayPackages() {
  document.getElementById("package-options").innerHTML =
    packages.map(pkg => `
      <article class="product-card">
        <div class="product-image">📦</div>
        <div class="product-content">
          <h3>${pkg.name}</h3>
          <p>${pkg.description}</p>
          <div class="price">$${pkg.price.toFixed(2)}</div>
          <button class="button" onclick="selectPackage('${pkg.id}')">
            ${selectedPackage === pkg.id ? "✓ Sélectionné" : "Choisir ce colis"}
          </button>
        </div>
      </article>
    `).join("");
}

function selectPackage(id) {
  selectedPackage = id;
  displayPackages();
  updateCart();
}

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
          Ajouter au colis +
        </button>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(p => p.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  updateCart();
}

function updateCart() {
  const totalItems = cart.reduce((sum, p) => sum + p.quantity, 0);
  const package = packages.find(p => p.id === selectedPackage);
  const productsTotal = cart.reduce(
    (sum, p) => sum + p.price * p.quantity, 0
  );
  const total = productsTotal + (package ? package.price : 0);

  cartCount.textContent = totalItems;
  cartTotal.textContent = `$${total.toFixed(2)}`;

  let html = package
    ? `<p>📦 ${package.name} — $${package.price.toFixed(2)}</p>`
    : "<p>⚠️ Choisissez une taille de colis.</p>";

  if (cart.length === 0) {
    html += "<p>Aucun article sélectionné.</p>";
  } else {
    html += cart.map(p => `
      <div class="cart-row">
        <strong>${p.image} ${p.name}</strong>
        <p>$${p.price.toFixed(2)} × ${p.quantity}</p>
        <button type="button" onclick="changeQuantity(${p.id},-1)">−</button>
        <button type="button" onclick="changeQuantity(${p.id},1)">+</button>
      </div>
      <hr>
    `).join("");
  }

  cartItems.innerHTML = html;
}

document.getElementById("order-form").addEventListener("submit", function(e) {
  e.preventDefault();

  if (!selectedPackage) {
    alert("Veuillez choisir une taille de colis.");
    return;
  }

  if (cart.length === 0) {
    alert("Veuillez choisir au moins un article.");
    return;
  }

  const username = document.getElementById("roblox").value.trim();
  const address = document.getElementById("address").value.trim();
  const notes = document.getElementById("notes").value.trim();

  const package = packages.find(p => p.id === selectedPackage);
  const total = package.price + cart.reduce(
    (sum, p) => sum + p.price * p.quantity, 0
  );

  const details = cart.map(p =>
    `${p.name} x${p.quantity} : $${(p.price * p.quantity).toFixed(2)}`
  ).join("\n");

  const orderNumber = "AG-" + Math.floor(10000 + Math.random() * 90000);

  alert(`
AMAZON GREENVILLE
COMMANDE RP ${orderNumber}

Pseudo Roblox : ${username}
Adresse : ${address}

Colis : ${package.name}
Prix du colis : $${package.price}

ARTICLES :
${details}

TOTAL FICTIF : $${total.toFixed(2)}

Informations : ${notes || "Aucune"}

Commande exclusivement fictive.
  `);

  cart = [];
  selectedPackage = null;
  this.reset();
  displayPackages();
  updateCart();
});

displayPackages();
displayProducts();
updateCart();
