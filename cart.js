let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartContainer = document.querySelector(".cart-container");
const totalPrice = document.querySelector("#total-price");


function displayCart() {
  cartContainer.innerHTML = "";
  if (cart.length === 0) {
  cartContainer.innerHTML = `
    <div class="empty-cart">
      <i class="fa-solid fa-cart-shopping"></i>
      <h3>Your cart is empty!</h3>
      <p>Looks like you haven't added anything yet.</p>
    </div>
  `;
  }
  if (cart.length === 0) {
  totalPrice.textContent = "0";
  return;
  }

  cart.forEach(product => {

    cartContainer.innerHTML += `
    <div class="cart-item">

        <img src="${product.image}" alt="${product.title}">

        <div class="cart-item-details">
          <h3>${product.title}</h3>
          ${product.size ? `<p>Size: ${product.size}</p>` : ""}
          <p>In Stock</p>
          <div class="quantity-controls">
              <button class="decrease-qty" data-id="${product.id}" data-source="${product.source}">−</button>
              <span>${product.quantity}</span>
              <button class="increase-qty" data-id="${product.id}" data-source="${product.source}">+</button>
            </div>
            <button class="remove-item"
                data-id="${product.id}"
                data-source="${product.source}">
                Remove
            </button>
            <div class="cart-item-price">
              <h3>$${Number(product.price).toLocaleString()}</h3>
            </div>
        </div>
    </div>
    `;

  });

  
  const total = cart.reduce((sum, product) => {
        return sum + (product.price * product.quantity);
        }, 0);
        totalPrice.textContent = total.toLocaleString();
}

displayCart()

cartContainer.addEventListener("click", (event) => {
    const removeButton = event.target.closest(".remove-item");

  if (removeButton) {
  const productId = Number(removeButton.dataset.id);
  const source = removeButton.dataset.source;

  cart = cart.filter(item =>
    !(item.id === productId && item.source === source)
  );

  localStorage.setItem("cart", JSON.stringify(cart));

  displayCart();
  return;
 }
  const button = event.target.closest(".increase-qty, .decrease-qty");

  if (!button) return;

  const productId = Number(button.dataset.id);
  const source = button.dataset.source;

  const selectedProduct = cart.find(item =>
    item.id === productId && item.source === source
  );

  if (!selectedProduct) return;

  if (button.classList.contains("increase-qty")) {
    selectedProduct.quantity++;
  } else if (selectedProduct.quantity > 1) {
    selectedProduct.quantity--;
  }

  localStorage.setItem("cart", JSON.stringify(cart));


  displayCart();
});
const checkoutBtn = document.querySelector("#checkout-btn");