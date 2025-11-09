export interface Product {
  id: string;
  name: string;
  originalPrice: string | null;
  price: string;
  category: 'hoodies' | 'shorts';
}