export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;        // base price per unit (1 pc)
  originalPrice: number;
  image: string;
  images: string[];
  rating: number;
  ratingCount?: number;
  quantity: number;     // default MOQ
  sizes: string[];
  materials: string[];
  description: string;
  savings?: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Storage Container with Lid',
    category: 'Rectangle Container',
    price: 3,
    originalPrice: 5,
    image: '/box.png',
    images: ['/box.png', '/box.png'],
    rating: 5,
    ratingCount: 128,
    quantity: 100,
    sizes: ['500ml', '650ml', '750ml', '1000ml', '1250ml'],
    materials: ['Plastic', 'PP Grade', 'BPA Free'],
    description: 'High-quality microwave-safe black rectangle container with transparent lid. Perfect for food delivery, meal prep, and restaurant use.',
    savings: 2,
  },
  {
    id: 2,
    name: 'Kraft Paper Carry Bags',
    category: 'Bags',
    price: 5,
    originalPrice: 7,
    image: '/box-2.png',
    images: ['/box-2.png', '/box-2.png'],
    rating: 4,
    ratingCount: 85,
    quantity: 100,
    sizes: ['Small', 'Medium', 'Large', 'XL'],
    materials: ['Kraft Paper', 'Recycled Paper', 'Premium Kraft'],
    description: 'Eco-friendly kraft paper carry bags with twisted rope handles. Ideal for retail packaging, bakery, and food businesses.',
  },
  {
    id: 3,
    name: 'Corrugated Cake Box',
    category: 'Boxes',
    price: 4,
    originalPrice: 6,
    image: '/box-2.png',
    images: ['/box-2.png', '/box-2.png'],
    rating: 5,
    ratingCount: 240,
    quantity: 100,
    sizes: ['6 inch', '8 inch', '10 inch', '12 inch', '14 inch'],
    materials: ['Corrugated Board', 'Cardboard', 'Premium Kraft'],
    description: 'Sturdy corrugated cake boxes with clear window lid. Perfect for bakeries, sweet shops, and home bakers.',
  },
  {
    id: 4,
    name: 'Salad Packaging Bowl',
    category: 'Containers',
    price: 2,
    originalPrice: 3,
    image: '/box.png',
    images: ['/box.png', '/box.png'],
    rating: 4,
    ratingCount: 62,
    quantity: 100,
    sizes: ['300ml', '500ml', '750ml', '1000ml'],
    materials: ['PET Plastic', 'PP Plastic', 'Biodegradable'],
    description: 'Clear transparent salad bowls with secure lids. Great for salad bars, juice counters, and restaurant take-away.',
  },
  {
    id: 5,
    name: 'Custom Product Labels',
    category: 'Labels',
    price: 4,
    originalPrice: 6,
    image: '/box.png',
    images: ['/box.png', '/box.png'],
    rating: 5,
    ratingCount: 320,
    quantity: 200,
    sizes: ['Small', 'Medium', 'Large', 'Custom'],
    materials: ['Paper', 'Vinyl', 'Waterproof Vinyl', 'Foil'],
    description: 'Premium custom-printed product labels for your brand. Available in multiple sizes and finishes.',
  },
  {
    id: 6,
    name: 'Premium Gift Box Set',
    category: 'Custom',
    price: 9,
    originalPrice: 12,
    image: '/box.png',
    images: ['/box.png', '/box.png'],
    rating: 5,
    ratingCount: 45,
    quantity: 50,
    sizes: ['Small', 'Medium', 'Large', 'XL'],
    materials: ['Rigid Board', 'Kraft', 'Glossy Lamination'],
    description: 'Luxury gift box sets with magnetic closure. Perfect for premium gifting, corporate hampers, and festive packaging.',
  },
  {
    id: 7,
    name: 'White Mailer Boxes',
    category: 'Boxes',
    price: 3,
    originalPrice: 5,
    image: '/box.png',
    images: ['/box.png', '/box.png'],
    rating: 4,
    ratingCount: 188,
    quantity: 100,
    sizes: ['Small', 'Medium', 'Large', 'XL', 'XXL'],
    materials: ['Corrugated', 'Cardboard', 'Kraft'],
    description: 'Self-seal white mailer boxes for e-commerce and retail shipping. Tamper-proof with easy assembly.',
  },
  {
    id: 8,
    name: 'Food Tray (Boat Style)',
    category: 'Trays',
    price: 2,
    originalPrice: 3,
    image: '/box.png',
    images: ['/box.png', '/box.png'],
    rating: 5,
    ratingCount: 200,
    quantity: 100,
    sizes: ['Small', 'Medium', 'Large'],
    materials: ['Kraft Paper', 'Sugarcane Bagasse', 'Cardboard'],
    description: 'Eco-friendly boat-style food trays for street food, snacks, and fast food. Grease-resistant coating.',
  },
];

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}
