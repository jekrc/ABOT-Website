(function () {
  window.ABOTPages = window.ABOTPages || {};

  // Guide topics (the admin panel stores: planting | care | buyer)
  const topics = {
    planting: {
      key: "planting",
      category: "Planting",
      breadcrumb: "PLANTING",
      badgeClass: "is-planting",
    },
    care: {
      key: "crop-care",
      category: "Crop Care",
      breadcrumb: "CROP CARE",
      badgeClass: "is-crop-care",
    },
    buyer: {
      key: "buyers-guide",
      category: "Buyer's Guide",
      breadcrumb: "BUYER'S GUIDE",
      badgeClass: "is-buyers-guide",
    },
  };

  const audiences = {
    everyone: {
      label: "Everyone",
      type: "Announcement",
      iconClass: "is-blue",
      icon: '<circle cx="12" cy="12" r="9"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>',
    },
    farmers: {
      label: "Farmers",
      type: "Farmer Update",
      iconClass: "is-green",
      icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',
    },
    buyers: {
      label: "Buyers",
      type: "Buyer Reminder",
      iconClass: "is-orange",
      icon: '<circle cx="12" cy="12" r="9"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>',
    },
  };

  // Guides come from the database (s.db.guides)
  function getArticles(c) {
    return (c.s.db.guides || []).map(function (guide) {
      const topic = topics[guide.topic] || topics.planting;
      return Object.assign({}, guide, {
        category: topic.category,
        breadcrumb: topic.breadcrumb,
        badgeClass: topic.badgeClass,
        topicKey: topic.key,
        image: guide.cover || "assets/images/tip-planting.png",
        readTime: (guide.readMin || 3) + " min read",
      });
    });
  }

  // Article text: blank line = new paragraph, "## " = heading, ">> " = closing line
  function formatContent(text, E, fallback) {
    const blocks = String(text || fallback || "").split(/\n\s*\n/);
    return blocks
      .map(function (block) {
        block = block.trim();
        if (!block) return "";
        if (block.indexOf("## ") === 0)
          return "<h2>" + E(block.slice(3)) + "</h2>";
        if (block.indexOf(">> ") === 0)
          return (
            '<p class="abot-tip-article-closing">' + E(block.slice(3)) + "</p>"
          );
        return "<p>" + E(block) + "</p>";
      })
      .join("");
  }

  function badge(article) {
    return `<span class="abot-tip-badge ${article.badgeClass}">${article.category}</span>`;
  }

  function renderHub(c) {
    const { s, E, D } = c;
    const articles = getArticles(c);
    const activeTopic = s.tipTopic === "All" ? "all" : s.tipTopic;
    const query = String(s.tq || "")
      .trim()
      .toLowerCase();
    const filtered = articles.filter(function (article) {
      const matchesTopic =
        activeTopic === "all" || article.topicKey === activeTopic;
      const searchable = (
        article.title +
        article.summary +
        article.category
      ).toLowerCase();
      return matchesTopic && (!query || searchable.includes(query));
    });

    const showFeatured = activeTopic === "all" && !query;
    const featured = showFeatured
      ? filtered.find(function (article) {
          return true;
        })
      : null;
    const others = featured
      ? filtered.filter(function (article) {
          return article.id !== featured.id;
        })
      : filtered;
    const featuredHtml = featured
      ? `
      <article class="abot-tip-featured" onclick="tipSel=${featured.id};render()">
        <div class="abot-tip-card-image"><img src="${E(featured.image)}" alt="${E(featured.title)}"></div>
        <div class="abot-tip-featured-body">
          <div>${badge(featured)}<h2>${E(featured.title)}</h2><p>${E(featured.summary)}</p></div>
          <div class="abot-tip-card-meta"><span>${featured.readTime}</span><span>Read more &rarr;</span></div>
        </div>
      </article>`
      : "";
    const cardsHtml = others
      .map(function (article) {
        return `<article class="abot-tip-card" onclick="tipSel=${article.id};render()">
        <div class="abot-tip-card-image"><img src="${E(article.image)}" alt="${E(article.title)}"></div>
        <div class="abot-tip-card-body">
          <div>${badge(article)}<h3>${E(article.title)}</h3><p>${E(article.summary)}</p></div>
          <div class="abot-tip-card-meta"><span>${article.readTime}</span><span>Read more &rarr;</span></div>
        </div>
      </article>`;
      })
      .join("");
    const announcementHtml = (s.db.announcements || [])
      .map(function (item) {
        const info = audiences[item.audience] || audiences.everyone;
        return `<div class="abot-tip-announcement">
        <div class="abot-tip-announcement-icon ${info.iconClass}" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${info.icon}</svg>
        </div>
        <div>
          <div class="abot-tip-announcement-title"><h4>${E(item.title)}</h4><span class="abot-tip-audience-badge">${E(info.label)}</span></div>
          <div class="abot-tip-announcement-date">${E(D(item.date))} &middot; ${E(info.type)}</div>
          <p>${E(item.message)}</p>
        </div>
      </div>`;
      })
      .join("");

    return `<div class="abot-tips-hub">
      <div class="abot-tips-header">
        <div><h1>Farming tips &amp; guides</h1><p>Practical information, easy-to-read guides, and the latest announcements.</p></div>
        <div class="abot-tip-pills" aria-label="Filter farming tips">
          ${[
            ["all", "All topics"],
            ["planting", "Planting"],
            ["crop-care", "Crop Care"],
            ["buyers-guide", "Buyer's Guide"],
          ]
            .map(function (filter) {
              return `<button type="button" class="abot-tip-pill${activeTopic === filter[0] ? " is-active" : ""}" onclick="tipTopic='${filter[0]}';render()">${filter[1]}</button>`;
            })
            .join("")}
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
        ${announcementHtml || '<p class="abot-tip-empty">No announcements right now.</p>'}
      </section>
    </div>`;
  }

  function renderArticle(c) {
    const { s, E } = c;
    const article = getArticles(c).find(function (item) {
      return String(item.id) === String(s.tipSel);
    });
    if (!article) return "";
    requestAnimationFrame(function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    return `<article class="abot-tip-article">
      <button type="button" class="abot-tip-back" onclick="tipSel=null;render()">&larr; Back to guides</button>
      <div>${badge(article)}</div>
      <h1>${E(article.title)}</h1>
      <div class="abot-tip-read-time">${article.readTime}</div>
      <div class="abot-tip-article-hero"><img src="${E(article.image)}" alt="${E(article.title)}"></div>
      <div class="abot-tip-article-content">${formatContent(article.content, E, article.summary)}</div>
    </article>`;
  }

  window.ABOTPages.tips = function (c) {
    const selected =
      c.s.tipSel &&
      getArticles(c).find(function (article) {
        return String(article.id) === String(c.s.tipSel);
      });
    const breadcrumb = selected
      ? `<a href="#tips" onclick="tipSel=null;render();return false;">HOME</a> / <a href="#tips" onclick="tipSel=null;render();return false;">FARMING TIPS</a> / ${selected.breadcrumb}`
      : '<a href="#home">HOME</a> / <span>FARMING TIPS</span>';
    return `<div class="figma-tips abot-farming-tips">
      <div class="abot-tips-breadcrumb">${breadcrumb}</div>
      ${selected ? renderArticle(c) : renderHub(c)}
    </div>`;
  };
})();
