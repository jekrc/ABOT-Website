(function () {
  window.ABOTPages = window.ABOTPages || {};

  window.ABOTCheckoutQuantity = function (delta, maximum, price) {
    const input = document.querySelector('[name="qty"]');
    if (!input) return;
    const current = Number(input.value) || 1;
    input.value = Math.min(Number(maximum), Math.max(1, current + Number(delta)));
    if (window.T) window.T(Number(price), input.dataset.unit || 'kg');
  };

  function optionCard(title, meta, value, name, checked, icon) {
    return `<label class="option-card">
      <input type="radio" name="${name}" value="${value}"${checked ? ' checked' : ''}>
      <span class="option-left">
        <span class="radio-dot" aria-hidden="true"></span>
        <span class="option-icon" aria-hidden="true">${icon}</span>
        <span><span class="option-title">${title}</span><span class="option-meta">${meta}</span></span>
      </span>
    </label>`;
  }

  function confirmation(c, order) {
    const { E, prod } = c;
    const product = prod(order.pid);
    const farmerName = product ? product.fname : 'the farmer';
    const orderNumber = 'ABOT-' + String(order.id).padStart(4, '0');
    return `<div class="figma-checkout abot-checkout">
      <div class="breadcrumb">HOME / ORDER CONFIRMATION</div>
      <section class="confirmation-content">
        <div class="stepper" aria-label="Checkout progress">
          <span class="step done"><span class="step-circle">&#10003;</span> Cart</span>
          <span class="step-sep">&rsaquo;</span>
          <span class="step done"><span class="step-circle">&#10003;</span> Delivery &amp; payment</span>
          <span class="step-sep">&rsaquo;</span>
          <span class="step active"><span class="step-circle">3</span> Confirmation</span>
        </div>
        <div class="mascot-wrap"><img src="assets/images/order-received-mascot.png" alt="Cheering ABOT mascot"></div>
        <h1>Order Received!</h1>
        <p>Maraming salamat! Your order <strong>${E(orderNumber)}</strong> has been successfully placed and is awaiting confirmation from ${E(farmerName)}.</p>
        <div class="confirmation-actions">
          <a class="btn-primary" href="#orders">Track my order</a>
          <a class="btn-secondary" href="#products">Continue shopping</a>
        </div>
      </section>
    </div>`;
  }

  window.ABOTPages.order = function (c) {
    const { s, E, peso, D, today, prod, nf } = c;
    if (s.lastO) {
      const order = s.lastO;
      s.lastO = null;
      return confirmation(c, order);
    }

    const product = prod(s.sel);
    if (!product) return nf();
    const unit = product.unit || 'kg';
    const quantity = 1;
    const locationIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>';
    const truckIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h11v10H3z"></path><path d="M14 10h4l3 3v3h-7z"></path><circle cx="7" cy="18" r="2"></circle><circle cx="18" cy="18" r="2"></circle></svg>';
    const walletIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M16 12h5"></path></svg>';
    const bankIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10h18L12 4z"></path><path d="M5 10v7M9 10v7M15 10v7M19 10v7M3 21h18"></path></svg>';

    return `<div class="figma-checkout abot-checkout">
      <div class="breadcrumb">HOME / MARKET / CHECKOUT</div>
      <a class="back-link" href="#product" onclick="sel=${product.id}">&larr; Back to product</a>
      <h1 class="page-title">Checkout</h1>
      <div class="stepper" aria-label="Checkout progress">
        <span class="step done"><span class="step-circle">1</span> Cart</span>
        <span class="step-sep">&rsaquo;</span>
        <span class="step active"><span class="step-circle">2</span> Checkout</span>
        <span class="step-sep">&rsaquo;</span>
        <span class="step"><span class="step-circle">3</span> Confirmation</span>
      </div>

      <form data-f="order">
        <div class="checkout-grid">
          <div>
            <section class="section-block">
              <h2 class="section-title">Shipping address</h2>
              <p class="section-sub">Choose where your order should be delivered.</p>
              <div class="option-card selected">
                <span class="option-left">
                  <span class="radio-dot" aria-hidden="true"></span>
                  <span class="option-icon" aria-hidden="true">${locationIcon}</span>
                  <span><span class="option-title">Deliver to ${E(s.me.name)}</span><span class="option-meta">Enter your delivery address below</span></span>
                </span>
                <span class="edit-link">Editing below</span>
              </div>
              <div class="new-address-form open">
                <div class="form-row">
                  <div class="form-group"><label class="form-label" for="checkout-name">Full name</label><input id="checkout-name" class="form-input" name="bname" value="${E(s.me.name)}" required></div>
                  <div class="form-group"><label class="form-label" for="checkout-phone">Contact number</label><input id="checkout-phone" class="form-input" name="phone" value="${E(s.me.phone)}" required></div>
                </div>
                <div class="form-group"><label class="form-label" for="checkout-address">Street address</label><textarea id="checkout-address" class="form-textarea" name="address" placeholder="House number and street" required></textarea></div>
                <div class="form-row">
                  <div class="form-group"><label class="form-label" for="checkout-city">City / Province</label><input id="checkout-city" class="form-input" name="city" placeholder="City or province" required></div>
                  <div class="form-group"><label class="form-label" for="checkout-postal">Postal code</label><input id="checkout-postal" class="form-input" name="postal" placeholder="Postal code"></div>
                </div>
              </div>
            </section>

            <section class="section-block">
              <h2 class="section-title">Delivery method</h2>
              <p class="section-sub">Select how you would like to receive your order.</p>
              ${optionCard('Standard delivery', 'Arranged with the farmer', 'standard', 'delivery', true, truckIcon)}
              ${optionCard('Pick up from farmer', 'Coordinate a pickup location', 'pickup', 'delivery', false, locationIcon)}
            </section>

            <section class="section-block">
              <h2 class="section-title">Payment method</h2>
              <p class="section-sub">Choose a payment option for your order.</p>
              ${optionCard('Cash on delivery', 'Pay when your order arrives', 'Cash on delivery', 'payment', true, walletIcon)}
              ${optionCard('Bank transfer', 'Arrange transfer with the farmer', 'Bank transfer', 'payment', false, bankIcon)}
            </section>
          </div>

          <aside>
            <section class="summary-card">
              <h2>Order summary</h2>
              <div class="summary-item">
                ${product.img ? `<img class="item-thumb" src="${E(product.img)}" alt="${E(product.name)}">` : ''}
                <div class="item-details">
                  <span class="stock-badge">In stock</span>
                  <div class="item-row"><span class="item-name">${E(product.name)}</span><span class="item-price">${peso(product.price)}</span></div>
                  <div class="item-unit">${E(product.loc)} · ${E(product.fname)} · per ${E(unit)}</div>
                  <div class="item-actions">
                    <span class="qty-control">
                      <button class="qty-btn" type="button" aria-label="Decrease quantity" onclick="ABOTCheckoutQuantity(-1, ${product.qty}, ${product.price})">&minus;</button>
                      <input class="qty-val" name="qty" type="number" min="1" max="${product.qty}" value="${quantity}" data-unit="${E(unit)}" required oninput="T(${product.price}, this.dataset.unit)">
                      <button class="qty-btn" type="button" aria-label="Increase quantity" onclick="ABOTCheckoutQuantity(1, ${product.qty}, ${product.price})">+</button>
                    </span>
                    <a class="remove-btn" href="#products">Remove</a>
                  </div>
                </div>
              </div>

              <div class="total-heading">Order total</div>
              <div class="total-line"><span>Subtotal</span><span id="st">${peso(product.price)}</span></div>
              <div class="total-line"><span>Delivery</span><span>Free</span></div>
              <div class="total-divider"></div>
              <div class="total-grand"><span>Total</span><span id="checkout-total">${peso(product.price)}</span></div>
              <div class="total-line"><span>Quantity</span><span id="sq">${quantity} ${E(unit)}</span></div>

              <button class="btn-primary" type="submit">Place order</button>
              <a class="btn-secondary" href="#products">Continue shopping</a>
              <p class="err" id="er"></p>
              <p class="mu">Final availability and arrangements are confirmed by the farmer.</p>
            </section>
          </aside>
        </div>
      </form>
    </div>`;
  };
})();
