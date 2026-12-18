(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.product = function (c) {
    const { s, E, peso, prod, nf } = c;
    const product = prod(s.sel);
    if (!product) return nf();
    const reviews = s.db.orders.filter(function (order) { return order.pid === product.id && order.rating; });
    const average = reviews.length ? (reviews.reduce(function (sum, order) { return sum + order.rating; }, 0) / reviews.length).toFixed(1) : 0;
    const soldOut = product.status === 'sold' || product.qty < 1;
    const related = s.db.products.filter(function (item) {
      return item.id !== product.id && item.status === 'active';
    }).slice(0, 3);

    return `<div class="figma-product-details">
      <div class="figma-breadcrumb"><a href="#products">Market</a> / ${E(product.name)}</div>
      <div class="figma-product-layout">
        <div class="figma-product-gallery">${product.img ? `<img src="${E(product.img)}" alt="${E(product.name)}">` : ''}</div>
        <div class="figma-product-info">
          <span>${E(product.cat)}</span>
          <h1>${E(product.name)}</h1>
          <p class="figma-product-price">${peso(product.price)}/${E(product.unit || 'kg')}</p>
          <p class="figma-product-description">${E(product.desc)}</p>
          <div class="figma-product-meta">
            <div><span>Farmer</span><strong>${E(product.fname)}</strong></div>
            <div><span>Location</span><strong>${E(product.loc)}</strong></div>
            <div><span>Available</span><strong>${product.qty} ${E(product.unit || 'kg')}</strong></div>
            <div><span>Rating</span><strong>${average ? average + '/5 (' + reviews.length + ')' : 'New listing'}</strong></div>
          </div>
          <div class="figma-quantity">
            <button type="button" onclick="document.querySelector('[name=qty]').stepDown()">−</button>
            <input name="qty" type="number" min="1" max="${product.qty}" value="1" aria-label="Quantity">
            <button type="button" onclick="document.querySelector('[name=qty]').stepUp()">+</button>
          </div>
          <div class="figma-product-actions">
            ${soldOut
              ? '<button type="button" disabled>Sold out</button>'
              : `<button type="button" onclick="A.order(${product.id})">Buy Now</button><button type="button" class="is-outline" onclick="A.addToCart(${product.id})">Add to Cart</button>`}
          </div>
        </div>
      </div>
      <section class="figma-related-section">
        <h2>Related Products</h2>
        <div class="figma-related-grid">${related.map(function (item) {
          return `<article class="figma-related-card">
            <a class="figma-related-card-image" href="#product" onclick="sel=${item.id}">${item.img ? `<img src="${E(item.img)}" alt="${E(item.name)}">` : ''}</a>
            <div class="figma-related-card-body"><span class="figma-market-card-category">${E(item.cat)}</span><h3>${E(item.name)}</h3><p>${E(item.loc)}</p><div class="figma-related-card-footer"><strong>${peso(item.price)}/${E(item.unit || 'kg')}</strong><a href="#product" onclick="sel=${item.id}">View details</a></div></div>
          </article>`;
        }).join('')}</div>
      </section>
    </div>`;
  };
})();
