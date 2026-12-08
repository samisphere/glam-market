import { updateCartQunatity } from "../../data/cart.js";
import { getUser } from "../../data/user.js";
import { logout } from "./logout.js";
import { updatePageHeader } from "./update_page_headings.js";
import { loadSearch } from "../search/search.js";

loadSearch();
updateCartQunatity();
logout();
updatePageHeader();
const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
const matchingUser = getUser(loggedInUser.email, loggedInUser.password);
const welcomeTitle = document.querySelector(".welcome-title");
welcomeTitle.innerHTML = `${matchingUser.getFirstName()}'s Addresses`;
 
const matchingUserAddress = matchingUser.address;
if (matchingUserAddress.length === 0) {
  document.querySelector(".page-details-title").style.display = "none";
  document.querySelector(".default-add-address").style.display = "none";
  document.querySelector(".empty-address-container").style.display = "flex";
  document.querySelector(".address-form").style.display = "none";
} else if (matchingUserAddress.length === 5) {
  document.querySelector(".page-details-title").style.display = "flex";
  document.querySelector(".empty-address-container").style.display = "none";
  document.querySelector(".default-add-address").style.display = "none";
  loadAddress()
} else {
  document.querySelector(".page-details-title").style.display = "flex";
  document.querySelector(".empty-address-container").style.display = "none";
  document.querySelector(".address-form").style.display = "none";
  document.querySelector(".saved-shipping-address").style.display = "flex";
  loadAddress()
}
function loadAddress() {
  let savedAddress = "";
  matchingUserAddress.forEach((address) => {
    let addressType = "";
    if (address.type === "Home") {
      addressType = `
      <img src="../../assets/images/icons/home.svg" alt="" />
      <span>Home</span>
    `;
    }
    if (address.type === "Apartment") {
      addressType = `
      <img src="../../assets/images/icons/apartment.svg" alt="" />
      <span>Apartment</span>
      `;
    }
    if (address.type === "Office") {
      addressType = `
      <img src="../../assets/images/icons/briefcase.svg" alt="" />
      <span>Office</span>
      `;
    }
    savedAddress += `
    <div class="saved-address-card">
      <div class="saved-country-city-container">
        <div class="saved-icon"><img src="../../assets/images/icons/delivered-location.svg" alt=""></div>
        <div class="address-type-details">
          <div class="address-type">
          ${addressType}
          </div>
          <div class="country-city-zone">
            <div class="country-city">${address.country}, ${address.city}</div>
            <div class="zone">Zone: ${address.zone}</div>
          </div>
        </div>
      </div>
      <div class="address-divider"></div>
      <div class="address-details">
        <div class="address-detail">
          Street
          <div class="address-detail-value street">${address.street}  </div>
        </div>
        <div class="address-detail">
          Building
          <div class="address-detail-value building">${address.building}</div>
        </div>
        <div class="address-detail">
          P.O. Box
          <div class="address-detail-value po">${address.poBox}</div>
        </div>
        <div class="address-detail">
          Mobile Number
          <div class="address-detail-value phone">${address.phoneNumber}</div>
        </div>
      </div>
      <button type="button" class="delete-address-button" data-address-id="${address.id}">
        <img src="../../assets/images/icons/trash_red.svg" alt="" />
      </button>
    </div>
    `;
  });
  document.querySelector(".saved-shipping-address").innerHTML = savedAddress;
}
const addAddressButton = document.querySelectorAll(".add-address-button");
const saveAddressButton = document.querySelector(".save-address");

addAddressButton.forEach((addButton) => {
  addButton.addEventListener("click", () => {
    document.querySelector(".empty-address-container").style.display = "none";
    document.querySelector(".saved-shipping-address").style.display = "none";
    document.querySelector(".page-details-title").innerHTML = "Add Address";
    document.querySelector(".page-details-title").style.display = "flex";
    document.querySelector(".address-form").style.display = "grid";
  });
});

const addressTypeButtons = document.querySelectorAll(".address-type-btn");
addressTypeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    addressTypeButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
  });
});

saveAddressButton.addEventListener("click", () => {
  const addressForm = document.querySelector(".address-form");
  if (!addressForm.checkValidity()) {
    addressForm.reportValidity();
    return;
  }
  const recipientNameInput = document.querySelector(".recipient-name-input");
  const countryInput = document.querySelector(".country-input");
  const cityInput = document.querySelector(".city-input");
  const streetInput = document.querySelector(".street-input");
  const zoneInput = document.querySelector(".zone-input");
  const buildingInput = document.querySelector(".building-input");
  const poBoxInput = document.querySelector(".po-input");
  if (poBoxInput.value.trim() === "") {
    poBoxInput.value = "N/A";
  }
  const phoneNumberInput = document.querySelector(".phone-input");
  const selectedAddressType = document.querySelector(".address-type-btn.active")
    .dataset.type;
  const newAddress = {
    userId: matchingUser.id,
    type: selectedAddressType,
    recipientName: recipientNameInput.value,
    country: countryInput.value,
    city: cityInput.value,
    street: streetInput.value,
    zone: zoneInput.value,
    building: buildingInput.value,
    poBox: poBoxInput.value,
    phoneNumber: phoneNumberInput.value,
  };

  matchingUser.addAddress(newAddress);
  sessionStorage.setItem("loggedInUser", JSON.stringify(matchingUser));
  window.location.href = "user_address.html";
});

document.querySelectorAll(".delete-address-button").forEach((deleteButton) => {
  deleteButton.addEventListener("click", () => {
    matchingUser.removeAddress(parseInt(deleteButton.dataset.addressId));
    sessionStorage.setItem("loggedInUser", JSON.stringify(matchingUser));
    window.location.href = "user_address.html";
  });
});

document.querySelector(".cancel-address").addEventListener("click", () => {
  window.location.href = "user_address.html";
});
