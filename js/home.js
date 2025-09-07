var user = JSON.parse(localStorage.getItem("loggedInUser"));

if (!user) {
  window.location.href = "index.html";
}
var welcomeMsg = document.getElementById("welcomeMsg");
if (welcomeMsg && user) {
  welcomeMsg.textContent = "Welcome, " + user.name;
}

var logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
  });
}
