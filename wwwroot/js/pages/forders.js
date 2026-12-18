(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.forders = function (c) {
    const { s, E, D, bd, tbl } = c;
    const productIds = s.db.products
      .filter(function (product) {
        return product.fid === s.me.id;
      })
      .map(function (product) {
        return product.id;
      });
    const orders = s.db.orders
      .filter(function (order) {
        return productIds.includes(order.pid);
      })
      .reverse();
    const action = function (id, status, label) {
      return `<button class="lk" onclick="A.st(${id},'${status}')">${label}</button>`;
    };

    return `<div class="w"><h1>Order management</h1>${
      orders.length
        ? tbl(
            ["Product", "Quantity", "Order date", "Buyer", "Status", "Actions"],
            orders.map(function (order) {
              const actions =
                order.status === "pending"
                  ? action(order.id, "accepted", "Accept") +
                    action(order.id, "declined", "Decline")
                  : order.status === "accepted"
                    ? action(order.id, "delivery", "Out for delivery") +
                      action(order.id, "completed", "Complete") +
                      action(order.id, "cancelled", "Cancel")
                    : order.status === "delivery"
                      ? action(order.id, "completed", "Complete") +
                        action(order.id, "cancelled", "Cancel")
                      : "";
              return [
                E(order.pname),
                order.qty + " " + E(order.unit || "kg"),
                D(order.date),
                `${E(order.bname)}<br><span class="mu">${E(order.phone)}</span>`,
                bd(order.status),
                actions,
              ];
            }),
          )
        : "<p>No orders yet. Buyer requests will appear here.</p>"
    }</div>`;
  };
})();
