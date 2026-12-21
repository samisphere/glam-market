import { loadSearch } from "../search/search.js";
import { updateCartQunatity } from "../../data/cart.js";
import { logout } from "./logout.js";
import { updatePageHeader } from "./update_page_headings.js";
import { getUser } from "../../data/user.js";
import { getUserOrders } from "../../data/order.js";
import { getProduct } from "../../data/products.js";

loadSearch()
updateCartQunatity()
logout()
updatePageHeader()

const recentOrderId = document.querySelector('.order-id')
const recentOrderDetail = document.querySelector('.cost-detail')
const moreOrderDetail = document.querySelector('.more-details')
const productImage = document.querySelector(".main-image");
const secondProductImage = document.querySelector(".second-image");

const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
const matchedUser = getUser(loggedInUser.email, loggedInUser.password)
const userOrders = getUserOrders(matchedUser.id)
const order = userOrders[userOrders.length - 1]
const product = getProduct(order.items[0].productId);

productImage.src = `../../assets/${product.image}`;
if (order.items.length > 1) {
  const secondProduct = getProduct(order.items[1].productId);
  secondProductImage.src = `../../assets/${secondProduct.image}`;
  secondProductImage.style.display = "block";
} else {
  secondProductImage.style.display = "none";
}

recentOrderId.textContent = order.id
recentOrderDetail.textContent = 
  `
  Placed on ${order.orderDate} | ${order.totalItems} items | QAR ${order.totalPrice}
  `
moreOrderDetail.textContent = `${order.address.zone} Zone, ${order.address.street} || ${order.address.city}, ${order.address.country}`


