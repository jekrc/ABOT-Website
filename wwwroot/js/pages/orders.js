(function () {
  window.ABOTPages = window.ABOTPages || {};

  const mascots = {
    pending: "assets/images/order-pending.png",
    confirmed: "assets/images/order-confirmed.png",
    processing: "assets/images/order-processing.png",
    shipped: "assets/images/order-shipped.png",
    out_for_delivery: "assets/images/order-out-for-delivery.png",
    delivered: "assets/images/order-delivered.png",
    cancelled: "assets/images/order-cancelled.png",
  };

  const trackingSteps = [
    {
      key: "pending",
      label: "Pending",
      caption:
        "Your order is waiting for the farmer's confirmation. Sandali lang po!",
    },
    {
      key: "confirmed",
      label: "Confirmed",
      caption: "Your order has been accepted by the farmer. Salamat po!",
    },
    {
      key: "processing",
      label: "Processing",
      caption:
        "Your farmer is preparing your order. Konting hintay na lang po!",
    },
    {
      key: "shipped",
      label: "Shipped",
      caption:
        "Your order has been handed over for delivery. Papunta na po sa inyo!",
    },
    {
      key: "out_for_delivery",
      label: "Out for delivery",
      caption: "Your order is on its way to your doorstep. Malapit na po!",
    },
    {
      key: "delivered",
      label: "Delivered",
      caption:
        "Your order has arrived! Salamat sa pagtangkilik sa local farmers!",
    },
  ];

  function orderCategory(status) {
    if (status === "completed") return "completed";
    if (status === "cancelled" || status === "declined") return "cancelled";
    return "ongoing";
  }

  function statusLabel(status) {
    if (status === "accepted") return "Confirmed";
    if (status === "delivery") return "Out for delivery";
    return status.charAt(0).toUpperCase() + status.slice(1);
  }

  function defaultStep(status) {
    if (status === "completed") return 5;
    if (status === "accepted") return 1;
    if (status === "delivery") return 4;
    if (status === "cancelled" || status === "declined") return -1;
    return 0;
  }

  function orderNumber(order) {
    return "ABOT-" + String(order.id).padStart(4, "0");
  }

  function orderCard(order, c) {
    const { E, D, peso, prod } = c;
    const product = prod(order.pid);
    const category = orderCategory(order.status);
    const status = statusLabel(order.status);
    const shipping = order.delivery === "pickup" ? 0 : 50;
    const action =
      order.status === "pending"
        ? `<button type="button" class="abot-order-action" onclick="A.st(${order.id},'cancelled')">Cancel order</button>`
        : order.status === "completed"
          ? order.rating
            ? "<span>Reviewed</span>"
            : `<a href="#review" onclick="sel=${order.id}">Rate &amp; review</a>`
          : "";
    const delivery =
      category === "cancelled"
        ? "This order was cancelled."
        : category === "completed"
          ? D(order.date)
          : order.status === "pending"
            ? "Awaiting farmer confirmation"
            : "On its way";
    const address =
      order.address && order.city
        ? `${order.address}, ${order.city}`
        : order.address || "Address not provided";

    return `<article class="abot-order-card">
      <div class="abot-order-header">
        <div>
          <div class="abot-order-id">${orderNumber(order)}</div>
          <div class="abot-order-submeta">1 Product | ${E(order.bname)} | ${D(order.date)}</div>
        </div>
        <div class="abot-order-header-actions">
          <button type="button" class="abot-track-button" onclick="orderTrackId=${order.id};orderTrackStep=null;render()">Track my order</button>
          ${action}
        </div>
      </div>
      <div class="abot-order-meta">
        <span>Status:</span><span class="abot-status-${category}">${E(status)}</span>
        <span>Date of delivery:</span><span>${E(delivery)}</span>
        <span>Delivered to:</span><span>${E(address)}</span>
        <span class="is-strong">Total:</span><span class="is-strong">${peso(order.price * order.qty + shipping)}</span>
      </div>
      <div class="abot-order-product">
        ${product && product.img ? `<img src="${E(product.img)}" alt="${E(product.name)}">` : ""}
        <div>
          <h4>${E(order.pname)}</h4>
          <p>Farmer: ${E(product ? product.fname : "Local farmer")}<br>Size: 1 ${E(order.unit || "kg")} - ${peso(order.price)}<br>Quantity: ${order.qty}x<br>Subtotal: ${peso(order.price * order.qty)}</p>
        </div>
      </div>
    </article>`;
  }

  function renderTrack(order, c) {
    const { s, E, D, peso, prod } = c;
    const product = prod(order.pid);
    const category = orderCategory(order.status);
    const currentStep =
      typeof s.orderTrackStep === "number"
        ? s.orderTrackStep
        : defaultStep(order.status);
    const status = statusLabel(order.status);
    const subtotal = order.price * order.qty;
    const shipping = order.delivery === "pickup" ? 0 : 50;
    const total = subtotal + shipping;
    const stepper =
      category === "cancelled"
        ? ""
        : `<div class="abot-stepper-wrap"><div class="abot-stepper">${trackingSteps
            .map(function (step, index) {
              const isDone =
                index < currentStep || (currentStep === 5 && index === 5);
              const isActive = index === currentStep && currentStep !== 5;
              const stateClass = isDone
                ? "is-done"
                : isActive
                  ? "is-active"
                  : "";
              const circle = isDone ? "&#10003;" : index + 1;
              const separator =
                index < trackingSteps.length - 1
                  ? '<span class="abot-step-separator">&rsaquo;</span>'
                  : "";
              return `<button type="button" class="abot-step ${stateClass}" onclick="orderTrackStep=${index};render()"><span class="abot-step-circle">${circle}</span><span>${step.label}</span></button>${separator}`;
            })
            .join("")}</div></div>`;
    const current = trackingSteps[currentStep] || trackingSteps[0];
    const statusStage =
      category === "cancelled"
        ? `<div class="abot-mascot-stage"><img src="${mascots.cancelled}" alt="Order cancelled mascot"><h2>Order Cancelled!</h2><p>Nako po! This order was cancelled.</p></div>`
        : `<div class="abot-mascot-stage"><img src="${mascots[current.key]}" alt="${current.label} mascot"><p>${current.caption}</p></div>`;

    return `<div class="figma-orders abot-orders">
      <button type="button" class="abot-orders-back" onclick="orderTrackId=null;orderTrackStep=null;render()">&larr; Back to my orders</button>
      <section class="abot-track-card">
        <div class="abot-track-title">
          <h1>${orderNumber(order)}</h1>
          <span class="abot-status-badge is-${category}">${E(status)}</span>
        </div>
        <div class="abot-track-date">Order placed on ${D(order.date)}</div>
        ${stepper}
        ${statusStage}
      </section>
      <section class="abot-track-card abot-items-card">
        <h2>Items</h2>
        <div class="abot-track-item">
          ${product && product.img ? `<img src="${E(product.img)}" alt="${E(order.pname)}">` : ""}
          <div><h3>${E(order.pname)}</h3><p>Farmer: ${E(product ? product.fname : "Local farmer")}<br>Size: 1 ${E(order.unit || "kg")} = ${peso(order.price)} x ${order.qty}</p></div>
          <strong>${peso(subtotal)}</strong>
        </div>
        <div class="abot-totals-divider"></div>
        <div class="abot-totals-row"><span>Subtotal</span><span>${peso(subtotal)}</span></div>
        <div class="abot-totals-row"><span>Shipping</span><span>${peso(shipping)}</span></div>
        <div class="abot-totals-divider"></div>
        <div class="abot-totals-grand"><span>Total</span><span>${peso(total)}</span></div>
      </section>
    </div>`;
  }

  window.ABOTPages.orders = function (c) {
    const { s, E, prod } = c;
    const selected =
      s.orderTrackId &&
      s.db.orders.find(function (order) {
        return order.id === s.orderTrackId && order.bid === s.me.id;
      });
    if (selected) return renderTrack(selected, c);

    const filter = s.orderFilter || "all";
    const orders = s.db.orders
      .filter(function (order) {
        const category = orderCategory(order.status);
        return (
          order.bid === s.me.id && (filter === "all" || category === filter)
        );
      })
      .reverse();
    const statuses = [
      ["all", "All Orders"],
      ["ongoing", "Ongoing"],
      ["completed", "Completed"],
      ["cancelled", "Cancelled"],
    ];

    return `<div class="figma-orders abot-orders">
      <div class="abot-orders-heading"><p>MY ORDERS</p><h1>My Orders</h1><span>Track your purchases and check the status of your orders from local farmers.</span></div>
      <div class="abot-orders-tabs">${statuses
        .map(function (item) {
          return `<button type="button" class="${filter === item[0] ? "is-active" : ""}" onclick="orderFilter='${item[0]}';render()">${item[1]}</button>`;
        })
        .join("")}</div>
      ${
        orders.length
          ? orders
              .map(function (order) {
                return orderCard(order, c);
              })
              .join("")
          : '<div class="abot-orders-empty">No orders found matching your filter.</div>'
      }
    </div>`;
  };
})();
