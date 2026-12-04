(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.order = function (c) {
    const { s, E, peso, D, today, prod, nf } = c;
    if (s.lastO) {
      const order = s.lastO;
      const farmer = prod(order.pid);
      s.lastO = null;
      return `<div class="w narrow"><div class="box"><h1 style="margin-top:0">Request recorded</h1>
        <p><b>Status: Pending farmer confirmation</b></p>
        <p>Contact ${E(farmer.fname)} at ${E(farmer.contact)} to confirm your ${order.qty} kg ${E(order.pname.toLowerCase())} order.</p>
        <a href="#products">Return to products →</a> · <a href="#orders">View my orders →</a>
      </div></div>`;
    }

    const product = prod(s.sel);
    if (!product) return nf();
    return `<div class="w"><h1>Place your order</h1>
      <p class="lead">Submit your request, then confirm the details directly with the farmer.</p>
      <div class="two"><form data-f="order" class="fm">
        <label>Product name<input value="${E(product.name)}" readonly></label>
        <label>Quantity (kg)<input name="qty" type="number" min="1" max="${product.qty}" value="1" required oninput="T(${product.price})"></label>
        <p class="mu">Available: ${product.qty} kg. Enter 1 to ${product.qty} kg.</p>
        <label>Buyer’s name<input name="bname" value="${E(s.me.name)}" required></label>
        <label>Contact number<input name="phone" value="${E(s.me.phone)}" required></label>
        <label>Order date<input value="${D(today())}" readonly></label>
        <div class="row"><button class="btn">Place order</button><a class="btn o" href="#product">Cancel</a></div><p class="err" id="er"></p>
      </form><aside class="box"><h2 style="margin-top:0">Order summary</h2><dl>
        <dt>Product</dt><dd>${E(product.name)}</dd><dt>Unit price</dt><dd>${peso(product.price)} / kg</dd>
        <dt>Quantity</dt><dd id="sq">1 kg</dd><dt>Estimated total</dt><dd id="st">${peso(product.price)}</dd>
      </dl><p class="mu">Farmer: ${E(product.fname)} · ${E(product.contact)}<br>Final availability and arrangements are confirmed by the farmer.</p></aside></div></div>`;
  };
})();
