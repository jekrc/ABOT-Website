(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.sell = function (c) {
    const { s, E } = c;
    return `<div id="sell" class="w"><h1>Sell your harvest</h1><p class="lead">Create a listing so buyers can find your harvest and contact you.</p>
      <form data-f="sell" class="fm" style="max-width:640px">
        <label>Product name<input name="name" placeholder="e.g. Fresh tomatoes" required></label>
        <label>Product description<textarea name="desc" rows="3" placeholder="Describe your product and any details buyers should know."></textarea></label>
        <div class="two" style="margin:0">
          <label>Category<select name="cat"><option>Vegetables</option><option>Grains</option><option>Fruits</option></select></label>
          <label>Location<input name="loc" placeholder="e.g. Batangas"></label>
          <label>Price (₱ per kg)<input name="price" type="number" min="1" placeholder="e.g. 60" required></label>
          <label>Available quantity (kg)<input name="qty" type="number" min="0" placeholder="e.g. 120" required></label>
          <label>Farmer’s name<input name="fname" value="${E(s.me.name)}"></label>
          <label>Contact information<input name="contact" value="${E(s.me.phone)}" required></label>
        </div>
        <label>Product image<input name="img" type="file" accept="image/*"></label>
        <label>Product availability<select name="avail"><option value="active">In stock</option><option value="sold">Sold out</option></select></label>
        <div class="row"><button class="btn">Post product</button><a class="btn o" href="#manage">Cancel</a></div><p class="err" id="er"></p>
      </form></div>`;
  };
})();
