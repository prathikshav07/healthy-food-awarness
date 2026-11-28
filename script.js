
document.addEventListener("DOMContentLoaded", function () {

  // LOGIN
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value;
      const message = document.getElementById("loginMessage");

      if (username === "student" && password === "healthy123") {
        sessionStorage.setItem("healthyBitesLoggedIn", "true");
        window.location.assign("./index.html#dashboard");
      } else {
        message.textContent = "Incorrect username or password!";
      }
    });
  }

  // HOME AND DASHBOARD
  const home = document.getElementById("homeContent");
  const dashboard = document.getElementById("dashboard");

  function updatePage() {
    if (!home || !dashboard) return;

    const loggedIn =
      sessionStorage.getItem("healthyBitesLoggedIn") === "true";

    if (loggedIn && location.hash === "#dashboard") {
      home.classList.add("hidden");
      dashboard.classList.remove("hidden");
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

  // EXPLORE AGAIN
  const explore = document.getElementById("exploreAgain");

  if (explore) {
    explore.addEventListener("click", function (event) {
      event.preventDefault();

      if (home && dashboard) {
        dashboard.classList.add("hidden");
        home.classList.remove("hidden");
        history.replaceState(null, "", "#categories");

        const categories = document.getElementById("categories");
        if (categories) {
          categories.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  }

  // FOOD CATEGORY DETAILS
  const foodDetails = {
    fruits: ["Fruits 🍎", "Apples, bananas, oranges and mangoes provide vitamins, minerals and fibre."],
    vegetables: ["Vegetables 🥦", "Carrots, spinach and broccoli provide vitamins and fibre."],
    grains: ["Whole Grains 🌾", "Oats, brown rice and millets provide energy and fibre."],
    protein: ["Protein Foods 🥚", "Eggs, beans, lentils and nuts provide protein."],
    calcium: ["Calcium Rich Foods 🥛", "Milk, curd and ragi provide calcium for healthy bones."],
    water: ["Water 💧", "Water supports hydration, digestion and body temperature."]
  };

  const detailBox = document.getElementById("foodDetails");

  document.querySelectorAll("[data-food]").forEach(function (card) {

    function showDetails() {
      const food = foodDetails[card.dataset.food];

      if (food && detailBox) {
        detailBox.innerHTML =
          "<h2>" + food[0] + "</h2><p>" + food[1] + "</p>";

        detailBox.classList.remove("hidden");
        detailBox.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }
    }

    card.addEventListener("click", showDetails);

    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showDetails();
      }
    });
  });

});



