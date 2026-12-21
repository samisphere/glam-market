import { addToCart, getCartItemQuantity, updateCartQunatity } from "../../data/cart.js";
import { showLimitPopup } from "./limit_popup.js";

export function handleAddToCart(productId, productQuantity, addedMessge) {
  const productQuantityInCart = getCartItemQuantity(productId)
  const selectedProductQuantity = productQuantityInCart ? productQuantityInCart : 1
  const quantity = Number(productQuantity.textContent)
  const totalQuantity = quantity + selectedProductQuantity
  if (totalQuantity <= 10) {
    addToCart(productId, quantity);
    updateCartQunatity()
    displayAddedMessage(addedMessge)
  } else {
    showLimitPopup()
  }
}
function displayAddedMessage(addedMessge) {
  addedMessge.classList.add("visible");
  setTimeout(() => {
    addedMessge.classList.remove("visible");
  }, 1500);
}
