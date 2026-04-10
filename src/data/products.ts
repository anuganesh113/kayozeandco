import navySuit from "@/assets/products/navy-suit.jpg";
import blackTuxedo from "@/assets/products/black-tuxedo.jpg";
import charcoalSuit from "@/assets/products/charcoal-suit.jpg";
import beigeBlazer from "@/assets/products/beige-blazer.jpg";
import graySuit from "@/assets/products/gray-suit.jpg";
import blueSuit from "@/assets/products/blue-suit.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  occasion: string;
  rating: number;
  reviews: number;
  sizes: string[];
  colors: string[];
  fabric: string;
  fit: string;
  badge?: string;
  inStock: boolean;
  description: string;
  included: string[];
  careInstructions: string[];
}

export const products: Product[] = [
  {
    id: "navy-slim-3piece",
    name: "Navy Slim Fit 3-Piece Suit",
    price: 24999,
    originalPrice: 32999,
    image: navySuit,
    images: [navySuit, navySuit, navySuit],
    category: "Business Suits",
    occasion: "Business",
    rating: 4.8,
    reviews: 124,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Navy", "Dark Blue"],
    fabric: "Premium Italian Wool Blend",
    fit: "Slim Fit",
    badge: "Best Seller",
    inStock: true,
    description: "Elevate your professional wardrobe with this impeccably tailored Navy Slim Fit 3-Piece Suit. Crafted from premium Italian wool blend fabric, this suit offers a modern silhouette with timeless elegance. Perfect for business meetings, formal events, and power dressing.",
    included: ["Blazer", "Vest", "Trousers"],
    careInstructions: ["Dry clean only", "Store on padded hangers", "Steam to remove wrinkles"],
  },
  {
    id: "black-wedding-tuxedo",
    name: "Black Wedding Tuxedo",
    price: 34999,
    originalPrice: 44999,
    image: blackTuxedo,
    images: [blackTuxedo, blackTuxedo, blackTuxedo],
    category: "Tuxedos",
    occasion: "Wedding",
    rating: 4.9,
    reviews: 89,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    fabric: "Super 150s Merino Wool",
    fit: "Classic Fit",
    badge: "Premium",
    inStock: true,
    description: "Make your special day unforgettable with our Black Wedding Tuxedo. Featuring satin peak lapels, covered buttons, and a luxurious Super 150s Merino Wool construction. This tuxedo exudes sophistication and timeless style.",
    included: ["Tuxedo Jacket", "Formal Trousers", "Bow Tie", "Pocket Square"],
    careInstructions: ["Professional dry clean", "Store in garment bag", "Press with cloth barrier"],
  },
  {
    id: "charcoal-business",
    name: "Charcoal Business Suit",
    price: 22999,
    image: charcoalSuit,
    images: [charcoalSuit, charcoalSuit, charcoalSuit],
    category: "Business Suits",
    occasion: "Business",
    rating: 4.7,
    reviews: 156,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Charcoal", "Dark Gray"],
    fabric: "Tropical Wool",
    fit: "Regular Fit",
    badge: "New",
    inStock: true,
    description: "A versatile charcoal business suit that transitions seamlessly from boardroom to dinner. The tropical wool fabric ensures year-round comfort while maintaining a sharp, professional appearance.",
    included: ["Blazer", "Trousers"],
    careInstructions: ["Dry clean recommended", "Iron on medium heat", "Hang after each wear"],
  },
  {
    id: "beige-formal-blazer",
    name: "Beige Formal Blazer Set",
    price: 18999,
    originalPrice: 24999,
    image: beigeBlazer,
    images: [beigeBlazer, beigeBlazer, beigeBlazer],
    category: "Blazers",
    occasion: "Party",
    rating: 4.6,
    reviews: 78,
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Beige", "Sand"],
    fabric: "Linen Blend",
    fit: "Relaxed Fit",
    inStock: true,
    description: "A refined beige blazer set perfect for summer events, garden parties, and semi-formal occasions. The linen blend fabric offers breathability and a naturally elegant drape.",
    included: ["Blazer", "Matching Trousers"],
    careInstructions: ["Dry clean or hand wash", "Air dry", "Light steam pressing"],
  },
  {
    id: "gray-party-suit",
    name: "Classic Gray Party Suit",
    price: 21999,
    image: graySuit,
    images: [graySuit, graySuit, graySuit],
    category: "Party Wear",
    occasion: "Party",
    rating: 4.5,
    reviews: 92,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Light Gray", "Silver"],
    fabric: "Polyester-Viscose Blend",
    fit: "Slim Fit",
    badge: "Trending",
    inStock: true,
    description: "Stand out at any celebration with this Classic Gray Party Suit. Its modern slim fit and premium polyester-viscose blend deliver both comfort and style for parties, receptions, and festive events.",
    included: ["Blazer", "Vest", "Trousers"],
    careInstructions: ["Dry clean only", "Store flat or on hanger", "Avoid direct sunlight"],
  },
  {
    id: "royal-blue-premium",
    name: "Royal Blue Premium Suit",
    price: 28999,
    originalPrice: 36999,
    image: blueSuit,
    images: [blueSuit, blueSuit, blueSuit],
    category: "Formal Wear",
    occasion: "Formal",
    rating: 4.8,
    reviews: 67,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Royal Blue"],
    fabric: "Cashmere Wool Blend",
    fit: "Tailored Fit",
    badge: "Limited Edition",
    inStock: true,
    description: "A statement piece in royal blue, this premium suit is crafted from cashmere wool blend for unparalleled luxury. The tailored fit flatters every frame, making it perfect for high-profile events and celebrations.",
    included: ["Blazer", "Trousers", "Pocket Square"],
    careInstructions: ["Professional dry clean only", "Store in garment bag", "Use cedar hangers"],
  },
];

export const categories = [
  { name: "Wedding Suits", slug: "wedding-suits" },
  { name: "Business Suits", slug: "business-suits" },
  { name: "Party Wear", slug: "party-wear" },
  { name: "Tuxedos", slug: "tuxedos" },
  { name: "Blazers", slug: "blazers" },
  { name: "Formal Wear", slug: "formal-wear" },
];
