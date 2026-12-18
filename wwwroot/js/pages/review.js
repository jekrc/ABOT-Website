(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.review = function (c) {
    const { s, E } = c;
    const order = s.db.orders.find(function (item) { return item.id === s.sel; });
    if (!order || order.status !== 'completed' || order.bid !== s.me.id) {
      return '<div class="w"><p>Reviews are only available for your completed orders.</p></div>';
    }

    return `<div class="w narrow"><h1>Rate &amp; review</h1><p class="lead">${E(order.pname)} · ${order.qty} kg</p>
      <form data-f="review" class="fm"><label>Rating (out of 5)<select name="rating">${[5, 4, 3, 2, 1].map(function (rating) {
        return `<option value="${rating}">${rating} out of 5</option>`;
      }).join('')}</select></label>
      <label>Comment<textarea name="comment" rows="4"></textarea></label><button class="btn">Submit review</button></form></div>`;
  };
})();
