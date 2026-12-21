import {
  addToCart,
  getCartItemQuantity,
  updateCartQunatity,
} from "../../data/cart.js";
import { showLimitPopup } from "./limit_popup.js";

export function handleAddToCart(productId, productQuantity, addedMessge) {
  const existingProductQuantity = getCartItemQuantity(productId);
  const quantity = Number(
    typeof productQuantity === "number"
      ? productQuantity
      : productQuantity.textContent,
  );
  const totalQuantity = quantity + existingProductQuantity;
  if (totalQuantity <= 10) {
    addToCart(productId, quantity);
    updateCartQunatity();
    displayAddedMessage(addedMessge);
    return true
  } else {
    showLimitPopup();
    return false
  }
}
function displayAddedMessage(addedMessge) {
  addedMessge.classList.add("visible");
  setTimeout(() => {
    addedMessge.classList.remove("visible");
  }, 1500);
}
