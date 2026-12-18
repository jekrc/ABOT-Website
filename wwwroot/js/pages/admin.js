(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.admin = function (c) {
    const { s, E, D, tbl, pt, tf, pnl } = c;
    const tabs = [
      ["p", "Product listings"],
      ["g", "Farming information"],
      ["a", "Announcements"],
    ];
    let content;
    if (s.tab === "p") {
      content = `<h2>Product listings</h2>${pt(s.db.products, true)}`;
    } else {
      content = `<h2>${s.tab === "g" ? "Farming information" : "Announcements"}</h2>${tf()}${tbl(
        ["Title", "Published", "Actions"],
        s.db.tips
          .filter(function (item) {
            return item.type === s.tab;
          })
          .map(function (item) {
            return [
              E(item.title),
              D(item.date),
              `<button class="lk" onclick="ed2=${item.id};render()">Edit / Update</button><button class="lk" onclick="rm=['t',${item.id}];render()">Remove</button>`,
            ];
          }),
      )}`;
    }

    return `<div class="w"><p class="ey">Authorized administration</p><h1 style="margin-top:.2em">Admin management</h1>
      <p class="lead">Maintain product listings, farming information, and platform announcements.</p>
      <div class="row">${tabs
        .map(function (tab) {
          return `<button class="btn${s.tab === tab[0] ? "" : " o"}" onclick="tab='${tab[0]}';ed=null;ed2=null;rm=null;render()">${tab[1]}</button>`;
        })
        .join("")}</div>${content}${pnl()}</div>`;
  };
})();
