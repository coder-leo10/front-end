export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'men' | 'women';
  description?: string;
  badge?: string;
  rating?: number;
  reviews?: number;
  type?: string;
}