import { cart } from "../data/cart.js";
import { getProduct } from "../data/products.js";
import { getDeliveryDateString } from "./utils/delivery_date.js";
import { getDeliveryOption } from "../data/delivery_options.js";
import { formatCurrency } from "./utils/money.js";
import { addItems, addToOrders, orders } from "../data/order.js";

if (cart.length === 0) {
  window.location.href = 'cart_items.html'
}
const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'))

let itemsSummary = "";
let totalItemCost = 0;
let shippingCost = 0;
let totalCost = 0;
let totalQuantity = 0;
cart.forEach((cartItem) => {
  totalQuantity += cartItem.quantity;
  let matchingProduct = getProduct(cartItem.productId);
  let itemPrice = matchingProduct.priceCents * cartItem.quantity;
  totalItemCost += itemPrice;
  const deliveryOptionId = cartItem.deliveryOptionId;
  const delieveryOption = getDeliveryOption(deliveryOptionId);
  shippingCost += delieveryOption.priceCents;
  const dateString = getDeliveryDateString(deliveryOptionId);
  const shipping = formatCurrency(delieveryOption.priceCents)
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
    shipping
  );
});
document.querySelector('.checkout-items-quantity').textContent = `( ${totalQuantity} )`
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
let address = null;
function addAddress(country, city, zone, street, building, po, phoneNumber) {
  address = {
    country: country,
    city: city,
    zone: zone,
    street: street,
    building: building,
    po: po,
    phoneNumber: phoneNumber,
  };
}
function collectInputValue() {
  const country = document.querySelector(".country-input").value;
  const city = document.querySelector(".city-input").value;
  const zone = document.querySelector(".zone-input").value;
  const street = document.querySelector(".street-input").value;
  const building = document.querySelector(".building-input").value;
  const po = document.querySelector(".po-input").value;
  const phoneNumber = document.querySelector(".phone-input").value;
  document.querySelector(".country-city").textContent = `${city}, ${country}`;
  document.querySelector(".zone").textContent = `Zone: ${zone}`;
  document.querySelector(".street").textContent = street;
  document.querySelector(".building").textContent = building;
  document.querySelector(".po").textContent = po;

  document.querySelector(".phone").textContent = phoneNumber;
  addAddress(country, city, zone, street, building, po, phoneNumber);
}

// Saving Address
let addressState = "empty";
let addressButton = document.querySelector(".add-address-button");
let addressForm = document.querySelector(".address-form");
let savedAddressCotainer = document.querySelector(".saved-shipping-address");
addressButton.addEventListener("click", () => {
  addressButton.style.display = "none";
  addressForm.style.display = "grid";
  addressState = "editing";
  document
    .querySelector(".shipping-address-container")
    .classList.remove("error");
  document.querySelector(".address-subtitle").classList.remove("error");
});

addressForm.addEventListener("submit", (event) => {
  event.preventDefault();
  collectInputValue();
  addressState = "saved";
  addressButton.style.display = "flex";
  addressForm.style.display = "none";
  savedAddressCotainer.style.display = "flex";
  document.querySelector(".address-subtitle").textContent =
    "You order will be delivered to";
  const savedMessage = document.querySelector(".address-saved-message");

  // Make the svaed message visible
  savedMessage.style.display = "flex";
  savedMessage.classList.remove("fade-out");
  setTimeout(() => {
    savedMessage.classList.add("fade-out");
    setTimeout(() => {
      savedMessage.style.display = "none";
    }, 600);
  }, 3000);
});

document.querySelector(".place-order-button").addEventListener("click", () => {
  if (address === null || addressState !== "saved") {
    document
      .querySelector(".shipping-address-container")
      .classList.add("error");
    document.querySelector(".address-subtitle").classList.add("error");
    document.querySelector(".address-subtitle").textContent =
      "Please enter your delivery address!";
    alert("Please enter your delivery address!");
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
      address,
    );
    window.location.replace("order_confirmation.html");
    localStorage.removeItem("cart");
  }
});
