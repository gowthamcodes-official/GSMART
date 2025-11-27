export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'grains' | 'powder' | 'rice' | 'soda';
  stock: number;
  unit: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}
