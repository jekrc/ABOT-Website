(function () {
  "use strict";

  var STORAGE_KEY = "abot.products.v1";
  var ORDERS_KEY = "abot.orders.v1";
  var LANG_KEY = "abot.lang.v1";
  var TIPS_KEY = "abot.tips.v1";

  var NAV = {
    listings: "admin-prodlist.html",
    orders: "admin-orders.html",
    announcements: "admin-announcement.html",
    tips: "admin-farmtips.html",
  };

  var T = {
    en: {
      navListings: "Product listings",
      navOrders: "Orders",
      navAnnouncements: "Announcements",
      navTips: "Farming tips",
      globalSearch: "Search products, orders, farmers...",
      welcome: "Welcome Back,",
      heroSub:
        "Manage product listings, orders, farming tips, and announcements in one place.",
      mActive: "Active listings",
      mPending: "Pending orders",
      mDelivery: "Out for delivery",
      mDone: "Completed orders",
      listTitle: "Product List",
      listSub: "Maintain product listings, stock, and prices.",
      listSearch: "Search for products, categories...",
      addProduct: "Add product",
      colProduct: "Product / farmer",
      colPrice: "Price",
      colAvail: "Available",
      colStatus: "Status",
      colActions: "Actions",
      removeTitle: "Remove listing?",
      removeBtn: "Remove listing",
      keepBtn: "Keep listing",
      fName: "Product name",
      fFarmer: "Farmer",
      fPrice: "Price (₱ per unit)",
      fQty: "Available quantity",
      fCat: "Category",
      fLoc: "Location",
      fUnit: "Unit",
      fDesc: "Description",
      fImg: "Product image",
      fAcct: "Farmer account (optional)",
      acctNone: "Not linked to an account",
      errServer: "Cannot reach the server. Is the C# backend running?",
      fAvail: "Availability",
      save: "Save changes",
      cancel: "Cancel",
      editTitle: "Edit product",
      newTitle: "Add product",
      newSub: "Fill in the details below.",
      in: "In stock",
      low: "Low stock",
      out: "Out of stock",
      edit: "Edit",
      remove: "Remove",
      emptyNone:
        "No products yet. Select “Add product” to create your first listing.",
      emptyNoMatch: "No products match “{q}”.",
      removeText:
        "Remove “{n}”? The listing will no longer be visible to buyers.",
      errRequired: "Fill in the product name, farmer, price, and quantity.",
      errNumber: "Price and quantity must be 0 or more.",
      added: "Product added",
      saved: "Changes saved",
      removed: "Listing removed",
      soon: "{s} isn't set up yet.",

      ordTitle: "Orders",
      ordSub: "Track and manage buyer orders.",
      ordSearch: "Search by order ID, buyer or farmer",
      fltStatus: "Status",
      fltDate: "Date range",
      fltPayment: "Payment",
      fltMethod: "Delivery method",
      stPending: "Pending",
      stDelivery: "Out for delivery",
      stCompleted: "Completed",
      stCancelled: "Cancelled",
      stAccepted: "Confirmed",
      stDeclined: "Declined",
      dToday: "Today",
      d7: "Last 7 days",
      d30: "Last 30 days",
      payPaid: "Paid",
      payUnpaid: "Unpaid",
      methDelivery: "Delivery",
      methPickup: "Pickup",
      colOrder: "Order #",
      colBuyer: "Buyer",
      colProductFarmer: "Product / farmer",
      colQty: "Qty",
      colTotal: "Total",
      colPayment: "Payment",
      view: "View",
      ordEmptyNone: "No orders yet. New buyer orders will appear here.",
      ordEmptyFilter: "No orders match your search or filters.",
      cancelTitle: "Cancel order?",
      cancelReason: "Cancellation reason",
      cancelOrderBtn: "Cancel order",
      keepOrderBtn: "Keep order",
      cancelText: "Order #{id} will be marked as cancelled.",
      detTitle: "Order details",
      detEmpty: "Select an order to see its details.",
      detBuyer: "Buyer",
      detFarmer: "Farmer",
      detItems: "Items and total",
      detSubtotal: "Subtotal",
      detShipping: "Shipping fee",
      detTotal: "Total",
      detPayment: "Payment",
      fDelivery: "Delivery",
      fCourier: "Courier",
      fCourierPh: "Assign courier",
      fTracking: "Tracking number",
      fTrackingPh: "Enter tracking number",
      fStatus: "Status",
      fNotes: "Internal notes",
      fNotesPh: "Notes visible to admins only",
      update: "Update status",
      placed: "Placed",
      cod: "Cash on delivery",
      errStatus: "Choose a status before updating.",
      toastUpdated: "Order updated",
      toastCancelled: "Order cancelled",

      annTitle: "Announcements",
      annSub: "Share news with farmers and buyers.",
      annAdd: "Add announcement",
      annRemoveTitle: "Remove announcement?",
      annRemoveBtn: "Remove announcement",
      annKeepBtn: "Keep announcement",
      fTitle: "Title",
      fTitlePh: "e.g. Preparing your next product listing",
      fMessage: "Message",
      fMessagePh: "Write the details here",
      fCover: "Cover image (optional)",
      dropMain: "Drop a photo here or browse",
      dropSub: "If empty, the carabao mascot is used",
      fAudience: "Who can see it",
      audEveryone: "Everyone",
      audFarmers: "Farmers",
      audBuyers: "Buyers",
      fDate: "Publish date",
      publish: "Publish",

      tipsTitle: "Farming Tips",
      tipsAll: "All topics",
      topicPlanting: "Planting",
      topicCare: "Crop Care",
      topicBuyer: "Buyer’s Guide",
      gAdd: "Add guide",
      gEdit: "Edit guide",
      gTitle: "Title",
      gTitlePh: "e.g. How to Keep Your Crops Healthy",
      gTopic: "Topic",
      gSummary: "Summary",
      gSummaryPh: "Write a short description",
      gContent: "Full article (optional)",
      gContentPh:
        "Blank line = new paragraph. Start a line with ## for a heading and >> for the closing line.",
      gCover: "Cover image",
      gDrop: "Drop an illustration here or browse",
      gStatus: "Status",
      stDraft: "Draft",
      stPublished: "Published",
      saveDraft: "Save draft",
      minRead: "{n} min read",
      gRemoveTitle: "Remove guide?",
      gRemoveBtn: "Remove guide",
      gKeepBtn: "Keep guide",
      gRemoveText:
        "Remove “{n}”? It will no longer be visible to farmers and buyers.",
      gEmptyNone: "No guides yet. Fill in the form to publish your first one.",
      gEmptyNoMatch: "No guides match your search or topic.",
      gErrDraft: "Add a title before saving a draft.",
      gErrPublish: "Add a title and a summary before publishing.",
      gPublished: "Guide published",
      gDraftSaved: "Draft saved",
      gSaved: "Changes saved",
      gRemoved: "Guide removed",
    },
    fil: {
      navListings: "Mga produkto",
      navOrders: "Mga order",
      navAnnouncements: "Mga anunsyo",
      navTips: "Mga tip sa pagsasaka",
      globalSearch: "Maghanap ng produkto, order, magsasaka...",
      welcome: "Maligayang pagbabalik,",
      heroSub:
        "Pamahalaan ang mga produkto, order, tip sa pagsasaka, at anunsyo sa iisang lugar.",
      mActive: "Aktibong listing",
      mPending: "Nakabinbing order",
      mDelivery: "Papunta na",
      mDone: "Natapos na order",
      listTitle: "Listahan ng Produkto",
      listSub: "Ayusin ang mga produkto, stock, at presyo.",
      listSearch: "Maghanap ng produkto, kategorya...",
      addProduct: "Magdagdag ng produkto",
      colProduct: "Produkto / magsasaka",
      colPrice: "Presyo",
      colAvail: "Magagamit",
      colStatus: "Katayuan",
      colActions: "Aksyon",
      removeTitle: "Alisin ang listing?",
      removeBtn: "Alisin ang listing",
      keepBtn: "Panatilihin",
      fName: "Pangalan ng produkto",
      fFarmer: "Magsasaka",
      fPrice: "Presyo (₱ kada yunit)",
      fQty: "Magagamit na dami",
      fCat: "Kategorya",
      fLoc: "Lokasyon",
      fUnit: "Yunit",
      fDesc: "Paglalarawan",
      fImg: "Larawan ng produkto",
      fAcct: "Account ng magsasaka (opsyonal)",
      acctNone: "Walang naka-link na account",
      errServer: "Hindi maabot ang server. Tumatakbo ba ang C# backend?",
      fAvail: "Availability",
      save: "I-save ang pagbabago",
      cancel: "Kanselahin",
      editTitle: "I-edit ang produkto",
      newTitle: "Magdagdag ng produkto",
      newSub: "Punan ang mga detalye sa ibaba.",
      in: "May stock",
      low: "Kaunting stock",
      out: "Walang stock",
      edit: "I-edit",
      remove: "Alisin",
      emptyNone:
        "Wala pang produkto. Piliin ang “Magdagdag ng produkto” para gumawa ng unang listing.",
      emptyNoMatch: "Walang produktong tumutugma sa “{q}”.",
      removeText:
        "Alisin ang “{n}”? Hindi na makikita ng mga mamimili ang listing.",
      errRequired: "Punan ang pangalan, magsasaka, presyo, at dami.",
      errNumber: "Ang presyo at dami ay dapat 0 o higit pa.",
      added: "Naidagdag ang produkto",
      saved: "Na-save ang pagbabago",
      removed: "Naalis ang listing",
      soon: "Hindi pa available ang {s}.",

      ordTitle: "Mga order",
      ordSub: "Subaybayan at pamahalaan ang mga order ng mamimili.",
      ordSearch: "Hanapin ayon sa order ID, mamimili o magsasaka",
      fltStatus: "Katayuan",
      fltDate: "Saklaw ng petsa",
      fltPayment: "Bayad",
      fltMethod: "Paraan ng paghahatid",
      stPending: "Nakabinbin",
      stDelivery: "Papunta na",
      stCompleted: "Natapos",
      stCancelled: "Kinansela",
      stAccepted: "Kumpirmado",
      stDeclined: "Tinanggihan",
      dToday: "Ngayon",
      d7: "Nakaraang 7 araw",
      d30: "Nakaraang 30 araw",
      payPaid: "Bayad na",
      payUnpaid: "Hindi pa bayad",
      methDelivery: "Paghahatid",
      methPickup: "Pickup",
      colOrder: "Order #",
      colBuyer: "Mamimili",
      colProductFarmer: "Produkto / magsasaka",
      colQty: "Dami",
      colTotal: "Kabuuan",
      colPayment: "Bayad",
      view: "Tingnan",
      ordEmptyNone: "Wala pang order. Lalabas dito ang mga bagong order.",
      ordEmptyFilter: "Walang order na tugma sa hinahanap o filter.",
      cancelTitle: "Kanselahin ang order?",
      cancelReason: "Dahilan ng pagkansela",
      cancelOrderBtn: "Kanselahin ang order",
      keepOrderBtn: "Panatilihin ang order",
      cancelText: "Ang order #{id} ay mamarkahang kinansela.",
      detTitle: "Detalye ng order",
      detEmpty: "Pumili ng order para makita ang detalye.",
      detBuyer: "Mamimili",
      detFarmer: "Magsasaka",
      detItems: "Mga item at kabuuan",
      detSubtotal: "Subtotal",
      detShipping: "Bayad sa pagpapadala",
      detTotal: "Kabuuan",
      detPayment: "Bayad",
      fDelivery: "Paghahatid",
      fCourier: "Courier",
      fCourierPh: "Magtalaga ng courier",
      fTracking: "Tracking number",
      fTrackingPh: "Ilagay ang tracking number",
      fStatus: "Katayuan",
      fNotes: "Panloob na tala",
      fNotesPh: "Makikita lamang ng mga admin",
      update: "I-update ang katayuan",
      placed: "Inilagay",
      cod: "Bayad pagdating",
      errStatus: "Pumili ng katayuan bago mag-update.",
      toastUpdated: "Na-update ang order",
      toastCancelled: "Nakansela ang order",

      annTitle: "Mga anunsyo",
      annSub: "Magbahagi ng balita sa mga magsasaka at mamimili.",
      annAdd: "Magdagdag ng anunsyo",
      annRemoveTitle: "Alisin ang anunsyo?",
      annRemoveBtn: "Alisin ang anunsyo",
      annKeepBtn: "Panatilihin ang anunsyo",
      fTitle: "Pamagat",
      fTitlePh: "hal. Paghahanda ng susunod mong produkto",
      fMessage: "Mensahe",
      fMessagePh: "Isulat ang mga detalye dito",
      fCover: "Larawan sa cover (opsyonal)",
      dropMain: "I-drop ang larawan dito o mag-browse",
      dropSub: "Kung walang larawan, gagamitin ang maskot na kalabaw",
      fAudience: "Sino ang makakakita",
      audEveryone: "Lahat",
      audFarmers: "Mga magsasaka",
      audBuyers: "Mga mamimili",
      fDate: "Petsa ng paglalathala",
      publish: "I-publish",

      tipsTitle: "Mga Tip sa Pagsasaka",
      tipsAll: "Lahat ng paksa",
      topicPlanting: "Pagtatanim",
      topicCare: "Pag-aalaga ng Pananim",
      topicBuyer: "Gabay sa Mamimili",
      gAdd: "Magdagdag ng gabay",
      gEdit: "I-edit ang gabay",
      gTitle: "Pamagat",
      gTitlePh: "hal. Paano Panatilihing Malusog ang Pananim",
      gTopic: "Paksa",
      gSummary: "Buod",
      gSummaryPh: "Sumulat ng maikling paglalarawan",
      gContent: "Buong artikulo (opsyonal)",
      gContentPh:
        "Blangkong linya = bagong talata. ## para sa heading, >> para sa pangwakas na linya.",
      gCover: "Larawan sa cover",
      gDrop: "I-drop ang ilustrasyon dito o mag-browse",
      gStatus: "Katayuan",
      stDraft: "Draft",
      stPublished: "Nailathala",
      saveDraft: "I-save ang draft",
      minRead: "{n} min na basahin",
      gRemoveTitle: "Alisin ang gabay?",
      gRemoveBtn: "Alisin ang gabay",
      gKeepBtn: "Panatilihin ang gabay",
      gRemoveText:
        "Alisin ang “{n}”? Hindi na ito makikita ng mga magsasaka at mamimili.",
      gEmptyNone: "Wala pang gabay. Punan ang form para mag-publish ng una.",
      gEmptyNoMatch: "Walang gabay na tugma sa hinahanap o paksa.",
      gErrDraft: "Maglagay ng pamagat bago i-save ang draft.",
      gErrPublish: "Maglagay ng pamagat at buod bago mag-publish.",
      gPublished: "Nailathala ang gabay",
      gDraftSaved: "Na-save ang draft",
      gSaved: "Na-save ang pagbabago",
      gRemoved: "Naalis ang gabay",
    },
  };

  var SHIPPING_FEE = 50; // same flat fee the buyer sees in "My orders"
  var products = [];
  var orders = [];
  var tips = [];

  function seedTips() {
    return [
      {
        id: "tip-seed-1",
        title: "A Beginner's Guide to Starting Your Own Farm",
        topic: "planting",
        summary:
          "Starting a farm doesn't have to be complicated. Learn the basics of choosing crops, preparing soil, selecting seeds, and caring for your plants.",
        cover: "images/begginers-guide.png",
        status: "published",
        readMin: 4,
      },
      {
        id: "tip-seed-2",
        title: "How to Keep Your Crops Healthy",
        topic: "care",
        summary:
          "Keeping your crops healthy requires proper care, attention, and the right farming practices. From regular watering and providing essential nutrients to preventing pests and diseases, small efforts can make a big difference in crop growth.",
        cover: "images/how-keep-healthy.jpg",
        status: "published",
        readMin: 4,
      },
      {
        id: "tip-seed-3",
        title: "From Farm to Home: A Buyer's Guide",
        topic: "buyer",
        summary:
          "Discover how fresh produce makes its way from local farms to your table. Learn the benefits of buying directly from farmers, choosing quality crops, and supporting local agriculture with every purchase.",
        cover: "images/farm-home.jpg",
        status: "published",
        readMin: 4,
      },
    ];
  }

  function loadTips() {
    try {
      var raw = localStorage.getItem(TIPS_KEY);
      if (raw === null) return seedTips();
      var data = JSON.parse(raw);
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return seedTips();
    }
  }

  var lang = loadLang();
  var langHooks = [];

  var $ = function (id) {
    return document.getElementById(id);
  };
  var globalSearch = $("globalSearch");
  var toastEl = $("toast"),
    toastTimer;

  function loadList(key) {
    try {
      var raw = localStorage.getItem(key);
      var data = raw ? JSON.parse(raw) : [];
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  }
  function saveList(key, list) {
    // no longer used: data is saved in SQL Server through /api
  }

  // ---- talk to the C# backend (same login cookie as the admin session)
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
            if (!res.ok) {
              var first = data.errors && Object.values(data.errors)[0];
              throw new Error(
                data.message ||
                  (first && first[0]) ||
                  data.title ||
                  "Request failed (" + res.status + ").",
              );
            }
            return data;
          });
      },
      function () {
        throw new Error(t("errServer"));
      },
    );
  }
  function pad4(n) {
    return ("000" + n).slice(-4);
  }
  function fromProduct(p) {
    return {
      id: String(p.id),
      name: p.name,
      farmer: p.fname,
      farmerId: p.fid,
      price: p.price,
      qty: p.qty,
      avail: p.avail,
      cat: p.cat,
      loc: p.loc,
      unit: p.unit || "kg",
      desc: p.desc,
      img: p.img,
    };
  }
  function fromOrder(o) {
    return {
      id: "ABOT-" + pad4(o.id),
      sid: o.id,
      buyer: o.bname,
      phone: o.phone,
      address: [o.address, o.city].filter(Boolean).join(", "),
      farmer: o.fname,
      items: [
        { name: o.pname, qty: o.qty, price: o.price, unit: o.unit || "kg" },
      ],
      shipping: o.delivery === "pickup" ? 0 : SHIPPING_FEE,
      payment: o.status === "completed" ? "paid" : "unpaid",
      paymentMethod: o.payment || "",
      method: o.delivery === "pickup" ? "pickup" : "delivery",
      status: o.status,
      date: o.date,
      courier: o.courier || "",
      tracking: o.tracking || "",
      notes: o.notes || "",
    };
  }
  function fromGuide(g) {
    return {
      id: String(g.id),
      title: g.title,
      topic: g.topic,
      summary: g.summary,
      content: g.content || "",
      cover: g.cover || "",
      status: g.status,
      readMin: g.readMin,
    };
  }
  function reloadProducts() {
    return api("products/mine").then(function (l) {
      products = l.map(fromProduct);
    });
  }
  function reloadOrders() {
    return api("orders").then(function (l) {
      orders = l.reverse().map(fromOrder); // newest first
    });
  }
  function reloadTips() {
    return api("guides/all").then(function (l) {
      tips = l.map(fromGuide);
    });
  }
  function fail(e) {
    toast(e && e.message ? e.message : String(e));
  }
  function loadLang() {
    try {
      var l = localStorage.getItem(LANG_KEY);
      return l === "fil" ? "fil" : "en";
    } catch (e) {
      return "en";
    }
  }

  function t(key, vars) {
    var s = (T[lang] && T[lang][key]) || T.en[key] || key;
    if (vars)
      Object.keys(vars).forEach(function (k) {
        s = s.replace("{" + k + "}", vars[k]);
      });
    return s;
  }
  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }
  function money(n) {
    return (
      "₱" + Number(n).toLocaleString("en-PH", { maximumFractionDigits: 2 })
    );
  }
  function uid() {
    return (
      "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
    );
  }
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  function renderMetrics() {
    var active = products.filter(function (p) {
      return p.avail !== "out";
    }).length;
    var count = function (s) {
      return orders.filter(function (o) {
        return o.status === s;
      }).length;
    };
    $("mActive").textContent = pad(active);
    $("mPending").textContent = pad(count("pending"));
    $("mDelivery").textContent = pad(count("delivery"));
    $("mDone").textContent = pad(count("completed"));
  }

  function applyLang() {
    document.documentElement.lang = lang === "fil" ? "fil" : "en";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
    });
    document.querySelectorAll(".hero-lang-btn").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-lang") === lang);
    });
    langHooks.forEach(function (fn) {
      fn();
    });
  }

  function initProducts() {
    var query = "";
    var editingId = null;
    var removingId = null;

    var rows = $("productRows"),
      emptyState = $("emptyState");
    var editor = $("editor"),
      form = $("productForm"),
      formError = $("formError");
    var confirmBox = $("confirmBox"),
      confirmText = $("confirmText");
    var productSearch = $("productSearch");

    var f = {
      name: $("fName"),
      farmer: $("fFarmer"),
      price: $("fPrice"),
      qty: $("fQty"),
      avail: $("fAvail"),
      cat: $("fCat"),
      loc: $("fLoc"),
      unit: $("fUnit"),
      desc: $("fDesc"),
      acct: $("fAcct"),
      img: $("fImg"),
    };
    var pendingImg = "";

    // Farmer accounts for the "link to account" list
    api("users")
      .then(function (list) {
        list
          .filter(function (u) {
            return u.role === "farmer" && u.status === "active";
          })
          .forEach(function (u) {
            var o = document.createElement("option");
            o.value = u.id;
            o.textContent = u.name + " (" + u.user + ")";
            f.acct.appendChild(o);
          });
      })
      .catch(function () {});
    f.acct.addEventListener("change", function () {
      var o = f.acct.options[f.acct.selectedIndex];
      if (f.acct.value && !f.farmer.value.trim())
        f.farmer.value = o.textContent.replace(/ \(.*\)$/, "");
    });
    f.img.addEventListener("change", function () {
      var file = f.img.files[0];
      pendingImg = "";
      if (!file || !/^image\//.test(file.type)) return;
      var fr = new FileReader();
      fr.onload = function () {
        var im = new Image();
        im.onload = function () {
          var sc = Math.min(1, 720 / im.width);
          var cv = document.createElement("canvas");
          cv.width = Math.round(im.width * sc);
          cv.height = Math.round(im.height * sc);
          cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
          pendingImg = cv.toDataURL("image/jpeg", 0.82);
        };
        im.src = fr.result;
      };
      fr.readAsDataURL(file);
    });

    function find(id) {
      return products.filter(function (p) {
        return p.id === id;
      })[0];
    }

    function visible() {
      var q = query.trim().toLowerCase();
      if (!q) return products;
      return products.filter(function (p) {
        var status = t(p.avail).toLowerCase();
        return (
          (p.name + " " + p.farmer + " " + status).toLowerCase().indexOf(q) !==
          -1
        );
      });
    }

    function renderRows() {
      var list = visible();
      rows.innerHTML = list
        .map(function (p) {
          var cls =
            p.avail === "low"
              ? " prodlist-pill-low"
              : p.avail === "out"
                ? " prodlist-pill-out"
                : "";
          return (
            '<tr data-id="' +
            p.id +
            '">' +
            '<td class="prodlist-name"><strong>' +
            esc(p.name) +
            "</strong><span>" +
            esc(p.farmer) +
            "</span></td>" +
            "<td>" +
            money(p.price) +
            " / " +
            esc(p.unit) +
            "</td>" +
            "<td>" +
            Number(p.qty).toLocaleString("en-PH") +
            " " +
            esc(p.unit) +
            "</td>" +
            '<td><span class="prodlist-pill' +
            cls +
            '">' +
            t(p.avail) +
            "</span></td>" +
            '<td class="prodlist-actions">' +
            '<button type="button" data-action="edit">' +
            t("edit") +
            "</button>" +
            '<span class="prodlist-dot"> · </span>' +
            '<button type="button" data-action="remove">' +
            t("remove") +
            "</button>" +
            "</td></tr>"
          );
        })
        .join("");

      if (list.length === 0) {
        emptyState.hidden = false;
        emptyState.textContent =
          products.length === 0
            ? t("emptyNone")
            : t("emptyNoMatch", { q: query.trim() });
      } else {
        emptyState.hidden = true;
      }
    }

    function render() {
      renderMetrics();
      renderRows();
    }

    function setEditorHeading() {
      if (editingId) {
        var p = find(editingId);
        $("editorTitle").textContent = t("editTitle");
        $("editorSub").textContent = p ? p.name + " · " + p.farmer : "";
      } else {
        $("editorTitle").textContent = t("newTitle");
        $("editorSub").textContent = t("newSub");
      }
    }

    function openEditor(id) {
      closeConfirm();
      editingId = id || null;
      var p = id ? find(id) : null;
      f.name.value = p ? p.name : "";
      f.farmer.value = p ? p.farmer : "";
      f.price.value = p ? p.price : "";
      f.qty.value = p ? p.qty : "";
      f.avail.value = p ? p.avail : "in";
      f.cat.value = p ? p.cat : "Vegetables";
      f.loc.value = p ? p.loc : "";
      f.unit.value = p ? p.unit : "kg";
      f.desc.value = p ? p.desc : "";
      f.acct.value = p && p.farmerId ? String(p.farmerId) : "";
      f.img.value = "";
      pendingImg = "";
      clearErrors();
      setEditorHeading();
      editor.hidden = false;
      f.name.focus();
      if (window.matchMedia("(max-width: 1000px)").matches)
        editor.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function closeEditor() {
      editor.hidden = true;
      editingId = null;
      clearErrors();
    }

    function clearErrors() {
      formError.hidden = true;
      Object.keys(f).forEach(function (k) {
        f[k].classList.remove("is-invalid");
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearErrors();

      var name = f.name.value.trim(),
        farmer = f.farmer.value.trim();
      var price = parseFloat(f.price.value),
        qty = parseFloat(f.qty.value);
      var missing =
        !name || !farmer || f.price.value === "" || f.qty.value === "";

      if (missing) {
        [
          ["name", !name],
          ["farmer", !farmer],
          ["price", f.price.value === ""],
          ["qty", f.qty.value === ""],
        ].forEach(function (x) {
          if (x[1]) f[x[0]].classList.add("is-invalid");
        });
        formError.textContent = t("errRequired");
        formError.hidden = false;
        return;
      }
      if (isNaN(price) || isNaN(qty) || price < 0 || qty < 0) {
        f.price.classList.toggle("is-invalid", isNaN(price) || price < 0);
        f.qty.classList.toggle("is-invalid", isNaN(qty) || qty < 0);
        formError.textContent = t("errNumber");
        formError.hidden = false;
        return;
      }

      var payload = {
        name: name,
        fname: farmer,
        price: price,
        qty: Math.round(qty),
        avail: f.avail.value,
        cat: f.cat.value,
        loc: f.loc.value.trim(),
        unit: f.unit.value,
        desc: f.desc.value.trim(),
        farmerId: f.acct.value ? Number(f.acct.value) : 0,
        img: pendingImg,
      };
      var wasEditing = !!editingId;
      api(
        wasEditing ? "products/" + editingId : "products",
        wasEditing ? "PUT" : "POST",
        payload,
      )
        .then(reloadProducts)
        .then(function () {
          toast(t(wasEditing ? "saved" : "added"));
          closeEditor();
          render();
        })
        .catch(fail);
    });

    $("cancelBtn").addEventListener("click", closeEditor);
    $("addBtn").addEventListener("click", function () {
      openEditor(null);
    });

    function updateConfirmText() {
      var p = find(removingId);
      if (p) confirmText.textContent = t("removeText", { n: p.name });
    }
    function openConfirm(id) {
      removingId = id;
      updateConfirmText();
      confirmBox.hidden = false;
      confirmBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      $("confirmKeep").focus();
    }
    function closeConfirm() {
      removingId = null;
      confirmBox.hidden = true;
    }

    $("confirmKeep").addEventListener("click", closeConfirm);
    $("confirmRemove").addEventListener("click", function () {
      if (!removingId) return;
      var id = removingId;
      api("products/" + id, "DELETE")
        .then(reloadProducts)
        .then(function () {
          if (editingId === id) closeEditor();
          closeConfirm();
          render();
          toast(t("removed"));
        })
        .catch(fail);
    });

    rows.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-action]");
      if (!btn) return;
      var id = btn.closest("tr").getAttribute("data-id");
      if (btn.getAttribute("data-action") === "edit") openEditor(id);
      else openConfirm(id);
    });

    function setQuery(value, source) {
      query = value;
      if (source !== productSearch) productSearch.value = value;
      if (source !== globalSearch) globalSearch.value = value;
      renderRows();
    }
    productSearch.addEventListener("input", function () {
      setQuery(productSearch.value, productSearch);
    });
    globalSearch.addEventListener("input", function () {
      setQuery(globalSearch.value, globalSearch);
    });
    $("searchForm").addEventListener("submit", function (e) {
      e.preventDefault();
      setQuery(productSearch.value, productSearch);
    });
    globalSearch.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        $("productRows")
          .closest(".prodlist-section")
          .scrollIntoView({ behavior: "smooth" });
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (!confirmBox.hidden) closeConfirm();
      else if (!editor.hidden) closeEditor();
    });

    langHooks.push(function () {
      ["in", "low", "out"].forEach(function (k) {
        var o = f.avail.querySelector('option[value="' + k + '"]');
        if (o) o.textContent = t(k);
      });
      if (!editor.hidden) setEditorHeading();
      if (removingId) updateConfirmText();
      render();
    });
  }

  function initOrders() {
    var selectedId = null;

    var rows = $("orderRows"),
      emptyState = $("emptyState");
    var cancelBox = $("cancelBox");
    var orderSearch = $("orderSearch");
    var formError = $("formError");
    var flt = {
      status: $("fltStatus"),
      date: $("fltDate"),
      payment: $("fltPayment"),
      method: $("fltMethod"),
    };
    var f = {
      delivery: $("fDelivery"),
      courier: $("fCourier"),
      tracking: $("fTracking"),
      status: $("fStatus"),
      notes: $("fNotes"),
    };

    function findOrder(id) {
      return orders.filter(function (o) {
        return o.id === id;
      })[0];
    }
    function subtotal(o) {
      return o.items.reduce(function (s, i) {
        return s + i.qty * i.price;
      }, 0);
    }
    function total(o) {
      return subtotal(o) + (o.shipping || 0);
    }
    function totalQty(o) {
      return o.items.reduce(function (s, i) {
        return s + i.qty;
      }, 0);
    }
    function statusKey(s) {
      return "st" + s.charAt(0).toUpperCase() + s.slice(1);
    }

    function visible() {
      var q = (orderSearch.value || "").trim().toLowerCase();
      var now = new Date();
      return orders.filter(function (o) {
        if (flt.status.value && o.status !== flt.status.value) return false;
        if (flt.payment.value && o.payment !== flt.payment.value) return false;
        if (flt.method.value && o.method !== flt.method.value) return false;
        if (flt.date.value) {
          var days = (now - new Date(o.date)) / 864e5;
          if (
            flt.date.value === "today"
              ? days >= 1
              : days > Number(flt.date.value)
          )
            return false;
        }
        if (q) {
          var hay = [o.id, o.buyer, o.farmer]
            .concat(
              o.items.map(function (i) {
                return i.name;
              }),
            )
            .join(" ")
            .toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });
    }

    function renderRows() {
      var list = visible();
      rows.innerHTML = list
        .map(function (o) {
          var first = o.items[0] ? o.items[0].name : "—";
          var more = o.items.length > 1 ? " +" + (o.items.length - 1) : "";
          return (
            '<tr data-id="' +
            esc(o.id) +
            '"' +
            (o.id === selectedId ? ' class="is-selected"' : "") +
            ">" +
            "<td>#" +
            esc(o.id) +
            "</td>" +
            "<td>" +
            esc(o.buyer) +
            "</td>" +
            "<td>" +
            esc(first) +
            more +
            '<span class="orders-note">' +
            esc(o.farmer) +
            "</span></td>" +
            "<td>" +
            totalQty(o) +
            " kg</td>" +
            "<td>" +
            money(total(o)) +
            "</td>" +
            "<td>" +
            t(o.payment === "paid" ? "payPaid" : "payUnpaid") +
            '<span class="orders-note">(' +
            esc(o.paymentMethod) +
            ")</span></td>" +
            '<td><span class="orders-pill orders-pill--' +
            esc(o.status) +
            '">' +
            t(statusKey(o.status)) +
            "</span></td>" +
            '<td><button type="button" class="orders-view" data-view="' +
            esc(o.id) +
            '">' +
            t("view") +
            "</button></td></tr>"
          );
        })
        .join("");

      emptyState.hidden = list.length > 0;
      emptyState.textContent = orders.length
        ? t("ordEmptyFilter")
        : t("ordEmptyNone");
    }

    function render() {
      renderMetrics();
      renderRows();
    }

    function setFormEnabled(on) {
      [
        f.courier,
        f.tracking,
        f.status,
        f.notes,
        $("updateBtn"),
        $("openCancel"),
      ].forEach(function (el) {
        el.disabled = !on;
      });
      f.delivery.disabled = true;
    }

    function renderDetails() {
      var o = findOrder(selectedId);
      formError.hidden = true;
      if (!o) {
        $("detSub").textContent = t("detEmpty");
        [
          "detBuyer",
          "detFarmer",
          "detSubtotal",
          "detShipping",
          "detTotal",
          "detPayment",
        ].forEach(function (id) {
          $(id).textContent = "—";
        });
        $("detContact").textContent = "";
        $("detItems").innerHTML = "";
        f.delivery.value =
          f.courier.value =
          f.tracking.value =
          f.notes.value =
            "";
        f.status.value = "";
        setFormEnabled(false);
        return;
      }
      var date = new Date(o.date).toLocaleDateString(
        lang === "fil" ? "fil-PH" : "en-PH",
        { day: "numeric", month: "long", year: "numeric" },
      );
      $("detSub").textContent = "#" + o.id + " · " + t("placed") + " " + date;
      $("detBuyer").textContent = o.buyer;
      $("detContact").textContent = [o.phone, o.address]
        .filter(Boolean)
        .join(" · ");
      $("detFarmer").textContent = o.farmer;
      $("detItems").innerHTML = o.items
        .map(function (i) {
          return (
            "<li><span>" +
            esc(i.name) +
            " · " +
            i.qty +
            " " +
            esc(i.unit || "kg") +
            "</span><span>" +
            money(i.qty * i.price) +
            "</span></li>"
          );
        })
        .join("");
      $("detSubtotal").textContent = money(subtotal(o));
      $("detShipping").textContent = money(o.shipping || 0);
      $("detTotal").textContent = money(total(o));
      $("detPayment").textContent =
        o.paymentMethod === "COD" ? t("cod") : o.paymentMethod;
      f.delivery.value = t(
        o.method === "pickup" ? "methPickup" : "methDelivery",
      );
      f.courier.value = o.courier || "";
      f.tracking.value = o.tracking || "";
      f.notes.value = o.notes || "";
      f.status.value =
        o.status === "cancelled" || o.status === "declined" ? "" : o.status;
      setFormEnabled(o.status !== "cancelled" && o.status !== "declined");
    }

    function selectOrder(id) {
      selectedId = id;
      cancelBox.hidden = true;
      renderRows();
      renderDetails();
    }

    function updateCancelText() {
      $("cancelText").textContent = t("cancelText", { id: selectedId });
    }
    function openCancel() {
      if (!selectedId) return;
      updateCancelText();
      $("cancelReason").value = "";
      cancelBox.hidden = false;
      cancelBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      $("cancelReason").focus();
    }
    function closeCancel() {
      cancelBox.hidden = true;
    }

    rows.addEventListener("click", function (e) {
      var b = e.target.closest("[data-view]");
      if (b) selectOrder(b.getAttribute("data-view"));
    });

    Object.keys(flt).forEach(function (k) {
      flt[k].addEventListener("change", renderRows);
    });

    function setQuery(value, source) {
      if (source !== orderSearch) orderSearch.value = value;
      if (source !== globalSearch) globalSearch.value = value;
      renderRows();
    }
    orderSearch.addEventListener("input", function () {
      setQuery(orderSearch.value, orderSearch);
    });
    globalSearch.addEventListener("input", function () {
      setQuery(globalSearch.value, globalSearch);
    });
    $("searchForm").addEventListener("submit", function (e) {
      e.preventDefault();
      setQuery(orderSearch.value, orderSearch);
    });
    globalSearch.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        rows.closest(".orders-section").scrollIntoView({ behavior: "smooth" });
      }
    });

    $("orderForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var o = findOrder(selectedId);
      if (!o) return;
      if (!f.status.value) {
        formError.textContent = t("errStatus");
        formError.hidden = false;
        return;
      }
      api("orders/" + o.sid + "/status", "PUT", {
        status: f.status.value,
        courier: f.courier.value.trim(),
        tracking: f.tracking.value.trim(),
        notes: f.notes.value.trim(),
      })
        .then(reloadOrders)
        .then(function () {
          formError.hidden = true;
          render();
          renderDetails();
          toast(t("toastUpdated"));
        })
        .catch(fail);
    });

    $("openCancel").addEventListener("click", openCancel);
    $("keepOrder").addEventListener("click", closeCancel);
    $("confirmCancel").addEventListener("click", function () {
      var o = findOrder(selectedId);
      if (!o) return;
      api("orders/" + o.sid + "/status", "PUT", {
        status: "cancelled",
        reason: $("cancelReason").value.trim(),
      })
        .then(reloadOrders)
        .then(function () {
          closeCancel();
          render();
          renderDetails();
          toast(t("toastCancelled"));
        })
        .catch(fail);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !cancelBox.hidden) closeCancel();
    });

    langHooks.push(function () {
      if (!cancelBox.hidden) updateCancelText();
      render();
      renderDetails();
    });
  }

  function initTips() {
    var TOPIC_KEY = {
      planting: "topicPlanting",
      care: "topicCare",
      buyer: "topicBuyer",
    };
    var topicFilter = "all";
    var editingId = null;
    var removingId = null;
    var cover = "";
    var pendingStatus = null;

    var cards = $("tipRows"),
      emptyState = $("emptyState"),
      form = $("tipForm"),
      formError = $("formError"),
      confirmBox = $("confirmBox"),
      confirmText = $("confirmText"),
      filters = $("tipFilters"),
      cancelBtn = $("cancelBtn");
    var coverInput = $("gCoverInput"),
      drop = $("gDrop"),
      dropText = $("gDropText"),
      preview = $("gPreview");
    var f = {
      title: $("gTitle"),
      topic: $("gTopic"),
      summary: $("gSummary"),
      status: $("gStatus"),
      content: $("gContent"),
    };

    function find(id) {
      return tips.filter(function (x) {
        return x.id === id;
      })[0];
    }

    function visible() {
      var q = (globalSearch.value || "").trim().toLowerCase();
      return tips.filter(function (x) {
        if (topicFilter !== "all" && x.topic !== topicFilter) return false;
        if (!q) return true;
        return (
          (x.title + " " + x.summary + " " + t(TOPIC_KEY[x.topic]))
            .toLowerCase()
            .indexOf(q) !== -1
        );
      });
    }

    function renderCards() {
      var list = visible();
      cards.innerHTML = list
        .map(function (x) {
          var img = x.cover
            ? '<img src="' + esc(x.cover) + '" alt="" loading="lazy" />'
            : "";
          var draft = x.status === "draft";
          return (
            '<article class="ann-card' +
            (x.id === editingId ? " is-editing" : "") +
            '" data-id="' +
            esc(x.id) +
            '">' +
            '<div class="ann-card-media">' +
            img +
            "</div>" +
            '<div class="ann-card-body">' +
            '<span class="ann-pill tips-pill tips-pill--' +
            esc(x.topic) +
            '">' +
            esc(t(TOPIC_KEY[x.topic])) +
            "</span>" +
            '<h3 class="ann-card-title">' +
            esc(x.title) +
            "</h3>" +
            '<p class="ann-card-text">' +
            esc(x.summary) +
            "</p>" +
            '<div class="ann-card-meta"><span>' +
            t("minRead", { n: x.readMin || 4 }) +
            " ·</span>" +
            '<span class="tips-status' +
            (draft ? " tips-status--draft" : "") +
            '">' +
            t(draft ? "stDraft" : "stPublished") +
            "</span></div>" +
            '<div class="ann-actions">' +
            '<button type="button" data-action="edit">' +
            t("edit") +
            "</button>" +
            '<span class="prodlist-dot">·</span>' +
            '<button type="button" data-action="remove">' +
            t("remove") +
            "</button>" +
            "</div></div></article>"
          );
        })
        .join("");

      emptyState.hidden = list.length > 0;
      emptyState.textContent = tips.length
        ? t("gEmptyNoMatch")
        : t("gEmptyNone");
    }

    function setHeading() {
      $("gHeading").textContent = t(editingId ? "gEdit" : "gAdd");
    }

    function showCover(label) {
      dropText.textContent = label || t("gDrop");
      drop.classList.toggle("has-image", !!cover);
      if (cover) {
        preview.src = cover;
        preview.hidden = false;
      } else {
        preview.hidden = true;
        preview.removeAttribute("src");
      }
    }
    function readCover(file) {
      if (!file || !/^image\//.test(file.type)) return;
      var fr = new FileReader();
      fr.onload = function () {
        var img = new Image();
        img.onload = function () {
          var s = Math.min(1, 720 / img.width);
          var c = document.createElement("canvas");
          c.width = Math.round(img.width * s);
          c.height = Math.round(img.height * s);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          cover = c.toDataURL("image/jpeg", 0.82);
          showCover(file.name);
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    }
    coverInput.addEventListener("change", function () {
      readCover(coverInput.files[0]);
    });
    ["dragenter", "dragover"].forEach(function (ev) {
      drop.addEventListener(ev, function (e) {
        e.preventDefault();
        drop.classList.add("is-over");
      });
    });
    ["dragleave", "drop"].forEach(function (ev) {
      drop.addEventListener(ev, function (e) {
        e.preventDefault();
        drop.classList.remove("is-over");
      });
    });
    drop.addEventListener("drop", function (e) {
      readCover(e.dataTransfer && e.dataTransfer.files[0]);
    });

    function clearErrors() {
      formError.hidden = true;
      [f.title, f.summary].forEach(function (el) {
        el.classList.remove("is-invalid");
      });
    }
    function resetForm() {
      editingId = null;
      cover = "";
      form.reset();
      coverInput.value = "";
      f.topic.value = "planting";
      f.status.value = "draft";
      cancelBtn.hidden = true;
      clearErrors();
      showCover();
      setHeading();
      renderCards();
    }
    function openEdit(id) {
      var x = find(id);
      if (!x) return;
      closeConfirm();
      editingId = id;
      f.title.value = x.title;
      f.topic.value = x.topic;
      f.summary.value = x.summary;
      f.content.value = x.content || "";
      f.status.value = x.status;
      cover = x.cover || "";
      coverInput.value = "";
      cancelBtn.hidden = false;
      clearErrors();
      showCover();
      setHeading();
      renderCards();
      f.title.focus();
      if (window.matchMedia("(max-width: 1200px)").matches)
        form.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    [$("publishBtn"), $("draftBtn")].forEach(function (b) {
      b.addEventListener("click", function () {
        pendingStatus = b.getAttribute("data-status");
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearErrors();
      var status = pendingStatus || f.status.value;
      pendingStatus = null;

      var title = f.title.value.trim(),
        summary = f.summary.value.trim();
      if (!title || (status === "published" && !summary)) {
        f.title.classList.toggle("is-invalid", !title);
        f.summary.classList.toggle(
          "is-invalid",
          status === "published" && !summary,
        );
        formError.textContent = t(
          status === "published" ? "gErrPublish" : "gErrDraft",
        );
        formError.hidden = false;
        return;
      }

      var data = {
        title: title,
        topic: f.topic.value,
        summary: summary,
        content: f.content.value,
        cover: cover,
        status: status,
      };
      var wasEditing = !!editingId;
      api(
        wasEditing ? "guides/" + editingId : "guides",
        wasEditing ? "PUT" : "POST",
        data,
      )
        .then(reloadTips)
        .then(function () {
          toast(
            t(
              wasEditing
                ? "gSaved"
                : status === "published"
                  ? "gPublished"
                  : "gDraftSaved",
            ),
          );
          resetForm();
        })
        .catch(fail);
    });

    cancelBtn.addEventListener("click", resetForm);

    function updateConfirmText() {
      var x = find(removingId);
      if (x) confirmText.textContent = t("gRemoveText", { n: x.title });
    }
    function openConfirm(id) {
      removingId = id;
      updateConfirmText();
      confirmBox.hidden = false;
      confirmBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      $("confirmKeep").focus();
    }
    function closeConfirm() {
      removingId = null;
      confirmBox.hidden = true;
    }
    $("confirmKeep").addEventListener("click", closeConfirm);
    $("confirmRemove").addEventListener("click", function () {
      if (!removingId) return;
      var id = removingId;
      api("guides/" + id, "DELETE")
        .then(reloadTips)
        .then(function () {
          closeConfirm();
          if (editingId === id) resetForm();
          else renderCards();
          toast(t("gRemoved"));
        })
        .catch(fail);
    });

    cards.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-action]");
      if (!btn) return;
      var id = btn.closest(".ann-card").getAttribute("data-id");
      if (btn.getAttribute("data-action") === "edit") openEdit(id);
      else openConfirm(id);
    });

    filters.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-topic]");
      if (!b) return;
      topicFilter = b.getAttribute("data-topic");
      filters.querySelectorAll("button").forEach(function (x) {
        x.classList.toggle("is-active", x === b);
      });
      renderCards();
    });
    globalSearch.addEventListener("input", renderCards);
    globalSearch.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        cards.scrollIntoView({ behavior: "smooth" });
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (!confirmBox.hidden) closeConfirm();
      else if (editingId) resetForm();
    });

    langHooks.push(function () {
      setHeading();
      if (removingId) updateConfirmText();
      if (!cover) dropText.textContent = t("gDrop");
      renderCards();
    });

    resetForm();
  }

  document.querySelectorAll(".hero-lang-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try {
        localStorage.setItem(LANG_KEY, lang);
      } catch (e) {}
      applyLang();
    });
  });

  document.querySelectorAll(".side-link").forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.classList.contains("is-active")) return;
      var href = NAV[b.getAttribute("data-nav")];
      if (href) {
        window.location.href = href;
      } else {
        toast(t("soon", { s: b.textContent.trim() }));
      }
    });
  });

  // Load everything from SQL Server first, then draw the page
  var jobs = [];
  if ($("productRows") || $("orderRows"))
    jobs.push(reloadProducts(), reloadOrders());
  if ($("tipRows")) jobs.push(reloadTips());
  Promise.all(jobs)
    .catch(fail)
    .then(function () {
      if ($("productRows")) initProducts();
      if ($("orderRows")) initOrders();
      if ($("tipRows")) initTips();
      applyLang();
    });
})();
