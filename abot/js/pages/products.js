(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.products = function (c) {
    const { s, E, peso } = c;
    const query = String(s.F.q || '').toLowerCase();
    const location = String(s.F.loc || '').toLowerCase();
    let products = s.db.products.filter(function (product) {
      return product.status === 'active' &&
        (!query || (product.name + product.fname).toLowerCase().includes(query)) &&
        (!s.F.cat || product.cat === s.F.cat) &&
        (!s.F.max || product.price <= Number(s.F.max)) &&
        (!location || product.loc.toLowerCase().includes(location));
    });
    if (s.F.sort === 'price-low') products.sort(function (a, b) { return a.price - b.price; });
    if (s.F.sort === 'price-high') products.sort(function (a, b) { return b.price - a.price; });

    const cards = products.map(function (product) {
      return `<article class="figma-market-card">
        <a class="figma-market-card-image" href="#product" onclick="sel=${product.id}">
          ${product.img ? `<img src="${E(product.img)}" alt="${E(product.name)}">` : ''}
        </a>
        <div class="figma-market-card-body">
          <span class="figma-market-card-category">${E(product.cat)}</span>
          <h3>${E(product.name)}</h3>
          <p>${E(product.loc)} · Sold per ${E(product.unitLabel || 'kilogram')}</p>
          <div class="figma-market-card-footer">
            <strong>${peso(product.price)}/${E(product.unit || 'kg')}</strong>
            <a href="#product" onclick="sel=${product.id}">View details</a>
          </div>
        </div>
      </article>`;
    }).join('');
    const categories = ['All Products', 'Vegetables', 'Fruits', 'Grains', 'Root Crops', 'Dairy', 'Others'];
    const categoryPills = categories.map(function (category) {
      const value = category === 'All Products' ? '' : category;
      const active = s.F.cat === value;
      return `<button type="button" class="figma-market-category-pill${active ? ' is-active' : ''}" onclick="F.cat='${value}';render()">${category}</button>`;
    }).join('');

    return `<div class="figma-market">
      <div class="figma-market-heading"><p>MARKET</p><h1>Fresh from local farms</h1></div>
      <div class="figma-market-category-pills" aria-label="Product categories">${categoryPills}</div>
      <div class="figma-market-toolbar">
        <input aria-label="Search products" placeholder="Search products or farmers" value="${E(s.F.q)}" oninput="F.q=this.value;render()">
        <select aria-label="Sort" onchange="F.sort=this.value;render()">
          <option value="featured"${s.F.sort !== 'price-low' && s.F.sort !== 'price-high' ? ' selected' : ''}>Featured</option>
          <option value="price-low"${s.F.sort === 'price-low' ? ' selected' : ''}>Price: low to high</option>
          <option value="price-high"${s.F.sort === 'price-high' ? ' selected' : ''}>Price: high to low</option>
        </select>
      </div>
      ${products.length ? `<div class="figma-market-grid">${cards}</div>` : '<div class="figma-market-empty">No products match your filters.</div>'}
      <button type="button" class="figma-market-clear" onclick="F={q:'',cat:'',max:'',loc:'',sort:'featured'};render()">Clear filters</button>
    </div>`;
  };
})();
