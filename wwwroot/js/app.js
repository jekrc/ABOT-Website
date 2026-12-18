(function () {
  const $ = function (selector) {
    return document.querySelector(selector);
  };
  const escapeHtml = function (value) {
    return String(value == null ? "" : value).replace(
      /[&<>"]/g,
      function (character) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[
          character
        ];
      },
    );
  };
  const formatPeso = function (amount) {
    return "₱" + Number(amount).toLocaleString("en-PH");
  };
  const formatDate = function (value) {
    return new Date(value).toLocaleDateString("en-PH", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };
  const today = function () {
    return new Date().toISOString().slice(0, 10);
  };
  const validPhone = function (value) {
    return /^(09|\+639)\d{2}[ -]?\d{3}[ -]?\d{4}$/.test(String(value).trim());
  };
  const nextId = function (items) {
    return (
      Math.max(
        0,
        ...items.map(function (item) {
          return item.id;
        }),
      ) + 1
    );
  };
  // Products, orders, guides and announcements now come from the C# API (SQL Server).
  const emptyDb = function () {
    return {
      users: [],
      products: [],
      orders: [],
      tips: [],
      guides: [],
      announcements: [],
    };
  };
  const loadCart = function () {
    try {
      const saved = localStorage.getItem("abot-cart");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Unable to load ABOT cart from local storage.", error);
      return [];
    }
  };

  const state = {
    db: emptyDb(),
    me: null,
    sel: null,
    msg: "",
    ed: null,
    ed2: null,
    rm: null,
    tab: "p",
    tipSel: null,
    tipTopic: "All",
    tq: "",
    last: "",
    lastO: null,
    lang: "en",
    homeCat: "All Products",
    signupRole: "farmer",
    contactMsg: "",
    cart: loadCart(),
    orderFilter: "all",
    orderTrackId: null,
    orderTrackStep: null,
    profileTab: "personal",
    F: { q: "", cat: "", max: "", loc: "" },
  };
  state.db.products.forEach(function (product) {
    delete product.ico;
  });

  // Only profile extras (photo, saved addresses) are kept in this browser.
  function save() {
    try {
      if (!state.me) return;
      const extras = JSON.parse(localStorage.getItem("abot-extras") || "{}");
      extras[state.me.id] = {
        avatar: state.me.avatar,
        addresses: state.me.addresses,
        selectedAddress: state.me.selectedAddress,
      };
      localStorage.setItem("abot-extras", JSON.stringify(extras));
    } catch (error) {
      console.error("Unable to save profile extras.", error);
    }
  }

  function saveCart() {
    try {
      localStorage.setItem("abot-cart", JSON.stringify(state.cart));
    } catch (error) {
      console.error("Unable to save ABOT cart to local storage.", error);
    }
  }

  const prod = function (id) {
    return state.db.products.find(function (product) {
      return product.id === id;
    });
  };
  const tip = function (id) {
    return state.db.tips.find(function (item) {
      return item.id === id;
    });
  };
  const usr = function (id) {
    return state.db.users.find(function (user) {
      return user.id === id;
    });
  };
  const badge = function (value) {
    return `<span class="bd">${value}</span>`;
  };
  const image = function (product) {
    return product.img
      ? `<img src="${product.img}" alt="${escapeHtml(product.name)}">`
      : "";
  };
  const notFound = function () {
    return '<div class="w"><p>Nothing to show here. <a href="#products">Find farm products</a></p></div>';
  };
  const table = function (headers, rows) {
    return `<div class="tw"><table><thead><tr>${headers
      .map(function (header) {
        return `<th>${header}</th>`;
      })
      .join("")}</tr></thead><tbody>${rows
      .map(function (row) {
        return `<tr>${row
          .map(function (cell) {
            return `<td>${cell}</td>`;
          })
          .join("")}</tr>`;
      })
      .join("")}</tbody></table></div>`;
  };
  const productCard = function (product) {
    const unit = product.unit || "kg";
    return `<article class="card"><div class="img">${image(product)}</div><div class="cb">
      <h3>${escapeHtml(product.name)}</h3><p><b>${formatPeso(product.price)} / ${escapeHtml(unit)}</b> · ${product.qty} ${escapeHtml(unit)} available</p>
      <p class="mu">${product.status === "sold" ? "Sold out" : "In stock"} · ${escapeHtml(product.loc)}</p>
      <p class="mu">Farmer: ${escapeHtml(product.fname)}<br>${escapeHtml(product.contact)}</p>
      <a href="#product" onclick="sel=${product.id}">View details &amp; order →</a>
    </div></article>`;
  };
  const nav = [
    ["home", "Home"],
    ["about", "About"],
    ["tips", "Farming tips"],
    ["products", "Products"],
    ["contact", "Contact"],
  ];
  const roleNav = {
    buyer: [["orders", "My orders"]],
    farmer: [
      ["sell", "Sell"],
      ["manage", "My products"],
      ["forders", "Orders"],
      ["dash", "Dashboard"],
    ],
    admin: [
      ["dash", "Dashboard"],
      ["users", "Users"],
      ["admin", "Manage"],
    ],
  };
  const features = [
    [
      "Search and filter",
      "Find products by category, price range, and location.",
    ],
    ["Product management", "Edit, mark as sold out, or delete your listings."],
    [
      "Easy online ordering",
      "Pick a quantity and send your request in a few steps.",
    ],
    [
      "Orders and history",
      "Farmers respond to orders; buyers track every status.",
    ],
    ["Rate and review", "Buyers rate farmers after a completed order."],
    ["Tips and announcements", "Easy-to-read guides and updates for farmers."],
    [
      "Dashboards",
      "Platform totals for admins and sales summaries for farmers.",
    ],
    ["User management", "Admins approve, suspend, or delete accounts."],
  ];

  function buildGrid() {
    const query = state.F.q.toLowerCase();
    const location = state.F.loc.toLowerCase();
    const products = state.db.products.filter(function (product) {
      return (
        (!query ||
          (product.name + product.fname).toLowerCase().includes(query)) &&
        (!state.F.cat || product.cat === state.F.cat) &&
        (!state.F.max || product.price <= Number(state.F.max)) &&
        (!location || product.loc.toLowerCase().includes(location))
      );
    });
    const count = products.length;
    return (
      `<p class="mu">${count} product${count === 1 ? "" : "s"} found</p>` +
      (count
        ? `<div class="grid">${products.map(productCard).join("")}</div>`
        : "<p>No products match your search. Try clearing a filter.</p>")
    );
  }

  function productTable(products, admin) {
    const rows = products.map(function (product) {
      const actions =
        `<button class="lk" onclick="ed=${product.id};rm=null;render()">Edit</button>` +
        (admin
          ? ""
          : `<button class="lk" onclick="A.sold(${product.id})">${product.status === "sold" ? "Restock" : "Sold out"}</button>`) +
        `<button class="lk" onclick="rm=['p',${product.id}];ed=null;render()">${admin ? "Remove" : "Delete"}</button>`;
      return [
        `${escapeHtml(product.name)}<br><span class="mu">${escapeHtml(product.fname)}</span>`,
        formatPeso(product.price) + " / kg",
        product.qty + " kg",
        product.status === "sold" ? "Sold out" : "In stock",
        actions,
      ];
    });
    return table(
      ["Product / Farmer", "Price", "Available", "Status", "Actions"],
      rows,
    );
  }

  function panel() {
    let content = "";
    const product = state.ed && prod(state.ed);
    if (product) {
      content += `<form data-f="edit" class="fm box"><h2 style="margin-top:0">Edit product</h2>
        <label>Product name<input name="name" value="${escapeHtml(product.name)}" required></label>
        <label>Price (₱ per kg)<input name="price" type="number" min="1" value="${product.price}"></label>
        <label>Available quantity (kg)<input name="qty" type="number" min="0" value="${product.qty}"></label>
        <label>Availability<select name="avail"><option value="active">In stock</option><option value="sold"${product.status === "sold" ? " selected" : ""}>Sold out</option></select></label>
        <div class="row"><button class="btn">Save changes</button><button type="button" class="btn o" onclick="ed=null;render()">Cancel</button></div>
      </form>`;
    }
    if (state.rm) {
      const item = { p: prod, t: tip, u: usr }[state.rm[0]](state.rm[1]);
      if (item) {
        const descriptions = {
          p: "The listing will no longer be visible to buyers.",
          t: "It will no longer appear on the site.",
          u: "This account will be permanently removed.",
        };
        content += `<div class="box"><h3>Remove “${escapeHtml(item.name || item.title)}”?</h3><p>${descriptions[state.rm[0]]}</p>
          <div class="row"><button class="btn" onclick="A.del()">Remove</button><button class="btn o" onclick="rm=null;render()">Keep</button></div></div>`;
      }
    }
    return content;
  }

  function tipForm() {
    const item = tip(state.ed2) || {};
    return `<form data-f="tip" class="fm box"><h3>${item.id ? "Edit" : "Add"} ${state.tab === "g" ? "guide" : "announcement"}</h3>
      <label>Title<input name="title" value="${escapeHtml(item.title || "")}" required></label>
      ${
        state.tab === "g"
          ? `<label>Topic<select name="topic">${["Planting", "Crop care"]
              .map(function (topic) {
                return `<option${item.topic === topic ? " selected" : ""}>${topic}</option>`;
              })
              .join("")}</select></label>`
          : ""
      }
      <label>Text<textarea name="body" rows="4" required>${escapeHtml(item.body || "")}</textarea></label>
      <div class="row"><button class="btn">${item.id ? "Save changes" : "Publish"}</button>
      ${item.id ? '<button type="button" class="btn o" onclick="ed2=null;render()">Cancel</button>' : ""}</div>
    </form>`;
  }

  function header(route) {
    const links = [
      ["home", "Home"],
      ["products", "Market"],
      ["tips", "Farming Tips"],
      ["orders", "My Orders"],
    ];
    const accountLink = state.me
      ? `<div class="figma-header-account"><a href="#profile" class="figma-header-account-link"><span>${escapeHtml(state.me.user)}</span></a><button type="button" onclick="A.out()">Log out</button></div>`
      : '<a class="figma-header-auth" href="#login">Log In / Sign up</a>';
    return `<header class="figma-header">
      <div class="figma-header-search-row">
        <form class="figma-header-search" data-f="headerSearch">
          <input name="q" value="${escapeHtml(state.F.q)}" placeholder="Search for products, categories..." aria-label="Search for products">
          <button type="submit" aria-label="Search">⌕</button>
        </form>
      </div>
      <div class="figma-header-top">
        <a class="figma-header-logo" href="#landing" aria-label="ABOT Landing Page"><img src="assets/images/abot-logo.png" alt="ABOT"></a>
        <nav class="figma-header-nav" aria-label="Main navigation">${links
          .map(function (link) {
            const resetTrack =
              route === "orders" && link[0] === "orders"
                ? ' onclick="orderTrackId=null;orderTrackStep=null;render();return false;"'
                : "";
            return `<a href="#${link[0]}"${link[0] === route ? ' class="is-active"' : ""}${resetTrack}>${link[1]}</a>`;
          })
          .join("")}</nav>
        <div class="figma-header-actions">
          <a class="figma-header-icon" href="#profile" aria-label="My account">👤</a>
          <a class="figma-header-icon" href="#products" aria-label="Shopping cart">🛒</a>
          ${accountLink}
        </div>
      </div>
    </header>`;
  }

  const footer = `<footer class="figma-footer"><div class="figma-footer-inner">
    <div><img src="assets/images/abot-logo.png" alt="ABOT"><p>Connecting Filipino farmers and communities.</p></div>
    <div class="figma-footer-links"><a href="#home">Home</a><a href="#products">Market</a><a href="#tips">Farming Tips</a><a href="#orders">My Orders</a></div>
    <div class="figma-footer-social"><a href="#home" aria-label="Facebook"><img src="assets/images/social-facebook.png" alt=""></a><a href="#home" aria-label="YouTube"><img src="assets/images/social-youtube.png" alt=""></a><a href="#home" aria-label="WhatsApp"><img src="assets/images/social-whatsapp.png" alt=""></a><a href="#home" aria-label="LinkedIn"><img src="assets/images/social-linkedin.png" alt=""></a></div>
    <p class="figma-footer-copy">Copyright © 2026 ABOT | All Rights Reserved.</p>
  </div></footer>`;
  const pageAccess = {
    order: ["buyer"],
    review: ["buyer"],
    orders: ["buyer"],
    profile: ["buyer", "farmer", "admin"],
    sell: ["farmer"],
    manage: ["farmer"],
    forders: ["farmer"],
    dash: ["farmer", "admin"],
    users: ["admin"],
    admin: ["admin"],
  };
  const pages = window.ABOTPages;
  const context = {
    s: state,
    E: escapeHtml,
    peso: formatPeso,
    D: formatDate,
    today: today,
    V: validPhone,
    nid: nextId,
    prod: prod,
    tip: tip,
    usr: usr,
    bd: badge,
    im: image,
    nf: notFound,
    tbl: table,
    card: productCard,
    grid: buildGrid,
    pt: productTable,
    pnl: panel,
    tf: tipForm,
    FT: features,
  };

  function render() {
    let route = location.hash.slice(1) || "home";
    if (route === "signup-buyer") {
      state.signupRole = "buyer";
      route = "signup";
    } else if (route === "signup-farmer") {
      state.signupRole = "farmer";
      route = "signup";
    }
    if (!pages[route]) route = "home";
    const allowedRoles = pageAccess[route];
    if (allowedRoles && (!state.me || !allowedRoles.includes(state.me.role))) {
      state.msg = state.me
        ? "That page is for " + allowedRoles.join(" or ") + " accounts."
        : "Please log in to continue.";
      route = state.me ? "home" : "login";
    }
    if (route === "orders" && state.last !== "orders") {
      state.orderTrackId = null;
      state.orderTrackStep = null;
    }

    const message = state.msg;
    state.msg = "";
    const isLanding = route === "landing";
    const isSignup = route === "signup";
    const isLogin = route === "login";
    document.body.classList.toggle("is-landing", isLanding);
    document.body.classList.toggle("is-signup", isSignup);
    document.body.classList.toggle("is-login", isLogin);
    if (isLanding || isSignup || isLogin) {
      const mainClass = isLanding
        ? "lp-main"
        : isSignup
          ? "su-main"
          : "li-main";
      $("#app").innerHTML =
        (message
          ? `<div class="lp-toast" role="status">${escapeHtml(message)}</div>`
          : "") + `<main class="${mainClass}">${pages[route](context)}</main>`;
    } else {
      $("#app").innerHTML =
        header(route) +
        (message
          ? `<div class="w"><p class="ok" role="status">${escapeHtml(message)}</p></div>`
          : "") +
        `<main>${pages[route](context)}</main>${footer}`;
    }
    if (route !== state.last) scrollTo(0, 0);
    state.last = route;
  }

  function go(route) {
    if (location.hash === "#" + route) render();
    else location.hash = route;
  }

  function updateOrderTotal(price, unit) {
    const quantity = Number($('[name="qty"]').value) || 0;
    $("#sq").textContent = quantity + " " + (unit || "kg");
    $("#st").textContent = formatPeso(quantity * price);
    const checkoutTotal = $("#checkout-total");
    if (checkoutTotal) checkoutTotal.textContent = formatPeso(quantity * price);
  }

  const actions = {
    out: function () {
      state.me = null;
      state.msg = "You have been logged out.";
      go("landing");
    },
    profileAvatar: async function (input) {
      const file = input.files && input.files[0];
      if (!file) return;
      if (file.size > 5e5) {
        state.msg = "Image is too large. Use one under 500 KB.";
        return render();
      }
      const reader = new FileReader();
      reader.onload = function () {
        state.me.avatar = reader.result;
        save();
        state.msg = "Profile photo updated.";
        render();
      };
      reader.onerror = function () {
        state.msg = "Unable to read the selected image.";
        render();
      };
      reader.readAsDataURL(file);
    },
    profileAddressSelect: function (id) {
      if (
        !state.me.addresses ||
        !state.me.addresses.some(function (address) {
          return address.id === id;
        })
      )
        return;
      state.me.selectedAddress = id;
      save();
      render();
    },
    order: function (id) {
      if (!state.me) {
        state.msg = "Please log in as a buyer to order.";
        return go("login");
      }
      if (state.me.role !== "buyer") {
        state.msg = "Only buyer accounts can place orders.";
        return render();
      }
      state.sel = id;
      go("order");
    },
    addToCart: function (id) {
      const product = prod(id);
      if (!product) return;
      const item = state.cart.find(function (cartItem) {
        return cartItem.id === id;
      });
      if (item) item.qty += 1;
      else state.cart.push({ id: id, qty: 1 });
      saveCart();
      state.msg = product.name + " was added to your cart.";
      render();
    },
    st: async function (id, status) {
      try {
        await api("orders/" + id + "/status", "PUT", { status: status });
        await refresh();
        render();
      } catch (e) {
        fail(e);
      }
    },
    sold: async function (id) {
      const product = prod(id);
      if (!product) return;
      try {
        await api("products/" + id, "PUT", {
          avail: product.avail === "out" ? "in" : "out",
        });
        await refresh();
        render();
      } catch (e) {
        fail(e);
      }
    },
    us: function (id, status) {
      usr(id).status = status;
      save();
      render();
    },
    del: async function () {
      const key = state.rm[0];
      const id = state.rm[1];
      try {
        if (key === "p") {
          await api("products/" + id, "DELETE");
          await refresh();
        } else if (key === "u") {
          state.db.users = state.db.users.filter(function (item) {
            return item.id !== id;
          });
        }
        state.rm = null;
        state.msg = "Removed.";
        render();
      } catch (e) {
        fail(e);
      }
    },
  };

  const handlers = {
    headerSearch: function (data) {
      state.F.q = String(data.q || "").trim();
      go("products");
    },
    tq: function (data) {
      state.tq = data.q.trim();
      render();
    },
    profilePersonal: function (data) {
      const firstName = String(data.firstName || "").trim();
      const lastName = String(data.lastName || "").trim();
      const email = String(data.emailAddress || "").trim();
      const phone = String(data.contactNumber || "").trim();
      if (!firstName || !lastName || !email || !phone) {
        state.msg = "Please complete all personal information fields.";
        return render();
      }
      state.me.name = `${firstName} ${lastName}`.trim();
      state.me.email = email;
      state.me.phone = phone;
      save();
      state.msg = "Personal information updated.";
      render();
    },
    profileAddress: function (data) {
      const fullName = String(data.addrFullName || "").trim();
      const phone = String(data.addrContact || "").trim();
      const street = String(data.addrStreet || "").trim();
      const city = String(data.addrCity || "").trim();
      if (!fullName || !phone || !street || !city) {
        state.msg = "Please complete name, contact, street, and city.";
        return render();
      }
      const addressParts = [
        street,
        String(data.addrBarangay || "").trim(),
        city,
        String(data.addrProvince || "").trim(),
        String(data.addrZip || "").trim(),
      ].filter(Boolean);
      state.me.addresses = state.me.addresses || [];
      const address = {
        id: "address-" + Date.now(),
        title: "Saved Address",
        name: fullName,
        phone: phone,
        address: addressParts.join(", "),
      };
      state.me.addresses.push(address);
      state.me.selectedAddress = address.id;
      save();
      state.msg = "Address added and selected.";
      render();
    },
    order: async function (data) {
      const product = prod(state.sel);
      const error = $("#er");
      const quantity = Number(data.qty);
      if (!(quantity >= 1 && quantity <= product.qty)) {
        return (error.textContent =
          "Enter a quantity from 1 to " +
          product.qty +
          " " +
          (product.unit || "kg") +
          ".");
      }
      if (!data.bname.trim() || !validPhone(data.phone)) {
        return (error.textContent =
          "Enter your name and a valid contact number.");
      }
      if (!data.address.trim() || !data.city.trim()) {
        return (error.textContent =
          "Enter your street address and city or province.");
      }
      try {
        state.lastO = await api("orders", "POST", {
          pid: product.id,
          qty: quantity,
          bname: data.bname.trim(),
          phone: data.phone.trim(),
          address: data.address.trim(),
          city: data.city.trim(),
          postal: (data.postal || "").trim(),
          payment: data.payment,
          delivery: data.delivery,
        });
        await refresh();
        render();
      } catch (e) {
        error.textContent = e.message;
      }
    },
    review: async function (data) {
      try {
        await api("orders/" + state.sel + "/review", "POST", {
          rating: Number(data.rating),
          comment: data.comment,
        });
        await refresh();
        state.msg = "Thanks for your review.";
        go("orders");
      } catch (e) {
        fail(e);
      }
    },
    sell: async function (data) {
      const error = $("#er");
      if (
        !data.name.trim() ||
        !(Number(data.price) > 0) ||
        data.qty === "" ||
        !validPhone(data.contact)
      ) {
        return (error.textContent =
          "Enter a product name, price, available quantity, and a valid contact number.");
      }
      let imageData = "";
      const file = data.img;
      if (file && file.size) {
        if (file.size > 5e5)
          return (error.textContent =
            "Image is too large. Use one under 500 KB.");
        imageData = await new Promise(function (resolve, reject) {
          const reader = new FileReader();
          reader.onload = function () {
            resolve(reader.result);
          };
          reader.onerror = function () {
            reject(reader.error);
          };
          reader.readAsDataURL(file);
        });
      }
      try {
        await api("products", "POST", {
          name: data.name.trim(),
          desc: data.desc.trim(),
          cat: data.cat,
          loc: data.loc.trim() || "Philippines",
          price: Number(data.price),
          qty: Number(data.qty),
          unit: "kg",
          img: imageData,
          fname: data.fname.trim() || state.me.name,
          contact: data.contact.trim(),
          avail: data.avail === "sold" ? "out" : "in",
        });
        await refresh();
        state.msg = "Your product listing is now available for buyers to view.";
        go("manage");
      } catch (e) {
        error.textContent = e.message;
      }
    },
    edit: async function (data) {
      const product = prod(state.ed);
      if (!product) return;
      try {
        await api("products/" + product.id, "PUT", {
          name: data.name.trim(),
          price: Number(data.price),
          qty: Number(data.qty),
          avail: data.avail === "sold" ? "out" : "in",
        });
        state.ed = null;
        await refresh();
        state.msg = "Changes saved. Updates appear in the product directory.";
        render();
      } catch (e) {
        fail(e);
      }
    },
    tip: function () {
      state.msg =
        "Farming tips and announcements are now managed in the admin panel.";
      render();
    },
    contact: function (data, form) {
      const name = String(data.name || "").trim();
      const email = String(data.email || "").trim();
      const body = String(data.message || "").trim();
      const err = $("#lp-contact-err");
      if (!name || !email || !body) {
        if (err)
          err.textContent =
            state.lang === "fil"
              ? "Pakipunan ang iyong pangalan, email, at mensahe."
              : "Please enter your name, email address, and message.";
        return;
      }
      state.contactMsg =
        state.lang === "fil"
          ? "Salamat, " + name + "! Natanggap na namin ang iyong mensahe."
          : "Thank you, " + name + "! Your message has been sent.";
      form.reset();
      render();
    },
  };

  // ---- Accounts come from the C# backend (SQL Server) ----
  async function api(path, method, body) {
    let res;
    try {
      res = await fetch("/api/" + path, {
        method: method || "GET",
        credentials: "same-origin",
        headers: body ? { "Content-Type": "application/json" } : {},
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch (e) {
      throw new Error(
        "Cannot reach the server. Start the backend with dotnet run and open the site from its address (not Live Server or a file).",
      );
    }
    const data = await res.json().catch(function () {
      return {};
    });
    if (res.status === 404 || res.status === 405 || res.status === 501)
      throw new Error(
        "Error " +
          res.status +
          ": this page is not served by the C# backend. Start it with dotnet run and open the address it prints (for example https://localhost:5001).",
      );
    if (!res.ok) {
      const firstError = data.errors && Object.values(data.errors)[0];
      throw new Error(
        data.message ||
          (firstError && firstError[0]) ||
          data.title ||
          "Request failed (" + res.status + ").",
      );
    }
    return data;
  }
  function fail(error) {
    const box = $("#er");
    if (box) box.textContent = error.message;
    else {
      state.msg = error.message;
      render();
    }
  }
  // Server data: products, orders, guides and announcements (SQL Server via the C# API)
  async function refresh() {
    try {
      const results = await Promise.all([
        api("products"),
        api("guides"),
        api("announcements"),
      ]);
      state.db.products = results[0];
      state.db.guides = results[1];
      state.db.announcements = results[2];
    } catch (e) {
      console.error(e);
    }
    if (state.me) {
      try {
        state.db.orders = await api("orders");
      } catch (e) {
        console.error(e);
        state.db.orders = [];
      }
    } else {
      state.db.orders = [];
    }
  }
  // The local user id is now the real database id, so orders and products line up
  function adopt(remote) {
    let local = state.db.users.find(function (u) {
      return u.id === remote.id;
    });
    if (!local) state.db.users.push((local = { id: remote.id }));
    let extras = {};
    try {
      extras =
        JSON.parse(localStorage.getItem("abot-extras") || "{}")[remote.id] ||
        {};
    } catch (e) {}
    Object.assign(local, extras, {
      id: remote.id,
      sid: remote.id,
      user: remote.user,
      name: remote.name,
      role: remote.role,
      status: remote.status,
      email: remote.email || "",
      phone: remote.phone || local.phone || "",
    });
    return local;
  }
  async function enter(remote) {
    state.me = adopt(remote);
    if (remote.role === "admin") {
      state.db.users = (await api("users")).map(adopt);
    }
  }
  handlers.login = async function (data) {
    try {
      const ident = String(data.user || "").trim();
      await enter(
        await api("auth/login", "POST", { user: ident, pass: data.pass }),
      );
      await refresh();
      try {
        if (data.remember) localStorage.setItem("abot-remember", ident);
        else localStorage.removeItem("abot-remember");
      } catch (e) {}
      // Admin and farmer accounts go to the admin panel, buyers go to the homepage
      if (state.me.role === "admin" || state.me.role === "farmer") {
        location.href = "/admin/admin-prodlist.html";
        return;
      }
      go("home");
    } catch (e) {
      fail(e);
    }
  };
  handlers.signup = async function (data) {
    if (!data.name.trim() || !data.user.trim())
      return fail(new Error("Enter your full name and a username."));
    if (!validPhone(data.phone))
      return fail(
        new Error("Enter a valid contact number, for example 0917 123 4567."),
      );
    // Only "buyer" or "farmer" are valid. Use the form value, else the role picked on the landing page.
    const picked = String(data.role || state.signupRole || "")
      .trim()
      .toLowerCase();
    const role = picked === "farmer" ? "farmer" : "buyer";
    try {
      await api("auth/signup", "POST", {
        name: data.name,
        phone: data.phone,
        user: data.user,
        email: data.email || null,
        pass: data.pass,
        role: role,
      });
      await handlers.login({ user: data.user, pass: data.pass });
    } catch (e) {
      fail(e);
    }
  };
  handlers.profilePassword = async function (data) {
    if (data.newPassword !== data.confirmPassword)
      return fail(new Error("New passwords do not match."));
    try {
      await api("auth/password", "POST", {
        current: data.currentPassword,
        next: data.newPassword,
      });
      state.msg = "Password updated successfully.";
      render();
    } catch (e) {
      fail(e);
    }
  };
  const saveProfile = handlers.profilePersonal;
  handlers.profilePersonal = async function (data) {
    try {
      await api("auth/me", "PUT", {
        name: (data.firstName + " " + data.lastName).trim(),
        phone: data.contactNumber,
        email: data.emailAddress,
      });
      saveProfile(data);
    } catch (e) {
      fail(e);
    }
  };
  actions.out = async function () {
    await api("auth/logout", "POST").catch(function () {});
    state.me = null;
    state.db.orders = [];
    state.msg = "You have been logged out.";
    go("landing");
  };
  const localStatus = actions.us;
  actions.us = async function (id, status) {
    try {
      await api("users/" + usr(id).sid + "/status", "PUT", { status: status });
      localStatus(id, status);
    } catch (e) {
      fail(e);
    }
  };
  const localDelete = actions.del;
  actions.del = async function () {
    try {
      if (state.rm[0] === "u")
        await api("users/" + usr(state.rm[1]).sid, "DELETE");
      localDelete();
    } catch (e) {
      fail(e);
    }
  };

  pages.forgot = function () {
    return '<div class="w"><h1>Forgot password</h1><p>Fill in your account details and choose a new password.</p><form data-f="forgot"><label>Username<input type="text" name="user" required autocomplete="username"></label><label>Contact number on your account<input type="tel" name="phone" placeholder="0917 123 4567" required></label><label>New password<input type="password" name="next" minlength="6" required autocomplete="new-password"></label><label>Confirm new password<input type="password" name="confirm" minlength="6" required autocomplete="new-password"></label><button>Change password</button></form><p id="er" role="alert"></p><a href="#login">Back to log in</a></div>';
  };
  handlers.forgot = async function (data) {
    if (data.next !== data.confirm)
      return fail(new Error("The two passwords do not match."));
    try {
      await api("auth/forgot", "POST", {
        user: String(data.user || "").trim(),
        phone: data.phone,
        next: data.next,
      });
      state.msg = "Password changed. You can log in now.";
      go("login");
    } catch (e) {
      fail(e);
    }
  };

  // Removes the social sign-up section from the signup page
  const signupPage = pages.signup;
  if (signupPage) {
    pages.signup = function (c) {
      const box = document.createElement("template");
      box.innerHTML = signupPage(c);
      box.content.querySelectorAll("a, button").forEach(function (el) {
        if (/google|facebook|apple/i.test(el.outerHTML)) el.remove();
      });
      box.content.querySelectorAll("*").forEach(function (el) {
        if (/^or\b.{0,30}\bwith:?$/i.test(el.textContent.trim())) {
          const only =
            el.parentElement &&
            el.parentElement.textContent.trim() === el.textContent.trim();
          (only ? el.parentElement : el).remove();
        }
      });
      return box.innerHTML;
    };
  }

  api("auth/me")
    .then(enter)
    .catch(function () {})
    .then(refresh)
    .then(function () {
      render();
    });

  Object.keys(state)
    .filter(function (key) {
      return [
        "me",
        "sel",
        "msg",
        "ed",
        "ed2",
        "rm",
        "tab",
        "tipSel",
        "tipTopic",
        "tq",
        "last",
        "lastO",
        "lang",
        "homeCat",
        "signupRole",
        "contactMsg",
        "orderFilter",
        "orderTrackId",
        "orderTrackStep",
        "profileTab",
        "F",
      ].includes(key);
    })
    .forEach(function (key) {
      Object.defineProperty(window, key, {
        configurable: true,
        get: function () {
          return state[key];
        },
        set: function (value) {
          state[key] = value;
        },
      });
    });
  window.A = actions;
  window.G = function () {
    const grid = $("#grid");
    if (grid) grid.innerHTML = buildGrid();
  };
  window.T = updateOrderTotal;
  window.render = render;
  window.go = go;

  document.addEventListener("submit", function (event) {
    const form = event.target;
    if (!form.dataset.f) return;
    event.preventDefault();
    const handler = handlers[form.dataset.f];
    if (!handler) throw new Error("Unknown form handler: " + form.dataset.f);
    handler(Object.fromEntries(new FormData(form)), form);
  });
  window.addEventListener("hashchange", render);
  render();
})();