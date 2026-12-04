(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.product = function (c) {
    const { s, E, peso, prod, nf, im } = c;
    const product = prod(s.sel);
    if (!product) return nf();
    const reviews = s.db.orders.filter(function (order) { return order.pid === product.id && order.rating; });
    const average = reviews.length ? (reviews.reduce(function (sum, order) { return sum + order.rating; }, 0) / reviews.length).toFixed(1) : 0;
    const soldOut = product.status === 'sold' || product.qty < 1;

    return `<div class="w"><a href="#products">← Back to farm products</a><div class="two">
      <div class="img big">${im(product)}</div><div><p class="ey">${product.cat} · ${soldOut ? 'Sold out' : 'In stock'}</p>
        <h1 style="margin-top:.2em">${E(product.name)}</h1><p class="price">${peso(product.price)} / kg</p>
        <p><b>Available quantity: ${product.qty} kg</b></p><p class="mu">${E(product.desc)}</p>
        <div class="box"><b>Farmer: ${E(product.fname)}</b><br>Contact: ${E(product.contact)}<br><span class="mu">Location: ${E(product.loc)}${average ? ` · Rating: ${average}/5 (${reviews.length})` : ''}</span></div>
        ${soldOut ? '<button class="btn wide" disabled>Sold out</button>' : `<button class="btn wide" onclick="A.order(${product.id})">Order now</button>`}
        <p class="mu">You must be logged in as a buyer to order. Your request is confirmed directly with the farmer; online payment is not required.</p>
      </div></div>
      <div class="box"><h2 style="margin-top:0">How to place an order</h2><div class="grid">
        <div><h3>1. Choose a quantity</h3><p class="mu">Enter the kilograms you need.</p></div>
        <div><h3>2. Send your details</h3><p class="mu">Provide your name and contact number.</p></div>
        <div><h3>3. Confirm with the farmer</h3><p class="mu">Agree on availability and order arrangements.</p></div>
      </div></div></div>`;
  };
})();
