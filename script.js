const products = [
  { id: 1, name: "T-Shirt", price: 499, image: "images/tshirt.jpg.jpg" },
  { id: 2, name: "Shoes", price: 999, image: "images/shoes.jpeg" },
  { id: 3, name: "Wrist Watch", price: 1499, image: "images/watch.jpg" },
  { id: 4, name: "Jacket", price: 1899, image: "images/jacket.jpeg" }
];

let cart = [];

const productList = document.getElementById("product-list");
const cartBtn = document.getElementById("cart-btn");
const cartPopup = document.getElementById("cart-popup");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

if (productList) {
  products.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product-card");
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  cart.push(product);
  updateCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div style="display: flex; align-items: center; margin-bottom: 10px;">
        <img src="${item.image}" alt="${item.name}" style="width: 40px; height: 40px; border-radius: 5px; margin-right: 10px;">
        <span style="flex: 1;">${item.name} - ₹${item.price}</span>
        <button onclick="removeFromCart(${index})"
          style="background: red; color: white; border: none; padding: 4px 8px; border-radius: 4px; cursor: pointer;">
          X
        </button>
      </div>
    `;
    cartItems.appendChild(li);
    total += item.price;
  });
  cartTotal.textContent = total;
  cartCount.textContent = cart.length;
}

if (cartBtn) {
  cartBtn.onclick = () => {
    cartPopup.style.display = "block";
  };
}

function closeCart() {
  cartPopup.style.display = "none";
}
