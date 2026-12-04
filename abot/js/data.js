(function () {
  function seed() {
    const farmers = [
      ['Juan Dela Cruz', 'juan'],
      ['Maria Santos', 'maria'],
      ['Pedro Reyes', 'pedro'],
      ['Ana Garcia', 'ana'],
      ['Jose Ramos', 'jose'],
      ['Lina Cruz', 'lina']
    ];
    const users = [{
      id: 1,
      name: 'ABOT Administrator',
      phone: '09XX XXX 0000',
      user: 'admin',
      pass: 'admin123',
      role: 'admin',
      status: 'active'
    }];

    farmers.forEach(function (farmer, index) {
      users.push({
        id: index + 2,
        name: farmer[0],
        phone: '09XX XXX 000' + (index + 1),
        user: farmer[1],
        pass: 'farm123',
        role: 'farmer',
        status: 'active'
      });
    });

    users.push({
      id: 9,
      name: 'Ben Buyer',
      phone: '0917 123 4567',
      user: 'ben',
      pass: 'buy123',
      role: 'buyer',
      status: 'active'
    });

    const products = [
      ['Fresh tomatoes', 'Vegetables', 60, 120, 'Batangas', 'Freshly harvested local tomatoes, great for cooking and available in bulk.'],
      ['Eggplant', 'Vegetables', 70, 80, 'Pangasinan', 'Firm, glossy eggplant picked fresh from the field.'],
      ['White rice', 'Grains', 50, 500, 'Nueva Ecija', 'Locally grown rice from Filipino farms at fair prices.'],
      ['Squash', 'Vegetables', 45, 90, 'Bulacan', 'Sweet, hearty kalabasa harvested this week.'],
      ['String beans', 'Vegetables', 80, 60, 'Laguna', 'Tender sitaw, picked fresh and ready for pickup.'],
      ['Sweet corn', 'Vegetables', 55, 100, 'Tarlac', 'Sweet corn, freshly picked and sold by the kilogram.']
    ].map(function (product, index) {
      return {
        id: index + 1,
        name: product[0],
        cat: product[1],
        price: product[2],
        qty: product[3],
        loc: product[4],
        desc: product[5],
        fid: index + 2,
        fname: users[index + 1].name,
        contact: users[index + 1].phone,
        status: 'active'
      };
    });

    function order(id, productId, name, price, quantity, status) {
      return {
        id: id,
        pid: productId,
        pname: name,
        price: price,
        qty: quantity,
        bid: 9,
        bname: 'Ben Buyer',
        phone: '0917 123 4567',
        date: id === 1 ? '2026-11-20' : '2026-11-30',
        status: status
      };
    }

    function tip(id, type, topic, title, body) {
      return { id: id, type: type, topic: topic, title: title, body: body, date: '2026-10-29' };
    }

    return {
      users: users,
      products: products,
      orders: [
        order(1, 1, 'Fresh tomatoes', 60, 10, 'completed'),
        order(2, 2, 'Eggplant', 70, 5, 'pending')
      ],
      tips: [
        tip(1, 'g', 'Planting', 'Prepare your planting plan', 'A simple plan helps you organize your next planting season. Start with your available space, resources, and local growing conditions.\n1. Review your farm: note your available planting area, water access, and previous crops.\n2. Plan your supplies: list the seeds, tools, and materials you need before planting.\n3. Keep a record: write down planting dates and observations to guide your next season.'),
        tip(2, 'g', 'Crop care', 'Keep useful farm records', 'Track planting dates, harvest quantities, and farm expenses so you can see what works and plan better each season.'),
        tip(3, 'g', 'Crop care', 'Prepare produce for sale', 'Organize your harvest, sort by quality, and keep product details such as price and quantity accurate on your listing.'),
        tip(4, 'a', '', 'Preparing your next product listing', 'Keep prices, available quantities, and contact information up to date.'),
        tip(5, 'a', '', 'Keep your listings updated', 'Review prices and available quantities after every sale.')
      ]
    };
  }

  window.ABOTData = { seed: seed };
})();
