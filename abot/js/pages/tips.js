(function () {
  window.ABOTPages = window.ABOTPages || {};

  const featured = [
    {
      audience: 'Buyer’s Guide',
      title: 'Healthy Farming Practices',
      body: 'Discover how fresh produce is grown and handled. Learn about plant care, choosing local products, and healthy farming practices.',
      image: 'assets/images/feature-farming-guides.png',
      readTime: '3 min read'
    },
    {
      audience: 'Farmer’s Guide',
      title: 'From Farm to Home',
      body: 'Discover how fresh produce travels from the farm to your table. Learn the best ways to store, choose, and prepare local produce.',
      image: 'assets/images/feature-community.png',
      readTime: '3 min read'
    }
  ];

  window.ABOTPages.tips = function (c) {
    const { s, E, D } = c;
    const audience = ['Everyone', 'Farmers', 'Buyers'].includes(s.tipTopic) ? s.tipTopic : 'Everyone';
    const query = String(s.tq || '').toLowerCase();
    const matches = function (item) {
      return !query || (item.title + item.body).toLowerCase().includes(query);
    };
    const guides = s.db.tips.filter(function (item) {
      return item.type === 'g' && matches(item);
    });
    const announcements = s.db.tips.filter(function (item) {
      return item.type === 'a' && matches(item);
    }).reverse();
    const items = audience === 'Farmers'
      ? guides
      : audience === 'Buyers'
        ? announcements
        : guides.concat(announcements);

    const featuredCards = featured.map(function (item) {
      return `<article class="figma-featured-tip">
        <img src="${item.image}" alt="">
        <div class="figma-featured-tip-body">
          <span>${item.audience}</span>
          <h2>${item.title}</h2>
          <p>${item.body}</p>
          <div><a href="#tips" onclick="tipSel=${item.title === 'Healthy Farming Practices' ? 1 : 2};render()">Read more →</a><small>${item.readTime}</small></div>
        </div>
      </article>`;
    }).join('');

    const articleCards = items.map(function (item) {
      const label = item.type === 'g' ? (item.topic || 'Farming Guide') : 'Announcement';
      return `<article class="figma-news-card">
        <span>${E(label)}</span>
        <h3>${E(item.title)}</h3>
        <p>${E(item.body.split('\n')[0])}</p>
        <div><small>${D(item.date)}</small><button type="button" onclick="tipSel=${item.id};render()">Read more →</button></div>
      </article>`;
    }).join('');

    return `<div class="figma-tips">
      <div class="figma-tips-heading">
        <p>FARMING TIPS</p>
        <h1>Farming Tips &amp; Guides</h1>
        <span>Practical insights and stories for farmers and buyers.</span>
      </div>

      <form data-f="tq" class="figma-tips-search">
        <input name="q" value="${E(s.tq)}" placeholder="Search farming tips and guides" aria-label="Search farming tips and guides">
      </form>

      <div class="figma-featured-tips">${featuredCards}</div>

      <section class="figma-tips-news">
        <div class="figma-tips-news-head">
          <div><p>UPDATES</p><h2>What’s New?</h2></div>
          <div class="figma-tip-audience" role="tablist" aria-label="Audience">${['Everyone', 'Farmers', 'Buyers'].map(function (filter) {
            return `<button type="button" class="${audience === filter ? 'is-active' : ''}" onclick="tipTopic='${filter}';tipSel=null;render()">${filter}</button>`;
          }).join('')}</div>
        </div>
        <div class="figma-news-grid">${articleCards || '<div class="figma-tips-empty">No farming tips match your search.</div>'}</div>
      </section>
    </div>`;
  };
})();
