import { addUser } from "../../data/user.js";

const fullNameInput = document.querySelector(".full-name");
const emailInput = document.querySelector(".email");
const passwordInput = document.querySelector(".password");
const confirmPasswordInput = document.querySelector(".confirm-password");
const fullNameField = document.querySelector(".js-full-name");
const emailField = document.querySelector(".js-email");
const passwordField = document.querySelector(".js-password");
const confirmPasswordField = document.querySelector(".js-confirm-password");
const createAccountButton = document.querySelector(".create_account-button");

//password eye icon
const eyeButton = document.querySelector(".eye");
const confirmEyeButton = document.querySelector(".confirm-eye");
eyeButton.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    eyeButton.innerHTML = `<img src="../../assets/images/icons/open-eye.svg" alt="" />`;
    passwordInput.type = "text";
  } else if (passwordInput.type === "text") {
    eyeButton.innerHTML = `<img src="../../assets/images/icons/closed-eye.svg" alt="" />`;
    passwordInput.type = "password";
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

createAccountButton.addEventListener("click", () => {
  if (fullNameInput.value.trim() === "") {
    fullNameField.classList.add("empty");
  }
  if (emailInput.value.trim() === "") {
    emailField.classList.add("empty");
  } else if (!emailInput.checkValidity()) {
    document.querySelector(".email-error-message").classList.add("show");
    setTimeout(() => {
      document.querySelector(".email-error-message").classList.remove("show");
    }, 2000);
    emailField.classList.add("empty");
  }
  if (passwordInput.value === "") {
    passwordField.classList.add("empty");
  }
  if (confirmPasswordInput.value === "") {
    confirmPasswordField.classList.add("empty");
  }
  if (passwordInput.value === confirmPasswordInput.value) {
    document.querySelector(".error-message").classList.remove("show");
  } else {
    document.querySelector(".error-message").classList.add("show");
  }
  const user = {
    fullName: fullNameInput.value,
    email: emailInput.value,
    password: passwordInput.value,
    address: {
      address : []
    },
    orders: {
      orders: []
    }
  }
  addUser(user)
  window.location.href = '../../glam_market.html'
});
fullNameInput.addEventListener("input", () => {
  fullNameField.classList.remove("empty");
});

emailInput.addEventListener("input", () => {
  emailField.classList.remove("empty");
});

passwordInput.addEventListener("input", () => {
  passwordField.classList.remove("empty");
  document.querySelector(".error-message").classList.remove("show");
});

confirmPasswordInput.addEventListener("input", () => {
  confirmPasswordField.classList.remove("empty");
  document.querySelector(".error-message").classList.remove("show");
});
