// admin-session.js: connects the admin panel to the C# backend login.
// - Checks /api/auth/me (SQL Server account). Non-admins are sent back to the login page.
// - Shows the logged-in admin's name and initials in the header.
// - Adds a Log out button to the sidebar.
(function () {
  "use strict";

  var LOGIN_URL = "/#login";

  function toLogin() {
    window.location.replace(LOGIN_URL);
  }

  function initials(name) {
    var parts = String(name || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!parts.length) return "A";
    var first = parts[0].charAt(0);
    var last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : "";
    return (first + last).toUpperCase();
  }

  function addLogout() {
    var nav = document.querySelector(".side-nav");
    if (!nav || nav.querySelector("[data-logout]")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "side-link";
    btn.setAttribute("data-logout", "");
    btn.innerHTML =
      '<i class="fa-solid fa-right-from-bracket" aria-hidden="true"></i><span>Log out</span>';
    btn.addEventListener("click", function () {
      fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" })
        .catch(function () {})
        .then(toLogin);
    });
    nav.appendChild(btn);
  }

  fetch("/api/auth/me", { credentials: "same-origin" })
    .then(function (res) {
      if (!res.ok) throw new Error("not signed in");
      return res.json();
    })
    .then(function (me) {
      if (!me || me.role !== "admin") return toLogin();

      var name = me.name || me.user || "Admin";
      document.querySelectorAll(".hero-name").forEach(function (el) {
        el.textContent = name + "!";
      });
      document.querySelectorAll(".hero-avatar").forEach(function (el) {
        el.textContent = initials(name);
        el.title = name;
      });
      addLogout();
    })
    .catch(toLogin);
})();
