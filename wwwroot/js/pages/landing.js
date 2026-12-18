(function () {
  window.ABOTPages = window.ABOTPages || {};

  const COPY = {
    en: {
      nav: { home: 'Home', about: 'About', products: 'Products', contacts: 'Contacts', auth: 'Log In / Sign up', logout: 'Log out' },
      hero: {
        eyebrow: 'GROWING WITH FILIPINO FARMERS',
        title1: 'From the farm,',
        title2: 'to your table.',
        desc: 'Discover fresh local produce, connect with farmers, and find resources to help Filipino agriculture grow.',
        ctaPrimary: 'Explore marketplace',
        ctaSecondary: 'Join ABOT'
      },
      about: {
        eyebrow: 'GET TO KNOW ABOT',
        title1: 'Rooted in farming,',
        title2: 'connected by technology.',
        subhead: 'Supporting Filipino farmers, every step of the way.',
        body: 'ABOT is a platform designed to connect Filipino farmers and buyers through accessible technology. We provide a space where farmers can showcase and sell their harvests, while buyers can discover fresh local produce directly from its source.'
      },
      kaboo: {
        badge: 'MEET OUR MASCOT',
        title: 'Meet Kaboo!',
        lead: "ABOT's friendly carabao mascot!",
        body: " He represents the hardworking Filipino farmers who inspire our community. With Kaboo by our side, we're here to make farming connections friendlier and bring farmers and buyers closer together."
      },
      features: {
        title: 'Features of ABOT',
        subtitle: 'Your practical support, all in one place.',
        items: [
          {
            num: '1',
            cls: 'is-green',
            img: 'assets/images/feature-market-prices.png',
            title: 'Market Prices',
            desc: 'Stay updated on the latest prices of agricultural products to help farmers and buyers make informed selling and purchasing decisions.',
            cta: 'View marketplace',
            href: '#products'
          },
          {
            num: '2',
            cls: 'is-yellow',
            img: 'assets/images/feature-farming-guides.png',
            title: 'Farming Guides',
            desc: 'Explore practical farming tips, techniques, and educational resources on planting, crop management, pest control, and harvesting.',
            cta: 'Explore guides',
            href: '#tips'
          },
          {
            num: '3',
            cls: 'is-blue',
            img: 'assets/images/feature-community.png',
            title: 'ABOT Community',
            desc: 'Connect with farmers, buyers, and agricultural enthusiasts to share experiences, exchange knowledge, and build meaningful connections.',
            cta: 'Join the community',
            href: '#signup'
          }
        ],
        outroBold: 'Together, these features make ABOT more than a marketplace.',
        outroRest: ' It becomes a platform where farmers and buyers can access valuable information, build connections, and discover opportunities within the agricultural community.'
      },
      products: {
        eyebrow: 'PRODUCTS',
        title: 'Fresh from local farms',
        subtitle: 'Discover a variety of fresh agricultural products from local farmers.',
        allLabel: 'All Products',
        categories: ['All Products', 'Vegetables', 'Fruits', 'Grains', 'Root Crops', 'Dairy', 'Others'],
        soldPer: 'Sold per ',
        viewDetails: 'View details',
        empty: 'No products in this category yet.'
      },
      community: {
        title: 'Be Part of a Growing Community!',
        body: "Whether you're looking for fresh local produce or ready to share your harvest, ABOT brings you closer to the people who make it possible. Join us and be part of a stronger agricultural community.",
        buyerBtn: 'Join as a buyer',
        farmerBtn: 'Join as a farmer'
      },
      contact: {
        eyebrow: 'CONTACT',
        title1: 'Get in Touch',
        title2: 'With Us',
        p1: 'Have a question about ABOT? Whether you’re a farmer, buyer, or potential partner, we’d love to hear from you!',
        p2: 'For platform questions, partnerships, and community support.',
        nameLabel: 'Your name',
        namePh: 'Juan Dela Cruz',
        emailLabel: 'Email address',
        emailPh: 'juandelacruz@gmail.com',
        msgLabel: 'Message',
        msgPh: 'Write a message',
        note: 'Please don’t include sensitive personal information.',
        submit: 'Send Message'
      },
      footer: {
        tagline: 'Connecting Filipino farmers and communities.',
        about: 'About',
        products: 'Products',
        contacts: 'Contacts',
        copyright: 'Copyright © 2026 ABOT | All Rights Reserved.'
      }
    },
    fil: {
      nav: { home: 'Home', about: 'Tungkol', products: 'Produkto', contacts: 'Kontak', auth: 'Mag-log In / Sumali', logout: 'Mag-log out' },
      hero: {
        eyebrow: 'KASAMA NG MAGSASAKANG PILIPINO',
        title1: 'Mula sa bukid,',
        title2: 'patungo sa hapag.',
        desc: 'Tuklasin ang sariwang ani ng lokal na magsasaka, makipag-ugnayan nang direkta, at paunlarin ang agrikulturang Pilipino.',
        ctaPrimary: 'Tingnan ang pamilihan',
        ctaSecondary: 'Sumali sa ABOT'
      },
      about: {
        eyebrow: 'KILALANIN ANG ABOT',
        title1: 'Nakaugat sa pagsasaka,',
        title2: 'pinagdugtong ng teknolohiya.',
        subhead: 'Kaagapay ng magsasakang Pilipino sa bawat hakbang.',
        body: 'Ang ABOT ay isang platapormang nag-uugnay sa mga magsasaka at mamimili sa pamamagitan ng madaling gamiting teknolohiya. Dito maipapakita at maibebenta ng mga magsasaka ang kanilang ani habang nakakahanap ang mga mamimili ng sariwang produkto diretso mula sa bukid.'
      },
      kaboo: {
        badge: 'KILALANIN ANG AMING MASKOT',
        title: 'Si Kaboo!',
        lead: 'Ang masayahing kalabaw na maskot ng ABOT!',
        body: ' Kinakatawan niya ang masisipag na magsasakang Pilipino na nagbibigay-inspirasyon sa ating komunidad. Kasama si Kaboo, ginagawa naming mas magaan at mas malapit ang ugnayan ng magsasaka at mamimili.'
      },
      features: {
        title: 'Mga Tampok ng ABOT',
        subtitle: 'Praktikal na suporta sa iisang lugar.',
        items: [
          {
            num: '1',
            cls: 'is-green',
            img: 'assets/images/feature-market-prices.png',
            title: 'Presyo sa Pamilihan',
            desc: 'Manatiling updated sa pinakabagong presyo ng mga produktong agrikultural para sa matalinong pagbebenta at pamimili.',
            cta: 'Tingnan ang pamilihan',
            href: '#products'
          },
          {
            num: '2',
            cls: 'is-yellow',
            img: 'assets/images/feature-farming-guides.png',
            title: 'Gabay sa Pagsasaka',
            desc: 'Magbasa ng praktikal na payo at kaalaman sa pagtatanim, pangangalaga ng pananim, at pag-aani.',
            cta: 'Magbasa ng gabay',
            href: '#tips'
          },
          {
            num: '3',
            cls: 'is-blue',
            img: 'assets/images/feature-community.png',
            title: 'Komunidad ng ABOT',
            desc: 'Makipag-ugnayan sa mga magsasaka, mamimili, at tagasuporta ng agrikultura upang magbahagi ng karanasan at kaalaman.',
            cta: 'Sumali sa komunidad',
            href: '#signup'
          }
        ],
        outroBold: 'Sama-sama, higit pa sa pamilihan ang ABOT.',
        outroRest: ' Isa itong komunidad kung saan nakakakuha ng mahalagang impormasyon, ugnayan, at pagkakataon ang bawat magsasaka at mamimili.'
      },
      products: {
        eyebrow: 'MGA PRODUKTO',
        title: 'Sariwa mula sa lokal na bukid',
        subtitle: 'Tuklasin ang iba’t ibang sariwang produktong agrikultural mula sa ating mga magsasaka.',
        allLabel: 'Lahat ng Produkto',
        categories: ['All Products', 'Vegetables', 'Fruits', 'Grains', 'Root Crops', 'Dairy', 'Others'],
        soldPer: 'Ibinebenta kada ',
        viewDetails: 'Tingnan ang detalye',
        empty: 'Wala pang produkto sa kategoryang ito.'
      },
      community: {
        title: 'Maging Bahagi ng Lumalagong Komunidad!',
        body: 'Naghahanap ka man ng sariwang ani o handang ibahagi ang iyong produkto, pinaglalapit ng ABOT ang bawat isa para sa mas matatag na komunidad ng agrikultura.',
        buyerBtn: 'Sumali bilang mamimili',
        farmerBtn: 'Sumali bilang magsasaka'
      },
      contact: {
        eyebrow: 'KONTAK',
        title1: 'Makipag-ugnayan',
        title2: 'Sa Amin',
        p1: 'May tanong tungkol sa ABOT? Magsasaka ka man, mamimili, o katuwang sa proyekto, ikalulugod naming makarinig mula sa iyo!',
        p2: 'Para sa mga tanong sa plataporma, pakikipagtulungan, at suporta sa komunidad.',
        nameLabel: 'Pangalan',
        namePh: 'Juan Dela Cruz',
        emailLabel: 'Email address',
        emailPh: 'juandelacruz@gmail.com',
        msgLabel: 'Mensahe',
        msgPh: 'Sumulat ng mensahe',
        note: 'Mangyaring huwag maglagay ng sensitibong personal na impormasyon.',
        submit: 'Ipadala ang Mensahe'
      },
      footer: {
        tagline: 'Nag-uugnay sa mga magsasakang Pilipino at komunidad.',
        about: 'Tungkol',
        products: 'Produkto',
        contacts: 'Kontak',
        copyright: 'Copyright © 2026 ABOT | All Rights Reserved.'
      }
    }
  };

  const FALLBACK_IMAGES = {
    'fresh tomatoes': { img: 'assets/images/product-tomatoes.png', unit: 'kg', unitLabel: 'kilogram' },
    'carabao mangoes': { img: 'assets/images/product-mangoes.png', unit: 'kg', unitLabel: 'kilogram' },
    'premium rice': { img: 'assets/images/product-rice.png', unit: 'sack', unitLabel: 'sack' },
    'sweet potatoes': { img: 'assets/images/product-sweet-potatoes.png', unit: 'kg', unitLabel: 'kilogram' },
    'cow milk': { img: 'assets/images/product-cow-milk.png', unit: 'bottle', unitLabel: 'bottle' },
    'red onions': { img: 'assets/images/product-red-onions.png', unit: 'kg', unitLabel: 'kilogram' },
    'eggplant': { img: 'assets/images/product-eggplant.png', unit: 'kg', unitLabel: 'kilogram' }
  };

  window.ABOTLanding = {
    scrollToSection: function (id) {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    setLang: function (lang) {
      window.lang = lang;
      window.render();
    },
    setCategory: function (cat) {
      window.homeCat = cat;
      const grid = document.getElementById('lp-product-grid');
      const pills = document.getElementById('lp-cat-pills');
      if (grid && pills) {
        window.render();
        const section = document.getElementById('lp-products');
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top < 0 || rect.top > window.innerHeight) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      } else {
        window.render();
      }
    },
    joinAs: function (role) {
      window.signupRole = role;
      window.go(role === 'buyer' ? 'signup-buyer' : 'signup-farmer');
    }
  };

  window.ABOTPages.landing = function (c) {
    const { s, E } = c;
    const lang = s.lang === 'fil' ? 'fil' : 'en';
    const t = COPY[lang];
    const activeCat = s.homeCat || 'All Products';
    const contactStatus = s.contactMsg;
    s.contactMsg = '';

    const activeProducts = s.db.products.filter(function (product) {
      return product.status === 'active';
    }).map(function (product) {
      const fb = FALLBACK_IMAGES[String(product.name || '').toLowerCase()] || {};
      return {
        id: product.id,
        name: product.name,
        cat: product.cat,
        price: product.price,
        loc: product.loc,
        unit: product.unit || fb.unit || 'kg',
        unitLabel: product.unitLabel || fb.unitLabel || 'kilogram',
        img: product.img || fb.img || ''
      };
    });

    const filteredProducts = activeCat === 'All Products'
      ? activeProducts.slice(0, 7)
      : activeProducts.filter(function (product) { return product.cat === activeCat; });

    const roleHome = s.me
      ? { buyer: 'home', farmer: 'dash', admin: 'dash' }[s.me.role] || 'products'
      : 'login';

    const authButton = s.me
      ? `<div class="lp-auth-group">
          <a class="lp-nav-cta" href="#${roleHome}">${E(s.me.user)}</a>
          <button type="button" class="lp-nav-logout" onclick="A.out()">${t.nav.logout}</button>
        </div>`
      : `<a class="lp-nav-cta" href="#login">${t.nav.auth}</a>`;

    const productCardsHtml = filteredProducts.length
      ? filteredProducts.map(function (product) {
        const formattedPrice = '₱ ' + Number(product.price).toLocaleString('en-PH') + '/' + E(product.unit);
        return `<article class="lp-product-card">
          <div class="lp-product-thumb">${product.img ? `<img src="${E(product.img)}" alt="${E(product.name)}">` : ''}</div>
          <div class="lp-product-body">
            <p class="lp-product-cat">${E(product.cat)}</p>
            <h3 class="lp-product-title">${E(product.name)}</h3>
            <p class="lp-product-loc">
              <img src="assets/images/icon-location.png" alt="" width="15" height="15">
              <span>${E(product.loc)} &bull; ${t.products.soldPer}${E(product.unitLabel)}</span>
            </p>
            <div class="lp-product-foot">
              <span class="lp-product-price">${formattedPrice}</span>
              <a class="lp-product-link" href="#product" onclick="sel=${product.id}">
                <span>${t.products.viewDetails}</span>
                <img src="assets/images/explore-arrow.png" alt="" width="17" height="21">
              </a>
            </div>
          </div>
        </article>`;
      }).join('')
      : `<p class="lp-products-empty">${t.products.empty}</p>`;

    return `<div class="lp-page">
      <section class="lp-hero" id="lp-hero">
        <img class="lp-hero-bg" src="assets/images/hero-bg.png" alt="">
        <header class="lp-nav-wrap">
          <nav class="lp-nav" aria-label="Primary navigation">
            <div class="lp-nav-links">
              <a href="#home">${t.nav.home}</a>
              <a href="#lp-about" onclick="ABOTLanding.scrollToSection('lp-about');return false">${t.nav.about}</a>
              <a href="#lp-products" onclick="ABOTLanding.scrollToSection('lp-products');return false">${t.nav.products}</a>
              <a href="#lp-contact" onclick="ABOTLanding.scrollToSection('lp-contact');return false">${t.nav.contacts}</a>
            </div>
            <a class="lp-nav-logo" href="#landing" aria-label="ABOT Landing Page">
              <img src="assets/images/abot-logo.png" alt="abot" width="52" height="25">
            </a>
            <div class="lp-nav-right">
              <div class="lp-lang" role="group" aria-label="Language">
                <img class="lp-lang-bg" src="assets/images/lang-toggle-bg.svg" alt="" width="81" height="33">
                <span class="lp-lang-pill ${lang === 'fil' ? 'is-fil' : 'is-en'}" aria-hidden="true"></span>
                <button type="button" class="lp-lang-btn ${lang === 'fil' ? 'is-active' : ''}" onclick="ABOTLanding.setLang('fil')">FIL</button>
                <button type="button" class="lp-lang-btn ${lang === 'en' ? 'is-active' : ''}" onclick="ABOTLanding.setLang('en')">EN</button>
              </div>
              ${authButton}
            </div>
          </nav>
        </header>

        <div class="lp-container lp-hero-inner">
          <div class="lp-hero-copy">
            <p class="lp-eyebrow">${t.hero.eyebrow}</p>
            <h1 class="lp-hero-title">${t.hero.title1}<br>${t.hero.title2}</h1>
            <p class="lp-hero-desc">${t.hero.desc}</p>
            <div class="lp-hero-actions">
              <a class="lp-btn lp-btn-primary" href="#products">${t.hero.ctaPrimary}</a>
              <a class="lp-btn lp-btn-outline" href="#signup">${t.hero.ctaSecondary}</a>
            </div>
          </div>
          <div class="lp-hero-mascot">
            <img src="assets/images/hero-kaboo.png" alt="Kaboo the ABOT carabao mascot waving">
          </div>
        </div>
      </section>

      <section class="lp-about" id="lp-about">
        <div class="lp-container lp-about-intro">
          <p class="lp-eyebrow">${t.about.eyebrow}</p>
          <div class="lp-about-grid">
            <h2 class="lp-about-title">${t.about.title1}<br>${t.about.title2}</h2>
            <div class="lp-about-text">
              <h3>${t.about.subhead}</h3>
              <p>${t.about.body}</p>
            </div>
          </div>
        </div>

        <div class="lp-kaboo">
          <svg class="lp-kaboo-ribbons" viewBox="0 0 1080 620" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-40 390 C 90 310, 140 460, 260 360 C 360 275, 430 430, 560 350"
                  fill="none" stroke="#b9ebff" stroke-width="46" stroke-linecap="round" opacity="0.65" />
            <path d="M670 -20 C 610 110, 770 150, 720 280 C 680 385, 860 390, 920 260 C 965 165, 1040 180, 1110 120"
                  fill="none" stroke="#b9ebff" stroke-width="54" stroke-linecap="round" opacity="0.65" />
            <path d="M190 -30 C 160 55, 250 95, 210 175"
                  fill="none" stroke="#b9ebff" stroke-width="34" stroke-linecap="round" opacity="0.55" />
          </svg>
          <div class="lp-container lp-kaboo-inner">
            <span class="lp-kaboo-badge">${t.kaboo.badge}</span>
            <h2 class="lp-kaboo-title">${t.kaboo.title}</h2>
            <p class="lp-kaboo-desc"><strong>${t.kaboo.lead}</strong>${t.kaboo.body}</p>
            <div class="lp-kaboo-stage">
              <img class="lp-kaboo-float-left" src="assets/images/kaboo-float-left.png" alt="Kaboo cheering with arms up">
              <img class="lp-kaboo-float-right" src="assets/images/kaboo-float-right.png" alt="Kaboo sticker">
              <img class="lp-kaboo-bubble" src="assets/images/kaboo-bubble.png" alt="Hello, I'm Kaboo!">
              <img class="lp-kaboo-center" src="assets/images/kaboo-center.png" alt="Kaboo sitting happily on a farm meadow">
            </div>
          </div>
        </div>

        <div class="lp-container lp-features">
          <div class="lp-features-head">
            <h2>${t.features.title}</h2>
            <p>${t.features.subtitle}</p>
          </div>
          <div class="lp-features-grid">
            ${t.features.items.map(function (item) {
              return `<article class="lp-feature-card ${item.cls}">
                <span class="lp-feature-num" aria-hidden="true">${item.num}</span>
                <div class="lp-feature-media">
                  <img src="${item.img}" alt="${E(item.title)}">
                </div>
                <div class="lp-feature-body">
                  <h3>${E(item.title)}</h3>
                  <p>${E(item.desc)}</p>
                  <a class="lp-feature-cta" href="${item.href}">
                    <span>${E(item.cta)}</span>
                    <img src="assets/images/explore-arrow.png" alt="" width="17" height="21">
                  </a>
                </div>
              </article>`;
            }).join('')}
          </div>
          <p class="lp-features-outro"><strong>${t.features.outroBold}</strong>${t.features.outroRest}</p>
        </div>
      </section>

      <section class="lp-products" id="lp-products">
        <div class="lp-container">
          <p class="lp-eyebrow">${t.products.eyebrow}</p>
          <div class="lp-products-head">
            <div>
              <h2>${t.products.title}</h2>
              <p>${t.products.subtitle}</p>
            </div>
          </div>
          <div class="lp-cat-pills" id="lp-cat-pills" role="tablist" aria-label="Product categories">
            ${t.products.categories.map(function (cat) {
              const label = cat === 'All Products' ? t.products.allLabel : cat;
              const active = activeCat === cat ? ' is-active' : '';
              return `<button type="button" class="lp-cat-pill${active}" onclick="ABOTLanding.setCategory('${cat}')">${E(label)}</button>`;
            }).join('')}
          </div>
          <div class="lp-product-grid" id="lp-product-grid">
            ${productCardsHtml}
          </div>

          <div class="lp-community-banner">
            <img class="lp-community-watermark" src="assets/images/cta-leaf-watermark.png" alt="" aria-hidden="true">
            <div class="lp-community-content">
              <div class="lp-community-heading">
                <img src="assets/images/icon-grow.png" alt="" width="36" height="45">
                <h2>${t.community.title}</h2>
              </div>
              <p>${t.community.body}</p>
              <div class="lp-community-actions">
                <button type="button" class="lp-community-btn" onclick="ABOTLanding.joinAs('buyer')">
                  <img src="assets/images/icon-cart.png" alt="" width="38" height="25">
                  <span>${t.community.buyerBtn}</span>
                </button>
                <button type="button" class="lp-community-btn" onclick="ABOTLanding.joinAs('farmer')">
                  <img src="assets/images/icon-farmer.png" alt="" width="38" height="25">
                  <span>${t.community.farmerBtn}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="lp-contact" id="lp-contact">
        <img class="lp-contact-bg" src="assets/images/contact-bg.png" alt="">
        <div class="lp-container lp-contact-grid">
          <div class="lp-contact-info">
            <p class="lp-eyebrow">${t.contact.eyebrow}</p>
            <h2>${t.contact.title1}<br>${t.contact.title2}</h2>
            <p class="lp-contact-copy">${t.contact.p1}</p>
            <p class="lp-contact-copy">${t.contact.p2}</p>
            <div class="lp-socials" aria-label="Social links">
              <a href="#lp-contact" onclick="ABOTLanding.scrollToSection('lp-contact');return false" aria-label="Facebook">
                <img src="assets/images/social-facebook.png" alt="Facebook" width="61" height="48">
              </a>
              <a href="#lp-contact" onclick="ABOTLanding.scrollToSection('lp-contact');return false" aria-label="YouTube">
                <img src="assets/images/social-youtube.png" alt="YouTube" width="61" height="48">
              </a>
              <a href="#lp-contact" onclick="ABOTLanding.scrollToSection('lp-contact');return false" aria-label="WhatsApp">
                <img src="assets/images/social-whatsapp.png" alt="WhatsApp" width="61" height="48">
              </a>
              <a href="#lp-contact" onclick="ABOTLanding.scrollToSection('lp-contact');return false" aria-label="LinkedIn">
                <img src="assets/images/social-linkedin.png" alt="LinkedIn" width="61" height="48">
              </a>
            </div>
          </div>

          <form data-f="contact" class="lp-contact-form-wrap">
            <div class="lp-contact-card">
              <label>
                <span>${t.contact.nameLabel}</span>
                <input name="name" type="text" placeholder="${E(t.contact.namePh)}" required>
              </label>
              <label>
                <span>${t.contact.emailLabel}</span>
                <input name="email" type="email" placeholder="${E(t.contact.emailPh)}" required>
              </label>
              <label>
                <span>${t.contact.msgLabel}</span>
                <textarea name="message" placeholder="${E(t.contact.msgPh)}" required></textarea>
              </label>
              <p class="lp-contact-note">${t.contact.note}</p>
              ${contactStatus ? `<p class="lp-contact-ok" role="status">${E(contactStatus)}</p>` : ''}
              <p class="lp-contact-err" id="lp-contact-err" role="alert"></p>
            </div>
            <button type="submit" class="lp-contact-submit">${t.contact.submit}</button>
          </form>
        </div>
      </section>

      <footer class="lp-footer">
        <div class="lp-container lp-footer-inner">
          <div class="lp-footer-brand">
            <img src="assets/images/abot-logo.png" alt="abot" width="90" height="32">
            <p>${t.footer.tagline}</p>
          </div>
          <div class="lp-footer-meta">
            <div class="lp-footer-links">
              <a href="#lp-about" onclick="ABOTLanding.scrollToSection('lp-about');return false">${t.footer.about}</a>
              <a href="#lp-products" onclick="ABOTLanding.scrollToSection('lp-products');return false">${t.footer.products}</a>
              <a href="#lp-contact" onclick="ABOTLanding.scrollToSection('lp-contact');return false">${t.footer.contacts}</a>
            </div>
            <p>${t.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>`;
  };
})();
