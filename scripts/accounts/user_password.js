import { updateCartQunatity } from "../../data/cart.js";
import { getUser } from "../../data/user.js";
import { loadSearch } from "../search/search.js";
import { logout } from "./logout.js";
import { updatePageHeader } from "./update_page_headings.js";

loadSearch();
updateCartQunatity();
logout();
updatePageHeader();

const currentPasswordInput = document.querySelector(".current-password");
const newPasswordInput = document.querySelector(".new-password");
const confirmPasswordInput = document.querySelector(".confirm-password");

const currentPasswordField = document.querySelector(".js-current-password");
const newPasswordField = document.querySelector(".js-new-password");
const confirmPasswordField = document.querySelector(".js-confirm-password");

const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
const matchedUser = getUser(loggedInUser.email, loggedInUser.password);
const welcomeTitle = document.querySelector(".welcome-title");
welcomeTitle.innerHTML = `Change Password`;

const doneButton = document.querySelector(".done-button");
doneButton.addEventListener("click", () => {
  if (currentPasswordInput.value === "") {
    currentPasswordField.classList.add("empty");
  }
  if (newPasswordInput.value === "") {
    newPasswordField.classList.add("empty");
  }
  if (confirmPasswordInput.value === "") {
    confirmPasswordField.classList.add("empty");
  }
  if (newPasswordInput.value !== confirmPasswordInput.value) {
    document
      .querySelector(".confirm-password-error-message")
      .classList.add("show");
  } else {
    document
      .querySelector(".confirm-password-error-message")
      .classList.remove("show");
  }
  if (currentPasswordInput.value !== matchedUser.password) {
    document
      .querySelector(".current-password-error-message")
      .classList.add("show");
  } else {
    document
      .querySelector(".current-password-error-message")
      .classList.remove("show");
  }
  if (!isPasswordValid()) {
    document.querySelector(".new-password-error-message").classList.add("show");
  } else {
    document
      .querySelector(".new-password-error-message")
      .classList.remove("show");
  }
  if (
    currentPasswordInput.value !== "" &&
    currentPasswordInput.value === matchedUser.password &&
    newPasswordInput.value !== "" &&
    confirmPasswordInput.value !== "" &&
    newPasswordInput.value === confirmPasswordInput.value &&
    isPasswordValid()
  ) {
    matchedUser.updateUserPassword(newPasswordInput.value);
    sessionStorage.setItem(
      "loggedInUser",
      JSON.stringify({
        email: matchedUser.email,
        password: matchedUser.password,
      })
    );
    document.querySelector(".success-message").style.display = "flex";
    setTimeout(() => {
      document.querySelector(".success-message").style.display = "none";
      currentPasswordInput.value = "";
      newPasswordInput.value = "";
      confirmPasswordInput.value = "";
    }, 3000);
  }
});

const currentEyeButton = document.querySelector(".current-eye");
const newEyeButton = document.querySelector(".new-eye");
const confirmEyeButton = document.querySelector(".confirm-eye");
currentEyeButton.addEventListener("click", () => {
  if (currentPasswordInput.type === "password") {
    currentEyeButton.innerHTML = `<img src="../../assets/images/icons/open-eye.svg" alt="" />`;
    currentPasswordInput.type = "text";
  } else if (currentPasswordInput.type === "text") {
    currentEyeButton.innerHTML = `<img src="../../assets/images/icons/closed-eye.svg" alt="" />`;
    currentPasswordInput.type = "password";
  }
});
newEyeButton.addEventListener("click", () => {
  if (newPasswordInput.type === "password") {
    newEyeButton.innerHTML = `<img src="../../assets/images/icons/open-eye.svg" alt="" />`;
    newPasswordInput.type = "text";
  } else if (newPasswordInput.type === "text") {
    newEyeButton.innerHTML = `<img src="../../assets/images/icons/closed-eye.svg" alt="" />`;
    newPasswordInput.type = "password";
  }
});
confirmEyeButton.addEventListener("click", () => {
  if (confirmPasswordInput.type === "password") {
    confirmEyeButton.innerHTML = `<img src="../../assets/images/icons/open-eye.svg" alt="" />`;
    confirmPasswordInput.type = "text";
  } else if (confirmPasswordInput.type === "text") {
    confirmEyeButton.innerHTML = `<img src="../../assets/images/icons/closed-eye.svg" alt="" />`;
    confirmPasswordInput.type = "password";
  }
});
function checkPasswordRequirements() {
  const password = newPasswordInput.value;
  const requirements = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  Object.entries(requirements).forEach(([id, isValid]) => {
    const requirement = document.getElementById(id);
    const icon = requirement.querySelector(".requirement-icon");

    if (isValid) {
      requirement.classList.add("valid");
      icon.textContent = "✓";
    } else {
      requirement.classList.remove("valid");
      icon.textContent = "✕";
    }
  });
}
function isPasswordValid() {
  const password = newPasswordInput.value;

  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  );
}
newPasswordInput.addEventListener("input", () => {
  newPasswordField.classList.remove("empty");
  document
    .querySelector(".new-password-error-message")
    .classList.remove("show");
  if (newPasswordInput.value.length > 0) {
    document.querySelector(".password-requirements").style.display = "flex";
  } else {
    document.querySelector(".password-requirements").style.display = "none";
  }
  checkPasswordRequirements();
});
newPasswordInput.addEventListener("blur", () => {
  const passwordRequirements = document.querySelector(".password-requirements");
    passwordRequirements.style.display = "none";
});
currentPasswordInput.addEventListener("input", () => {
  document
    .querySelector(".current-password-error-message")
    .classList.remove("show");
});
confirmPasswordInput.addEventListener("input", () => {
  document
    .querySelector(".confirm-password-error-message")
    .classList.remove("show");
});
