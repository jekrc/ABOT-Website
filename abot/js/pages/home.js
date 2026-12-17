(function () {
  window.ABOTPages = window.ABOTPages || {};

  const categories = [
    ['Vegetables', 'assets/images/category-vegetables.png?v=20261221', 'is-vegetables'],
    ['Fruits', 'assets/images/category-fruits.png?v=20261221', 'is-fruits'],
    ['Grains', 'assets/images/category-grains.png?v=20261221', 'is-grains'],
    ['Root Crops', 'assets/images/category-root-crops.png?v=20261221', 'is-root-crops'],
    ['Dairy', 'assets/images/category-dairy.png?v=20261221', 'is-dairy'],
    ['Others', 'assets/images/category-others.png?v=20261221', 'is-others']
  ];

  const heroFeatures = [
    {
      icon: 'assets/images/feature-fresh.svg',
      title: 'Fresh Harvests',
      body: 'Picked at peak freshness from local farms.'
    },
    {
      icon: 'assets/images/feature-prices.svg',
      title: 'Fair Prices',
      body: 'Fair deals for farmers and buyers.'
    },
    {
      icon: 'assets/images/feature-delivery.svg',
      title: 'Convenient Delivery',
      body: 'Fresh produce delivered to your doorstep.'
    }
  ];

  const tips = [
    {
      label: 'Planting',
      cls: 'is-planting',
      title: "A Beginner's Guide to Starting Your Own Farm",
      body: 'Learn how to prepare your soil, choose seeds, and care for your plants to build a healthy and productive farm.',
      image: 'assets/images/tip-planting.png?v=20261221'
    },
    {
      label: 'Crop Care',
      cls: 'is-crop-care',
      title: 'How to Keep Your Crops Healthy',
      body: 'Discover proper watering, fertilizing, and pest control tips to keep your crops thriving.',
      image: 'assets/images/tip-crop-care.png?v=20261221'
    },
    {
      label: "Buyer's Guide",
      cls: 'is-buyers-guide',
      title: "From Farm to Home: A Buyer's Guide",
      body: 'Explore how local farms and fresh crops make their way from farms to your table.',
      image: 'assets/images/tip-buyer-guide.png?v=20261221'
    }
  ];

  window.ABOTPages.home = function (c) {
    const { s, E, peso, prod } = c;
    const products = s.db.products.filter(function (product) { return product.status === 'active'; });
    const featured = products.slice(0, 8);

    const productCards = featured.map(function (product) {
      return `<article class="figma-product-card">
        <a class="figma-product-image" href="#product" onclick="sel=${product.id}">
          ${product.img ? `<img src="${E(product.img)}" alt="${E(product.name)}">` : ''}
          <span class="figma-product-tag">${E(product.cat)}</span>
        </a>
        <div class="figma-product-card-body">
          <h3>${E(product.name)}</h3>
          <p><img src="assets/images/icon-pin.svg" alt="" width="12" height="14"> ${E(product.loc)} · Sold per ${E(product.unitLabel || 'kilogram')}</p>
          <div class="figma-product-card-footer">
            <strong>${peso(product.price)}/${E(product.unit || 'kg')}</strong>
            <button type="button" onclick="A.addToCart(${product.id})"><span aria-hidden="true">🛒</span> Add to Cart</button>
          </div>
        </div>
      </article>`;
    }).join('');

    const categoryList = categories.map(function (category) {
      return `<button type="button" class="figma-category-chip ${category[2]}" onclick="F.cat='${category[0]}';go('products')">
        <img src="${category[1]}" alt="">
        <span>${category[0]}</span>
      </button>`;
    }).join('');

    const sidebarLinks = [['All Products', '']].concat(categories.map(function (category) {
      return [category[0], category[1]];
    })).map(function (category) {
      return `<button type="button" class="figma-side-link" onclick="F.cat='${category[0] === 'All Products' ? '' : category[0]}';go('products')">
        ${category[1] ? `<img src="${category[1]}" alt="">` : ''}
        <span>${category[0]}</span>
      </button>`;
    }).join('');

    const heroFeatureCards = heroFeatures.map(function (feature) {
      return `<article class="figma-hero-feature">
        <img class="figma-hero-feature-icon" src="${feature.icon}" alt="" width="38" height="38">
        <p><strong>${feature.title}</strong><span>${feature.body}</span></p>
      </article>`;
    }).join('');

    const tipCards = tips.map(function (tipItem) {
      return `<article class="figma-tip-card">
        <div class="figma-tip-image"><img src="${tipItem.image}" alt=""><span class="${tipItem.cls}">${E(tipItem.label)}</span></div>
        <div class="figma-tip-card-body"><h3>${E(tipItem.title)}</h3><p>${E(tipItem.body)}</p><a href="#tips">Read more →</a></div>
      </article>`;
    }).join('');

    return `<div class="figma-page figma-home-page">
      <section class="figma-home-hero">
        <img class="figma-home-hero-photo" src="assets/images/figma-home-hero.png?v=20261221" alt="Fresh fruits and vegetables in a woven bag">
        <div class="figma-home-hero-copy">
          <p>Fresh from Local Farmers</p>
          <h1>Fresh from the<br>Hands that Grow!</h1>
          <span>Discover quality crops freshly harvested by local farmers. Buy directly, enjoy fair prices, and bring home the goodness of every harvest.</span>
          <div><a class="figma-btn figma-btn-primary" href="#products">Explore Marketplace</a></div>
        </div>
        <div class="figma-hero-features">${heroFeatureCards}</div>
      </section>

      <section class="figma-section figma-category-section">
        <div class="figma-section-heading"><h2>Shop By Categories</h2></div>
        <div class="figma-category-list">${categoryList}</div>
      </section>

      <section class="figma-section figma-fresh-section">
        <div class="figma-section-heading figma-section-heading-row"><h2>Today's Fresh Picks</h2><a href="#products">Show all →</a></div>
        <div class="figma-product-grid">${productCards}</div>
      </section>

      <section class="figma-section figma-promo-section">
        <div class="figma-promo-card figma-promo-support">
          <img src="assets/images/promo-support-local.png?v=20261221" alt="">
          <div><span>ABOT Highlights</span><h2>Support Local,<br>Shop Local!</h2><p>Discover what's new at ABOT.</p></div>
        </div>
        <div class="figma-promo-card figma-promo-seasonal">
          <img src="assets/images/promo-seasonal.png?v=20261221" alt="">
          <div><span>Seasonal Finds</span><h2>Discover What's<br>in Season!</h2><p>Enjoy the best crops of the season!</p></div>
        </div>
      </section>

      <section class="figma-section figma-tips-section">
        <div class="figma-section-heading figma-section-heading-row"><h2>Browse Farming Tips</h2><a href="#tips">Explore more →</a></div>
        <div class="figma-tip-grid">${tipCards}</div>
      </section>
    </div>`;
  };
})();
