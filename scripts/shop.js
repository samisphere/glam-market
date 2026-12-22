import { updateCartQunatity } from "../data/cart.js";
import { getProductIndex, products } from "../data/products.js";
import { handleAddToCart } from "./components/handle_add_to_cart.js";
import { loadSearch } from "./search/search.js";
import { updateProfile } from "./utils/update_profile.js";

updateCartQunatity()
updateProfile()
loadSearch()

const productsPerPage = 3;
let currentPage = 1;
let categorizedProductList = [];

let productsList = "";
const productsGrid = document.querySelector(".products-grid");

getProductByCategory("allProducts");
function getProductByCategory(type) {
  productsList = "";
  currentPage = 1;
  categorizedProductList =
    type === "allProducts"
      ? products
      : products.filter((product) => product.type === type);
  categorizedProductList.forEach((product) => {
    productsList += `
          <div class="product-container">
          <div class="product-image-container" data-product-id="${product.id}">
            <img src="../assets/${product.image}" alt="" />
          </div>
          <div class="product-name">${product.name}</div>
          <div class="product-rating">
            <img src="${product.getStarURL()}" alt="" />
            <div class="product-rating-count">${product.rating.count}</div>
          </div>
          <div class="product-price">${product.getPrice()}</div>
          <div class="product-spacer"></div>
          <div class="added-to-cart">
            <img src="../assets/images/icons/checkbox.svg" alt="" /> Added
          </div>
          <button class="add-to-cart" data-product-id="${product.id}">
            Add to Cart <img src="../assets/images/icons/cart.svg" alt="" />
          </button>
        </div>
    `;
  });
  productsGrid.innerHTML = productsList;
  displayProducts();
}
function displayProducts() {
  productsList = "";

  const startIndex = (currentPage - 1) * productsPerPage;

  const displayedProducts = categorizedProductList.slice(
    startIndex,
    startIndex + productsPerPage,
  );

  displayedProducts.forEach((product) => {
    productsList += `
      <div class="product-container">
        <div class="product-image-container" data-product-id="${product.id}">
          <img src="../assets/${product.image}" alt="" />
        </div>
        <div class="product-name">${product.name}</div>
        <div class="product-rating">
          <img src="${product.getStarURL()}" alt="" />
          <div class="product-rating-count">${product.rating.count}</div>
        </div>
        <div class="product-price">${product.getPrice()}</div>
        <div class="product-spacer"></div>
        <div class="added-to-cart">
          <img src="../assets/images/icons/checkbox.svg" alt="" /> Added
        </div>
        <button class="add-to-cart" data-product-id="${product.id}">
          Add to Cart
          <img src="../assets/images/icons/cart.svg" alt="" />
        </button>
      </div>
    `;
  });

  productsGrid.innerHTML = productsList;

  updatePagination();
}
function updatePagination() {
  const totalPages = Math.ceil(categorizedProductList.length / productsPerPage);

  document.querySelector(".page-info").textContent =
    `Page ${currentPage} of ${totalPages}`;

  document.querySelector(".previous-page").disabled = currentPage === 1;

  document.querySelector(".next-page").disabled =
    currentPage === totalPages || totalPages === 0;
}
document.querySelector(".next-page").addEventListener("click", () => {
  currentPage++;
  displayProducts();
});

document.querySelector(".previous-page").addEventListener("click", () => {
  currentPage--;
  displayProducts();
});
const allCategoryNav = document.querySelector(".all-categories ");
const faceCategoryNav = document.querySelector(".face-categories");
const eyeCategoryNav = document.querySelector(".eye-categories");
const lipsCategoryNav = document.querySelector(".lips-categories");
const nailsCategoryNav = document.querySelector(".nails-categories");

allCategoryNav.addEventListener("click", () => {
  const categories = document.querySelectorAll(".categories > div");

  categories.forEach((category) => {
    category.classList.remove("active");
  });
  allCategoryNav.classList.add("active");
  getProductByCategory("allProducts");
});
faceCategoryNav.addEventListener("click", () => {
  const categories = document.querySelectorAll(".categories > div");

  categories.forEach((category) => {
    category.classList.remove("active");
  });
  faceCategoryNav.classList.add("active");
  getProductByCategory("face");
});
eyeCategoryNav.addEventListener("click", () => {
  const categories = document.querySelectorAll(".categories > div");

  categories.forEach((category) => {
    category.classList.remove("active");
  });
  eyeCategoryNav.classList.add("active");
  getProductByCategory("eye");
});
lipsCategoryNav.addEventListener("click", () => {
  const categories = document.querySelectorAll(".categories > div");

  categories.forEach((category) => {
    category.classList.remove("active");
  });
  lipsCategoryNav.classList.add("active");
  getProductByCategory("lip");
});
nailsCategoryNav.addEventListener("click", () => {
  const categories = document.querySelectorAll(".categories > div");

  categories.forEach((category) => {
    category.classList.remove("active");
  });
  nailsCategoryNav.classList.add("active");
  getProductByCategory("nail");
});



//add to cart and each product page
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

  window.location.href = `product_id_details.html?productIndex=${productIndex}`;
});
