import { products } from "../data/products.js";

console.log("working");

const params = new URLSearchParams(window.location.search);
const productIndex = Number(params.get("productIndex"));
const product = products[3];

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

const suggestedProducts = document.querySelector(".products-grid");
let suggestedProductsHTML = " ";
products.forEach((eachProduct) => {
  if (product.type === eachProduct.type) {
    suggestedProductsHTML += `
      <div class="product-container">
        <div class="product-image-container">
          <img src="/assets/${eachProduct.image}" alt="" />
        </div>
        <div class="product-name">${eachProduct.getName()}</div>
        <div class="product-rating">
          <img src="../assets/${eachProduct.getStarURL()}" alt="" />
          <div class="product-rating-count">${eachProduct.rating.count}</div>
        </div>
        <div class="product-price">${eachProduct.getPrice()}</div>
        <div class="product-spacer"></div>
        <button class="add-to-cart" data-product-id="${product.id}">
          Add to Cart <img src="../assets/images/icons/cart.svg" alt="" />
        </button>
      </div>
      `;
  }
});
suggestedProducts.innerHTML = suggestedProductsHTML
