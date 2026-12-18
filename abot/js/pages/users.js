(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.users = function (c) {
    const { s, E, bd, tbl, pnl } = c;
    const rows = s.db.users.map(function (user) {
      const actions = user.role === 'admin' ? '' : (user.status !== 'active'
        ? `<button class="lk" onclick="A.us(${user.id},'active')">Approve</button>`
        : `<button class="lk" onclick="A.us(${user.id},'suspended')">Suspend</button>`) +
        `<button class="lk" onclick="rm=['u',${user.id}];render()">Delete</button>`;
      return [E(user.name), user.role, E(user.user), E(user.phone), bd(user.status), actions];
    });
    return `<div class="w"><h1>User management</h1>${tbl(['Name', 'Role', 'Username', 'Contact', 'Status', 'Actions'], rows)}${pnl()}</div>`;
  };
})();
