(function () {
  window.ABOTPages = window.ABOTPages || {};

  const categories = [
    ['Vegetables', 'assets/images/icon-grow.png'],
    ['Fruits', 'assets/images/feature-market-prices.png'],
    ['Grains', 'assets/images/feature-farming-guides.png'],
    ['Root Crops', 'assets/images/icon-farmer.png'],
    ['Dairy', 'assets/images/icon-cart.png'],
    ['Others', 'assets/images/icon-location.png']
  ];

  window.ABOTPages.home = function (c) {
    const { s, E, peso, prod } = c;
    const products = s.db.products.filter(function (product) { return product.status === 'active'; });
    const featured = products.slice(0, 7);
    const tips = s.db.tips.filter(function (item) { return item.type === 'g'; }).slice(0, 3);

    const productCards = featured.map(function (product) {
      return `<article class="figma-product-card">
        <a class="figma-product-image" href="#product" onclick="sel=${product.id}">
          ${product.img ? `<img src="${E(product.img)}" alt="${E(product.name)}">` : ''}
        </a>
        <div class="figma-product-card-body">
          <span class="figma-product-category">${E(product.cat)}</span>
          <h3>${E(product.name)}</h3>
          <p>${E(product.loc)} · Sold per ${E(product.unitLabel || 'kilogram')}</p>
          <div class="figma-product-card-footer">
            <strong>${peso(product.price)}/${E(product.unit || 'kg')}</strong>
            <a href="#product" onclick="sel=${product.id}">View details</a>
          </div>
        </div>
      </article>`;
    }).join('');

    const categoryList = categories.map(function (category) {
      return `<button type="button" class="figma-category-chip" onclick="F.cat='${category[0]}';go('products')">
        <img src="${category[1]}" alt="">
        <span>${category[0]}</span>
      </button>`;
    }).join('');

    const tipCards = tips.map(function (tipItem, index) {
      const images = ['assets/images/kaboo-bg.png', 'assets/images/feature-farming-guides.png', 'assets/images/feature-community.png'];
      return `<article class="figma-tip-card">
        <img src="${images[index % images.length]}" alt="">
        <div><span>${E(tipItem.topic || 'Farming guide')}</span><h3>${E(tipItem.title)}</h3><p>${E(tipItem.body.slice(0, 110))}${tipItem.body.length > 110 ? '...' : ''}</p><a href="#tips" onclick="tipSel=${tipItem.id}">Read guide →</a></div>
      </article>`;
    }).join('');

    return `<div class="figma-page figma-home-page">
      <section class="figma-home-hero">
        <img class="figma-home-hero-bg" src="assets/images/hero-bg.png" alt="">
        <div class="figma-home-hero-copy">
          <p>GROWING WITH FILIPINO FARMERS</p>
          <h1>Fresh from the<br>Hands that Grow</h1>
          <span>Discover fresh local produce, connect with farmers, and find resources to help Filipino agriculture grow.</span>
          <div><a class="figma-btn figma-btn-primary" href="#products">Explore Marketplace</a><a class="figma-btn figma-btn-outline" href="#signup">Join ABOT</a></div>
        </div>
        <img class="figma-home-hero-mascot" src="assets/images/hero-kaboo.png" alt="Kaboo the ABOT carabao mascot">
      </section>

      <section class="figma-section figma-category-section">
        <div class="figma-section-heading"><p>SHOP BY CATEGORY</p><h2>Find what you need</h2></div>
        <div class="figma-category-list">${categoryList}</div>
      </section>

      <section class="figma-section figma-fresh-section">
        <div class="figma-section-heading"><p>PRODUCTS</p><h2>Fresh from local farms</h2><span>Discover a variety of fresh agricultural products from local farmers.</span></div>
        <div class="figma-product-grid">${productCards}</div>
        <a class="figma-view-all" href="#products">View all products →</a>
      </section>

      <section class="figma-section figma-seasonal-section">
        <div class="figma-seasonal-card figma-seasonal-primary">
          <img src="assets/images/kaboo-bg.png" alt="">
          <div><span>SEASONAL FINDS</span><h2>Discover fresh produce in season</h2><p>Enjoy the best local harvests while they are fresh and abundant.</p><a href="#products">Browse seasonal produce →</a></div>
        </div>
        <div class="figma-seasonal-card figma-seasonal-secondary">
          <img src="assets/images/cta-leaf-watermark.png" alt="">
          <div><span>SUPPORT LOCAL</span><h2>Grow with Filipino farmers</h2><p>Every purchase connects you directly with the people who grow your food.</p><a href="#signup">Join the community →</a></div>
        </div>
      </section>

      <section class="figma-section figma-tips-section">
        <div class="figma-section-heading"><p>FARMING GUIDES</p><h2>Learn from the field</h2><span>Practical tips for planting, crop care, harvest, and selling.</span></div>
        <div class="figma-tip-grid">${tipCards}</div>
        <a class="figma-view-all" href="#tips">Browse farming tips →</a>
      </section>
    </div>`;
  };
})();
