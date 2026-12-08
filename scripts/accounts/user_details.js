import { updateCartQunatity } from "../../data/cart.js";
import { deleteUser, getUser, updateUser } from "../../data/user.js";
import { logout } from "./logout.js";
import { updatePageHeader } from "./update_page_headings.js";
import { loadSearch } from "../search/search.js";

loadSearch();
updateCartQunatity();
logout();
updatePageHeader()

const welcomeTitle = document.querySelector(".welcome-title");
const nameField = document.querySelector(".name-field-value");
const emailField = document.querySelector(".email-field-value");
const editButton = document.querySelector(".edit-button");
const deleteButton = document.querySelector(".delete-button");
const deleteOverlay = document.querySelector(".delete-overlay");
const goodByeOverlay = document.querySelector(".goodbye-overlay");

const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
const matchingUser = getUser(loggedInUser.email, loggedInUser.password);
if (matchingUser) {
  document.title = matchingUser.getFullName();
  welcomeTitle.innerHTML = `${matchingUser.getFirstName()}'s Details`;
  nameField.innerHTML = matchingUser.getFullName();
  emailField.innerHTML = matchingUser.getEmail();
}
let fullName, email;
editButton.addEventListener("click", () => {
  if (editButton.textContent.trim() === "Edit") {
    editButton.innerHTML = `<img src="../../assets/images/icons/check.svg" alt="" /> Done`;
    document.querySelector(".account-information-container").innerHTML = `
    <div class="form-field js-full-name">
      <label class="field-label" for="full-name">Full Name*</label>
      <input class="full-name" type="text" value="${matchingUser.getFullName()}" required/>
    </div>
    <div class="form-field js-email">
      <label class="field-label" for="email">Email*</label>
      <input class="email" type="email" value="${matchingUser.getEmail()}" required/>
    </div>
    `;
  } else if (editButton.textContent.trim() === "Done") {
    editButton.innerHTML = `<img src="../../assets/images/icons/edit_icon.svg" alt="" />Edit`;
    window.location.href = 'user_details.html'
    fullName = document.querySelector(".full-name").value;
    email = document.querySelector(".email").value;
    updateUser(matchingUser, fullName, email)
    sessionStorage.setItem('loggedInUser', JSON.stringify(matchingUser))
    document.querySelector(".account-information-container").innerHTML = `
    <div class="account-informations">
      <div class="field-name">FULL NAME</div>
      <div class="field-value name-field-value">${matchingUser.getFullName()}</div>
    </div>
    <div class="account-informations">
      <div class="field-name">EMAIL</div>
      <div class="field-value email-field-value">${matchingUser.getEmail()}</div>
    </div>
    `;
  }
});

deleteButton.addEventListener("click", () => {
  deleteOverlay.style.display = "flex";
  document.querySelector(".cancel-delete").addEventListener("click", () => {
    deleteOverlay.style.display = "none";
  });
  document.querySelector(".confirm-delete").addEventListener("click", () => {
    deleteOverlay.style.display = "none";
    goodByeOverlay.style.display = "flex"
    setTimeout(() => {
      goodByeOverlay.style.display = "none"
      window.location.href = '../../glam_market.html'
    }, 3000)
    sessionStorage.removeItem('loggedInUser')
    deleteUser(matchingUser)
  });
});
