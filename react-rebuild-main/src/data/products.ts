import { Product, Review } from "@/types";

export const PRODUCTS: Product[] = [
  { 
    id: 1, 
    name: "The Crystal Classic Mini – Blue Mosaic Beaded Bag", 
    price: 4500, 
    category: "CRYSTAL", 
    image: "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156691/20_in7hh9.png",
    images: [
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156691/20_in7hh9.png",
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764160790/1_uqxdec.jpg",
    ],
    rating: 5,
    description: "Experience elegance with our Blue Crystal Mosaic Beaded Shoulder Bag, a fully handmade luxury bead bag crafted with high-shine crystal beads. Featuring a stunning mosaic pattern in icy blue, silver, and deep navy tones, this bag brings together premium craftsmanship, durable bead weaving, and eye-catching sparkle.",
    dimensions: "Body 18cm x 12cm x 6cm · Strap drop 58cm",
    features: [
      "Handwoven crystal-bead mosaic with floral center medallion", 
      "Thick crystal-beaded shoulder strap for comfort and support", 
      "Glossy high-shine finish ideal for parties, weddings, and daily luxe looks"
    ]
  },
  { 
    id: 2, 
    name: "The Crystal Classic Mini – Red Matrix Beaded Bag", 
    price: 3000, 
    category: "ACRYLIC", 
    image: "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156675/11_rvh2dw.png", 
    images: [
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156675/11_rvh2dw.png",
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764422349/10_bdv8nn.jpg"
    ],
    rating: 5,
    description: "Turn heads with our Red Matrix Crystal Beaded Shoulder Bag — a fully handmade luxury piece crafted with premium high-shine black and red beads. Featuring a bold geometric matrix pattern, this bag blends artistic detail, durable bead weaving, and a striking modern aesthetic perfect for parties, events, or everyday statement style.",
    dimensions: "Body 18cm x 12cm x 6cm · Strap drop 58cm",
    features: [
      "Handwoven crystal-bead matrix pattern with premium glossy finish",
      "Sturdy beaded shoulder strap designed for comfort and long wear",
      "Bold red-and-black colorway ideal for fashion statements, gifting, and luxury styling"
    ]
  },
  { 
    id: 3, 
    name: "Heirloom Bloom Gajra Bracelet", 
    price: 800, 
    category: "JEWELRY", 
    image: "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156678/3_amqx21.png", 
    images: [
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156678/3_amqx21.png",
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764422369/WhatsApp_Image_2025-11-09_at_7.52.08_PM_1_lwvmlg.jpg"
    ],
    rating: 5,
    description: "An exquisite set of hand-beaded bangles featuring luxurious white pearls interwoven with delicate golden crystal accents. Designed in the traditional Gajra style, this piece brings a timeless, opulent touch perfect for wedding celebrations and special festive occasions.",
    dimensions: "Body 18cm x 12cm x 6cm · Strap drop 58cm",
    features: [
      "Hand-knotted white pearl clusters for a soft, full look",
      "Durable golden crystal base for light reflection",
      "Traditional Gajra floral accent design"
    ]
  },
  { 
    id: 4, 
    name: "Classic Beaded Jewelry Box", 
    price: 5000, 
    category: "JEWELRY BOX", 
    image: "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156676/10_tskf6w.png", 
    images: [
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156676/10_tskf6w.png",
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764422351/10_hvgfjf.jpg"
    ],
    rating: 5,
    description: "A sophisticated, handcrafted jewelry box perfect for storing treasured pieces. The box is entirely covered in clear and white pearl-like beads, arranged in a uniform, textured pattern. It features a hinged lid, a beaded loop handle, and a small pearl-like button closure for an elegant, secure finish.",
    dimensions: "Body 18cm x 12cm x 6cm · Strap drop 58cm",
    features: [
      "Hand-beaded exterior with pearl-like accents",
      "Structured rectangular shape with hinged lid",
      "Secure pearl-like button and loop closure",
      "Spacious interior for various jewelry items"
    ]
  },
  { 
    id: 5, 
    name: "Sapphire Mini Beaded Handbag", 
    price: 3500, 
    category: "CRYSTAL", 
    image: "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156692/23_ggn5l4.png", 
    images: ["https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156692/23_ggn5l4.png"],
    rating: 5,
    description: "An elegant mini handbag crafted entirely from lustrous sapphire-blue crystal beads. It features a structured, classic silhouette with a contrasting black beaded top handle and a detachable, matching blue beaded crossbody strap.",
    dimensions: "Body 18cm x 12cm x 6cm · Strap drop 58cm",
    features: [
      "Fully hand-beaded with faceted sapphire-blue crystal beads",
      "Contrasting black beaded top handle",
      "Detachable and adjustable blue beaded crossbody strap",
      "Structured, miniature design perfect for essentials"
    ]
  },
  { 
    id: 6, 
    name: "Blush Crystal Mini Satchel", 
    price: 4000, 
    category: "CRYSTAL", 
    image: "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156691/21_tt77ui.png", 
    images: [
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156691/21_tt77ui.png",
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764422361/14_seduoo.jpg"
    ],
    rating: 5,
    description: "An exquisite mini satchel handbag completely covered in soft, blush-toned crystal or glass beads. This structured piece features a flap-over closure with a central clasp and a matching, comfortable beaded top handle.",
    dimensions: "Body 18cm x 12cm x 6cm · Strap drop 58cm",
    features: [
      "Fully hand-beaded with delicate blush/nude crystal beads",
      "Structured silhouette with a secure flap-over closure",
      "Matching beaded top handle",
      "Miniature size perfect for essential items"
    ]
  },
  { 
    id: 7, 
    name: "Ivory Pearl Mini Bag", 
    price: 3500, 
    category: "PEARL", 
    image: "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156692/22_bbxsw5.png", 
    images: ["https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156692/22_bbxsw5.png"],
    rating: 5,
    description: "An exquisite miniature handbag crafted from numerous ivory or white pearl-like beads. This structured bag features a delicate, matching beaded top handle and an elegant, detachable golden metal chain strap for versatile wear.",
    dimensions: "Body 18cm x 12cm x 6cm · Strap drop 58cm",
    features: [
      "Fully hand-beaded with ivory/white pearl-like beads",
      "Beaded top handle for hand carry",
      "Detachable, elegant golden metal chain shoulder/crossbody strap",
      "Classic, structured mini-square silhouette"
    ]
  },
  { 
    id: 8, 
    name: "Ruby Crystal Lip Clutch", 
    price: 3500, 
    category: "CRYSTAL", 
    image: "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156689/16_c0ukrj.png", 
    images: [
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156689/16_c0ukrj.png",
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764421128/5_klfxnm.jpg"
    ],
    rating: 5,
    description: "A stunning, conversation-starting clutch intricately crafted in the shape of lips, covered completely in deep ruby-red faceted crystal beads. The vibrant color and high shine make it a perfect accessory for evening events or parties.",
    dimensions: "Body 18cm x 12cm x 6cm · Strap drop 58cm",
    features: [
      "Unique lip-shaped clutch design",
      "Fully hand-beaded with high-shine ruby-red crystals",
      "Detachable golden metal chain strap",
      "Magnetic or zipper closure"
    ]
  },
  { 
    id: 9, 
    name: "Peach Sparkle Mini Handbag", 
    price: 2000, 
    category: "CRYSTAL", 
    image: "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156689/13_m4wjcw.png", 
    images: ["https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156689/13_m4wjcw.png"],
    rating: 5,
    description: "An enchanting mini top-handle bag crafted from transparent, peach-hued crystal or glass beads. This structured, square-shaped bag features a matching beaded arch handle and is complemented by a delicate golden chain strap.",
    dimensions: "Body 18cm x 12cm x 6cm · Strap drop 58cm",
    features: [
      "Fully hand-beaded with faceted peach/nude crystals",
      "Structured mini-square silhouette",
      "Matching beaded top handle",
      "Detachable golden metal chain strap for versatility"
    ]
  },
  { 
    id: 10, 
    name: "Midnight Sparkle Flap Bag", 
    price: 2500, 
    category: "ACRYLIC", 
    image: "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156689/7_sncqh2.png", 
    images: [
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156689/7_sncqh2.png",
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764422361/13_ncmjsm.jpg",
    ],
    rating: 5,
    description: "A sophisticated mini flap bag crafted from dark, black faceted crystal beads, offering a subtle, luxurious shimmer. It features a structured envelope silhouette with a secure front flap and is accented with a contrasting golden metal chain strap.",
    dimensions: "Body 18cm x 12cm x 6cm · Strap drop 58cm",
    features: [
      "Fully hand-beaded with faceted black crystal beads",
      "Classic flap-bag silhouette",
      "Elegant golden metal chain strap",
      "Structured, compact design for essentials"
    ]
  },
  { 
    id: 11, 
    name: "Black Obsidian Drawstring Potli Bag", 
    price: 2500, 
    category: "CRYSTAL", 
    image: "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156686/19_c6ycdj.png", 
    images: [
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156686/19_c6ycdj.png",
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764421119/2_xasaqn.jpg"
    ],
    rating: 5,
    description: "A dramatic and intricate potli-style bag featuring a soft silhouette and a diamond-patterned overlay of glossy black crystal beads. The bag is finished with long, delicate beaded shoulder straps that double as a secure drawstring closure.",
    dimensions: "Body 18cm x 12cm x 6cm · Strap drop 58cm",
    features: [
      "Flexible, potli (pouch) style silhouette",
      "Hand-beaded with faceted black obsidian-like crystals",
      "Dual beaded straps serving as shoulder strap and drawstring closure",
      "Unique diamond-weave pattern on the exterior"
    ]
  },
  { 
    id: 12, 
    name: "Watermelon Slice Mini Bag", 
    price: 2000, 
    category: "ACRYLIC", 
    image: "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156685/15_n9rq4o.png", 
    images: [
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764156685/15_n9rq4o.png",
      "https://res.cloudinary.com/dvyyqfbyq/image/upload/v1764421129/6_tcyzsn.jpg"
    ],
    rating: 5,
    description: "A whimsical and eye-catching mini bag designed in the playful shape and colors of a watermelon slice. It features bright red beads for the flesh, black beads for the seeds, and vibrant green beads for the rind and arched top handle.",
    dimensions: "Body 18cm x 12cm x 6cm · Strap drop 58cm",
    features: [
      "Hand-beaded with vibrant red, green, and black acrylic beads",
      "Novelty watermelon slice shape",
      "Beaded green top handle",
      "Detachable golden metal chain shoulder strap"
    ]
  },
];

export const REVIEWS_BASE: Review[] = [
  { id: 1, user: "Habiba.", text: "The packing and quality of the bag is so good...😍 I really love it... Thank uh BT...❤️ 100% recommended ❤️", stars: 5 },
  { id: 2, user: "Ayat.", text: "This looks incredibly well made. You must have spent so much time on this...it really shows❤️", stars: 5 },
  { id: 3, user: "Esha.", text: "Pretty cute. Pictures Mai itna payara nhi jitna real Mai haseen hai❤️❤️", stars: 5 },
  { id: 4, user: "Sawera.", text: "Thank you so much ❤️. Mujhay bag bohat Pasand Aya or Ghar walo KO bhi bohat Pasand Aya", stars: 5 },
  { id: 5, user: "Maryam.", text: "You design this bag as I demanded thank you so much for this 100% recommended.", stars: 5 },
  { id: 6, user: "Aniqa.", text: "I received my bag and ya mairi expectation say ziada Acha Nikla", stars: 5 },
  { id: 7, user: "Dua.", text: "The quality is so good thanks", stars: 5 },
  { id: 8, user: "Musfira.", text: "Thank you so much I'm happy bohat Achi quality hai literally I love this .", stars: 5 },
  { id: 9, user: "Maryam.", text: "I received the gajra bracelet it's amazing .", stars: 5 },
];

export const CATEGORIES = ['All', 'CRYSTAL', 'ACRYLIC', 'PEARL', 'JEWELRY', 'JEWELRY BOX'];
