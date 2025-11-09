export interface Product {
  id: string;
  name: string;
  originalPrice: string | null;
  price: string;
  category: 'hoodies' | 'shorts';
}

export const products: Product[] = [
  {
    id: '999-p-100-r',
    name: 'Худи с принтом',
    originalPrice: '1299 ₽',
    price: '999 ₽',
    category: 'hoodies',
  },
  {
    id: '1199-p',
    name: 'Худи с узором',
    originalPrice: null,
    price: '1199 ₽',
    category: 'hoodies',
  },
  {
    id: '1099-p-50-r',
    name: 'Худи классическое',
    originalPrice: '1399 ₽',
    price: '1099 ₽',
    category: 'hoodies',
  },
  {
    id: '1299-p',
    name: 'Худи oversize',
    originalPrice: null,
    price: '1299 ₽',
    category: 'hoodies',
  },
  {
    id: '999-p-100-r-shorts',
    name: 'Шорты с принтом',
    originalPrice: '1199 ₽',
    price: '999 ₽',
    category: 'shorts',
  },
  {
    id: '1199-p-shorts',
    name: 'Шорты спортивные',
    originalPrice: null,
    price: '1199 ₽',
    category: 'shorts',
  },
  {
    id: '899-p-shorts',
    name: 'Шорты плавательные',
    originalPrice: '1099 ₽',
    price: '899 ₽',
    category: 'shorts',
  },
  {
    id: '1099-p-30-r-shorts',
    name: 'Шорты классика',
    originalPrice: null,
    price: '1099 ₽',
    category: 'shorts',
  },
];