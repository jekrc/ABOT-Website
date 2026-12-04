(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.orders = function (c) {
    const { s, E, D, bd, tbl } = c;
    const orders = s.db.orders.filter(function (order) { return order.bid === s.me.id; }).reverse();
    return `<div class="w"><h1>Order history</h1>${orders.length ? tbl(['Product', 'Quantity', 'Order date', 'Status', ''], orders.map(function (order) {
      return [
        E(order.pname),
        order.qty + ' kg',
        D(order.date),
        bd(order.status),
        order.status === 'pending'
          ? `<button class="btn o sm" onclick="A.st(${order.id},'cancelled')">Cancel order</button>`
          : order.status === 'completed'
            ? (order.rating ? order.rating + '/5 reviewed' : `<a class="btn sm" href="#review" onclick="sel=${order.id}">Rate &amp; review</a>`)
            : ''
      ];
    })) : '<p>No orders yet. <a href="#products">Find farm products</a></p>'}</div>`;
  };
})();
