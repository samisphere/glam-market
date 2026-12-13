import { updateCartQunatity } from "../../data/cart.js";
import { getOrderIndex, getUserOrders, orders } from "../../data/order.js";
import { getProduct } from "../../data/products.js";
import { getUser } from "../../data/user.js";
import { loadSearch } from "../search/search.js";

const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
if (!loggedInUser) {
  const emptyOrderHtml = `
   <img src="/assets/images/illustrations/not_logged_in_cat.svg" alt="" />
    <h2>You are not logged in!</h2>
    <p>
      You didn't log in. <br />Once you log in,
      your order history will appear here.
    </p>
    <a href="../../pages/accounts/login.html" class="shop-now-button">
      Go to Login
    </a>
   `;
  document.querySelector(".page-tittle").style.display = "none";
  document.querySelector(".empty-orders-container").innerHTML = emptyOrderHtml;
  document.querySelector(".empty-orders-container").style.display = "flex";
} else {
  const matchingUser = getUser(loggedInUser.email, loggedInUser.password);
  const userOrders = getUserOrders(matchingUser.id);
  updatePageHeader(matchingUser)

  if (userOrders.length === 0) {
    document.querySelector(".page-tittle").style.display = "none";
    document.querySelector(".empty-orders-container").style.display = "flex";
  }
  if (loggedInUser && userOrders.length > 0) {
    const [firstName, lastName] = loggedInUser.fullName.split(" ");
    document.querySelector(".profile-container").innerHTML = `
    <a href="/pages/accounts/user_page.html" class="profile">
       <img class="profile-img" src="/assets/images/icons/logged_user.svg" alt="" />
    
    <span class="profile-name">${firstName}</span>
     <img
      class="dropdown-icon"
      src="/assets/images/icons/drop-down.svg"
      alt=""
    />
    </a>
    `;

    document.querySelector(".page-tittle").style.display = "block";
    document.querySelector(".empty-orders-container").style.display = "none";

    let orderContainerHtml = "";
    userOrders
      .slice()
      .reverse()
      .forEach((order) => {
        let allProducts = "";
        order.items.forEach((item, index) => {
          const matchingProduct = getProduct(item.productId);
          allProducts += `
      <div class="order-product-details">
        <div class="product-container">
          <div class="product-image-container">
            <img src="../assets/${matchingProduct.image}" alt="" />
          </div>
          <div class="product-details">
            <div class="product-name">${matchingProduct.getName()}</div>
            <div class="product-arriving-date">
              Arriving on: ${item.deliveryOptions}
            </div>

            <div class="product-quantity">
              Quantity: ${item.quantity}
            </div>

            <div class="product-price">
              QAR ${((item.quantity * matchingProduct.priceCents) / 100).toFixed(2)}
            </div>
          </div>

          <div class="product-status">${item.status}</div>
        </div>
      </div>
       ${index !== order.items.length - 1 ? '<div class="divider"></div>' : ""}
    `;
        });

        orderContainerHtml += `
    <div class="order-container">
      <div class="order-header">
        <div class="order-left-section">
          <div class="order-placed">
            Order Placed
            <div class="order-placed-date">${order.orderDate}</div>
          </div>

          <div class="order-total">
            Total
            <div class="order-total-price">QAR ${order.totalPrice}</div>
          </div>
        </div>

        <div class="order-right-section">
          <button class="order-details" data-order-id="${order.id}">
            View Order Details
            <img src="../assets/images/icons/right-carret.svg" alt="" />
          </button>
        </div>
      </div>

      ${allProducts}
    </div>
  `;
      });

    document.querySelector(".orders-grid").innerHTML = orderContainerHtml;
  }
  
}
function updatePageHeader(matchingUser) {
  document.querySelector('.profile-container').innerHTML = `
    <a href="/pages/accounts/user_page.html" class="profile">
       <img class="profile-img" src="/assets/images/icons/logged_user.svg" alt="" />
   
    <span class="profile-name">${matchingUser.getFirstName()}</span>
     <img
      class="dropdown-icon"
      src="/assets/images/icons/drop-down.svg"
      alt=""
    />
     </a>
    `;
}
updateCartQunatity();
loadSearch();
document.querySelector(".orders-grid").addEventListener("click", (event) => {
  const button = event.target.closest(".order-details");
  if (!button) return;
  const orderId = button.dataset.orderId;
  const orderIndex = getOrderIndex(orderId);
  if (orderIndex === -1) return;
  window.location.href = `order_id_details.html?orderIndex=${orderIndex}`;
});
