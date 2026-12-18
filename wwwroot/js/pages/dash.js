(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.dash = function (c) {
    const { s, E, peso, D, bd, tbl } = c;
    const isAdmin = s.me.role === 'admin';
    const productIds = s.db.products.filter(function (product) { return product.fid === s.me.id; }).map(function (product) { return product.id; });
    const orders = isAdmin ? s.db.orders : s.db.orders.filter(function (order) { return productIds.includes(order.pid); });
    const statuses = ['pending', 'accepted', 'declined', 'completed', 'cancelled'];
    const count = function (status) { return orders.filter(function (order) { return order.status === status; }).length; };
    const maximum = Math.max(1, ...statuses.map(count));
    const cards = isAdmin
      ? [['Users', s.db.users.length], ['Products', s.db.products.length], ['Orders', orders.length]]
      : [
        ['Total sales', peso(orders.filter(function (order) { return order.status === 'completed'; }).reduce(function (sum, order) { return sum + order.qty * order.price; }, 0))],
        ['Orders', orders.length],
        ['Pending orders', count('pending')],
        ['Active products', s.db.products.filter(function (product) { return product.fid === s.me.id && product.status === 'active'; }).length]
      ];

    return `<div class="w"><h1>${isAdmin ? 'Admin' : 'Farmer'} dashboard</h1><div class="grid">${cards.map(function (card) {
      return `<div class="card"><div class="cb"><p class="mu">${card[0]}</p><p class="num">${card[1]}</p></div></div>`;
    }).join('')}</div>
      <h2>Orders by status</h2><div style="max-width:560px">${statuses.map(function (status) {
        return `<div class="br"><span>${status}</span><i style="width:${count(status) / maximum * 100}%"></i><b>${count(status)}</b></div>`;
      }).join('')}</div>
      <h2>Recent orders</h2>${orders.length ? tbl(['Product', 'Quantity', 'Date', 'Buyer', 'Status'], orders.slice(-5).reverse().map(function (order) {
        return [E(order.pname), order.qty + ' kg', D(order.date), E(order.bname), bd(order.status)];
      })) : '<p>No orders yet.</p>'}</div>`;
  };
})();
