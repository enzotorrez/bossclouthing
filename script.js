const products = [
  {
    id: 1,
    name: "Camiseta Oversized",
    price: 79.90,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Moletom Street",
    price: 149.90,
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Boné Black",
    price: 59.90,
    image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Jaqueta Urban",
    price: 199.90,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Tênis Street",
    price: 299.90,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
  }
];

let cart = [];

const productContainer = document.getElementById("products");
const cartItems = document.getElementById("cart-items");
const totalElement = document.getElementById("total");
const cartCount = document.getElementById("cart-count");
const emptyCartMessage = document.getElementById("empty-cart");
const clearCartBtn = document.getElementById("clear-cart-btn");

function formatPrice(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function renderProducts() {
  productContainer.innerHTML = "";

  products.forEach((product) => {
    const div = document.createElement("div");
    div.classList.add("product");

    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="product-image">
      <h3>${product.name}</h3>
      <p>${formatPrice(product.price)}</p>
      <button onclick="addToCart(${product.id})">Adicionar ao carrinho</button>
    `;

    productContainer.appendChild(div);
  });
}

function addToCart(id) {
  const product = products.find((item) => item.id === id);

  if (!product) return;

  cart.push(product);
  updateCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function clearCart() {
  cart = [];
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    emptyCartMessage.style.display = "block";
  } else {
    emptyCartMessage.style.display = "none";
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const li = document.createElement("li");
    li.classList.add("cart-item");

    li.innerHTML = `
      <div class="cart-item-info">
        <span class="cart-item-name">${item.name}</span>
        <span class="cart-item-price">${formatPrice(item.price)}</span>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${index})">Remover</button>
    `;

    cartItems.appendChild(li);
  });

  totalElement.textContent = `Total: ${formatPrice(total)}`;
  cartCount.textContent = cart.length;
}

clearCartBtn.addEventListener("click", clearCart);

renderProducts();
updateCart();