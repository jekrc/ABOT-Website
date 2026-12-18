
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

  function doLogout() {
    fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" })
      .catch(function () {})
      .then(toLogin);
  }

  // Log out button in the sidebar AND next to the avatar, so it is always visible
  function addLogout() {
    var nav = document.querySelector(".side-nav");
    if (nav && !nav.querySelector("[data-logout]")) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "side-link";
      btn.setAttribute("data-logout", "");
      btn.innerHTML =
        '<i class="fa-solid fa-right-from-bracket" aria-hidden="true"></i><span>Log out</span>';
      btn.addEventListener("click", doLogout);
      nav.appendChild(btn);
    }

    var top = document.querySelector(".hero-top");
    if (top && !top.querySelector(".hero-logout")) {
      var b2 = document.createElement("button");
      b2.type = "button";
      b2.className = "hero-logout";
      b2.textContent = "Log out";
      b2.style.cssText =
        "background:transparent;color:#fff;border:1px solid rgba(255,255,255,.75);" +
        "border-radius:999px;padding:6px 14px;font:inherit;font-weight:600;cursor:pointer;" +
        "white-space:nowrap";
      b2.addEventListener("click", doLogout);
      var avatar = top.querySelector(".hero-avatar");
      top.insertBefore(b2, avatar || null);
    }
  }

  // Farmers see only their own products and orders
  function applyFarmerView(name) {
    var acct = document.getElementById("fAcct");
    if (acct && acct.closest(".prodedit-field"))
      acct.closest(".prodedit-field").hidden = true;

    // Pre-fill the farmer name when adding a product
    var addBtn = document.getElementById("addBtn");
    if (addBtn)
      addBtn.addEventListener("click", function () {
        setTimeout(function () {
          var f = document.getElementById("fFarmer");
          if (f && !f.value.trim()) f.value = name;
        }, 0);
      });
  }

  fetch("/api/auth/me", { credentials: "same-origin" })
    .then(function (res) {
      if (!res.ok) throw new Error("not signed in");
      return res.json();
    })
    .then(function (me) {
      var role = me && me.role;
      if (role !== "admin" && role !== "farmer") return toLogin();

      var name = me.name || me.user || "Admin";
      document.querySelectorAll(".hero-name").forEach(function (el) {
        el.textContent = name + "!";
      });
      document.querySelectorAll(".hero-avatar").forEach(function (el) {
        el.textContent = initials(name);
        el.title = name;
      });
      if (role === "farmer") applyFarmerView(name);
      addLogout();
    })
    .catch(toLogin);
})();