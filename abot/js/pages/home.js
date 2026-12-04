(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.home = function (c) {
    const { s, E, peso, D, card, FT } = c;
    const products = s.db.products.filter(function (product) { return product.status === 'active'; });
    const announcements = s.db.tips.filter(function (item) { return item.type === 'a'; }).slice(-2).reverse();

    return `<section class="hero"><div class="w"><div class="two"><div>
      <h1>An Agricultural-Based Online Technology for Filipino Farmers</h1>
      <p class="lead">Connect with Filipino farmers and find fresh local products. Buy, sell, and learn about farming all in one place.</p>
      <p class="tag">Buy local. Sell your harvest. Learn together.</p>
      <p class="row"><a class="btn" href="#products">Find Products!</a><a class="btn o" href="#sell">Sell Your Products</a><a class="btn o" href="#login">Sign Up / Login</a></p>
    </div><div class="tick"><p class="ey">Fresh on the market today</p>${products.slice(0, 4).map(function (product) {
      return `<a href="#product" onclick="sel=${product.id}"><span>${E(product.name)}<br><span class="mu">${E(product.fname)}</span></span><b>${peso(product.price)}/kg</b></a>`;
    }).join('')}</div></div></div></section>
    <div class="w"><h2>Key features</h2><div class="grid">${FT.map(function (feature) {
      return `<div class="card"><div class="cb"><h3>${feature[0]}</h3><p class="mu">${feature[1]}</p></div></div>`;
    }).join('')}</div>
    <div class="bar"><h2>Featured farm products</h2><a href="#products">View all products →</a></div>
    <div class="grid">${products.slice(0, 3).map(card).join('')}</div>
    <div class="bar"><h2>Latest announcements</h2><a href="#tips">Browse tips and announcements →</a></div>
    <div class="grid">${announcements.map(function (item) {
      return `<div class="box" style="margin:0"><h3>${E(item.title)}</h3><p>${E(item.body)}</p><span class="mu">${D(item.date)}</span></div>`;
    }).join('')}</div></div>`;
  };
})();
