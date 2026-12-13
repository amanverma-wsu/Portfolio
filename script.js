(function () {
  "use strict";
  var root = document.documentElement;
  var KEY = "theme";

  function systemTheme() {
    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  // Ensure an explicit theme is set (the inline head script usually does this first).
  var saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch (e) {}
  if (!root.getAttribute("data-theme")) {
    root.setAttribute("data-theme", saved || systemTheme());
  }

  var btn = document.querySelector(".theme-toggle");
  if (btn) {
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem(KEY, next);
      } catch (e) {}
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
