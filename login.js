
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (email === "" || password === "") {
    message.textContent = "Please fill in all fields.";
    return;
  }

  message.textContent =
    "Login form validated! Connect a backend to authenticate your account.";
});
