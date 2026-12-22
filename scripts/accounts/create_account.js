import { addUser, getUsers } from "../../data/user.js";

const fullNameInput = document.querySelector(".full-name");
const emailInput = document.querySelector(".email");
const passwordInput = document.querySelector(".password");
const confirmPasswordInput = document.querySelector(".confirm-password");
const fullNameField = document.querySelector(".js-full-name");
const emailField = document.querySelector(".js-email");
const passwordField = document.querySelector(".js-password");
const confirmPasswordField = document.querySelector(".js-confirm-password");
const createAccountButton = document.querySelector(".create_account-button");
const createAccountForm = document.querySelector(".create-account-form");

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
const users = getUsers()

createAccountForm.addEventListener("submit", (event) => {
  event.preventDefault()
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
  if (!isPasswordValid()) {
    passwordField.classList.add("empty");
    return;
  }
  if (confirmPasswordInput.value === "") {
    confirmPasswordField.classList.add("empty");
  }
  if (passwordInput.value === confirmPasswordInput.value) {
    document.querySelector(".error-message").classList.remove("show");
  } else {
    document.querySelector(".error-message").classList.add("show");
  }

    if (isEmailExists(emailInput.value)) {
      document.querySelector(".email-exists-message").classList.add("show");
      setTimeout(() => {
        document.querySelector(".email-exists-message").classList.remove("show");
      }, 2000);
      emailField.classList.add("empty");
    }


  if (
    fullNameInput.value !== "" &&
    emailInput.value !== "" &&
    passwordInput.value !== "" &&
    confirmPasswordInput.value === passwordInput.value &&
    isPasswordValid() && emailInput.checkValidity() && !isEmailExists(emailInput.value)
  ) {
    const user = {
      fullName: fullNameInput.value.trim(),
      email: emailInput.value.trim(),
      password: passwordInput.value,
      addressc: [],
      orders: [],
    };
    addUser(user);
    window.location.href = "../../glam_market.html";
  }
});
fullNameInput.addEventListener("input", () => {
  fullNameField.classList.remove("empty");
});

emailInput.addEventListener("input", () => {
  emailField.classList.remove("empty");
});
function isEmailExists(email) {
  return users.some((user) => user.email === email);
}
function checkPasswordRequirements() {
  const passwordRequirements = document.querySelector(".password-requirements");
  passwordInput.addEventListener("focus", () => {
    passwordRequirements.style.display = "flex";
  });
  passwordInput.addEventListener("blur", () => {
    passwordRequirements.style.display = "none";
  });
  const password = passwordInput.value;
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
  const password = passwordInput.value;

  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  );
}
passwordInput.addEventListener("input", () => {
  passwordField.classList.remove("empty");
  document.querySelector(".error-message").classList.remove("show");
  if (passwordInput.value.length > 0) {
    document.querySelector(".password-requirements").style.display = "flex";
  } else {
    document.querySelector(".password-requirements").style.display = "none";
  }
  checkPasswordRequirements();
});

confirmPasswordInput.addEventListener("input", () => {
  confirmPasswordField.classList.remove("empty");
  document.querySelector(".error-message").classList.remove("show");
});
