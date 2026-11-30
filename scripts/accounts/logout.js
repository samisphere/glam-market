export function logout() {
  const logoutOverlay = document.querySelector(".logout-overlay");
  const cancelLogout = document.querySelector(".cancel-logout");
  const confirmLogout = document.querySelector(".confirm-logout");
  const logoutButton = document.querySelector(".logout");
  logoutButton.addEventListener("click", () => {
    console.log("working button");
    logoutOverlay.style.display = "flex";
    cancelLogout.addEventListener("click", () => {
      logoutOverlay.style.display = "none";
    });
    confirmLogout.addEventListener("click", () => {
      sessionStorage.removeItem("loggedInUser");
      window.location.href = "../../glam_market.html";
    });
  });
}
