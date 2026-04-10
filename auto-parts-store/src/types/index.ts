export interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  description?: string;
  inStock: boolean;
  partNumber?: string;
  brand?: string;
  vehicleCompatibility?: string[];
}

export interface Category {
  id: number;
  name: string;
  icon: string;
  href: string;
  subcategories?: Category[];
}

export interface Vehicle {
  year: number;
  make: string;
  model: string;
  trim?: string;
  engine?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  garage?: Vehicle[];
}
