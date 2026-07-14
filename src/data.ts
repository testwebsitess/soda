import { MenuItem, Review, GalleryItem } from "./types";

export const MENU_ITEMS: MenuItem[] = [
  // Sodas
  {
    id: "s1",
    name: "Signature Blueberry Soda",
    description: "Our legendary fizzy blend of house-made fresh blueberry puree, tangy lime juice, and sparkling soda over crushed ice. Incredibly refreshing!",
    price: 350,
    category: "sodas",
    tags: ["Signature", "Best Seller"],
    popular: true,
    image: "/src/assets/images/blueberry_soda_1784029325062.jpg"
  },
  {
    id: "s2",
    name: "Green Apple Fizz",
    description: "Crisp and tart green apple syrup muddled with fresh mint leaves and fizzy soda, finished with a fresh lemon slice.",
    price: 320,
    category: "sodas",
    tags: ["Tart", "Refreshing"]
  },
  {
    id: "s3",
    name: "Peach Sparkler",
    description: "Sweet peach compote layered with sparkling mineral water, fresh lime, and a sprig of fragrant mint.",
    price: 340,
    category: "sodas",
    tags: ["Sweet"]
  },
  {
    id: "s4",
    name: "Bubblegum Soda",
    description: "A fun, nostalgic sweet bubblegum soda with a bright pink color, highly popular with Karachi's youth late-night crowds.",
    price: 300,
    category: "sodas",
    tags: ["Sweet", "Youth Favorite"]
  },

  // Slushes
  {
    id: "sl1",
    name: "Blue Lagoon Slush",
    description: "Ice-blended electric blue curacao, tangy key lime juice, and a cool refreshing hint of wild mint.",
    price: 360,
    category: "slushes",
    tags: ["Ice Blended", "Popular"]
  },
  {
    id: "sl2",
    name: "Strawberry Frozen Slush",
    description: "Blended frozen treat made with real sweet strawberries, lime squeeze, and crushed ice.",
    price: 350,
    category: "slushes",
    tags: ["Fruity"]
  },
  {
    id: "sl3",
    name: "Mango Tango Slush",
    description: "Karachi's seasonal favorite sweet mango pulp blended with icy slush, topped with a pinch of special chili-salt for that local punch.",
    price: 380,
    category: "slushes",
    tags: ["Karachi Special"]
  },

  // Mocktails
  {
    id: "m1",
    name: "Creamy Piña Colada",
    description: "A rich, velvety, tropical blend of premium coconut cream, sweet pineapple juice, and crushed ice. Garnished with a pineapple slice.",
    price: 450,
    category: "mocktails",
    tags: ["Creamy", "Signature"],
    popular: true,
    image: "/src/assets/images/pina_colada_1784029347907.jpg"
  },
  {
    id: "m2",
    name: "Classic Virgin Mojito",
    description: "Muddled fresh garden mint, juicy lime wedges, and unrefined brown sugar, topped with sparkling club soda and ice.",
    price: 380,
    category: "mocktails",
    tags: ["Classic", "Refreshing"]
  },
  {
    id: "m3",
    name: "Virgin Margarita",
    description: "Vibrant and tangy frozen lime-juice blend served in a glass with a perfectly salted or sugared rim.",
    price: 400,
    category: "mocktails",
    tags: ["Tangy", "Cold"]
  },
  {
    id: "m4",
    name: "Karachi Sunset Passion",
    description: "A visually gorgeous layered mocktail featuring sweet passionfruit puree, squeezed orange juice, and a splash of sweet grenadine.",
    price: 420,
    category: "mocktails",
    tags: ["Layered", "Sweet"]
  },

  // Coffee
  {
    id: "c1",
    name: "Classic Cappuccino",
    description: "Rich roasted double-shot espresso topped with a thick, velvety layer of foamy steamed milk, lightly dusted with fine cocoa powder.",
    price: 350,
    category: "coffee",
    tags: ["Hot", "Rich"]
  },
  {
    id: "c2",
    name: "Caramel Macchiato",
    description: "Smooth espresso combined with freshly steamed milk and vanilla syrup, marked with a heavy buttery caramel drizzle.",
    price: 420,
    category: "coffee",
    tags: ["Sweet", "Caffeine Hit"]
  },
  {
    id: "c3",
    name: "Iced Spanish Latte",
    description: "Chilled double-shot espresso blended with sweetened condensed milk and cold fresh whole milk over ice.",
    price: 440,
    category: "coffee",
    tags: ["Best Seller", "Chilled"]
  },

  // Snacks
  {
    id: "sn1",
    name: "Nutella Overload Waffle",
    description: "Freshly baked, crispy bubble waffle loaded with generous genuine Nutella spread, chocolate chips, and a scoop of vanilla ice cream.",
    price: 450,
    category: "snacks",
    tags: ["Sweet Tooth", "Best Seller"],
    popular: true
  },
  {
    id: "sn2",
    name: "Lotus Biscoff Crisp Waffle",
    description: "Golden warm waffle smothered in melted Lotus Biscoff cookie butter, topped with crunchy crushed Biscoff biscuit pieces.",
    price: 480,
    category: "snacks",
    tags: ["Sweet Tooth", "Trending"]
  },
  {
    id: "sn3",
    name: "Garlic Mayo Loaded Fries",
    description: "Thick crispy golden fries loaded with our signature garlic mayonnaise sauce, spicy jalapenos, and a splash of warm melted cheese sauce.",
    price: 380,
    category: "snacks",
    tags: ["Savory", "Late-Night Munchies"]
  },
  {
    id: "sn4",
    name: "Crunchy Mozzarella Sticks",
    description: "Stretchy hot mozzarella cheese sticks coated in seasoned breadcrumbs, fried golden, served with a zesty marinara dipping sauce.",
    price: 420,
    category: "snacks",
    tags: ["Cheesy", "Savory"]
  }
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Ahmed Raza",
    rating: 5,
    comment: "The Signature Blueberry Soda is absolutely legendary! It's so refreshing and has real fruit pulp. The late-night vibes in North Nazimabad are spectacular — we came in at 1:00 AM with friends, and the crowd was so lively and fun. Truly a social gem!",
    date: "July 12, 2026",
    drinkOrdered: "Signature Blueberry Soda"
  },
  {
    id: "r2",
    name: "Maria Khan",
    rating: 5,
    comment: "Soda Punch has the best Piña Colada in town, hands down. It's so rich and creamy without being overly sweet. Their drive-through option is incredibly convenient; we just order on WhatsApp and pull up to grab our cold drinks on hot Karachi nights!",
    date: "July 08, 2026",
    drinkOrdered: "Creamy Piña Colada"
  },
  {
    id: "r3",
    name: "Zainab Alvi",
    rating: 5,
    comment: "My absolute go-to place for midnight cravings in Karachi. The Nutella Overload waffle is heavenly, and pairing it with an Iced Spanish Latte is the perfect sweet combo. Affordable prices, energetic music, and friendly staff!",
    date: "June 29, 2026",
    drinkOrdered: "Nutella Overload Waffle & Iced Spanish Latte"
  },
  {
    id: "r4",
    name: "Bilal Shah",
    rating: 4,
    comment: "Quick delivery via Foodpanda, the drinks arrived ice-cold and well-packed! The Blue Lagoon slush is incredibly refreshing and didn't melt at all during transit. Love the late hours — 5 PM to 4 AM is perfect for Karachi's night owls.",
    date: "June 24, 2026",
    drinkOrdered: "Blue Lagoon Slush"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    url: "/src/assets/images/blueberry_soda_1784029325062.jpg",
    title: "Signature Blueberry Soda",
    category: "drinks"
  },
  {
    id: "g2",
    url: "/src/assets/images/pina_colada_1784029347907.jpg",
    title: "Velvety Piña Colada",
    category: "drinks"
  },
  {
    id: "g3",
    url: "/src/assets/images/soda_punch_hero_1784029308393.jpg",
    title: "The Late-Night Bar Counter",
    category: "vibe"
  },
  {
    id: "g4",
    url: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    title: "Vibrant Mint Mojito Prep",
    category: "drinks"
  },
  {
    id: "g5",
    url: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
    title: "Fresh Baked Nutella Waffle",
    category: "snacks"
  },
  {
    id: "g6",
    url: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
    title: "Hot and Crispy Loaded Fries",
    category: "snacks"
  },
  {
    id: "g7",
    url: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
    title: "Fresh Ingredients & Citrus Slices",
    category: "vibe"
  },
  {
    id: "g8",
    url: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=800&q=80",
    title: "Espresso Shots Brewing",
    category: "drinks"
  }
];
