document.addEventListener("DOMContentLoaded", function () {

  // LOGIN PAGE
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value;
      const message = document.getElementById("loginMessage");

      if (username === "student" && password === "healthy123") {
        sessionStorage.setItem("healthyBitesLoggedIn", "true");
        window.location.href = "./index.html#dashboard";
      } else {
        message.textContent = "Incorrect username or password!";
      }
    });
  }

  // HOME PAGE DASHBOARD
  const home = document.getElementById("homeContent");
  const dashboard = document.getElementById("dashboard");

  function updatePage() {
    if (!home || !dashboard) return;

    const loggedIn =
      sessionStorage.getItem("healthyBitesLoggedIn") === "true";

    if (loggedIn && window.location.hash === "#dashboard") {
      home.classList.add("hidden");
      dashboard.classList.remove("hidden");
      window.scrollTo(0, 0);
    } else {
      home.classList.remove("hidden");
      dashboard.classList.add("hidden");
    }
  }

  updatePage();
  window.addEventListener("hashchange", updatePage);

  // LOGOUT
  const logout = document.getElementById("logoutBtn");

  if (logout) {
    logout.addEventListener("click", function () {
      sessionStorage.removeItem("healthyBitesLoggedIn");
      window.location.href = "./index.html";
    });
  }

  // RETURN TO FOOD CATEGORIES
  const explore = document.getElementById("exploreAgain");

  if (explore) {
    explore.addEventListener("click", function (event) {
      event.preventDefault();

      if (home && dashboard) {
        dashboard.classList.add("hidden");
        home.classList.remove("hidden");

        window.location.hash = "categories";
        document.getElementById("categories").scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  }

});

