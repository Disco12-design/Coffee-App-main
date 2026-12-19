// Banner Images
export const BANNER = [
  {
    id: 1,
    title: "Coffee & Pastries",
    subtitle: "The perfect combination.",
    image: require("./banner/banner1.png"),
  },
  {
    id: 2,
    title: "Rich, Velvety Mocha",
    subtitle: "Where coffee meets chocolate.",
    image: require("./banner/banner2.png"),
  },
  {
    id: 3,
    title: "Chill Out, Cool Down",
    subtitle: "Frappes & iced coffee to beat the heat.",
    image: require("./banner/banner3.png"),
  },
  {
    id: 4,
    title: "Good Days Start With Coffee",
    subtitle: "Freshly brewed. Perfectly you.",
    image: require("./banner/banner4.png"),
  },
];

export const CATEGORY = [
  {
    id: 1,
    name: "All",
    image: require("./categories/all.png"),
  },
  {
    id: 2,
    name: "Hot-Coffee",
    image: require("./categories/hot-coffee.png"),
  },
  {
    id: 3,
    name: "Iced-Coffee",
    image: require("./categories/iced-coffee.png"),
  },
  {
    id: 4,
    name: "Frappe",
    image: require("./categories/frappes.png"),
  },
   {
    id: 5,
    name: "Pastries",
    image: require("./categories/pastries.png"),
  },
  {
    id: 6,
    name: "Merchandise",
    image: require("./categories/mech.png"),
  },
];
export const POPULAR = [
  {
    id: "1",
    name: "Cappuccino",
    image: [require("./popular/popular1.png")],
    description:
      "Rich espresso topped with velvety steamed milk foam — a classic done right.",
    price: 32.0,
    ratings: {
      average: 4.8,
      count: 23,
    },
    category: 2,
    tag: "Bestseller",
    sizes: ["S", "M", "L"],
  },
  {
    id: "2",
    name: "Iced Latte",
    image: [require("./popular/popular2.png")],
    description:
      "Smooth espresso over cold milk and ice — refreshing, mellow, and perfect for warm days.",
    price: 35.0,
    ratings: {
      average: 4.2,
    },
    category: 3,    tag: "Fan Favorite",
    sizes: ["S", "M", "L"],
  },
  {
    id: "3",
    name: "Mocha",
    image: [require("./popular/popular3.png")],
    description:
      "A decadent blend of espresso, steamed milk, and rich chocolate — dessert in a cup.",
    price: 38.0,
    ratings: {
      average: 4.9,
    },
    category: 4,
    tag: "Chef's Pick",
    sizes: ["S", "M", "L"],
  },
  {
    id: "4",
    name: "Caramel Frappe",
    image: [require("./popular/popular4.png")],
    description:
      "Blended cold coffee swirled with caramel and topped with whipped cream — sweet, cold, and bold.",
    price: 40.0,
    ratings: {
      average: 4.4,
    },
    category: 4,
    tag: "New",
    sizes: ["S", "M", "L"],
  },
  {
    id: "5",
    name: "Coffee Mug",
    image: [require("./shoppingList/shop1.png")],
    description:
      "A smooth and comforting house-brewed coffee made from freshly roasted beans. Rich aroma with a balanced, full-bodied flavor.",
    price: 85.0,
    ratings: {
      average: 3.9,
    },
    category: 6,
    sizes: ["M"],
  },
  {
    id: "6",
    name: "Butter Croissant",
    image: [require("./shoppingList/shop2.png")],
    description:
      "Buttery, flaky croissant baked fresh every morning with a golden, crispy exterior and a soft, airy center.",
    price: 23.0,
    ratings: {
      average: 4.9,
    },
    category: 5,
    sizes: ["M"],
  },
  {
    id: "7",
    name: "Carmel Frappe",
    image: [require("./shoppingList/shop3.png")],
    description:
      "A creamy caramel frappe blended with espresso, milk, and ice, finished with whipped cream and a rich caramel drizzle.",
    price: 45.0,
    ratings: {
      average: 4.1,
    },
    category: 4,
    sizes: ["S", "M", "L"],
  },
  {
    id: "8",
    name: "Iced-Coffee Espresso",
    image: [require("./shoppingList/shop4.png")],
    description:
      "Refreshing iced coffee made with premium espresso, chilled over ice, and finished with creamy milk for a smooth taste.",
    price: 37.0,
    ratings: {
      average: 3.5,
    },
    category: 3,
    sizes: ["S", "M", "L"],
  },
  {
    id: "9",
    name: "Takeaway Cup",
    image: [require("./shoppingList/shop5.png")],
    description:
      "A freshly brewed coffee served in a convenient takeaway cup, perfect for enjoying your favorite blend wherever you go.",
    price: 62.0,
    ratings: {
      average: 4.4,
    },
    category: 6,
    sizes: ["S", "M"],
  },
  {
    id: "10",
    name: " Cinnamon Roll",
    image: [require("./shoppingList/shop6.png")],
    description:
      "A soft cinnamon roll topped with rich cream cheese icing and a generous sprinkle of cinnamon for the perfect sweet treat.",
    price: 18.0,
    ratings: {
      average: 4.4,
    },
    category: 5,
    sizes: ["S", "M"],
  },
  {
    id: "11",
    name: "Vanilla Frappe Blend",
    image: [require("./shoppingList/shop7.png")],
    description:
      "A smooth vanilla frappe blended with ice and espresso, topped with whipped cream for a refreshing coffee experience.",
    price: 52.0,
    ratings: {
      average: 4.8,
    },
    category: 4,
    sizes: ["S", "M", "L"],
  },
  {
    id: "12",
    name: "Iced Latte Cup",
    image: [require("./shoppingList/shop8.png")],
    description:
      "A perfectly layered iced latte combining bold espresso, chilled milk, and ice for a refreshing everyday favorite.",
    price: 67.0,
    ratings: {
      average: 4.0,
    },
    category: 3,
    sizes: ["S", "M"],
  },
  {
    id: "13",
    name: "Signature Cappuccino",
    image: [require("./shoppingList/shop9.png")],
    description:
      "A classic cappuccino featuring rich espresso, silky steamed milk, and velvety foam finished with beautiful latte art.",
    price: 37.0,
    ratings: {
      average: 4.1,
    },
    category: 2,
    sizes: ["S", "M", "L"],
  },
  {
    id: "14",
    name: "Café Latte",
    image: [require("./shoppingList/shop10.png")],
    description:
      "A creamy café latte crafted with freshly brewed espresso and perfectly steamed milk, finished with a light dusting of cinnamon.",
    price: 67.0,
    ratings: {
      average: 4.8,
    },
    category: 2,
    sizes: ["S", "M"],
  },
  {
    id: "15",
    name: "Bold Iced Latte",
    image: [require("./shoppingList/shop11.png")],
    description:
      "A bold iced espresso blended with creamy milk and served over ice for a smooth and refreshing coffee break.",
    price: 58.0,
    ratings: {
      average: 4.7,
    },
    category: 3,
    sizes: ["S", "M", "L"],
  },
  {
    id: "16",
    name: "Mocha Frappe",
    image: [require("./shoppingList/shop12.png")],
    description:
      "A bold iced espresso blended with creamy milk and served over ice for a smooth and refreshing coffee break.",
    price: 58.0,
    ratings: {
      average: 3.7,
    },
    category: 4,
    sizes: ["S", "M", "L"],
  },
  {
    id: "17",
    name: "Chocolate Croissant",
    image: [require("./shoppingList/shop13.png")],
    description:
      "A freshly baked chocolate croissant with delicate flaky layers and a warm, rich chocolate filling.",
    price: 38.0,
    ratings: {
      average: 4.7,
    },
    category: 5,
    sizes: ["M", "L"],
  },
  {
    id: "18",
    name: "Coffee Shop Cap",
    image: [require("./shoppingList/shop14.png")],
    description:
      "A premium coffee shop cap made from soft, durable fabric. Perfect for everyday wear and coffee lovers.",
    price: 38.0,
    ratings: {
      average: 4.7,
    },
    category: 6,
    sizes: ["M", "L"],
  },
  {
    id: "19",
    name: "Canvas Tote Bag",
    image: [require("./shoppingList/shop15.png")],
    description:
      "A reusable canvas tote bag featuring a minimalist coffee-inspired design, ideal for shopping or carrying your daily essentials.",
    price: 124.0,
    ratings: {
      average: 4.8,
    },
    category: 6,
    sizes: ["L"],
  },
  {
    id: "20",
    name: "Blueberry Muffin",
    image: [require("./shoppingList/shop16.png")],
    description:
      "A freshly baked blueberry muffin bursting with juicy berries and finished with a soft, golden-brown top.",
    price: 17.0,
    ratings: {
      average: 4.7,
    },
    category: 5,
    sizes: ["S"],
  },
  {
    id: "21",
    name: "Iced Mocha",
    image: [require("./shoppingList/shop17.png")],
    description:
      "A rich iced mocha layered with espresso and chocolate, finished with whipped cream for a deliciously indulgent treat.",
    price: 47.0,
    ratings: {
      average: 4.7,
    },
    category: 4,
    sizes: ["S", "M", "L"],
  },
  {
    id: "22",
    name: "Caramel Iced Latte",
    image: [require("./shoppingList/shop18.png")],
    description:
      "A handcrafted caramel iced latte made with freshly pulled espresso, creamy milk, and caramel syrup, served over ice.",
    price: 35.0,
    ratings: {
      average: 4.7,
    },
    category: 4,
    sizes: ["S", "M", "L"],
  },
  {
    id: "23",
    name: "Artisan Cappuccino",
    image: [require("./shoppingList/shop19.png")],
    description:
      "Our signature cappuccino crafted from premium espresso and silky microform, topped with elegant latte art for the perfect coffee experience.",
    price: 35.0,
    ratings: {
      average: 4.7,
    },
    category: 2,
    sizes: ["S", "M", "L"],
  },
];


export const dummyWishlist = [POPULAR[0], POPULAR[2]];

export const dummyCart = {
  items: [
    {
      product: POPULAR[4],
      quantity: 2,
      size: "M",
      price: POPULAR[4].price,
    },
    {
      product: POPULAR[6],
      quantity: 1,
      size: "L",
      price: POPULAR[6].price,
    },
  ],

  totalAmount:
    POPULAR[4].price * 2 +
    POPULAR[6].price,
};


export const dummyAddress = [
    {
        _id: "6985ab44a309ee0204588085",
        user: "69819801a872c913f84d13f4",
        type: "Home",
        street: "124 Main Street , White River",
        city: "New York",
        province: "NY",
        zipCode: "100001",
        country: "USA",
        isDefault: false,
        createdAt: "2026-02-06T08:50:12.856Z",
    },
    {
        _id: "6985ab44a309ee0204588086",
        user: "69819801a872c913f84d13f4",
        type: "Office",
        street: "Z Block, Millin Street",
        city: "New York",
        province: "NY",
        zipCode: "100001",
        country: "USA",
        isDefault: false,
        createdAt: "2026-02-06T08:50:12.856Z",
    },
];

export const dummyOrders = [
  {
    shippingAddress: {
      street: "124 Main Street , Volley Market",
      city: "New York",
      state: "NY",
      zipCode: "100001",
      country: "USA",
    },
    _id: "69895557ef9d0c746ef8280d",
    user: "69819801a872c913f84d13f4",
    items: [
      {
        product: POPULAR[14],
        name: POPULAR[14].name,
        quantity: 1,
        price: POPULAR[14].price,
        size: "M",
        _id: "69895557ef9d0c746ef8280e",
      },
      {
        product: POPULAR[7],
        name: POPULAR[7].name,
        quantity: 1,
        price: POPULAR[7].price,
        size: "L",
        _id: "69895557ef9d0c746ef8280f",
      },
    ],
    paymentMethod: "cash",
    paymentStatus: "pending",
    orderStatus: "placed",
    subtotal: 116,
    shippingCost: 2,
    tax: 14,
    totalAmount: 118,
    notes: "Placed via App",
    createdAt: "2026-02-09T03:32:39.510Z",
    orderNumber: "ORD-1770607959511",
  },

  {
    shippingAddress: {
      street: "124 Main Street , Volley Market",
      city: "New York",
      state: "NY",
      zipCode: "100001",
      country: "USA",
    },
    _id: "69895557ef9d0c746ef82810",
    user: "69819801a872c913f84d13f4",
    items: [
      {
        product: POPULAR[11],
        name: POPULAR[11].name,
        quantity: 1,
        price: POPULAR[11].price,
        size: "M",
        _id: "69895557ef9d0c746ef82811",
      },
      {
        product: POPULAR[19],
        name: POPULAR[19].name,
        quantity: 1,
        price: POPULAR[19].price,
        size: "L",
        _id: "69895557ef9d0c746ef82812",
      },
    ],
    paymentMethod: "cash",
    paymentStatus: "pending",
    orderStatus: "placed",
    subtotal: 116,
    shippingCost: 2,
    tax: 14,
    totalAmount: 118,
    notes: "Placed via App",
    createdAt: "2026-02-10T10:15:22.510Z",
    orderNumber: "ORD-1770607959512",
  },
];

export const dummyUser = {
    _id: "69819801a872c913f84d13f4",
    name: "John Doe",
    email: "john@example.com",
    firstName: "John",
    lastName: "Doe",
    imageUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=240",
}