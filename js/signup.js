function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

var nameInput = document.querySelector("#SignUp input[type='text']");
var emailInput = document.querySelector("#SignUp input[type='email']");
var passwordInput = document.querySelector("#SignUp input[type='password']");
var signUpBtn = document.getElementById("signUpBtn");
var messageBox = document.getElementById("signUpMessage");

if (signUpBtn) {
  signUpBtn.addEventListener("click", function (e) {
    e.preventDefault();

    var name = nameInput.value.trim();
    var email = emailInput.value.trim();
    var password = passwordInput.value.trim();

    messageBox.textContent = "";
    messageBox.className = "";

    if (name === "" || email === "" || password === "") {
      showMessage("All fields are required!", "text-danger");
      return;
    }

    var emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email)) {
      showMessage("Please enter a valid email address.", "text-danger");
      return;
    }

    var users = getUsers();

    var exist = users.find(u => u.email === email);
    if (exist) {
      showMessage("This email is already registered. Please use another one.", "text-danger");
      return;
    }

    var newUser = { name, email, password };
    users.push(newUser);
    saveUsers(users);

    showMessage("Registration successful!", "text-success");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
  });
}

function showMessage(text, className) {
  messageBox.textContent = text;
  messageBox.className = className;
}

