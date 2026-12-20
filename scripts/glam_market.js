import { cart, addToCart, updateCartQunatity } from "../data/cart.js";
import { getProductIndex, products } from "../data/products.js";
import { getUser } from "../data/user.js";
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
          <div class="product-quantity">
            <select class="quantity-select">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>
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

document.querySelector('.products-grid').addEventListener('click', (event) => {
  const productContainer = event.target.closest(".product-image-container")
  if (!productContainer) return;
  const productId = productContainer.dataset.productId
  const productIndex = getProductIndex(productId)
  if (productIndex === -1) return
  window.location.href = `pages/product_id_details.html?productIndex=${productIndex}`  
 
})

updateCartQunatity();

function displayAddedMessage(addedMessge) {
  addedMessge.classList.add("visible");
  setTimeout(() => {
    addedMessge.classList.remove("visible");
  }, 1500);
}

document.querySelectorAll(".add-to-cart").forEach((addCartButton) => {
  addCartButton.addEventListener("click", () => {
    const productContainer = addCartButton.closest(".product-container");
    const selectQuantity = productContainer.querySelector(".quantity-select");
    const quantity = Number(selectQuantity.value);
    const productId = addCartButton.dataset.productId;
    const addedMessge = productContainer.querySelector(".added-to-cart");

    displayAddedMessage(addedMessge);
    addToCart(productId, quantity);
    updateCartQunatity();
  });
});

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
