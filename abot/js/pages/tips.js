(function () {
  window.ABOTPages = window.ABOTPages || {};
  window.ABOTPages.tips = function (c) {
    const { s, E, D } = c;
    const topics = ['All', 'Planting', 'Crop care', 'Announcements'];
    const announcementsOnly = s.tipTopic === 'Announcements';
    const query = s.tq.toLowerCase();
    const matchesQuery = function (item) { return !query || (item.title + item.body).toLowerCase().includes(query); };
    const guides = s.db.tips.filter(function (item) {
      return item.type === 'g' && matchesQuery(item) && (s.tipTopic === 'All' || item.topic === s.tipTopic);
    });
    const announcements = s.db.tips.filter(function (item) {
      return item.type === 'a' && matchesQuery(item);
    }).reverse();
    const current = guides.find(function (item) { return item.id === s.tipSel; }) || guides[0];
    const article = function (item) {
      return `<article class="box"><p class="ey">${item.type === 'g' ? 'Guide' : 'Announcement'} · ${D(item.date)}</p><h2 style="margin-top:.3em">${E(item.title)}</h2>${item.body.split('\n').map(function (line) {
        return `<p>${E(line)}</p>`;
      }).join('')}</article>`;
    };

    return `<div class="w"><h1>Farming tips &amp; guides</h1>
      <p class="lead">Practical information, easy-to-read guides, and the latest announcements.</p>
      <form data-f="tq" class="row"><input name="q" value="${E(s.tq)}" placeholder="Search farming tips and guides" style="flex:1;min-width:200px;width:auto"><button class="btn">Search guides</button></form>
      <div class="row">Browse: ${topics.map(function (topic) {
        return `<button class="btn sm${s.tipTopic === topic ? '' : ' o'}" onclick="tipTopic='${topic}';tipSel=null;render()">${topic}</button>`;
      }).join('')}</div>
      <div class="two"><div>${announcementsOnly ? (announcements.map(article).join('') || '<p>No announcements found.</p>') : (current ? article(current) : '<p>No guides found.</p>')}</div>
      <div><h2 style="margin-top:0">More farming guides</h2>${guides.filter(function (item) { return item !== current; }).map(function (item) {
        return `<div class="card" style="margin-bottom:12px"><div class="cb"><h3>${E(item.title)}</h3><p class="mu">${D(item.date)}</p><button class="lk" onclick="tipSel=${item.id};render()">Read guide →</button></div></div>`;
      }).join('')}
      <div class="box"><h3>Announcements</h3>${announcements[0] ? `<b>${E(announcements[0].title)}</b><p>${E(announcements[0].body)}</p><button class="lk" onclick="tipTopic='Announcements';render()">View all announcements →</button>` : '<p class="mu">None yet.</p>'}</div>
      </div></div></div>`;
  };
})();
