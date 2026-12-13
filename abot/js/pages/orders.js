(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.orders = function (c) {
    const { s, E, D, peso } = c;
    const filter = s.orderFilter || 'all';
    const orders = s.db.orders.filter(function (order) {
      return order.bid === s.me.id && (filter === 'all' || order.status === filter);
    }).reverse();
    const statuses = ['all', 'pending', 'accepted', 'completed', 'cancelled'];

    const cards = orders.map(function (order) {
      const action = order.status === 'pending'
        ? `<button type="button" class="figma-order-action" onclick="A.st(${order.id},'cancelled')">Cancel order</button>`
        : order.status === 'completed'
          ? (order.rating ? '<span>Reviewed</span>' : `<a href="#review" onclick="sel=${order.id}">Rate &amp; review</a>`)
          : '';
      return `<article class="figma-order-card">
        <div><h3>${E(order.pname)}</h3><p>${order.qty} ${E(order.unit || 'kg')} · ${D(order.date)}</p><p>${peso(order.price)} per ${E(order.unit || 'kg')}</p></div>
        <div><span class="figma-order-status">${E(order.status)}</span>${action}</div>
      </article>`;
    }).join('');

    return `<div class="figma-orders">
      <div class="figma-orders-heading"><p>MY ORDERS</p><h1>Track your purchases</h1></div>
      <div class="figma-orders-tabs">${statuses.map(function (status) {
        return `<button type="button" class="${filter === status ? 'is-active' : ''}" onclick="orderFilter='${status}';render()">${status === 'all' ? 'All orders' : status}</button>`;
      }).join('')}</div>
      ${orders.length ? `<div class="figma-order-list">${cards}</div>` : '<div class="figma-orders-empty">No orders in this category. <a href="#products">Browse the market</a>.</div>'}
    </div>`;
  };
})();
