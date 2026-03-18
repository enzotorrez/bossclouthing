const products = [
  {
    id: 1,
    name: "Camiseta Oversized",
    category: "CAMISETA",
    price: 89.9,
    image: "assets/camiseta.jpg",
    description: "Modelagem ampla, visual urbano e acabamento premium."
  },
  {
    id: 2,
    name: "Moletom Street",
    category: "MOLETOM",
    price: 169.9,
    image: "assets/moletom.jpg",
    description: "Conforto, presença e estilo para dias mais frios."
  },
  {
    id: 3,
    name: "Short Tactel",
    category: "SHORT",
    price: 99.9,
    image: "assets/short.jpg",
    description: "Leve, moderno e ideal para um look casual premium."
  },
  {
    id: 4,
    name: "Boné Black",
    category: "BONÉ",
    price: 69.9,
    image: "assets/bone.jpg",
    description: "Detalhe essencial para fechar o outfit com personalidade."
  }
];

const sizes = ["P", "M", "G", "GG", "EG"];
let cart = JSON.parse(localStorage.getItem("bossCloutingCart")) || [];

const productsContainer = document.getElementById("products");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

const cartDrawer = document.getElementById("cart-drawer");
const overlay = document.getElementById("overlay");
const openCartBtn = document.getElementById("open-cart-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const clearCartBtn = document.getElementById("clear-cart-btn");
const whatsappOrderBtn = document.getElementById("whatsapp-order-btn");

function formatPrice(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function saveCart() {
  localStorage.setItem("bossCloutingCart", JSON.stringify(cart));
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("active");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("active");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function renderProducts() {
  productsContainer.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const sizeOptions = sizes
      .map((size) => `<option value="${size}">${size}</option>`)
      .join("");

    card.innerHTML = `
      <div class="product-image-wrap">
        <img
          src="${product.image}"
          alt="${product.name}"
          class="product-image"
          onerror="this.src='https://via.placeholder.com/700x700/111111/f2f2f2?text=Boss+Clouting';"
        />
      </div>

      <div class="product-body">
        <div class="product-category">${product.category}</div>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-description">${product.description}</p>

        <div class="product-bottom">
          <strong class="product-price">${formatPrice(product.price)}</strong>
        </div>

        <label class="product-size-label" for="size-${product.id}">
          Selecione o tamanho
        </label>

        <select class="product-size" id="size-${product.id}">
          ${sizeOptions}
        </select>

        <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">
          Adicionar ao carrinho
        </button>
      </div>
    `;

    productsContainer.appendChild(card);
  });

  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const productId = Number(button.dataset.id);
      const sizeSelect = document.getElementById(`size-${productId}`);
      const selectedSize = sizeSelect.value;
      addToCart(productId, selectedSize);
    });
  });
}

function addToCart(productId, selectedSize) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existingItem = cart.find(
    (item) => item.id === productId && item.size === selectedSize
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  openCart();
}

function changeQuantity(index, delta) {
  if (!cart[index]) return;

  cart[index].quantity += delta;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

function getCartTotal() {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

function getCartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function renderCart() {
  cartCount.textContent = getCartCount();
  cartTotal.textContent = formatPrice(getCartTotal());

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-cart">Seu carrinho está vazio.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item, index) => `
      <div class="cart-item">
        <img
          src="${item.image}"
          alt="${item.name}"
          class="cart-item-image"
          onerror="this.src='https://via.placeholder.com/300x300/111111/f2f2f2?text=Boss';"
        />

        <div>
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-meta">Tamanho: ${item.size}</div>
          <div class="cart-item-meta">Preço: ${formatPrice(item.price)}</div>

          <div class="cart-item-actions">
            <div class="qty-controls">
              <button onclick="changeQuantity(${index}, -1)">−</button>
              <span>${item.quantity}</span>
              <button onclick="changeQuantity(${index}, 1)">+</button>
            </div>

            <button class="remove-item-btn" onclick="removeItem(${index})">
              Remover
            </button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function buildWhatsAppMessage() {
  if (cart.length === 0) {
    return "Olá! Tenho interesse em fazer um pedido.";
  }

  let message = "Olá! Quero fazer um pedido na Boss Clouting:%0A%0A";

  cart.forEach((item, index) => {
    const subtotal = item.price * item.quantity;

    message += `${index + 1}. ${item.name}%0A`;
    message += `Tamanho: ${item.size}%0A`;
    message += `Quantidade: ${item.quantity}%0A`;
    message += `Subtotal: ${formatPrice(subtotal)}%0A%0A`;
  });

  message += `Total do pedido: ${formatPrice(getCartTotal())}`;

  return encodeURI(message);
}

function sendOrderToWhatsApp() {
  const phone = "556196625456";

  if (cart.length === 0) {
    alert("Seu carrinho está vazio.");
    return;
  }

  const message = buildWhatsAppMessage();
  const url = `https://wa.me/${phone}?text=${message}`;
  window.open(url, "_blank");
}

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
clearCartBtn.addEventListener("click", clearCart);
whatsappOrderBtn.addEventListener("click", sendOrderToWhatsApp);

renderProducts();
renderCart();