(function () {
  "use strict";

  var list = document.getElementById("annList");
  if (!list) return;

  var MASCOT = "images/hello-kaboo.png";

  var $ = function (id) {
    return document.getElementById(id);
  };
  var form = $("annForm");
  var fTitle = $("fTitle");
  var fMessage = $("fMessage");
  var fCover = $("fCover");
  var fAudience = $("fAudience");
  var fDate = $("fDate");
  var formError = $("formError");
  var editorTitle = $("editorTitle");
  var publishBtn = $("publishBtn");
  var cancelBtn = $("cancelBtn");
  var dropZone = $("dropZone");
  var coverPreview = $("coverPreview");
  var dropText = $("dropText");
  var emptyState = $("emptyState");
  var confirmBox = $("confirmBox");
  var confirmText = $("confirmText");
  var toastEl = $("toast");
  var globalSearch = $("globalSearch");

  var AUDIENCE_LABEL = {
    everyone: "Everyone",
    farmers: "Farmers",
    buyers: "Buyers",
  };

  var announcements = [];

  var editingId = null;
  var removingId = null;
  var pendingCover = "";
  var query = "";
  var toastTimer = null;

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }

  function todayISO() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function formatDate(iso) {
    var p = iso.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function api(path, method, body) {
    return fetch("/api/" + path, {
      method: method || "GET",
      credentials: "same-origin",
      headers: body ? { "Content-Type": "application/json" } : {},
      body: body ? JSON.stringify(body) : undefined,
    }).then(
      function (res) {
        return res
          .json()
          .catch(function () {
            return {};
          })
          .then(function (data) {
            if (res.status === 401) {
              window.location.replace("/#login");
              throw new Error("Please log in again.");
            }
            if (res.status === 403)
              throw new Error("You do not have permission to do that.");
            if (!res.ok)
              throw new Error(
                data.message ||
                  data.title ||
                  "Request failed (" + res.status + ").",
              );
            return data;
          });
      },
      function () {
        throw new Error("Cannot reach the server. Is the C# backend running?");
      },
    );
  }

  function reload() {
    return api("announcements/all").then(function (rows) {
      announcements = rows;
    });
  }

  function fail(e) {
    toast(e && e.message ? e.message : String(e));
  }

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function render() {
    var q = query.trim().toLowerCase();
    var rows = announcements
      .filter(function (a) {
        return (
          !q ||
          a.title.toLowerCase().indexOf(q) > -1 ||
          a.message.toLowerCase().indexOf(q) > -1
        );
      })
      .sort(function (a, b) {
        return a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id;
      });

    list.innerHTML = rows
      .map(function (a) {
        return (
          '<article class="ann-card' +
          (a.id === editingId ? " is-editing" : "") +
          '" data-id="' +
          a.id +
          '">' +
          '<div class="ann-card-media"><img src="' +
          esc(a.cover || MASCOT) +
          '" alt="" loading="lazy"></div>' +
          '<div class="ann-card-body">' +
          '<h3 class="ann-card-title">' +
          esc(a.title) +
          "</h3>" +
          '<p class="ann-card-text">' +
          esc(a.message) +
          "</p>" +
          '<div class="ann-card-meta">' +
          "<span>Published \u00b7 " +
          formatDate(a.date) +
          " \u00b7</span>" +
          '<span class="ann-pill ann-pill--' +
          a.audience +
          '">' +
          AUDIENCE_LABEL[a.audience] +
          "</span>" +
          "</div>" +
          '<div class="ann-actions">' +
          '<button type="button" data-action="edit">Edit / Update</button>' +
          '<span class="prodlist-dot" aria-hidden="true">\u00b7</span>' +
          '<button type="button" data-action="remove">Remove</button>' +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    var none = rows.length === 0;
    emptyState.hidden = !none;
    if (none) {
      emptyState.textContent = q
        ? "No announcements match your search."
        : "No announcements yet. Use the form to publish your first one.";
    }
  }

  function setCover(src) {
    pendingCover = src || "";
    if (src) {
      coverPreview.src = src;
      coverPreview.hidden = false;
      dropZone.classList.add("has-image");
      dropText.firstElementChild.textContent = "Change photo";
    } else {
      coverPreview.removeAttribute("src");
      coverPreview.hidden = true;
      dropZone.classList.remove("has-image");
      dropText.firstElementChild.textContent = "Drop a photo here or browse";
    }
  }

  function showError(msg, field) {
    formError.textContent = msg;
    formError.hidden = false;
    [fTitle, fMessage, fDate].forEach(function (el) {
      el.classList.remove("is-invalid");
    });
    if (field) {
      field.classList.add("is-invalid");
      field.focus();
    }
  }

  function clearError() {
    formError.hidden = true;
    formError.textContent = "";
    [fTitle, fMessage, fDate].forEach(function (el) {
      el.classList.remove("is-invalid");
    });
  }

  function resetForm() {
    editingId = null;
    form.reset();
    fDate.value = todayISO();
    fAudience.value = "everyone";
    fCover.value = "";
    setCover("");
    clearError();
    editorTitle.textContent = "Add announcement";
    publishBtn.textContent = "Publish";
    render();
  }

  function readFile(file) {
    if (!file) return;
    if (!/^image\//.test(file.type)) {
      showError("Choose an image file (JPG, PNG or WebP).");
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      showError("That photo is over 3 MB. Choose a smaller one.");
      return;
    }
    clearError();
    var reader = new FileReader();
    reader.onload = function () {
      setCover(reader.result);
    };
    reader.readAsDataURL(file);
  }

  fCover.addEventListener("change", function () {
    readFile(fCover.files[0]);
  });

  ["dragenter", "dragover"].forEach(function (evt) {
    dropZone.addEventListener(evt, function (e) {
      e.preventDefault();
      dropZone.classList.add("is-over");
    });
  });
  ["dragleave", "drop"].forEach(function (evt) {
    dropZone.addEventListener(evt, function (e) {
      e.preventDefault();
      dropZone.classList.remove("is-over");
    });
  });
  dropZone.addEventListener("drop", function (e) {
    readFile(e.dataTransfer && e.dataTransfer.files[0]);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var title = fTitle.value.trim();
    var message = fMessage.value.trim();

    if (!title) return showError("Enter a title for the announcement.", fTitle);
    if (!message)
      return showError("Write the details of the announcement.", fMessage);
    if (!fDate.value) return showError("Choose a publish date.", fDate);

    clearError();

    var payload = {
      title: title,
      message: message,
      audience: fAudience.value,
      date: fDate.value,
      cover: pendingCover,
    };
    var wasEditing = editingId !== null;
    api(
      wasEditing ? "announcements/" + editingId : "announcements",
      wasEditing ? "PUT" : "POST",
      payload,
    )
      .then(reload)
      .then(function () {
        toast(wasEditing ? "Announcement updated" : "Announcement published");
        resetForm();
      })
      .catch(fail);
  });

  cancelBtn.addEventListener("click", resetForm);

  list.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-action]");
    if (!btn) return;
    var card = btn.closest(".ann-card");
    var id = +card.dataset.id;
    var item = announcements.filter(function (a) {
      return a.id === id;
    })[0];
    if (!item) return;

    if (btn.dataset.action === "edit") {
      editingId = id;
      fTitle.value = item.title;
      fMessage.value = item.message;
      fAudience.value = item.audience;
      fDate.value = item.date;
      fCover.value = "";
      setCover("");
      clearError();
      editorTitle.textContent = "Edit announcement";
      publishBtn.textContent = "Save changes";
      confirmBox.hidden = true;
      render();
      fTitle.focus();
    } else {
      removingId = id;
      confirmText.textContent =
        "\u201c" +
        item.title +
        "\u201d will no longer be visible to " +
        AUDIENCE_LABEL[item.audience].toLowerCase() +
        ". This cannot be undone.";
      confirmBox.hidden = false;
      $("confirmRemove").focus();
    }
  });

  $("confirmRemove").addEventListener("click", function () {
    var id = removingId;
    if (id === null) return;
    api("announcements/" + id, "DELETE")
      .then(reload)
      .then(function () {
        if (editingId === id) resetForm();
        removingId = null;
        confirmBox.hidden = true;
        render();
        toast("Announcement removed");
      })
      .catch(fail);
  });

  $("confirmKeep").addEventListener("click", function () {
    removingId = null;
    confirmBox.hidden = true;
  });

  if (globalSearch) {
    globalSearch.addEventListener("input", function () {
      query = globalSearch.value;
      render();
    });
  }

  fDate.value = todayISO();
  reload().catch(fail).then(render);
})();
