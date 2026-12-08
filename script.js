const products = [
  {
    id: 1,
    name: "Whey Protein Isolate (2 lbs)",
    category: "Protein",
    price: 7500,
    icon: "🥛",
    desc: "25g pure whey protein per scoop for fast muscle recovery."
  },
  {
    id: 2,
    name: "Explosive Pre-Workout",
    category: "Pre-Workout",
    price: 3800,
    icon: "⚡",
    desc: "High energy, focus, and pump for heavy gym sessions."
  },
  {
    id: 3,
    name: "Creatine Monohydrate (300g)",
    category: "Creatine",
    price: 2600,
    icon: "💪",
    desc: "100% pure micronized creatine for strength and power."
  },
  {
    id: 4,
    name: "Daily Gym Multivitamin",
    category: "Vitamins",
    price: 1800,
    icon: "💊",
    desc: "Essential daily vitamins and minerals for active lifters."
  },
  {
    id: 5,
    name: "Mass Gainer (3 kg)",
    category: "Protein",
    price: 6200,
    icon: "🏋️",
    desc: "High-calorie protein blend to help build muscle size."
  },
  {
    id: 6,
    name: "BCAA Energy Drink Mix",
    category: "Pre-Workout",
    price: 3200,
    icon: "🔥",
    desc: "Intra-workout amino acids to reduce muscle soreness."
  }
];

let cart = [];
let currentCategory = "All";
let searchQuery = "";

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-btn");
const cartCount = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");

function renderProducts() {
  productGrid.innerHTML = "";

  const filtered = products.filter((item) => {
    const matchesCategory = currentCategory === "All" || item.category === currentCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = `<p style="color: #94a3b8;">No supplements found.</p>`;
    return;
  }

  filtered.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div>
        <div class="product-icon">${product.icon}</div>
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
      </div>
      <div class="product-bottom">
        <span class="price">NPR ${product.price.toLocaleString()}</span>
        <button class="add-btn" onclick="addToCart(${product.id})">+ Add</button>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

function addToCart(productId) {
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    const product = products.find((p) => p.id === productId);
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  openCart();
}

function changeQty(productId, amount) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += amount;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalItems;

  cartItemsContainer.innerHTML = "";
  let totalPrice = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p style="color: #94a3b8; text-align: center; margin-top: 40px;">Your cart is empty.</p>`;
  } else {
    cart.forEach((item) => {
      totalPrice += item.price * item.qty;

      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <div>
          <h4>${item.name}</h4>
          <small style="color: #a3e635;">NPR ${(item.price * item.qty).toLocaleString()}</small>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      `;
      cartItemsContainer.appendChild(div);
    });
  }

  cartTotal.textContent = `NPR ${totalPrice.toLocaleString()}`;
}

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    renderProducts();
  });
});

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

document.getElementById("open-cart-btn").addEventListener("click", openCart);
document.getElementById("close-cart-btn").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Dhanyabad! Your order from Hamro Supplement Store is confirmed.");
  cart = [];
  updateCartUI();
  closeCart();
});

renderProducts();
updateCartUI();