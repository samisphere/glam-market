import { loadSearch } from "../search/search.js";
import { updateCartQunatity } from "../../data/cart.js";

loadSearch()
updateCartQunatity()
const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
const [firstName, lastName] = loggedInUser.fullName.split(" ");
document.title = `${firstName} ${lastName}`
document.querySelector('.profile-container').innerHTML = `
    <a href="/pages/accounts/user_page.html" class="profile">
       <img class="profile-img" src="/assets/images/icons/logged_user.svg" alt="" />
    </a>
    <span class="profile-name">${firstName}</span>
     <img
      class="dropdown-icon"
      src="/assets/images/icons/drop-down.svg"
      alt=""
    />
    `;


const logoutOverlay = document.querySelector('.logout-overlay')
const cancelLogout = document.querySelector('.cancel-logout')
const confirmLogout = document.querySelector('.confirm-logout')
const logoutButton = document.querySelector('.logout')
logoutButton.addEventListener('click', () => {
  console.log('working button');
  logoutOverlay.style.display = 'flex'
  cancelLogout.addEventListener('click', () => {
    window.location.href = 'user_page.html'
  })
  confirmLogout.addEventListener('click', () => {
    sessionStorage.removeItem('loggedInUser')
    window.location.href = '../../glam_market.html'
  })
  
})
