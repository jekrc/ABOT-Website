(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.products = function (c) {
    const { s, E, grid } = c;
    return `<div class="w"><h1>Fresh from the farm</h1>
      <p class="lead">Browse local harvests, compare prices, and connect directly with farmers.</p>
      <div class="filters">
        <input placeholder="Search by product or farmer name" value="${E(s.F.q)}" oninput="F.q=this.value;G()" aria-label="Search">
        <select onchange="F.cat=this.value;G()" aria-label="Category"><option value="">Category: All</option>${['Vegetables', 'Fruits', 'Grains', 'Root Crops', 'Dairy', 'Others'].map(function (category) {
          return `<option${s.F.cat === category ? ' selected' : ''}>${category}</option>`;
        }).join('')}</select>
        <input type="number" min="0" placeholder="Max price ₱/kg" value="${s.F.max}" oninput="F.max=this.value;G()" aria-label="Max price">
        <input placeholder="Location" value="${E(s.F.loc)}" oninput="F.loc=this.value;G()" aria-label="Location">
        <button class="btn o" onclick="F={q:'',cat:'',max:'',loc:''};render()">Clear filters</button>
      </div><div id="grid">${grid()}</div></div>`;
  };
})();
