(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.order = function (c) {
    const { s, E, peso, D, today, prod, nf } = c;
    if (s.lastO) {
      const order = s.lastO;
      const farmer = prod(order.pid);
      s.lastO = null;
      return `<div class="figma-checkout">
        <div class="figma-checkout-heading"><p>ORDER CONFIRMED</p><h1>Request recorded</h1></div>
        <div class="figma-checkout-summary"><h2>Pending farmer confirmation</h2>
          <p>Contact ${E(farmer.fname)} at ${E(farmer.contact)} to confirm your ${order.qty} ${E(order.unit || 'kg')} ${E(order.pname)} order.</p>
          <a class="figma-btn figma-btn-primary" href="#products">Return to market</a>
          <a class="figma-btn figma-btn-outline" href="#orders">View my orders</a>
        </div>
      </div>`;
    }

    const product = prod(s.sel);
    if (!product) return nf();
    return `<div class="figma-checkout">
      <div class="figma-checkout-heading"><p>CHECKOUT - SHIPPING</p><h1>Complete your order</h1></div>
      <div class="figma-checkout-grid">
        <form data-f="order" class="figma-checkout-form">
          <h2>Shipping details</h2>
          <label>Full name<input name="bname" value="${E(s.me.name)}" required></label>
          <label>Contact number<input name="phone" value="${E(s.me.phone)}" required></label>
          <label>Street address<input name="address" placeholder="House number and street" required></label>
          <label>City / Province<input name="city" placeholder="City or province" required></label>
          <label>Postal code<input name="postal" placeholder="Postal code"></label>
          <label>Quantity (${E(product.unit || 'kg')})<input name="qty" type="number" min="1" max="${product.qty}" value="1" required oninput="T(${product.price}, '${E(product.unit || 'kg')}')"></label>
          <label>Payment method<select name="payment"><option>Cash on delivery</option><option>Bank transfer</option></select></label>
          <label>Order date<input value="${D(today())}" readonly></label>
          <button class="figma-checkout-submit" type="submit">Place order</button>
          <p class="err" id="er"></p>
        </form>
        <aside class="figma-checkout-summary">
          <h2>Order summary</h2>
          ${product.img ? `<img src="${E(product.img)}" alt="${E(product.name)}" style="width:100%;height:220px;object-fit:cover;border-radius:12px;margin-bottom:16px">` : ''}
          <h3>${E(product.name)}</h3>
          <p>${E(product.loc)} · ${E(product.fname)}</p>
          <dl>
            <dt>Unit price</dt><dd>${peso(product.price)} / ${E(product.unit || 'kg')}</dd>
            <dt>Quantity</dt><dd id="sq">1 ${E(product.unit || 'kg')}</dd>
            <dt>Estimated total</dt><dd id="st">${peso(product.price)}</dd>
          </dl>
          <p class="figma-checkout-total">Total: <span id="checkout-total">${peso(product.price)}</span></p>
          <p class="mu">Final availability and arrangements are confirmed by the farmer.</p>
        </aside>
      </div>
    </div>`;
  };
})();
