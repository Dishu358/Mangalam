import { Product, Category } from '@/types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Heavy Duty Tarpaulins',
    slug: 'heavy-duty',
    image: '/products/heavy-duty-tarp.png',
    productCount: 24,
  },
  {
    id: '2',
    name: 'Waterproof Covers',
    slug: 'waterproof',
    image: '/products/waterproof-cover.png',
    productCount: 18,
  },
  {
    id: '3',
    name: 'Agricultural Tarps',
    slug: 'agricultural',
    image: '/products/agricultural-cover.png',
    productCount: 15,
  },
  {
    id: '4',
    name: 'Industrial Covers',
    slug: 'industrial',
    image: '/products/industrial-cover.png',
    productCount: 21,
  },
  {
    id: '5',
    name: 'Truck Covers',
    slug: 'truck',
    image: '/products/truck-cover.png',
    productCount: 12,
  },
  {
    id: '6',
    name: 'Custom Solutions',
    slug: 'custom',
    image: '/products/clear-tarp.png',
    productCount: 8,
  },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Ultra Heavy Duty PE Tarpaulin',
    description: 'Professional grade polyethylene tarpaulin designed for extreme weather conditions. Features reinforced corners and rust-resistant grommets every 3 feet for secure tie-down.',
    price: 2499,
    originalPrice: 3499,
    category: 'heavy-duty',
    images: [
      '/products/heavy-duty-tarp.png',
      '/products/heavy-duty-tarp.png',
    ],
    specifications: {
      material: 'High-Density Polyethylene (HDPE)',
      thickness: '200 GSM',
      weight: '4.5 kg',
      waterproof: true,
      uvResistant: true,
      sizes: ['10x12 ft', '12x15 ft', '15x20 ft', '20x30 ft', '30x40 ft'],
    },
    stock: 150,
    rating: 4.8,
    reviews: 234,
    featured: true,
    bestSeller: true,
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Premium PVC Waterproof Cover',
    description: 'Industrial-grade PVC tarpaulin with superior waterproofing. Ideal for covering machinery, vehicles, and outdoor storage areas.',
    price: 3999,
    originalPrice: 4999,
    category: 'waterproof',
    images: [
      '/products/waterproof-cover.png',
    ],
    specifications: {
      material: 'PVC Coated Polyester',
      thickness: '550 GSM',
      weight: '8.2 kg',
      waterproof: true,
      uvResistant: true,
      sizes: ['8x10 ft', '10x12 ft', '12x16 ft', '16x20 ft'],
    },
    stock: 85,
    rating: 4.9,
    reviews: 189,
    featured: true,
    bestSeller: true,
    createdAt: '2024-02-10',
  },
  {
    id: '3',
    name: 'Agricultural Silage Cover',
    description: 'Specially designed for agricultural use. Protects silage, hay, and crops from rain, UV rays, and harsh weather conditions.',
    price: 1899,
    category: 'agricultural',
    images: [
      '/products/agricultural-cover.png',
    ],
    specifications: {
      material: 'LDPE Film',
      thickness: '150 GSM',
      weight: '3.2 kg',
      waterproof: true,
      uvResistant: true,
      sizes: ['20x30 ft', '30x50 ft', '50x100 ft'],
    },
    stock: 200,
    rating: 4.6,
    reviews: 156,
    featured: false,
    bestSeller: false,
    createdAt: '2024-01-20',
  },
  {
    id: '4',
    name: 'Industrial Machine Cover',
    description: 'Heavy-duty canvas tarpaulin for protecting industrial machinery and equipment. Fire-retardant coating available.',
    price: 5499,
    originalPrice: 6999,
    category: 'industrial',
    images: [
      '/products/industrial-cover.png',
    ],
    specifications: {
      material: 'Cotton Canvas',
      thickness: '450 GSM',
      weight: '12 kg',
      waterproof: true,
      uvResistant: true,
      sizes: ['10x10 ft', '15x15 ft', '20x20 ft', '25x25 ft'],
    },
    stock: 45,
    rating: 4.7,
    reviews: 98,
    featured: true,
    bestSeller: false,
    createdAt: '2024-03-05',
  },
  {
    id: '5',
    name: 'Truck Cargo Cover',
    description: 'Durable truck tarpaulin with reinforced edges and D-rings for secure cargo protection during transportation.',
    price: 4299,
    category: 'truck',
    images: [
      '/products/truck-cover.png',
    ],
    specifications: {
      material: 'PVC Coated Nylon',
      thickness: '650 GSM',
      weight: '15 kg',
      waterproof: true,
      uvResistant: true,
      sizes: ['12x18 ft', '14x20 ft', '16x24 ft', '18x28 ft'],
    },
    stock: 60,
    rating: 4.8,
    reviews: 167,
    featured: false,
    bestSeller: true,
    createdAt: '2024-02-28',
  },
  {
    id: '6',
    name: 'Clear Transparent Tarpaulin',
    description: 'Clear PVC tarpaulin allowing light transmission while providing weather protection. Perfect for greenhouses and outdoor events.',
    price: 2199,
    category: 'custom',
    images: [
      '/products/clear-tarp.png',
    ],
    specifications: {
      material: 'Clear PVC',
      thickness: '300 GSM',
      weight: '5 kg',
      waterproof: true,
      uvResistant: false,
      sizes: ['6x8 ft', '8x10 ft', '10x12 ft', '12x16 ft'],
    },
    stock: 120,
    rating: 4.5,
    reviews: 89,
    featured: false,
    bestSeller: false,
    createdAt: '2024-01-25',
  },
  {
    id: '7',
    name: 'Mesh Shade Tarpaulin',
    description: 'Breathable mesh tarpaulin providing shade while allowing air circulation. Ideal for construction sites and outdoor shade structures.',
    price: 1599,
    category: 'custom',
    images: [
      '/products/heavy-duty-tarp.png',
    ],
    specifications: {
      material: 'HDPE Mesh',
      thickness: '120 GSM',
      weight: '2.5 kg',
      waterproof: false,
      uvResistant: true,
      sizes: ['10x15 ft', '15x20 ft', '20x30 ft'],
    },
    stock: 180,
    rating: 4.4,
    reviews: 112,
    featured: false,
    bestSeller: false,
    createdAt: '2024-03-12',
  },
  {
    id: '8',
    name: 'Insulated Thermal Cover',
    description: 'Multi-layer insulated tarpaulin for temperature-sensitive applications. Maintains consistent temperature for stored goods.',
    price: 6999,
    originalPrice: 8499,
    category: 'industrial',
    images: [
      '/products/industrial-cover.png',
    ],
    specifications: {
      material: 'Aluminum Foil + Polyester',
      thickness: '400 GSM',
      weight: '10 kg',
      waterproof: true,
      uvResistant: true,
      sizes: ['8x8 ft', '10x10 ft', '12x12 ft', '15x15 ft'],
    },
    stock: 35,
    rating: 4.9,
    reviews: 67,
    featured: true,
    bestSeller: false,
    createdAt: '2024-02-15',
  },
];

export const getProductsByCategory = (categorySlug: string): Product[] => {
  return products.filter((p) => p.category === categorySlug);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter((p) => p.featured);
};

export const getBestSellers = (): Product[] => {
  return products.filter((p) => p.bestSeller);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find((p) => p.id === id);
};
