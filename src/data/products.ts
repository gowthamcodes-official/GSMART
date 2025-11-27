import { Product } from '@/types';

export const products: Product[] = [
  // Grains
  {
    id: '1',
    name: 'Organic Wheat',
    description: 'Premium quality organic wheat grains, perfect for making fresh chapatis and bread.',
    price: 45,
    image: '/products/wheat.jpg',
    category: 'grains',
    stock: 100,
    unit: 'kg'
  },
  {
    id: '2',
    name: 'Yellow Moong Dal',
    description: 'High protein yellow moong dal, ideal for daily cooking and healthy meals.',
    price: 120,
    image: '/products/moong.jpg',
    category: 'grains',
    stock: 80,
    unit: 'kg'
  },
  {
    id: '3',
    name: 'Chickpeas (Chana)',
    description: 'Fresh and clean chickpeas, great for curries and snacks.',
    price: 85,
    image: '/products/chana.jpg',
    category: 'grains',
    stock: 60,
    unit: 'kg'
  },
  {
    id: '4',
    name: 'Toor Dal',
    description: 'Premium toor dal for authentic Indian recipes.',
    price: 140,
    image: '/products/toor.jpg',
    category: 'grains',
    stock: 75,
    unit: 'kg'
  },

  // Powder
  {
    id: '5',
    name: 'Turmeric Powder',
    description: 'Pure and aromatic turmeric powder with vibrant color.',
    price: 180,
    image: '/products/turmeric.jpg',
    category: 'powder',
    stock: 50,
    unit: 'kg'
  },
  {
    id: '6',
    name: 'Red Chilli Powder',
    description: 'Spicy red chilli powder for that perfect kick in your dishes.',
    price: 220,
    image: '/products/chilli.jpg',
    category: 'powder',
    stock: 45,
    unit: 'kg'
  },
  {
    id: '7',
    name: 'Coriander Powder',
    description: 'Freshly ground coriander powder with rich aroma.',
    price: 160,
    image: '/products/coriander.jpg',
    category: 'powder',
    stock: 55,
    unit: 'kg'
  },
  {
    id: '8',
    name: 'Garam Masala',
    description: 'Authentic blend of spices for flavorful cooking.',
    price: 280,
    image: '/products/garam-masala.jpg',
    category: 'powder',
    stock: 40,
    unit: 'kg'
  },

  // Rice
  {
    id: '9',
    name: 'Basmati Rice Premium',
    description: 'Long grain premium basmati rice with exceptional aroma.',
    price: 95,
    image: '/products/basmati.jpg',
    category: 'rice',
    stock: 120,
    unit: 'kg'
  },
  {
    id: '10',
    name: 'Sona Masoori Rice',
    description: 'Light and fluffy sona masoori rice for everyday meals.',
    price: 55,
    image: '/products/sona-masoori.jpg',
    category: 'rice',
    stock: 150,
    unit: 'kg'
  },
  {
    id: '11',
    name: 'Brown Rice',
    description: 'Healthy whole grain brown rice rich in fiber.',
    price: 85,
    image: '/products/brown-rice.jpg',
    category: 'rice',
    stock: 70,
    unit: 'kg'
  },
  {
    id: '12',
    name: 'Jasmine Rice',
    description: 'Fragrant jasmine rice imported from Thailand.',
    price: 120,
    image: '/products/jasmine.jpg',
    category: 'rice',
    stock: 45,
    unit: 'kg'
  },

  // Soda/Beverages
  {
    id: '13',
    name: 'Cola Classic',
    description: 'Refreshing classic cola drink for any occasion.',
    price: 40,
    image: '/products/cola.jpg',
    category: 'soda',
    stock: 200,
    unit: 'bottle'
  },
  {
    id: '14',
    name: 'Lemon Soda',
    description: 'Tangy and refreshing lemon flavored soda.',
    price: 35,
    image: '/products/lemon-soda.jpg',
    category: 'soda',
    stock: 180,
    unit: 'bottle'
  },
  {
    id: '15',
    name: 'Orange Fizz',
    description: 'Sweet and citrusy orange carbonated drink.',
    price: 38,
    image: '/products/orange.jpg',
    category: 'soda',
    stock: 160,
    unit: 'bottle'
  },
  {
    id: '16',
    name: 'Sparkling Water',
    description: 'Pure sparkling mineral water for health-conscious customers.',
    price: 25,
    image: '/products/sparkling.jpg',
    category: 'soda',
    stock: 250,
    unit: 'bottle'
  }
];

export const categories = [
  { id: 'grains', name: 'Grains & Pulses', icon: '🌾', description: 'Fresh grains and pulses' },
  { id: 'powder', name: 'Spice Powders', icon: '🌶️', description: 'Aromatic spice powders' },
  { id: 'rice', name: 'Rice Varieties', icon: '🍚', description: 'Premium rice selection' },
  { id: 'soda', name: 'Beverages', icon: '🥤', description: 'Refreshing drinks' }
];
