(function () {
  function seed() {
    const farmers = [
      ["Juan Dela Cruz", "juan"],
      ["Maria Santos", "maria"],
      ["Pedro Reyes", "pedro"],
      ["Ana Garcia", "ana"],
      ["Jose Ramos", "jose"],
      ["Lina Cruz", "lina"],
      ["Ramon Villanueva", "ramon"],
    ];
    const users = [
      {
        id: 1,
        name: "ABOT Administrator",
        phone: "09XX XXX 0000",
        user: "admin",
        role: "admin",
        status: "active",
      },
    ];

    farmers.forEach(function (farmer, index) {
      users.push({
        id: index + 2,
        name: farmer[0],
        phone: "09XX XXX 000" + (index + 1),
        user: farmer[1],
        role: "farmer",
        status: "active",
      });
    });

    users.push({
      id: 9,
      name: "Ben Buyer",
      phone: "0917 123 4567",
      user: "ben",
      role: "buyer",
      status: "active",
    });

    const products = [
      [
        "Fresh Tomatoes",
        "Vegetables",
        35,
        120,
        "Batangas",
        "Freshly harvested local tomatoes, great for cooking and available in bulk.",
        "kg",
        "kilogram",
        "assets/images/product-tomatoes.png",
      ],
      [
        "Carabao Mangoes",
        "Fruits",
        75,
        90,
        "Guimaras",
        "Sweet, golden Guimaras carabao mangoes harvested at peak ripeness.",
        "kg",
        "kilogram",
        "assets/images/product-mangoes.png",
      ],
      [
        "Premium Rice",
        "Grains",
        1200,
        40,
        "Nueva Ecija",
        "Locally grown rice from Filipino farms at fair prices.",
        "sack",
        "sack",
        "assets/images/product-rice.png",
      ],
      [
        "Sweet Potatoes",
        "Root Crops",
        45,
        100,
        "Benguet",
        "Naturally sweet highland kamote freshly dug from Benguet farms.",
        "kg",
        "kilogram",
        "assets/images/product-sweet-potatoes.png",
      ],
      [
        "Cow Milk",
        "Dairy",
        75,
        60,
        "Laguna",
        "Fresh farmstead cow milk bottled daily in Laguna.",
        "bottle",
        "bottle",
        "assets/images/product-cow-milk.png",
      ],
      [
        "Red Onions",
        "Others",
        60,
        80,
        "Ilocos Norte",
        "Crisp, aromatic red onions freshly cured and ready for delivery.",
        "kg",
        "kilogram",
        "assets/images/product-red-onions.png",
      ],
      [
        "Eggplant",
        "Vegetables",
        35,
        80,
        "Pangasinan",
        "Firm, glossy eggplant picked fresh from the field.",
        "kg",
        "kilogram",
        "assets/images/product-eggplant.png",
      ],
      [
        "Papaya",
        "Fruits",
        55,
        75,
        "Laguna",
        "Sweet, ripe papaya harvested fresh from local farms.",
        "kg",
        "kilogram",
        "assets/images/product-papaya.png",
      ],
    ].map(function (product, index) {
      return {
        id: index + 1,
        name: product[0],
        cat: product[1],
        price: product[2],
        qty: product[3],
        loc: product[4],
        desc: product[5],
        unit: product[6],
        unitLabel: product[7],
        img: product[8],
        fid: (index % 7) + 2,
        fname: users[(index % 7) + 1].name,
        contact: users[(index % 7) + 1].phone,
        status: "active",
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
        bname: "Ben Buyer",
        phone: "0917 123 4567",
        date: id === 1 ? "2026-11-20" : "2026-11-30",
        status: status,
      };
    }

    function tip(id, type, topic, title, body) {
      return {
        id: id,
        type: type,
        topic: topic,
        title: title,
        body: body,
        date: "2026-10-29",
      };
    }

    return {
      users: users,
      products: products,
      orders: [
        order(1, 1, "Fresh tomatoes", 60, 10, "completed"),
        order(2, 2, "Eggplant", 70, 5, "pending"),
      ],
      tips: [
        tip(
          1,
          "g",
          "Planting",
          "Prepare your planting plan",
          "A simple plan helps you organize your next planting season. Start with your available space, resources, and local growing conditions.\n1. Review your farm: note your available planting area, water access, and previous crops.\n2. Plan your supplies: list the seeds, tools, and materials you need before planting.\n3. Keep a record: write down planting dates and observations to guide your next season.",
        ),
        tip(
          2,
          "g",
          "Crop care",
          "Keep useful farm records",
          "Track planting dates, harvest quantities, and farm expenses so you can see what works and plan better each season.",
        ),
        tip(
          3,
          "g",
          "Crop care",
          "Prepare produce for sale",
          "Organize your harvest, sort by quality, and keep product details such as price and quantity accurate on your listing.",
        ),
        tip(
          4,
          "a",
          "",
          "Preparing your next product listing",
          "Keep prices, available quantities, and contact information up to date.",
        ),
        tip(
          5,
          "a",
          "",
          "Keep your listings updated",
          "Review prices and available quantities after every sale.",
        ),
      ],
    };
  }

  window.ABOTData = { seed: seed };
})();
