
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
        window.location.href = "index.html#dashboard";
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
      window.location.href = "index.html";
    });
  }

  // EXPLORE FOOD CATEGORIES
  const explore = document.getElementById("exploreAgain");

  if (explore) {
    explore.addEventListener("click", function (event) {
      event.preventDefault();

      if (home && dashboard) {
        dashboard.classList.add("hidden");
        home.classList.remove("hidden");
        window.location.hash = "categories";

        const categories = document.getElementById("categories");
        if (categories) {
          categories.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  }

  // FOOD CATEGORY DETAILS
  const foodDetails = {
    fruits: {
      title: "Fruits 🍎",
      description: "Apples, bananas and oranges provide vitamins, minerals and fibre."
    },
    vegetables: {
      title: "Vegetables 🥦",
      description: "Carrots, spinach and broccoli provide vitamins, minerals and fibre."
    },
    grains: {
      title: "Whole Grains 🌾",
      description: "Oats, brown rice and millets provide energy and fibre."
    },
    protein: {
      title: "Protein Foods 🥚",
      description: "Eggs, beans, lentils and nuts provide protein."
    },
    calcium: {
      title: "Calcium Rich Foods 🥛",
      description: "Milk, curd and ragi provide calcium for bones and teeth."
    },
    water: {
      title: "Water 💧",
      description: "Water supports hydration and digestion."
    }
  };

  const detailBox = document.getElementById("foodDetails");

  document.querySelectorAll("[data-food]").forEach(function (card) {
    card.addEventListener("click", function () {
      const food = foodDetails[card.dataset.food];

      if (food && detailBox) {
        detailBox.innerHTML =
          "<h2>" + food.title + "</h2><p>" +
          food.description + "</p>";

        detailBox.classList.remove("hidden");
        detailBox.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }
    });
  });

});


