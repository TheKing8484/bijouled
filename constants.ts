import { Product, ProductType, Category } from './types';

export const CATEGORIES: Category[] = [
  { name: 'Rings', image: 'https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_7374.png', filterValue: 'Rings' },
  { name: 'Necklaces', image: 'https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_8779.png', filterValue: 'Necklaces' },
  { name: 'Bracelets', image: 'https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_8926.png', filterValue: 'Bracelets' },
  { name: 'Earrings', image: 'https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_6974.png', filterValue: 'Earrings' },
];

export const PRODUCTS: Product[] = [
  // --- REAL SILVER PRODUCTS FROM CSV ---
  {
    id: "2851",
    name: "Circle Cuff Bangle",
    price: 659.00,
    type: ProductType.SILVER,
    category: "Bracelets",
    image: "https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_8926.png",
    additionalImages: ["https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_7294.png"],
    description: "STERLING SILVER CIRCLE CUFF BANGLE. Size of Bangle: 55mm x 45mm x2mm. Size of Circle Clasp: 30mm x 30mm",
    inStock: true
  },
  {
    id: "2857",
    name: "Freshwater Pearl Cuff Bangle",
    price: 749.00,
    type: ProductType.SILVER,
    category: "Bracelets",
    image: "https://www.bijouled.co.za/wp-content/uploads/2023/07/196.jpg",
    description: "STERLING SILVER FRESHWATER PEARL CUFF BANGLE. Diameter: 55mm x1.5mm. Size of Pearl: 12mm",
    inStock: true
  },
  {
    id: "2861",
    name: "Turquoise Gemstone Bracelet",
    price: 299.00,
    type: ProductType.SILVER,
    category: "Bracelets",
    image: "https://www.bijouled.co.za/wp-content/uploads/2023/07/267.jpg",
    description: "STERLING SILVER TURQUOISE BEADED GEMSTONE BRACELET. Length: 15cm + 3cm extender",
    inStock: true
  },
  {
    id: "3004",
    name: "Bee Studs",
    price: 179.00,
    type: ProductType.SILVER,
    category: "Earrings",
    image: "https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_8723.png",
    description: "STERLING SILVER BEE STUD EARRINGS. Size: 6mm x 9mm",
    inStock: true
  },
  {
    id: "3006",
    name: "Bird Stud",
    price: 179.00,
    type: ProductType.SILVER,
    category: "Earrings",
    image: "https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_6974.png",
    description: "STERLING SILVER BIRD STUD EARRINGS. Size: 8mm x 12mm",
    inStock: true
  },
  {
    id: "3016",
    name: "Twisted Teardrop Earrings",
    price: 199.00,
    type: ProductType.SILVER,
    category: "Earrings",
    image: "https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_7017.png",
    description: "STERLING SILVER MEDIUM TWISTED TEARDROP EARRINGS. 25mm",
    inStock: true
  },
  {
    id: "3195",
    name: "Labradorite Gemstone Necklace",
    price: 599.00,
    type: ProductType.SILVER,
    category: "Necklaces",
    image: "https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_8771.png",
    description: "STERLING SILVER GOLD PLATED LABRADORITE GEMSTONE NECKLACE. LENGTH: 38cm ADJUSTABLE TO 40cm",
    inStock: true
  },
  {
    id: "3213",
    name: "Oval Link Chain",
    price: 449.00,
    type: ProductType.SILVER,
    category: "Necklaces",
    image: "https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_8423.png",
    description: "STERLING SILVER GOLD PLATED OVAL LINK CHAIN. LENGTH: 40cm. Size Of Link: 3mm x 5mm",
    inStock: true
  },
  {
    id: "3357",
    name: "CZ Flower Ring",
    price: 359.00,
    type: ProductType.SILVER,
    category: "Rings",
    image: "https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_7455.png",
    description: "STERLING SILVER CUBIC ZIRCONIA FLOWER RING. A delicate and sparkling addition to any hand.",
    inStock: true
  },
  {
    id: "3377",
    name: "Marcasite Freshwater Pearl Ring",
    price: 829.00,
    type: ProductType.SILVER,
    category: "Rings",
    image: "https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_7364-1.png",
    description: "STERLING SILVER DOUBLE FLOWER MARCASITE AND FRESHWATER PEARL RING. Vintage inspired elegance.",
    inStock: true
  },
  {
    id: "3064",
    name: "Clear Swarovski Crystal Earrings",
    price: 849.00,
    type: ProductType.SILVER,
    category: "Earrings",
    image: "https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_9587.png",
    description: "STERLING SILVER CUSHION CUT CLEAR SWAROVSKI CRYSTAL EARRINGS. Size of Crystal: 12mm",
    inStock: true
  },
  {
    id: "3241",
    name: "Pink Opal Gemstone Necklace",
    price: 749.00,
    type: ProductType.SILVER,
    category: "Necklaces",
    image: "https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_8786.png",
    description: "STERLING SILVER GOLD PLATED WATER DROP PINK OPAL GEMSTONE NECKLACE. Length: 38cm adjustable to 40cm",
    inStock: true
  },
  {
    id: "3263",
    name: "Floating Freshwater Pearl Necklace",
    price: 489.00,
    type: ProductType.SILVER,
    category: "Necklaces",
    image: "https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_8832.png",
    description: "STERLING SILVER FLOATING FRESHWATER PEARL NECKLACE. LENGTH: 40cm",
    inStock: true
  },
  {
    id: "3401",
    name: "London Blue Topaz Ring",
    price: 869.00,
    type: ProductType.SILVER,
    category: "Rings",
    image: "https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_7371.png",
    description: "STERLING SILVER LONDON BLUE TOPAZ RING. Deep blue hues set in classic silver.",
    inStock: true
  },
  {
    id: "2891",
    name: "Black CZ Bracelet",
    price: 279.00,
    type: ProductType.SILVER,
    category: "Bracelets",
    image: "https://www.bijouled.co.za/wp-content/uploads/2023/07/IMG_7314.png",
    description: "STERLING SILVER BLACK CUBIC ZIRCONIA BRACELET. Length: 18cm + 2.5cm extender. Size of CZ: 5mm",
    inStock: true
  },

  // --- SYNTHETIC STEEL PRODUCTS (To maintain dual-brand strategy) ---
  {
    id: "ST-001",
    name: "Industrial Link Chain",
    price: 250.00,
    type: ProductType.STEEL,
    category: "Necklaces",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=800&auto=format&fit=crop",
    description: "Heavy duty stainless steel link chain. Waterproof, sweatproof, and built for the modern urbanite.",
    inStock: true
  },
  {
    id: "ST-002",
    name: "Hexagon Signet Ring",
    price: 180.00,
    type: ProductType.STEEL,
    category: "Rings",
    image: "https://images.unsplash.com/photo-1590548777894-3d9cfc289947?q=80&w=800&auto=format&fit=crop",
    description: "A modern take on the classic signet ring. Brushed stainless steel with a geometric hexagon face.",
    inStock: true
  },
  {
    id: "ST-003",
    name: "Minimalist Bar Cuff",
    price: 200.00,
    type: ProductType.STEEL,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop",
    description: "Sleek open cuff design. High polish stainless steel that catches the light. Adjustable fit.",
    inStock: true
  },
  {
    id: "ST-004",
    name: "Black Steel Hoops",
    price: 150.00,
    type: ProductType.STEEL,
    category: "Earrings",
    image: "https://images.unsplash.com/photo-1630019852942-e5e1237d6d1b?q=80&w=800&auto=format&fit=crop",
    description: "PVD coated black stainless steel hoop earrings. Hypoallergenic and edgy.",
    inStock: true
  },
  {
    id: "ST-005",
    name: "Box Chain Necklace",
    price: 190.00,
    type: ProductType.STEEL,
    category: "Necklaces",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=80&w=800&auto=format&fit=crop",
    description: "Classic 3mm box chain in surgical grade stainless steel. Wear it alone or with a pendant.",
    inStock: true
  },
  {
    id: "ST-006",
    name: "Stackable Band Set",
    price: 220.00,
    type: ProductType.STEEL,
    category: "Rings",
    image: "https://images.unsplash.com/photo-1622396347101-52591a53c30a?q=80&w=800&auto=format&fit=crop",
    description: "Set of 3 thin bands in silver, gold, and rose gold tones. PVD plated stainless steel.",
    inStock: true
  },
  {
    id: "ST-007",
    name: "Mesh Watch Strap Bracelet",
    price: 350.00,
    type: ProductType.STEEL,
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=800&auto=format&fit=crop",
    description: "Inspired by milanese watch straps. Flexible stainless steel mesh with a secure clasp.",
    inStock: true
  },
  {
    id: "ST-008",
    name: "Geometric Studs",
    price: 120.00,
    type: ProductType.STEEL,
    category: "Earrings",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop",
    description: "Triangle studs in brushed steel. Contemporary simplicity.",
    inStock: true
  }
];

export const NAV_LINKS = [
  { 
    name: 'Shop Silver', 
    href: '/shop/silver', 
    type: ProductType.SILVER,
    categories: ['Rings', 'Necklaces', 'Bracelets', 'Earrings']
  },
  { 
    name: 'Shop Steel', 
    href: '/shop/steel', 
    type: ProductType.STEEL,
    categories: ['Rings', 'Necklaces', 'Bracelets', 'Earrings']
  },
  { name: 'About', href: '/about', type: null },
  { name: 'Contact', href: '/contact', type: null },
];

export const TESTIMONIALS = [
  {
    id: 1,
    text: "Brilliant, excellent service!!! Benita is friendly and helpful.",
    author: "Marni Boshoff",
    theme: 'pink'
  },
  {
    id: 2,
    text: "I ordered some gorgeous jewellery yesterday for the first time online. The packaging was stunning and it made me feel really special.",
    author: "Aletta Denner",
    theme: 'pink'
  },
  {
    id: 3,
    text: "Best quality jewelry ever",
    author: "Yolinde Malan",
    theme: 'pink'
  }
];