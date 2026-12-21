import {
  cart,
  removeProduct,
  updateCartItemQuantity,
  updateDeliveryOption,
} from "../../data/cart.js";
import {
  deliveryOptions,
  getDeliveryOption,
} from "../../data/delivery_options.js";
import { getProduct, getProductIndex, products } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { renderPaymentService } from "./payment.js";
import { handleAddToCart } from "../components/handle_add_to_cart.js";

export function renderOrderSummary() {
  let cartSummary = "";
  const orderSummary = document.querySelector(".order-container");
  if (cart.length > 0) {
    document.querySelector(".empty-cart-container").style.display = "none";
    document.querySelector(".cart-title").style.display = "block";
    orderSummary.style.display = "block";
    cart.forEach((cartItem) => {
      document.querySelector(".empty-cart-container").style.display = "none";
      let matchingProduct = getProduct(cartItem.productId);
      const deliveryOptionId = cartItem.deliveryOptionId;
      let deliveryOption = getDeliveryOption(deliveryOptionId);
      const today = dayjs();
      let deliveryDate = today.add(deliveryOption.delieveryDays, "days");
      const dateString = deliveryDate.format("dddd MMMM D");
      cartSummary += `
    <div class="product-all-details js-item-id-${matchingProduct.id}">
    <div class="product-delivery-date">
    Delivery date: <span>${dateString}</span>
    </div>
    <div class="product">
      <img src="../assets/${matchingProduct.image}" alt="" />
      <div class="product-details">
        <div class="product-name">${matchingProduct.getName()}</div>
      </div>
      <div class="product-price">${matchingProduct.getPrice()}</div>
      <div class="product-quantity">
        <div class="quantity-display">Quantity: <span class="quantity-label">${cartItem.quantity}</span>
        </div>

        <div class="quantity-editor">
          <button class="quantity-minus">−</button>
          <span class="quantity-value">${cartItem.quantity}</span>
          <button class="quantity-plus">+</button>
        </div>
      </div>
      <div class="product-actions">
        <button class="update" data-product-id="${matchingProduct.id}">
          <img src="../assets/images/icons/update.svg" alt="" /> Update
        </button>
        <button class="delete" data-product-id="${matchingProduct.id}">
          <img src="../assets/images/icons/trash.svg" alt="" /> Delete
        </button>
      </div>
    </div>
    <div class="product-delivery-dates">
      <div class="title">Choose a delivery option</div>
      <div class="delivery-options">
        ${deliveryOptionHTML(matchingProduct, cartItem)}
      </div>
    </div>
  </div>
  `;
    });
  } else {
    document.querySelector(".empty-cart-container").style.display = "block";
    document.querySelector(".cart-title").style.display = "none";
    document.querySelector(".order-container").style.display = "none";
  }
  document.querySelector(".ordered-products").innerHTML = "";
  document.querySelector(".ordered-products").innerHTML = cartSummary;

  function deliveryOptionHTML(matchingProduct, cartItem) {
    let html = "";

    deliveryOptions.forEach((option) => {
      const today = dayjs();
      let deliveryDate = today.add(option.delieveryDays, "days");
      const dateString = deliveryDate.format("dddd, MMMM D");
      const priceString =
        option.priceCents === 0
          ? "FREE Shipping"
          : `QAR ${formatCurrency(option.priceCents)} - Shipping`;
      const isChecked = option.id === cartItem.deliveryOptionId;
      html += `
    <label class="date-options" data-product-id =    "${matchingProduct.id}" data-delivery-option-id = "${option.id}">
      <input type="radio" ${isChecked ? "checked" : ""} name="${matchingProduct.id}" />                 
      <div class="date">${dateString}</div>
      <div class="shipping-charge">${priceString}</div>
    </label>
    `;
    });
    return html;
  }

  document.querySelectorAll(".delete").forEach((deleteButton) => {
    deleteButton.addEventListener("click", () => {
      let productId = deleteButton.dataset.productId;
      removeProduct(productId);
      updateCartQuantity();
      renderPaymentService();
      renderOrderSummary();
    });
  });
  document.querySelectorAll(".update").forEach((updateButton) => {
    updateButton.addEventListener("click", () => {
      let productId = updateButton.dataset.productId;
      updateProductQuantity(productId, updateButton);
      updateCartQuantity();
    });
  });
  updateCartQuantity();

  document.querySelectorAll(".date-options").forEach((element) => {
    element.addEventListener("click", () => {
      const { productId, deliveryOptionId } = element.dataset;
      updateDeliveryOption(productId, deliveryOptionId);
      renderOrderSummary();
      renderPaymentService();
    });
  });
  function updateCartQuantity() {
    let totalQuantity = 0;
    cart.forEach((cartItem) => {
      totalQuantity += cartItem.quantity;
    });

    document.querySelector(".cart-items-quantity").innerHTML =
      `( ${totalQuantity} items )`;

    document.querySelector(".item-quantity").textContent = `${totalQuantity}`;
  }

  function updateProductQuantity(productId, updateButton) {
    const product = document.querySelector(`.js-item-id-${productId}`);
    const quantityEditor = product.querySelector(".quantity-editor");
    quantityEditor.classList.add("quantity-editor-visible");
    let minusButton = product.querySelector(".quantity-minus");
    let plusButton = product.querySelector(".quantity-plus");
    let cartQuantity = Number(
      product.querySelector(".quantity-value").textContent,
    );
    const quantityLabel = product.querySelector(".quantity-label");
    if (updateButton.textContent.trim() === "Update") {
      updateButton.innerHTML =
        '<img src="../assets/images/icons/check.svg"> Done';
      minusButton.onclick = () => {
        cart.forEach((cartItem) => {
          if (cartItem.productId === productId && cartItem.quantity > 1) {
            cartItem.quantity--;
            product.querySelector(".quantity-value").textContent =
              `${cartItem.quantity}`;
            quantityLabel.innerHTML = `${cartItem.quantity}`;
            updateButtons(cartItem.quantity);
          }
        });
      };
      plusButton.onclick = () => {
        cart.forEach((cartItem) => {
          if (cartItem.productId === productId && cartItem.quantity < 10) {
            cartItem.quantity++;
            product.querySelector(".quantity-value").textContent =
              `${cartItem.quantity}`;
            updateButtons(cartItem.quantity);

            quantityLabel.innerHTML = `${cartItem.quantity}`;
          }
        });
      };
    } else if (updateButton.textContent.trim() === "Done") {
      updateButton.innerHTML =
        '<img src="../assets/images/icons/repeat.svg"> Update';
      quantityEditor.classList.remove("quantity-editor-visible");

      updateCartItemQuantity(productId, cartQuantity);
      renderPaymentService();
    }
    function updateButtons(quantity) {
      minusButton.disabled = quantity <= 1;
      plusButton.disabled = quantity >= 10;
    }
    updateButtons(cartQuantity);
  }
}
function renderSuggestedProduct() {
  let productsHTML = "";
  products.forEach((product) => {
    productsHTML += `
      <div class="product-container">
        <div class="product-image-container" data-product-id="${product.id}">
        <img src="../assets/${product.image}" alt="" />
        </div>
        <div class="product-name">${product.getName()}</div>
        <div class="product-rating">
        <img src="../assets/${product.getStarURL()}" alt="" />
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

  document.querySelector(".products-grid").innerHTML = productsHTML;
}
renderOrderSummary();
renderPaymentService();
renderSuggestedProduct()

//add to cart for suggested products
document.querySelector(".products-grid").addEventListener("click", (event) => {
  // Add to Cart functionality
  const addCartButton = event.target.closest(".add-to-cart");
  if (addCartButton) {
    event.stopPropagation();
    const productContainer = addCartButton.closest(".product-container");
    const addedMessage = productContainer.querySelector(".added-to-cart");
    const productId = addCartButton.dataset.productId;

    const addedSuccessfully = handleAddToCart(productId, 1, addedMessage);
    if (addedSuccessfully) {
      renderOrderSummary();
      renderPaymentService();
    }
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
