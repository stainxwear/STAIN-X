import { Product, Review, LookbookItem } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "stx-01-cyber-hoodie",
    name: "01 CYBER-GLOW WEIGHT HOODIE",
    price: 185,
    originalPrice: 245,
    category: "hoodies",
    rating: 4.9,
    sizes: ["S", "M", "L", "XL"],
    sizeStock: { S: 3, M: 0, L: 8, XL: 2 }, // M is sold out for urgency effect!
    hoverColor: "hover:border-purple-500",
    colorName: "Pitch Black & Cyber Violet",
    description: "Constructed from ultra-double combed French Terry cotton. This hoodie features an aggressive drop-shoulder boxy fit pattern engineered to sit perfectly cropped at the waist. Reinforced with distress details and custom hand-screenprinted fluorescent cyber branding designed to catch UV light in underground settings.",
    fabricInfo: "100% Combed French Terry Cotton / Ribbed Side Paneling",
    gsm: 520,
    features: [
      "Aggressive heavyweight boxy fit",
      "Glow-in-the-dark print signatures",
      "Hand-finished micro-distress edge wear",
      "Extended double-nested cyber hood (no drawstrings)"
    ],
    limited: true,
    bestSeller: true,
    dropName: "DROP_001_KINETIC",
    sku: "STX-HD-520-BLK",
    svgGraphicType: "hoodie",
    svgPrimaryColor: "#111111",
    svgGraphicStyle: "heavy-cyber",
    customPrintText: "LEAVE A MARK",
    printGraphicColor: "#c084fc" // Vivid Purple Glow
  },
  {
    id: "stx-02-rebellion-tee",
    name: "REBELLION ACID-WASH DISTRESSED TEE",
    price: 85,
    originalPrice: 110,
    category: "tees",
    rating: 4.8,
    sizes: ["S", "M", "L", "XL"],
    sizeStock: { S: 5, M: 8, L: 4, XL: 0 }, // XL sold out
    hoverColor: "hover:border-zinc-400",
    colorName: "Acid Mineral Gray",
    description: "The Rebellion heavyweight luxury tee undergo a triple volcanic enzyme wash sequence resulting in a completely unique distressed mineral wash spectrum. Detailed with raw laser-cut hem lines and our metallic screenprinted Chrome Rebel centerpiece motif.",
    fabricInfo: "Singles Slub Luxury Cotton with Enzyme Distress Finish",
    gsm: 310,
    features: [
      "Ultra-thick luxury rib neck frame (1.5 inch)",
      "Silver metallic high-build direct silkscreen front graphic",
      "Signature distressed wash treatment",
      "Laser sealed cuffs for standard tech look"
    ],
    limited: false,
    bestSeller: true,
    dropName: "DROP_001_KINETIC",
    sku: "STX-TE-310-MRL",
    svgGraphicType: "tee",
    svgPrimaryColor: "#222223",
    svgGraphicStyle: "acid-wash",
    customPrintText: "STAIN-X REBEL",
    printGraphicColor: "#e5e7eb" // Chrome silver
  },
  {
    id: "stx-03-modular-cargo",
    name: "STRIKER MODULAR TACTICAL CARGO",
    price: 215,
    category: "pants",
    rating: 5.0,
    sizes: ["S", "M", "L", "XL"],
    sizeStock: { S: 2, M: 3, L: 5, XL: 2 },
    hoverColor: "hover:border-sky-500",
    colorName: "Stealth Slate Black",
    description: "A pinnacle piece pairing standard techwear utility and underground luxury. Made with military-grade ballistic nylon weave and hydrophobic coating. Equipped with 6 multi-tier dynamic strap compartments, quick-release Cobra-inspired alloys, and optional flare zip extensions.",
    fabricInfo: "Ballistic Ripstop Nylon & Heavy-Duty Elastane Canvas",
    gsm: 410,
    features: [
      "Water-repellent nanotech shielding",
      "Alloy tactical hardware with quick-release toggles",
      "Multi-stage adjustable strap tension configurations",
      "Zip-to-fit utility flare calf adjustment"
    ],
    limited: true,
    bestSeller: false,
    dropName: "DROP_002_STEALTH",
    sku: "STX-PT-410-STH",
    svgGraphicType: "cargo",
    svgPrimaryColor: "#151515",
    svgGraphicStyle: "chrome",
    customPrintText: "[STX-12-N]",
    printGraphicColor: "#38bdf8" // Tactical Blue Glow
  },
  {
    id: "stx-04-thermal-balaclava",
    name: "GRAVITY THERMAL CYBER BALACLAVA",
    price: 65,
    originalPrice: 85,
    category: "accessories",
    rating: 4.7,
    sizes: ["S", "M", "L", "XL"],
    sizeStock: { S: 1, M: 2, L: 0, XL: 0 }, // Very low stock!
    hoverColor: "hover:border-red-500",
    colorName: "Obsidian Silver Thread",
    description: "The ultimate cold weather statement piece. Fully knit with breathable mesh panel configurations on the nose support alongside silver-reflective thermal weave graphics along the temporal lobes. Highly tactical and uncompromising design.",
    fabricInfo: "Merino Wool Blend & Silver Elasticised Tech Thread",
    gsm: 280,
    features: [
      "Ultra-stretch dynamic anatomical fit",
      "Anti-fog structural mesh weave zone",
      "Highly reflective silver embroidery emblem",
      "Secure utility flatlock reinforced seam lines"
    ],
    limited: true,
    bestSeller: false,
    dropName: "DROP_002_STEALTH",
    sku: "STX-AC-280-OBS",
    svgGraphicType: "balaclava",
    svgPrimaryColor: "#0d0d0d",
    svgGraphicStyle: "reflective",
    customPrintText: "MARKED",
    printGraphicColor: "#ef4444" // Tactical Red Accent
  },
  {
    id: "stx-05-matrix-boots",
    name: "MATRIX COMBAT CHROME HEAVY BOOTS",
    price: 340,
    category: "footwear",
    rating: 4.9,
    sizes: ["S", "M", "L", "XL"], // Translates to US Sizes in UI
    sizeStock: { S: 4, M: 2, L: 3, XL: 1 },
    hoverColor: "hover:border-zinc-300",
    colorName: "Polished Chrome & Black",
    description: "Sculpted cyber boots designed for premium high-society streets. Features heavy stacked Vibram-style rubber lug soles, steel-cap reinforcement with a brilliant chrome sheen, tactical speed-lacing hooks, and rear metallic laser-engraved shield plates.",
    fabricInfo: "Genuine Full-Grain Box Calf Leather & Polished Stainless Steel hardware",
    gsm: 1200, // Heavyweight!
    features: [
      "Full-grain waterbed leather build",
      "Custom machine polished steel alloy defensive toe plate",
      "High impact absorbing internal cell core",
      "Dual rear industrial zipper entrances"
    ],
    limited: true,
    bestSeller: true,
    dropName: "DROP_001_KINETIC",
    sku: "STX-BT-1200-CHRM",
    svgGraphicType: "boots",
    svgPrimaryColor: "#1d1d1f",
    svgGraphicStyle: "chrome",
    customPrintText: "X-SOLE",
    printGraphicColor: "#f4f4f5" // Chrome
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-01",
    name: "TARIQ M.",
    rating: 5,
    comment: "The French Terry weight is insane. Heavy enough to shield you from absolute frost but sits perfectly cropped. Truly premium Gen Z shape. Already ordered the Matrix Boots.",
    verified: true,
    location: "LONDON, UK",
    date: "14 DAYS AGO",
    categoryPurchased: "Hoodies"
  },
  {
    id: "rev-02",
    name: "ELIXA K.",
    rating: 5,
    comment: "The tactical cargos fit exactly like high-end runway pieces. cobran hardware feels incredible and super clicky. This brand is definitely the next Alyx or Corteiz.",
    verified: true,
    location: "SEOUL, KR",
    date: "1 MONTH AGO",
    categoryPurchased: "Pants"
  },
  {
    id: "rev-03",
    name: "MARCUS Z.",
    rating: 4.8,
    comment: "Stitching and industrial finish is beautiful. Highly durable and definitely left a mark during fashion week. Love the subtle chrome details. Shipping took 3 days.",
    verified: true,
    location: "NEW YORK, USA",
    date: "3 WEEKS AGO",
    categoryPurchased: "Tees"
  }
];

export const LOOKBOOK_ENTRIES: LookbookItem[] = [
  {
    id: "look-01",
    title: "UNDERGROUND KINETIC SIGNS",
    subtitle: "VOL. I / SCENE IV",
    quote: "rebellion is the ultimate luxury of the silent observer. we leave a mark when society expects us to fade.",
    locationState: "DARK METROPOLIS SUBWAY STATION",
    releaseTag: "RELEASE 01 // DROP 001",
    svgApparelRef: "hoodie",
    apparelDescription: "Heavy-Glow French Terry Hoodie paired with heavy chain accessories."
  },
  {
    id: "look-02",
    title: "STEALTH TACTILE ARMOR",
    subtitle: "VOL. II / DEPLOY 03",
    quote: "function demands form, form breeds authority. we construct physical defense shields for mental wanderers.",
    locationState: "OBSIDIAN DESTRUCTIVE BRUTALIST ARCHITECTURE",
    releaseTag: "EXCLUSIVE TECHWEAR SERIES",
    svgApparelRef: "cargo",
    apparelDescription: "Striker Modular Tactical Cargo Pants paired with structural cyber boots."
  },
  {
    id: "look-03",
    title: "MASKED STATE INTENTIONS",
    subtitle: "VOL. I / SCENE II",
    quote: "to be hidden is to be absolute. the face mask is the filter of truth inside a toxic environment.",
    locationState: "NEON ALLEYWAYS INSIDE NIGHT CITY",
    releaseTag: "RELEASE 02 // ACCESSORIES",
    svgApparelRef: "balaclava",
    apparelDescription: "Gravity Thermal Balaclava with silver thermal weaves."
  }
];
