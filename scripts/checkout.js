import { cart } from "../data/cart.js";
import { getProduct } from "../data/products.js";
import { getDeliveryDateString } from "./utils/delivery_date.js";
import { getDeliveryOption } from "../data/delivery_options.js";
import { formatCurrency } from "./utils/money.js";
import { addItems, addToOrders, orders } from "../data/order.js";
import { getUser } from "../data/user.js";

if (cart.length === 0) {
  window.location.href = "cart_items.html";
}
const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));

let itemsSummary = "";
let totalItemCost = 0;
let shippingCost = 0;
let totalCost = 0;
let totalQuantity = 0;
let orderedAddress = null;
// ==========================
//Order details
// ==========================
cart.forEach((cartItem) => {
  totalQuantity += cartItem.quantity;
  let matchingProduct = getProduct(cartItem.productId);
  let itemPrice = matchingProduct.priceCents * cartItem.quantity;
  totalItemCost += itemPrice;
  const deliveryOptionId = cartItem.deliveryOptionId;
  const delieveryOption = getDeliveryOption(deliveryOptionId);
  shippingCost += delieveryOption.priceCents;
  const dateString = getDeliveryDateString(deliveryOptionId);
  const shipping = formatCurrency(delieveryOption.priceCents);
  itemsSummary += `
          <div class="product-item">
            <img
              class="product-image"
              src="../assets/${matchingProduct.image}"
              alt=""
            />
            <div class="product-info">
              <div class="product-name">${matchingProduct.name}</div>

              <div class="product-quantity">
                Quantity: <span class="quantity">${cartItem.quantity}</span>
              </div>

              <div class="product-unit-price">QAR ${formatCurrency(matchingProduct.priceCents)}</div>
            </div>

            <div class="product-total-price">QAR ${formatCurrency(itemPrice)}</div>
          </div>

          <div class="product-shipping-details">
            <div class="shipping-label">
              <img src="../assets//images/icons/delivery-icon.svg" alt="" />
              Shipping & handling
            </div>

            <div class="shipping-cost">QAR ${formatCurrency(delieveryOption.priceCents)}</div>
          </div>
          <div class="seperator"></div>
        `;
  addItems(
    matchingProduct.id,
    matchingProduct.name,
    cartItem.quantity,
    dateString,
    shipping,
  );
});

// ==========================
// Display order summary
// ==========================

document.querySelector(".checkout-items-quantity").textContent =
  `( ${totalQuantity} )`;
document.querySelector(".product-details-grid").innerHTML = itemsSummary;
totalCost = totalItemCost + shippingCost;
document.querySelector(".item-quantity").innerHTML = totalQuantity;
document.querySelector(".total-items-price").innerHTML =
  formatCurrency(totalItemCost);
document.querySelector(".shipping-price").innerHTML =
  formatCurrency(shippingCost);
document.querySelector(".total-price").innerHTML =
  `QAR ${formatCurrency(totalCost)}`;

function getPaymentMethod() {
  return document.querySelector('input[name="paymentMethod"]:checked').value;
}

// ==========================
// Display shipping address
// ==========================

const matchingUser = getUser(loggedInUser.email, loggedInUser.password);
if (matchingUser.address.length === 0) {
  document.querySelector(".empty-address-container").style.display = "flex";
  document.querySelector(".address-list").style.display = "none";
  document
    .querySelector(".add-address-button")
    .addEventListener("click", () => {
      window.location.href = "../pages/accounts/user_address.html";
    });
}
if (matchingUser.address.length > 0) {
  document.querySelector(".empty-address-container").style.display = "none";
  document.querySelector(".address-list").style.display = "flex";
  const addressList = document.querySelector(".address-list");
  let address = " ";
  matchingUser.address.forEach((addressItem) => {
    let addressType = "";
    if (addressItem.type === "Home") {
      addressType = `
      <img src="../../assets/images/icons/home.svg" alt="" />
    `;
    }
    if (addressItem.type === "Apartment") {
      addressType = `
      <img src="../../assets/images/icons/apartment.svg" alt="" />
      `;
    }
    if (addressItem.type === "Office") {
      addressType = `
      <img src="../../assets/images/icons/briefcase.svg" alt="" />
      `;
    }
    address += `
    <label class="address-type">
      ${addressType}
      <div class="address-details">
        <div class="address-name">${addressItem.type} Address</div>
        <div class="address-line">Zone: ${addressItem.zone}, Street: ${addressItem.street},${addressItem.city}, ${addressItem.country}</div>
      </div>
      <div class="radio-button">
        <input type="radio" name="deliveryAddress" value=${addressItem.id} />
      </div>
    </label>
    `;
  });
  addressList.innerHTML = address;

  addressList.addEventListener("change", (event) => {
    document
      .querySelector(".delivery-address-container")
      .classList.remove("error");
    const selectedAddress = document.querySelector(
      'input[name="deliveryAddress"]:checked',
    );
    if (selectedAddress) {
      const selectedAddressId = Number(selectedAddress.value);
      orderedAddress = matchingUser.address.find(
        (addressItem) => addressItem.id === selectedAddressId,
      );
    } else {
      orderedAddress = null;
    }
  });
}

document.querySelector(".place-order-button").addEventListener("click", () => {
  if (orderedAddress === null) {
    console.log(orderedAddress);
    document
      .querySelector(".delivery-address-container")
      .classList.add("error");
    document.querySelector(".address-subtitle").classList.add("error");
    alert("Please select your delivery address!");
    return;
  } else {
    const formattedTotalItemCost = formatCurrency(totalItemCost);
    const formattedShippingCost = formatCurrency(shippingCost);
    const formattedTotalCost = formatCurrency(totalCost);
    const paymentMethod = getPaymentMethod();
    addToOrders(
      loggedInUser.id,
      totalQuantity,
      formattedTotalItemCost,
      formattedShippingCost,
      formattedTotalCost,
      paymentMethod,
      orderedAddress,
    );
    window.location.replace("order_confirmation.html");
    localStorage.removeItem("cart");
  }
});
