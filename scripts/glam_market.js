import { cart, addToCart, updateCartQunatity } from "../data/cart.js";
import { getProductIndex, products } from "../data/products.js";
import { getUser } from "../data/user.js";
import { handleAddToCart } from "./components/handle_add_to_cart.js";
import { loadSearch } from "./search/search.js";
let productsHTML = "";
products.forEach((product) => {
  productsHTML += `
          <div class="product-container" >
          <div class="product-image-container" data-product-id="${product.id}">
            <img src="assets/${product.image}" alt="" />
          </div>
          <div class="product-name">${product.getName()}</div>
          <div class="product-rating">
            <img src="assets/${product.getStarURL()}" alt="" />
            <div class="product-rating-count">${product.rating.count}</div>
          </div>
          <div class="product-price">${product.getPrice()}</div>
          <div class="product-spacer"></div>
          <div class="added-to-cart">
            <img src="assets/images/icons/checkbox.svg" alt="" /> Added
          </div>
          <button class="add-to-cart" data-product-id="${product.id}">
            Add to Cart <img src="assets/images/icons/cart.svg" alt="" />
          </button>
        </div>
  `;
});
document.querySelector(".products-grid").innerHTML = productsHTML;

document.querySelector(".products-grid").addEventListener("click", (event) => {

  // Add to Cart functionality
  const addCartButton = event.target.closest(".add-to-cart");

  if (addCartButton) {
    event.stopPropagation();

    const productContainer = addCartButton.closest(".product-container");
    const addedMessage = productContainer.querySelector(".added-to-cart");
    const productId = addCartButton.dataset.productId;

    handleAddToCart(productId, 1, addedMessage);
    return;
  }

  // Product navigation
  const productContainer = event.target.closest(".product-image-container");

  if (!productContainer) return;

  const productId = productContainer.dataset.productId;
  const productIndex = getProductIndex(productId);

  if (productIndex === -1) return;

  window.location.href = `pages/product_id_details.html?productIndex=${productIndex}`;
});
updateCartQunatity()

loadSearch();

//for logged in user
const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));

const profileContainer = document.querySelector(".profile-container");

if (loggedInUser) {
  const matchedUser = getUser(loggedInUser.email, loggedInUser.password)
  profileContainer.innerHTML = `
    <a href="/pages/accounts/user_page.html" class="profile">
       <img class="profile-img" src="/assets/images/icons/logged_user.svg" alt="" />   
    <span class="profile-name">${matchedUser.getFirstName()}</span>
     <img
      class="dropdown-icon"
      src="/assets/images/icons/drop-down.svg"
      alt=""
    />
    </a>
    `;
} else {
  profileContainer.innerHTML = `
    <a href="/pages/accounts/login.html" class="profile">
      <img src="/assets/images/icons/user.svg" alt="" />
    </a>
    `;
}
