function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

var emailInput = document.querySelector("#LogIn input[type='email']");
var passwordInput = document.querySelector("#LogIn input[type='password']");
var loginBtn = document.getElementById("loginBtn");
var messageBox = document.getElementById("loginMessage");

if (loginBtn) {
  loginBtn.addEventListener("click", function (e) {
    e.preventDefault();

    var email = emailInput.value.trim();
    var password = passwordInput.value.trim();

    messageBox.textContent = "";
    messageBox.className = "";

    if (email === "" || password === "") {
      showMessage("All fields are required!", "text-danger");
      return;
    }

    var users = getUsers();
    var user = users.find(u => u.email === email);

    if (!user) {
      showMessage("Email not registered.", "text-danger");
      return;
    }

    if (user.password !== password) {
      showMessage("Wrong password.", "text-danger");
      return;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(user));
    showMessage("Login successful!", "text-success");

    setTimeout(() => {
      window.location.href = "home.html";
    }, 1500);
  });
}

function showMessage(text, className) {
  messageBox.textContent = text;
  messageBox.className = className;
}
