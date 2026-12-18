(function () {
  window.ABOTPages = window.ABOTPages || {};

  const articles = [
    {
      id: 'planting',
      category: 'Planting',
      breadcrumb: 'PLANTING',
      badgeClass: 'is-planting',
      featured: true,
      title: "A Beginner's Guide to Starting Your Own Farm",
      summary:
        "Starting your own farm doesn't have to be complicated. With the right preparation, knowledge, and resources, anyone can begin growing their own crops. Learn the basics of choosing suitable crops, preparing your soil, selecting quality seeds, and caring for your plants to build a healthy and productive farm.",
      readTime: '3 min read',
      image: 'assets/images/tip-planting.png',
      content: `
        <p>Starting your own farm can be a rewarding experience, whether you have a small backyard or a larger piece of land. With proper planning and basic farming knowledge, you can grow healthy crops and work toward a productive harvest.</p>

        <h2>Getting Started with Your Farm</h2>
        <p>The first step is finding a suitable area for planting. Choose a location with enough sunlight, good drainage, and access to water. Once you have your space, prepare the soil by removing weeds, stones, and other unwanted materials. Loosen the soil and mix in compost or organic fertilizer to improve its quality and provide essential nutrients.</p>
        <p>Next, choose crops that grow well in your local climate and soil conditions. For beginners, vegetables such as pechay, eggplant, and tomatoes are good options. Use quality seeds from reliable sources to give your plants a healthy start.</p>

        <h2>Caring for Your Crops</h2>
        <p>Proper care is important for healthy plant growth. Water your crops regularly, keeping the soil moist but not overly wet. Follow the recommended spacing for each plant to give them enough room to grow.</p>
        <p>Check your crops regularly for weeds, pests, and signs of disease. Remove unwanted weeds and use proper pest management practices to protect your plants. Consistent care helps maintain healthy growth and improves the quality of your harvest.</p>

        <h2>Enjoying Your First Harvest</h2>
        <p>Harvest your crops when they reach the right size and maturity. Handle them carefully to maintain their freshness and quality. You can enjoy your produce at home, share it with others, or sell it to interested buyers.</p>
        <p>Starting a farm takes patience, effort, and continuous learning. Begin with a small planting area, gain experience, and improve your farming practices along the way.</p>

        <p class="abot-tip-article-closing">Start your farming journey with ABOT and bring your fresh harvest closer to the community!</p>
      `
    },
    {
      id: 'crop-care',
      category: 'Crop Care',
      breadcrumb: 'CROP CARE',
      badgeClass: 'is-crop-care',
      featured: false,
      title: 'How to Keep Your Crops Healthy',
      summary:
        'Keeping your crops healthy requires proper care, attention, and the right farming practices. From regular watering and providing essential nutrients to preventing pests and diseases, small efforts can make a big difference in crop growth.',
      readTime: '2 min read',
      image: 'assets/images/tip-crop-care.png',
      content: `
        <p>Keeping your crops healthy requires proper care, attention, and the right farming practices. From regular watering and providing essential nutrients to preventing pests and diseases, small efforts can make a big difference in crop growth.</p>

        <h2>Providing Proper Care and Nutrients</h2>
        <p>Water is essential for plant growth, but too much or too little can affect your crops. Water your plants regularly based on their needs and the weather conditions. Early morning is often a good time to water because it allows plants to absorb moisture before the heat of the day.</p>
        <p>Healthy soil also plays an important role in crop development. Add compost or suitable fertilizers to provide essential nutrients. Make sure to remove weeds regularly so they do not compete with your crops for water and nutrients.</p>

        <h2>Protecting Your Crops from Pests and Diseases</h2>
        <p>Pests and diseases can damage plants and affect the quality of your harvest. Check your crops regularly for unusual spots, damaged leaves, or signs of insects. Early detection makes it easier to address problems before they spread.</p>
        <p>Whenever possible, use natural pest prevention methods, such as removing affected leaves and keeping your planting area clean. Proper spacing between plants also allows better airflow and helps reduce the risk of certain plant diseases.</p>

        <h2>Maintaining Healthy Plant Growth</h2>
        <p>Taking care of your crops should be a regular activity. Observe their growth, remove unwanted weeds, and make sure they receive enough sunlight and water. Adjust your care routine depending on the type of crop and its growing conditions.</p>
        <p>Remember that healthy crops start with consistent care and good farming practices. By giving your plants the attention they need, you can improve their growth, protect them from common problems, and enjoy a better harvest.</p>

        <p class="abot-tip-article-closing">A healthy crop begins with proper care!</p>
      `
    },
    {
      id: 'buyers-guide',
      category: "Buyer's Guide",
      breadcrumb: "BUYER'S GUIDE",
      badgeClass: 'is-buyers-guide',
      featured: false,
      title: "From Farm to Home: A Buyer's Guide",
      summary:
        'Discover how fresh produce makes its way from local farms to your table. Learn the benefits of buying directly from farmers, choosing quality crops, and supporting local agriculture with every purchase.',
      readTime: '3 min read',
      image: 'assets/images/tip-buyer-guide.png',
      content: `
        <p>Discover how fresh produce makes its way from local farms to your table. Learn the benefits of buying directly from farmers, choosing quality crops, and supporting local agriculture with every purchase.</p>

        <h2>Buying Directly from Local Farmers</h2>
        <p>Buying directly from farmers allows you to access freshly harvested produce while supporting the people who grow your food. It also gives you the opportunity to learn more about where your crops come from and how they are grown.</p>
        <p>Through ABOT, buyers can explore different products, compare prices, and connect with local farmers without relying on multiple middlemen. This makes finding fresh and locally grown produce more convenient.</p>

        <h2>Choosing Fresh and Quality Crops</h2>
        <p>Before purchasing, take time to check the quality of the produce. Look for fruits and vegetables with fresh colors, firm textures, and no visible signs of spoilage or damage.</p>
        <p>It is also important to check the product details, including its price, quantity, and available unit of measurement. Comparing different listings can help you find crops that suit your needs and budget.</p>

        <h2>Bringing Fresh Produce to Your Home</h2>
        <p>Once you have chosen your crops, review your order details and select your preferred delivery option. Make sure your shipping information is complete so your order can reach you properly.</p>
        <p>When your produce arrives, store it according to its type to maintain its freshness and quality. Some crops may need refrigeration, while others are best kept in a cool, dry place.</p>
        <p>Buying local is more than just getting fresh produce. It is also a way to support farmers, strengthen local communities, and appreciate the hard work behind every harvest.</p>

        <p class="abot-tip-article-closing">Choose fresh. Support local. Bring the goodness of the farm to your home!</p>
      `
    }
  ];

  const announcements = [
    {
      title: 'System Maintenance',
      audience: 'Everyone',
      date: 'December 10, 2026',
      type: 'System Notice',
      body: 'ABOT will undergo scheduled maintenance to improve platform performance. Some features may be temporarily unavailable.',
      iconClass: 'is-blue',
      icon: '<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>'
    },
    {
      title: 'Welcome, New Farmers!',
      audience: 'Everyone',
      date: 'December 8, 2026',
      type: 'Community Update',
      body: 'New farmers have joined ABOT, bringing more local growers and products to the marketplace.',
      iconClass: 'is-green',
      icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>'
    },
    {
      title: 'A Reminder for Buyers',
      audience: 'Buyers',
      date: 'December 5, 2026',
      type: 'Buyer Reminder',
      body: 'Always review product details, quantities, and prices before placing your orders.',
      iconClass: 'is-orange',
      icon: '<circle cx="12" cy="12" r="9"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>'
    }
  ];

  function badge(article) {
    return `<span class="abot-tip-badge ${article.badgeClass}">${article.category}</span>`;
  }

  function renderHub(c) {
    const { s, E } = c;
    const activeTopic = s.tipTopic === 'All' ? 'all' : s.tipTopic;
    const query = String(s.tq || '').trim().toLowerCase();
    const filtered = articles.filter(function (article) {
      const matchesTopic = activeTopic === 'all' || article.id === activeTopic;
      const searchable = (article.title + article.summary + article.category).toLowerCase();
      return matchesTopic && (!query || searchable.includes(query));
    });

    const showFeatured = activeTopic === 'all' && !query;
    const featured = showFeatured ? filtered.find(function (article) { return article.featured; }) : null;
    const others = featured ? filtered.filter(function (article) { return article.id !== featured.id; }) : filtered;
    const featuredHtml = featured ? `
      <article class="abot-tip-featured" onclick="tipSel='${featured.id}';render()">
        <div class="abot-tip-card-image"><img src="${featured.image}" alt="${E(featured.title)}"></div>
        <div class="abot-tip-featured-body">
          <div>${badge(featured)}<h2>${E(featured.title)}</h2><p>${E(featured.summary)}</p></div>
          <div class="abot-tip-card-meta"><span>${featured.readTime}</span><span>Read more &rarr;</span></div>
        </div>
      </article>` : '';
    const cardsHtml = others.map(function (article) {
      return `<article class="abot-tip-card" onclick="tipSel='${article.id}';render()">
        <div class="abot-tip-card-image"><img src="${article.image}" alt="${E(article.title)}"></div>
        <div class="abot-tip-card-body">
          <div>${badge(article)}<h3>${E(article.title)}</h3><p>${E(article.summary)}</p></div>
          <div class="abot-tip-card-meta"><span>${article.readTime}</span><span>Read more &rarr;</span></div>
        </div>
      </article>`;
    }).join('');
    const announcementHtml = announcements.map(function (item) {
      return `<div class="abot-tip-announcement">
        <div class="abot-tip-announcement-icon ${item.iconClass}" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${item.icon}</svg>
        </div>
        <div>
          <div class="abot-tip-announcement-title"><h4>${E(item.title)}</h4><span class="abot-tip-audience-badge">${E(item.audience)}</span></div>
          <div class="abot-tip-announcement-date">${E(item.date)} &middot; ${E(item.type)}</div>
          <p>${E(item.body)}</p>
        </div>
      </div>`;
    }).join('');

    return `<div class="abot-tips-hub">
      <div class="abot-tips-header">
        <div><h1>Farming tips &amp; guides</h1><p>Practical information, easy-to-read guides, and the latest announcements.</p></div>
        <div class="abot-tip-pills" aria-label="Filter farming tips">
          ${[
            ['all', 'All topics'],
            ['planting', 'Planting'],
            ['crop-care', 'Crop Care'],
            ['buyers-guide', "Buyer's Guide"]
          ].map(function (filter) {
            return `<button type="button" class="abot-tip-pill${activeTopic === filter[0] ? ' is-active' : ''}" onclick="tipTopic='${filter[0]}';render()">${filter[1]}</button>`;
          }).join('')}
        </div>
      </div>
      <form data-f="tq" class="abot-tip-search">
        <input name="q" value="${E(s.tq)}" placeholder="Search farming tips and guides" aria-label="Search farming tips and guides">
        <button type="submit" aria-label="Search">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16.65" y2="16.65"></line></svg>
        </button>
      </form>
      ${featuredHtml}
      <div class="abot-tip-card-grid">${cardsHtml || '<div class="abot-tip-empty">No farming tips or guides matched your search.</div>'}</div>
      <section class="abot-tip-announcements">
        <div class="abot-tip-announcements-eyebrow">ANNOUNCEMENTS</div>
        <h2>What's new at ABOT?</h2>
        ${announcementHtml}
      </section>
    </div>`;
  }

  function renderArticle(c) {
    const { s, E } = c;
    const article = articles.find(function (item) { return item.id === s.tipSel; });
    if (!article) return '';
    requestAnimationFrame(function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    return `<article class="abot-tip-article">
      <button type="button" class="abot-tip-back" onclick="tipSel=null;render()">&larr; Back to guides</button>
      <div>${badge(article)}</div>
      <h1>${E(article.title)}</h1>
      <div class="abot-tip-read-time">${article.readTime}</div>
      <div class="abot-tip-article-hero"><img src="${article.image}" alt="${E(article.title)}"></div>
      <div class="abot-tip-article-content">${article.content}</div>
    </article>`;
  }

  window.ABOTPages.tips = function (c) {
    const selected = c.s.tipSel && articles.find(function (article) { return article.id === c.s.tipSel; });
    const breadcrumb = selected
      ? `<a href="#tips" onclick="tipSel=null;render();return false;">HOME</a> / <a href="#tips" onclick="tipSel=null;render();return false;">FARMING TIPS</a> / ${selected.breadcrumb}`
      : '<a href="#home">HOME</a> / <span>FARMING TIPS</span>';
    return `<div class="figma-tips abot-farming-tips">
      <div class="abot-tips-breadcrumb">${breadcrumb}</div>
      ${selected ? renderArticle(c) : renderHub(c)}
    </div>`;
  };
})();
