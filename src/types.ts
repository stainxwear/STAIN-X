export interface SizeStock {
  S: number;
  M: number;
  L: number;
  XL: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: "hoodies" | "tees" | "pants" | "accessories" | "footwear";
  rating: number;
  sizes: ("S" | "M" | "L" | "XL")[];
  sizeStock: SizeStock;
  hoverColor: string;
  colorName: string;
  description: string;
  fabricInfo: string;
  gsm: number;
  features: string[];
  limited: boolean;
  bestSeller: boolean;
  dropName: string;
  sku: string;
  // SVG Graphic Style properties to render top-tier realistic vector apparel on-the-fly
  svgGraphicType: "hoodie" | "tee" | "cargo" | "balaclava" | "boots";
  svgPrimaryColor: string;
  svgGraphicStyle: "distressed" | "chrome" | "heavy-cyber" | "acid-wash" | "reflective";
  customPrintText: string;
  printGraphicColor: string;
}

export interface CartItem {
  product: Product;
  size: "S" | "M" | "L" | "XL";
  quantity: number;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  verified: boolean;
  location: string;
  date: string;
  categoryPurchased: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  subtitle: string;
  quote: string;
  locationState: string;
  releaseTag: string;
  svgApparelRef: "hoodie" | "tee" | "cargo" | "balaclava";
  apparelDescription: string;
}

export interface Order {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  date: string;
  status: "Processing" | "In Transit" | "Delivered";
}
