import {
  addToCart,
  cart,
  getCartItemQuantity,
  updateCartQunatity,
} from "../data/cart.js";
import { getProductIndex, products } from "../data/products.js";
import { showLimitPopup } from "./components/limit_popup.js";
import { loadSearch } from "./search/search.js";
import { updateProfile } from "./utils/update_profile.js";

const params = new URLSearchParams(window.location.search);
const productIndex = Number(params.get("productIndex"));
const product = products[productIndex];

updateCartQunatity();
loadSearch();
updateProfile();

const productDetails = document.querySelector(".product-details");
let productDetailsHTML = `
 <div class="product-image-container">
 <img src="../assets/${product.image}" alt="" />
    
  </div>
  <div class="product-informations">
    <div class="product-ratings">
      <img src="../assets/${product.getStarURL()}" alt="" />
      <div class="rating-count">( ${product.rating.count} reviews )</div>
    </div>
    <div class="main-product-name">${product.getName()}</div>
    <div class="main-product-price">${product.getPrice()}</div>
    <div class="product-volume-country-expiry">
      <div class="product-volume">
        <img src="../assets/images/icons/volume.svg" alt="" class="volume" /> ${product.netWeight}
      </div>
      <div class="product-expiry">
        <img src="../assets/images/icons/lifeline-6.svg" alt="" class="lifeline"/>
        ${product.expiry} months
      </div>
      <div class="product-country">
        <img src="../assets/images/icons/country.svg" alt="" class="flag" /> ${product.country}
      </div>
    </div>
    <div class="added-to-cart">
      <img src="../assets/images/icons/checkbox.svg" alt="" /> Added
    </div>
    <div class="product-actions">
      <div class="product-quantity">
        <button class="quantity-minus">−</button>
        <span class="quantity-value">1</span>
        <button class="quantity-plus">+</button>
      </div>

      <div class="product-add-button">
        <button class="add-to-cart-button">
          Add to Cart <img src="../assets/images/icons/cart.svg" alt="" />
        </button>
      </div>
    </div>
    <div class="product-description-ingredients description">
      <div class="title description-title">Description</div>
      <div class="content description-content">
        ${product.description}
      </div>
    </div>
    <div class="product-description-ingredients ingredients">
      <div class="title ingredients-title">Ingredients</div>
      <div class="content ingredients-content">
        ${product.ingredients}
      </div>
    </div>
  </div>
`;
productDetails.innerHTML = productDetailsHTML;

//product quantity
const minusButton = document.querySelector(".quantity-minus");
const plusButton = document.querySelector(".quantity-plus");
let productQuantity = document.querySelector(".quantity-value");
const existingItem = cart.find((cartItem) => cartItem.productId === product.id);
let quantity = existingItem ? existingItem.quantity : 1;
productQuantity.innerHTML = quantity;
function updateButtons() {
  plusButton.disabled = quantity >= 10;
  minusButton.disabled = quantity <= 1;
}
function updateQuantity() {
  productQuantity.textContent = quantity;
  const cartItem = cart.find((item) => {
    item.productId === product.id;
  });
  if (cartItem) {
    cartItem.quantity = quantity;
    updateCartQunatity();
  }
  updateButtons();
}
plusButton.onclick = () => {
  if (quantity < 10) {
    quantity++;
    updateQuantity();
  }
};
minusButton.onclick = () => {
  if (quantity > 1) {
    quantity--;
    updateQuantity();
  }
};
updateButtons();

//add to cart
const addedMessge = document.querySelector(".added-to-cart");
document.querySelector(".add-to-cart-button").addEventListener("click", () => {
  const existingCartItemQuantity = getCartItemQuantity(product.id);
  const existingProductQuantity = existingCartItemQuantity
    ? existingCartItemQuantity
    : 1;
  const quantity = Number(productQuantity.textContent);
  const totalQuantity = existingProductQuantity + quantity;
  if (totalQuantity <= 10) {
    addToCart(product.id, quantity);
    updateCartQunatity();
    displayAddedMessage(addedMessge);
  } else {
    showLimitPopup();
  }
});

function displayAddedMessage(addedMessge) {
  addedMessge.classList.add("visible");
  setTimeout(() => {
    addedMessge.classList.remove("visible");
  }, 1500);
}

const suggestedProducts = document.querySelector(".products-grid");
let suggestedProductsHTML = "";

products.forEach((eachProduct) => {
  if (product.type === eachProduct.type && product.id !== eachProduct.id) {
    suggestedProductsHTML += `
      <div class="product-container" data-product-id="${eachProduct.id}">
        <div class="product-image-container">
          <img src="/assets/${eachProduct.image}" alt="" />
        </div>
        <div class="product-name">${eachProduct.getName()}</div>
        <div class="product-rating">
          <img src="../assets/${eachProduct.getStarURL()}" alt="" />
          <div class="product-rating-count">${eachProduct.rating.count}</div>
        </div>
        <div class="product-price">${eachProduct.getPrice()}</div>
      </div>
      `;
  }
});
const hasSuggestions = suggestedProductsHTML !== "";
document.querySelector(".no-suggestions").style.display = hasSuggestions
  ? "none"
  : "flex";
document.querySelector(".available-suggestions").style.display = hasSuggestions
  ? "flex"
  : "none";
if (hasSuggestions) {
  suggestedProducts.innerHTML = suggestedProductsHTML;
  suggestedProducts.addEventListener("click", (event) => {
    const productContainer = event.target.closest(".product-container");
    if (!productContainer) return;
    const productId = productContainer.dataset.productId;
    const productIndex = getProductIndex(productId);
    if (productIndex === -1) return;
    window.location.href = `product_id_details.html?productIndex=${productIndex}`;
  });
}
