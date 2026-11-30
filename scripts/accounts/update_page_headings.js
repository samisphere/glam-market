import { getUser } from "../../data/user.js";

export function updatePageHeader() {
const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
const matchingUser = getUser(loggedInUser.email, loggedInUser.password)
document.title = matchingUser.getFullName()
document.querySelector('.welcome-title').textContent = `Hello, ${matchingUser.getFirstName()}`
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
