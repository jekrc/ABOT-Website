(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.manage = function (c) {
    const { s, pt, pnl } = c;
    const products = s.db.products.filter(function (product) { return product.fid === s.me.id; });
    return `<div class="w"><div class="bar"><h1>My products</h1><a class="btn" href="#sell">Add product</a></div>
      ${products.length ? pt(products) : '<p>You have no listings yet. Add your first product.</p>'}${pnl()}</div>`;
  };
})();
